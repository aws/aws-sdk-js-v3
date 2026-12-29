import { HttpRequest } from "@smithy/core/protocols";
import { isArrayBuffer } from "@smithy/core/serde";
import { HeaderFormatter } from "@smithy/signature-v4";
import type { SignatureV4Init } from "@smithy/signature-v4";
import type {
  AwsCredentialIdentity,
  DateInput,
  EventSigner,
  EventSigningArguments,
  EventStreamRequestScopedCredentials,
  FormattedEvent,
  HeaderBag,
  HttpRequest as IHttpRequest,
  MessageSigner,
  MessageSigningArguments,
  Provider,
  RequestPresigner,
  RequestPresigningArguments,
  RequestSigner,
  RequestSigningArguments,
  SignableMessage,
  SignedMessage,
  SigningArguments,
  StringSigner,
} from "@smithy/types";
import {
  getCanonicalHeaders,
  getCanonicalPath,
  cloneQuery,
  getCanonicalQueryString,
  isGeneratedHeader,
  isPayloadHashHeader,
  prepareRequest,
  SHA256_HEADER,
} from "./canonicalRequest";

const ALGORITHM = "AWS4-HMAC-SHA256";
const EVENT_ALGORITHM = "AWS4-HMAC-SHA256-PAYLOAD";
const UNSIGNED_PAYLOAD = "UNSIGNED-PAYLOAD";
const EMPTY_SHA256 = "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";
const MAX_PRESIGNED_TTL = 60 * 60 * 24 * 7;
const MAX_CACHE_SIZE = 50;

interface DerivedKey<Key> {
  accessKeyId: string;
  secretAccessKey: string;
  shortDate: string;
  region: string;
  service: string;
  key: Key;
  scope: string;
}

/**
 * @internal
 */
export type MaybePromise<T> = T | Promise<T>;

/**
 * The hashing of a signer. An implementation may return plain values, which keeps signing synchronous.
 *
 * @internal
 */
export interface SigV4Hasher<Key = unknown> {
  sha256Hex(data: string | Uint8Array): MaybePromise<string>;
  deriveKey(secretAccessKey: string, shortDate: string, region: string, service: string): MaybePromise<Key>;
  hmacHex(key: Key, data: string): MaybePromise<string>;
}

/**
 * @public
 */
export type AwsSignatureV4Init = Omit<SignatureV4Init, "sha256"> & { sha256?: unknown };

/**
 * @public
 */
export interface AwsSignatureV4Signer
  extends RequestPresigner, RequestSigner, StringSigner, EventSigner, MessageSigner {
  presign(originalRequest: IHttpRequest, options?: RequestPresigningArguments): Promise<IHttpRequest>;
  sign(stringToSign: string, options?: SigningArguments): Promise<string>;
  sign(event: FormattedEvent, options: EventSigningArguments): Promise<string>;
  sign(event: SignableMessage, options: MessageSigningArguments): Promise<SignedMessage>;
  sign(requestToSign: IHttpRequest, options?: RequestSigningArguments): Promise<IHttpRequest>;
  signMessage(signableMessage: SignableMessage, options: MessageSigningArguments): Promise<SignedMessage>;
  signRequest(
    requestToSign: IHttpRequest,
    options: RequestSigningArguments,
    credentials: AwsCredentialIdentity
  ): MaybePromise<IHttpRequest>;
  presignWith(
    originalRequest: IHttpRequest,
    options: RequestPresigningArguments,
    credentials: AwsCredentialIdentity
  ): MaybePromise<IHttpRequest>;
}

/**
 * @public
 */
export interface AwsSignatureV4Constructor {
  new (init: AwsSignatureV4Init): AwsSignatureV4Signer;
}

/**
 * @internal
 */
export const bindAwsSignatureV4 = <Key>(hasher: SigV4Hasher<Key>): AwsSignatureV4Constructor =>
  class extends AwsSignatureV4Base<Key> {
    public constructor(init: AwsSignatureV4Init) {
      super(init, hasher);
    }
  };

/**
 * @internal
 */
export class AwsSignatureV4Base<Key>
  implements AwsSignatureV4Signer, RequestPresigner, RequestSigner, StringSigner, EventSigner, MessageSigner
{
  /**
   * This private flag is read by the sigv4 config resolver.
   * It indicates that this implementation may be cached for reuse based on only
   * its limited set of inputs. It's a behavioral tripwire to differentiate
   * user-supplied signers from the previous generation which might expect
   * the full client config to be passed to their constructors.
   */
  private static readonly initv = 2;

  private readonly service: string;
  private readonly region: string | Provider<string>;
  private readonly credentials: AwsCredentialIdentity | Provider<AwsCredentialIdentity>;
  private readonly uriEscapePath: boolean;
  private readonly applyChecksum: boolean;
  private readonly headerFormatter = new HeaderFormatter();
  private readonly derivedKeys = new Map<string, DerivedKey<Key>>();
  private lastDerived?: DerivedKey<Key>;
  private cachedSecond = Number.NaN;
  private cachedLongDate = "";

  public constructor(
    init: AwsSignatureV4Init,
    private readonly hasher: SigV4Hasher<Key>
  ) {
    this.service = init.service;
    this.region = init.region;
    this.credentials = init.credentials;
    this.uriEscapePath = init.uriEscapePath ?? true;
    this.applyChecksum = typeof init.applyChecksum === "boolean" ? init.applyChecksum : true;
  }

  public async presign(originalRequest: IHttpRequest, options: RequestPresigningArguments = {}): Promise<IHttpRequest> {
    return this.presignWith(originalRequest, options, await this.resolveCredentials());
  }

  public async sign(stringToSign: string, options?: SigningArguments): Promise<string>;
  public async sign(event: FormattedEvent, options: EventSigningArguments): Promise<string>;
  public async sign(event: SignableMessage, options: MessageSigningArguments): Promise<SignedMessage>;
  public async sign(requestToSign: IHttpRequest, options?: RequestSigningArguments): Promise<IHttpRequest>;
  public async sign(toSign: any, options?: any): Promise<any> {
    if (typeof toSign === "string") {
      return this.signString(toSign, options);
    } else if (toSign.headers && toSign.payload) {
      return this.signEvent(toSign, options);
    } else if (toSign.message) {
      return this.signMessage(toSign, options);
    }
    return this.signRequest(toSign, options ?? {}, await this.resolveCredentials());
  }

  public async signMessage(
    signableMessage: SignableMessage,
    { signingDate = new Date(), signingRegion, signingService, eventStreamCredentials }: MessageSigningArguments
  ): Promise<SignedMessage> {
    const signature = await this.signEvent(
      {
        headers: this.headerFormatter.format(signableMessage.message.headers),
        payload: signableMessage.message.body,
      },
      {
        signingDate,
        signingRegion,
        signingService,
        priorSignature: signableMessage.priorSignature,
        eventStreamCredentials,
      }
    );
    return { message: signableMessage.message, signature };
  }

  public signRequest(
    requestToSign: IHttpRequest,
    options: RequestSigningArguments,
    credentials: AwsCredentialIdentity
  ): IHttpRequest | Promise<IHttpRequest> {
    const signingDate = options.signingDate ?? new Date();
    const region = options.signingRegion ?? this.resolveRegion();
    if (typeof region === "string") {
      return this.signWithRegion(requestToSign, options, signingDate, region, credentials);
    }
    return Promise.resolve(region).then((resolved) =>
      this.signWithRegion(requestToSign, options, signingDate, resolved, credentials)
    );
  }

  private signWithRegion(
    requestToSign: IHttpRequest,
    { signableHeaders, unsignableHeaders, signingService }: RequestSigningArguments,
    signingDate: DateInput,
    region: string,
    credentials: AwsCredentialIdentity
  ): MaybePromise<IHttpRequest> {
    const { longDate, shortDate } = this.formatDate(signingDate);
    return then(this.getDerivedKey(credentials, region, shortDate, signingService), ({ key, scope }) => {
      const requestScope = this.scopeFor(scope, shortDate, region, signingService);

      const request = new HttpRequest(requestToSign);
      const sourceHeaders = requestToSign.headers;
      const headers: HeaderBag = {};
      let payloadHash: MaybePromise<string | undefined>;
      let hasPayloadHeader = false;
      if (sourceHeaders) {
        for (const name of Object.keys(sourceHeaders)) {
          if (isGeneratedHeader(name)) {
            continue;
          }
          headers[name] = sourceHeaders[name];
          if (!hasPayloadHeader && isPayloadHashHeader(name)) {
            payloadHash = sourceHeaders[name];
            hasPayloadHeader = true;
          }
        }
      }
      request.headers = headers;
      request.query = cloneQuery(requestToSign.query);

      headers["x-amz-date"] = longDate;
      if (credentials.sessionToken) {
        headers["x-amz-security-token"] = credentials.sessionToken;
      }
      if (!hasPayloadHeader) {
        payloadHash = this.hashBody(request.body);
      }

      return then(payloadHash, (hash) => {
        if (!hasPayloadHeader && this.applyChecksum) {
          headers[SHA256_HEADER] = hash!;
        }
        const canonicalHeaders = getCanonicalHeaders(request, unsignableHeaders, signableHeaders);
        return then(
          this.calculateSignature(
            longDate,
            requestScope,
            key,
            this.createCanonicalRequest(request, canonicalHeaders, hash)
          ),
          (signature) => {
            request.headers["authorization"] =
              `${ALGORITHM} Credential=${credentials.accessKeyId}/${requestScope}, ` +
              `SignedHeaders=${canonicalHeaders.signedHeaders}, Signature=${signature}`;
            return request;
          }
        );
      });
    });
  }

  public presignWith(
    originalRequest: IHttpRequest,
    options: RequestPresigningArguments,
    credentials: AwsCredentialIdentity
  ): IHttpRequest | Promise<IHttpRequest> {
    const signingDate = options.signingDate ?? new Date();
    const region = options.signingRegion ?? this.resolveRegion();
    if (typeof region === "string") {
      return this.presignWithRegion(originalRequest, options, signingDate, region, credentials);
    }
    return Promise.resolve(region).then((resolved) =>
      this.presignWithRegion(originalRequest, options, signingDate, resolved, credentials)
    );
  }

  private presignWithRegion(
    originalRequest: IHttpRequest,
    {
      expiresIn = 3600,
      unsignableHeaders,
      unhoistableHeaders,
      signableHeaders,
      hoistableHeaders,
      signingService,
    }: RequestPresigningArguments,
    signingDate: DateInput,
    region: string,
    credentials: AwsCredentialIdentity
  ): MaybePromise<IHttpRequest> {
    const { longDate, shortDate } = this.formatDate(signingDate);
    if (expiresIn > MAX_PRESIGNED_TTL) {
      throw new Error(
        "Signature version 4 presigned URLs must have an expiration date less than one week in the future"
      );
    }
    return then(this.getDerivedKey(credentials, region, shortDate, signingService), ({ key, scope }) => {
      const requestScope = this.scopeFor(scope, shortDate, region, signingService);

      const request = prepareRequest(originalRequest);
      const query = request.query;
      for (const name of Object.keys(request.headers)) {
        const lower = name.toLowerCase();
        if ((lower.startsWith("x-amz-") && !unhoistableHeaders?.has(lower)) || hoistableHeaders?.has(lower)) {
          query[name] = request.headers[name];
          delete request.headers[name];
        }
      }
      if (credentials.sessionToken) {
        query["X-Amz-Security-Token"] = credentials.sessionToken;
      }
      query["X-Amz-Algorithm"] = ALGORITHM;
      query["X-Amz-Credential"] = `${credentials.accessKeyId}/${requestScope}`;
      query["X-Amz-Date"] = longDate;
      query["X-Amz-Expires"] = expiresIn.toString(10);

      const canonicalHeaders = getCanonicalHeaders(request, unsignableHeaders, signableHeaders);
      query["X-Amz-SignedHeaders"] = canonicalHeaders.signedHeaders;
      return then(this.getPayloadHash(originalRequest), (payloadHash) =>
        then(
          this.calculateSignature(
            longDate,
            requestScope,
            key,
            this.createCanonicalRequest(request, canonicalHeaders, payloadHash)
          ),
          (signature) => {
            query["X-Amz-Signature"] = signature;
            return request;
          }
        )
      );
    });
  }

  private async signString(
    stringToSign: string,
    {
      signingDate = new Date(),
      signingRegion,
      signingService,
      eventStreamCredentials,
    }: SigningArguments & EventStreamRequestScopedCredentials = {}
  ): Promise<string> {
    const credentials = eventStreamCredentials ?? (await this.resolveCredentials());
    assertCredentials(credentials);
    const region = signingRegion ?? (await this.resolveRegion());
    const { shortDate } = this.formatDate(signingDate);
    const { key } = await this.getDerivedKey(credentials, region, shortDate, signingService);
    return this.hasher.hmacHex(key, stringToSign);
  }

  private async signEvent(
    { headers, payload }: FormattedEvent,
    {
      signingDate = new Date(),
      priorSignature,
      signingRegion,
      signingService,
      eventStreamCredentials,
    }: EventSigningArguments
  ): Promise<string> {
    const region = signingRegion ?? (await this.resolveRegion());
    const { shortDate, longDate } = this.formatDate(signingDate);
    const scope = this.scopeFor(undefined, shortDate, region, signingService);
    const hashedHeaders = await this.hasher.sha256Hex(headers);
    const stringToSign = `${EVENT_ALGORITHM}\n${longDate}\n${scope}\n${priorSignature}\n${hashedHeaders}\n${await this.hashBody(payload)}`;
    return this.signString(stringToSign, {
      signingDate,
      signingRegion: region,
      signingService,
      eventStreamCredentials,
    });
  }

  private async resolveCredentials(): Promise<AwsCredentialIdentity> {
    const credentials = typeof this.credentials === "function" ? await this.credentials() : this.credentials;
    assertCredentials(credentials);
    return credentials;
  }

  private resolveRegion(): string | Promise<string> {
    return typeof this.region === "function" ? this.region() : this.region;
  }

  private createCanonicalRequest(
    request: IHttpRequest,
    canonicalHeaders: { signedHeaders: string; block: string },
    payloadHash: string | undefined
  ): string {
    return (
      `${request.method}\n${getCanonicalPath(request.path, this.uriEscapePath)}\n${getCanonicalQueryString(request)}\n` +
      `${canonicalHeaders.block}\n\n${canonicalHeaders.signedHeaders}\n${payloadHash}`
    );
  }

  private calculateSignature(
    longDate: string,
    scope: string,
    key: Key,
    canonicalRequest: string
  ): MaybePromise<string> {
    return then(this.hasher.sha256Hex(canonicalRequest), (hashed) =>
      this.hasher.hmacHex(key, `${ALGORITHM}\n${longDate}\n${scope}\n${hashed}`)
    );
  }

  private hashBody(body: unknown): MaybePromise<string> {
    if (body == undefined) {
      return EMPTY_SHA256;
    }
    if (typeof body === "string") {
      return this.hasher.sha256Hex(body);
    }
    if (ArrayBuffer.isView(body)) {
      return this.hasher.sha256Hex(new Uint8Array(body.buffer, body.byteOffset, body.byteLength));
    }
    if (isArrayBuffer(body)) {
      return this.hasher.sha256Hex(new Uint8Array(body));
    }
    return UNSIGNED_PAYLOAD;
  }

  private getPayloadHash({ headers, body }: IHttpRequest): MaybePromise<string> {
    for (const name of Object.keys(headers)) {
      if (name.toLowerCase() === SHA256_HEADER) {
        return headers[name];
      }
    }
    return this.hashBody(body);
  }

  private scopeFor(
    cachedScope: string | undefined,
    shortDate: string,
    region: string,
    signingService: string | undefined
  ): string {
    const service = signingService ?? this.service;
    if (cachedScope !== undefined && (signingService || this.service) === service) {
      return cachedScope;
    }
    return `${shortDate}/${region}/${service}/aws4_request`;
  }

  private getDerivedKey(
    credentials: AwsCredentialIdentity,
    region: string,
    shortDate: string,
    signingService: string | undefined
  ): MaybePromise<DerivedKey<Key>> {
    const service = signingService || this.service;
    const last = this.lastDerived;
    if (
      last !== undefined &&
      last.shortDate === shortDate &&
      last.region === region &&
      last.service === service &&
      last.accessKeyId === credentials.accessKeyId &&
      last.secretAccessKey === credentials.secretAccessKey
    ) {
      return last;
    }
    const cacheKey = `${credentials.accessKeyId}\0${credentials.secretAccessKey}\0${shortDate}\0${region}\0${service}`;
    const known = this.derivedKeys.get(cacheKey);
    if (known) {
      this.lastDerived = known;
      return known;
    }
    return then(this.hasher.deriveKey(credentials.secretAccessKey, shortDate, region, service), (key) => {
      const derived: DerivedKey<Key> = {
        accessKeyId: credentials.accessKeyId,
        secretAccessKey: credentials.secretAccessKey,
        shortDate,
        region,
        service,
        key,
        scope: `${shortDate}/${region}/${service}/aws4_request`,
      };
      if (this.derivedKeys.size >= MAX_CACHE_SIZE) {
        this.derivedKeys.delete(this.derivedKeys.keys().next().value as string);
      }
      this.derivedKeys.set(cacheKey, derived);
      this.lastDerived = derived;
      return derived;
    });
  }

  private formatDate(input: DateInput): { longDate: string; shortDate: string } {
    const second = Math.floor(toEpochMillis(input) / 1000);
    if (second !== this.cachedSecond) {
      const iso = new Date(second * 1000).toISOString();
      this.cachedLongDate = `${iso.slice(0, 4)}${iso.slice(5, 7)}${iso.slice(8, 10)}T${iso.slice(11, 13)}${iso.slice(14, 16)}${iso.slice(17, 19)}Z`;
      this.cachedSecond = second;
    }
    return { longDate: this.cachedLongDate, shortDate: this.cachedLongDate.slice(0, 8) };
  }
}

const toEpochMillis = (input: DateInput): number => {
  if (typeof input === "number") {
    return input * 1000;
  }
  if (typeof input === "string") {
    return Number(input) ? Number(input) * 1000 : new Date(input).getTime();
  }
  return input.getTime();
};

const assertCredentials = (credentials: AwsCredentialIdentity): void => {
  if (
    typeof credentials !== "object" ||
    credentials === null ||
    typeof credentials.accessKeyId !== "string" ||
    typeof credentials.secretAccessKey !== "string"
  ) {
    throw new Error("Resolved credential object is not valid");
  }
};

const then = <T, R>(value: MaybePromise<T>, next: (value: T) => MaybePromise<R>): MaybePromise<R> =>
  value instanceof Promise ? value.then(next) : next(value);
