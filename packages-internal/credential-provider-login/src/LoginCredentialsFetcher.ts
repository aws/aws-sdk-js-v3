import { getCredentialRequestOptions, markUnrecoverable } from "@aws-sdk/core/client";
import type { CreateOAuth2TokenCommandInput } from "@aws-sdk/nested-clients/signin";
import type { AwsCredentialIdentity, AwsIdentityProperties, Logger } from "@aws-sdk/types";
import { CredentialsProviderError } from "@smithy/core/config";
import { HttpRequest } from "@smithy/core/protocols";
import type {
  FinalizeHandler,
  FinalizeHandlerArguments,
  FinalizeHandlerOutput,
  IniSection,
  MetadataBearer,
} from "@smithy/types";
import { createHash, createPrivateKey, createPublicKey, sign } from "node:crypto";
import { promises as fs } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";

import type { FromLoginCredentialsInit, LoginToken } from "./types";

/**
 * Handles loading and refreshing Sign-In credentials from cached tokens.
 * @internal
 */
export class LoginCredentialsFetcher {
  private static readonly REFRESH_THRESHOLD = 5 * 60 * 1000; // 5 minutes in milliseconds

  public constructor(
    private readonly profileData: IniSection,
    private readonly init?: FromLoginCredentialsInit,
    private readonly callerClientConfig?: AwsIdentityProperties["callerClientConfig"]
  ) {}

  /**
   * Loads credentials and refreshes if necessary
   *
   * @param rejectedAccessKeyId - access key ID a service rejected, so the token's credentials must be replaced.
   * @param cachedCredentialsValid - whether the caller holds valid cached credentials to keep using if a refresh fails.
   */
  public async loadCredentials(
    rejectedAccessKeyId?: string,
    cachedCredentialsValid?: boolean
  ): Promise<AwsCredentialIdentity> {
    const token = await this.loadToken();

    if (!token) {
      throw markUnrecoverable(
        new CredentialsProviderError(
          `Failed to load a token for session ${this.loginSession}, please re-authenticate using aws login`,
          { tryNextLink: false, logger: this.logger }
        )
      );
    }

    const accessToken = token.accessToken;

    // A service rejected these credentials, so get new ones even though the token isn't due for refresh.
    if (rejectedAccessKeyId !== undefined && accessToken.accessKeyId === rejectedAccessKeyId) {
      return this.refresh(token, rejectedAccessKeyId);
    }

    const now = Date.now();
    // expiresAt must be an ISO string format (e.g: "2024-01-01T12:00:00.000Z")
    const expiryTime = new Date(accessToken.expiresAt).getTime();
    const timeUntilExpiry = expiryTime - now; // milliseconds

    if (timeUntilExpiry <= LoginCredentialsFetcher.REFRESH_THRESHOLD) {
      return this.refresh(token, undefined, cachedCredentialsValid);
    }

    return this.toCredentials(token.accessToken);
  }

  private get logger(): Logger | undefined {
    return this.init?.logger;
  }

  private get loginSession(): string {
    return this.profileData.login_session!;
  }

  private toCredentials(token: LoginToken["accessToken"]): AwsCredentialIdentity {
    return {
      accessKeyId: token.accessKeyId,
      secretAccessKey: token.secretAccessKey,
      sessionToken: token.sessionToken,
      accountId: token.accountId,
      expiration: new Date(token.expiresAt),
    };
  }

  private async refresh(
    token: LoginToken,
    rejectedAccessKeyId?: string,
    cachedCredentialsValid?: boolean
  ): Promise<AwsCredentialIdentity> {
    // first reload the token from disk in case the token has been refreshed externally.
    // Use disk token unless it's expired and the in-memory token is unexpired.
    const diskToken = await this.loadToken().catch(() => token);
    const now = Date.now();
    const diskExpiry = new Date(diskToken.accessToken.expiresAt).getTime();
    const tokenExpiry = new Date(token.accessToken.expiresAt).getTime();
    const freshToken = diskExpiry <= now && tokenExpiry > now ? token : diskToken;
    const freshExpiry = new Date(freshToken.accessToken.expiresAt).getTime();
    // Another process may have refreshed the token since. Only rejected credentials force a refresh.
    const rejected = rejectedAccessKeyId !== undefined && freshToken.accessToken.accessKeyId === rejectedAccessKeyId;
    if (!rejected && freshExpiry - Date.now() > LoginCredentialsFetcher.REFRESH_THRESHOLD) {
      return this.toCredentials(freshToken.accessToken);
    }

    const { SigninClient, CreateOAuth2TokenCommand } = await import("@aws-sdk/nested-clients/signin");

    // Extract config from caller client
    const { logger, userAgentAppId } = this.callerClientConfig ?? {};
    const isH2 = (requestHandler: any): boolean => {
      return requestHandler?.metadata?.handlerProtocol === "h2";
    };
    const requestHandler = isH2(this.callerClientConfig?.requestHandler)
      ? undefined
      : this.callerClientConfig?.requestHandler;

    // Redeem the refresh token in the region it was issued in, when the cached token records it.
    const signInRegion =
      typeof freshToken.signInRegion === "string" && freshToken.signInRegion.length > 0
        ? freshToken.signInRegion
        : undefined;
    const region =
      signInRegion ?? this.profileData.region ?? (await this.callerClientConfig?.region?.()) ?? process.env.AWS_REGION;

    const client = new SigninClient({
      credentials: {
        accessKeyId: "",
        secretAccessKey: "",
      },
      region,
      requestHandler,
      logger,
      userAgentAppId,
      ...this.init?.clientConfig,
      // clientConfig can be shared with other credential providers, so the token's signInRegion wins.
      ...(signInRegion && { region: signInRegion }),
    });

    // Add DPoP interceptor to update the proof with the actual resolved endpoint
    this.createDPoPInterceptor(client.middlewareStack);

    const commandInput: CreateOAuth2TokenCommandInput = {
      tokenInput: {
        clientId: freshToken.clientId,
        refreshToken: freshToken.refreshToken,
        grantType: "refresh_token",
      },
    };

    try {
      const response = await client.send(new CreateOAuth2TokenCommand(commandInput), getCredentialRequestOptions());

      const { accessKeyId, secretAccessKey, sessionToken } = response.tokenOutput?.accessToken ?? {};
      const { refreshToken, expiresIn } = response.tokenOutput ?? {};

      if (!accessKeyId || !secretAccessKey || !sessionToken || !refreshToken) {
        throw new CredentialsProviderError("Token refresh response missing required fields", {
          logger: this.logger,
          tryNextLink: false,
        });
      }

      const expiresInMs = (expiresIn ?? 900) * 1000; // Default to 15 minutes in ms
      const expiration = new Date(Date.now() + expiresInMs);

      const updatedToken: LoginToken = {
        ...freshToken,
        accessToken: {
          ...freshToken.accessToken, // Preserve existing fields like accountId
          accessKeyId,
          secretAccessKey,
          sessionToken,
          expiresAt: expiration.toISOString(),
        },
        refreshToken,
      };

      await this.saveToken(updatedToken);

      return this.toCredentials(updatedToken.accessToken);
    } catch (error) {
      // Handle specific AccessDeniedException according to specification
      if (error.name === "AccessDeniedException") {
        const errorType = error.error;
        let message: string;
        // Only the three error members below need external action. Any other member may be transient.
        let needsExternalAction = true;

        switch (errorType) {
          case "TOKEN_EXPIRED":
            message = "Your session has expired. Please reauthenticate.";
            break;
          case "USER_CREDENTIALS_CHANGED":
            message =
              "Unable to refresh credentials because of a change in your password. Please reauthenticate with your new password.";
            break;
          case "INSUFFICIENT_PERMISSIONS":
            message =
              "Unable to refresh credentials due to insufficient permissions. You may be missing permission for the 'CreateOAuth2Token' action.";
            break;
          default:
            message = `Failed to refresh token: ${String(error)}. Please re-authenticate using \`aws login\``;
            needsExternalAction = false;
        }

        const accessDenied = new CredentialsProviderError(message, {
          logger: this.logger,
          tryNextLink: false,
        });
        throw needsExternalAction ? markUnrecoverable(accessDenied) : accessDenied;
      }

      // The Sign-In service rejected the refresh request itself, so retrying cannot succeed.
      // Raised even while the cached token is still valid, so the customer sees it before expiry.
      if (error.name === "ValidationException") {
        throw markUnrecoverable(
          new CredentialsProviderError(
            `Failed to refresh token: ${String(error)}. Please re-authenticate using \`aws login\``,
            { logger: this.logger, tryNextLink: false }
          )
        );
      }

      // Never return the rejected credentials. The refresh lifecycle keeps its cached ones and backs off.
      if (rejected) {
        throw new CredentialsProviderError(
          `Failed to refresh token after the current credentials were rejected: ${String(error)}`,
          { logger: this.logger, tryNextLink: false }
        );
      }

      // If the token hasn't fully expired.
      const tokenExpiry = new Date(freshToken.accessToken.expiresAt).getTime();
      if (tokenExpiry > Date.now()) {
        // The caller keeps its cached credentials and backs off. Returning the token's credentials would count
        // as a successful refresh, so every call until the token expires would call Sign-In again.
        if (cachedCredentialsValid) {
          throw new CredentialsProviderError(`Failed to refresh token: ${String(error)}`, {
            logger: this.logger,
            tryNextLink: false,
          });
        }
        this.logger?.warn?.(`Failed to refresh token: ${String(error)}. Using existing token until expiry.`);
        return this.toCredentials(freshToken.accessToken);
      }

      throw new CredentialsProviderError(
        `Failed to refresh token: ${String(error)}. Please re-authenticate using aws login`,
        { logger: this.logger }
      );
    }
  }

  private async loadToken(): Promise<LoginToken> {
    const tokenFilePath = this.getTokenFilePath();
    try {
      const tokenData = await fs.readFile(tokenFilePath, "utf8");
      const token = JSON.parse(tokenData);

      const missingFields = ["accessToken", "clientId", "refreshToken", "dpopKey"].filter((k) => !token[k]);
      const accessToken = token.accessToken ?? {};
      missingFields.push(
        ...["accessKeyId", "secretAccessKey", "sessionToken", "accountId"].filter((k) => !accessToken[k])
      );
      // An unparseable expiresAt would make the credentials look valid forever, so they'd never be refreshed.
      if (Number.isNaN(new Date(accessToken.expiresAt).getTime())) {
        missingFields.push("expiresAt");
      }

      if (missingFields.length > 0) {
        throw new CredentialsProviderError(
          `Token validation failed, missing or invalid fields: ${missingFields.join(", ")}`,
          {
            logger: this.logger,
            tryNextLink: false,
          }
        );
      }

      return token;
    } catch (error) {
      // Unrecoverable: the token file is missing, unparseable or missing fields. Only `aws login` writes a usable one.
      throw markUnrecoverable(
        new CredentialsProviderError(`Failed to load token from ${tokenFilePath}: ${String(error)}`, {
          logger: this.logger,
          tryNextLink: false,
        })
      );
    }
  }

  private async saveToken(token: LoginToken): Promise<void> {
    const tokenFilePath = this.getTokenFilePath();

    // Ensure directory exists
    const directory = dirname(tokenFilePath);
    try {
      await fs.mkdir(directory, { recursive: true });
    } catch (error) {
      // Directory might already exist, ignore error
    }

    // The cache file is shared with other processes (the AWS CLI, other SDK processes). Rewriting it in place lets
    // a concurrent reader see a partially written token, so write a temporary file and rename it over the cache file.
    const tempFilePath = `${tokenFilePath}.${process.pid}.${Date.now()}.tmp`;
    try {
      await fs.writeFile(tempFilePath, JSON.stringify(token, null, 2), { encoding: "utf8", mode: 0o600 });
      await fs.rename(tempFilePath, tokenFilePath);
    } catch (error) {
      try {
        await fs.rm(tempFilePath, { force: true });
      } catch {
        // Nothing left to clean up, or it cannot be removed. Report the original error.
      }
      throw error;
    }
  }

  private getTokenFilePath(): string {
    const directory = process.env.AWS_LOGIN_CACHE_DIRECTORY ?? join(homedir(), ".aws", "login", "cache");
    const loginSessionBytes = Buffer.from(this.loginSession, "utf8");
    const loginSessionSha256 = createHash("sha256").update(loginSessionBytes).digest("hex");
    return join(directory, `${loginSessionSha256}.json`);
  }

  /**
   * Converts ASN.1 DER encoded ECDSA signature to raw r||s format.
   * raw format is a fixed 64-byte concatenation of r and s values (32 bytes each).
   *
   * References:
   * - ECDSA algorithm: https://thecopenhagenbook.com/cryptography/ecdsa
   * - ASN.1 DER encoding: https://www.rfc-editor.org/rfc/rfc5480#section-2.2
   *
   * @param derSignature - ASN.1 DER encoded signature from crypto.sign()
   * @returns Raw signature as 64-byte buffer (32-byte r + 32-byte s)
   */
  private derToRawSignature(derSignature: Buffer): Buffer {
    // ASN.1 DER format: 0x30 [total-length] 0x02 [R-length] [R] 0x02 [S-length] [S]
    let offset = 2; // Skip 0x30 and total length

    // Read R
    if (derSignature[offset] !== 0x02) {
      throw new Error("Invalid DER signature");
    }
    offset++;
    const rLength = derSignature[offset++];
    let r = derSignature.subarray(offset, offset + rLength);
    offset += rLength;

    // Read S
    if (derSignature[offset] !== 0x02) {
      throw new Error("Invalid DER signature");
    }
    offset++;
    const sLength = derSignature[offset++];
    let s = derSignature.subarray(offset, offset + sLength);

    // Remove leading zeros and pad to 32 bytes
    r = r[0] === 0x00 ? r.subarray(1) : r;
    s = s[0] === 0x00 ? s.subarray(1) : s;

    const rPadded = Buffer.concat([Buffer.alloc(32 - r.length), r]);
    const sPadded = Buffer.concat([Buffer.alloc(32 - s.length), s]);

    return Buffer.concat([rPadded, sPadded]);
  }

  /**
   * Creates a DPoP interceptor that updates the DPoP header with the actual resolved endpoint
   * @internal
   */
  private createDPoPInterceptor(middlewareStack: any) {
    middlewareStack.add(
      <Output extends MetadataBearer>(next: FinalizeHandler<any, Output>): FinalizeHandler<any, Output> =>
        async (args: FinalizeHandlerArguments<any>): Promise<FinalizeHandlerOutput<Output>> => {
          if (HttpRequest.isInstance(args.request)) {
            const request = args.request as HttpRequest;
            // Extract the actual endpoint URL after resolution
            const actualEndpoint = `${request.protocol}//${request.hostname}${
              request.port ? `:${request.port}` : ""
            }${request.path}`;

            // Generate DPoP proof with correct endpoint
            const dpop = await this.generateDpop(request.method, actualEndpoint);

            // Add the DPoP header
            request.headers = {
              ...request.headers,
              DPoP: dpop,
            };
          }

          return next(args);
        },
      {
        step: "finalizeRequest",
        name: "dpopInterceptor",
        override: true,
      }
    );
  }

  private async generateDpop(method = "POST", endpoint?: string): Promise<string> {
    const token = await this.loadToken();

    try {
      const privateKey = createPrivateKey({
        key: token.dpopKey,
        format: "pem",
        type: "sec1",
      });

      const publicKey = createPublicKey(privateKey);
      const publicDer = publicKey.export({ format: "der", type: "spki" });

      // Find the 0x04 marker for uncompressed EC point
      let pointStart = -1;
      for (let i = 0; i < publicDer.length; i++) {
        if (publicDer[i] === 0x04) {
          pointStart = i;
          break;
        }
      }

      const x = publicDer.slice(pointStart + 1, pointStart + 33);
      const y = publicDer.slice(pointStart + 33, pointStart + 65);

      const header = {
        alg: "ES256",
        typ: "dpop+jwt",
        jwk: {
          kty: "EC",
          crv: "P-256",
          x: x.toString("base64url"),
          y: y.toString("base64url"),
        },
      };

      const payload = {
        jti: crypto.randomUUID(),
        htm: method,
        htu: endpoint,
        iat: Math.floor(Date.now() / 1000),
      };

      const headerB64 = Buffer.from(JSON.stringify(header)).toString("base64url");
      const payloadB64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
      const message = `${headerB64}.${payloadB64}`;

      // Sign using Node.js crypto (returns ASN.1 DER format)
      const asn1Signature = sign("sha256", Buffer.from(message), privateKey);

      // Convert ASN.1 DER to raw r||s format
      const rawSignature = this.derToRawSignature(asn1Signature);
      const signatureB64 = rawSignature.toString("base64url");

      return `${message}.${signatureB64}`;
    } catch (error) {
      throw new CredentialsProviderError(
        `Failed to generate Dpop proof: ${error instanceof Error ? error.message : String(error)}`,
        { logger: this.logger, tryNextLink: false }
      );
    }
  }
}
