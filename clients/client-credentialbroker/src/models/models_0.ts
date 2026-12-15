// smithy-typescript generated code
import type { GrantType, SessionStatus } from "./enums";

/**
 * @public
 */
export interface CompleteOAuthSessionBindingRequest {
  /**
   * The session handle from StartOAuthSession.
   *
   * @public
   */
  sessionUri: string | undefined;
}

/**
 * @public
 */
export interface CompleteOAuthSessionBindingResponse {
  /**
   * Echoes the bound session handle.
   *
   * @public
   */
  sessionUri: string | undefined;
}

/**
 * @public
 */
export interface GetApiKeyRequest {
  /**
   * Amazon Resource Name of the credential provider to obtain the key from. The provider must be an API key provider and must be READY.
   *
   * @public
   */
  credentialProviderArn: string | undefined;
}

/**
 * @public
 */
export interface GetApiKeyResponse {
  /**
   * The API key. Present it to the third-party API however that API expects, commonly a header or query parameter.
   *
   * @public
   */
  apiKey: string | undefined;
}

/**
 * @public
 */
export interface GetOAuthTokenRequest {
  /**
   * Amazon Resource Name of the credential provider to obtain the token from. The provider must be an OAuth provider and must be READY.
   *
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * How the token is obtained. Must be one of the grant types the provider allows; a grant the provider does not allow is rejected.
   *
   * @public
   */
  grantType: GrantType | undefined;

  /**
   * The OAuth scopes to request from the authorization server.
   *
   * @public
   */
  scopes?: string[] | undefined;

  /**
   * Resource indicators (RFC 8707) naming the APIs this token is for. Omit unless the authorization server requires them.
   *
   * @public
   */
  resources?: string[] | undefined;

  /**
   * Audience values (RFC 8693) naming the intended recipients of this token. Omit unless the authorization server requires them.
   *
   * @public
   */
  audiences?: string[] | undefined;

  /**
   * Extra parameters to include in the request to the authorization server, for vendor extensions. Added to the standard OAuth parameters;
   * they never override them.
   *
   * @public
   */
  customParameters?: Record<string, string> | undefined;

  /**
   * Request a new token from the authorization server even when the broker already holds a valid one for this provider. Defaults to false,
   * which returns the held token when one is available.
   *
   * @public
   */
  forceAuthentication?: boolean | undefined;

  /**
   * Return the token obtained for a consent session that a user has already completed. Supply the handle returned when the session was
   * started.
   *
   * @public
   */
  sessionUri?: string | undefined;
}

/**
 * @public
 */
export interface GetOAuthTokenResponse {
  /**
   * The access token. Present it to the third-party API as a bearer credential.
   *
   * @public
   */
  accessToken?: string | undefined;

  /**
   * When the access token expires. Absent when the authorization server does not report an expiry, in which case the token's lifetime is
   * whatever that server applies.
   *
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * Status of the consent session named in the request, so a repeated call can tell whether the user has finished granting consent.
   *
   * @public
   */
  sessionStatus?: SessionStatus | undefined;
}

/**
 * @public
 */
export interface StartOAuthSessionRequest {
  /**
   * Amazon Resource Name of the credential provider the user is granting consent for.
   *
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * The OAuth scopes to request from the authorization server.
   *
   * @public
   */
  scopes?: string[] | undefined;

  /**
   * The URL the end user's browser is returned to once they have responded to the consent prompt. Must match one of the session-binding
   * URLs allowed on the provider.
   *
   * @public
   */
  sessionBindingUrl: string | undefined;

  /**
   * Resource indicators (RFC 8707) naming the APIs this token is for. Omit unless the authorization server requires them.
   *
   * @public
   */
  resources?: string[] | undefined;

  /**
   * Audience values (RFC 8693) naming the intended recipients of this token. Omit unless the authorization server requires them.
   *
   * @public
   */
  audiences?: string[] | undefined;

  /**
   * Extra parameters to include in the request to the authorization server, for vendor extensions. Added to the standard OAuth parameters;
   * they never override them.
   *
   * @public
   */
  customParameters?: Record<string, string> | undefined;

  /**
   * An opaque string of your own that is sent back to your session-binding URL unchanged. Use it to tie the response to the request you
   * issued, so your handler can reject a response it did not initiate.
   *
   * @public
   */
  customState?: string | undefined;
}

/**
 * @public
 */
export interface StartOAuthSessionResponse {
  /**
   * The URL to send the end user's browser to so they can grant consent. Present only when consent is required; absent when a token was
   * available and is returned instead.
   *
   * @public
   */
  authorizationUrl?: string | undefined;

  /**
   * Opaque handle to the pending consent session. Present only when interactive consent is required (absent when accessToken is returned).
   *
   * @public
   */
  sessionUri?: string | undefined;

  /**
   * Status of the session (IN_PROGRESS when consent is required).
   *
   * @public
   */
  sessionStatus?: SessionStatus | undefined;

  /**
   * Present only when a valid token already existed (no consent needed).
   *
   * @public
   */
  accessToken?: string | undefined;

  /**
   * Expiry of accessToken when returned.
   *
   * @public
   */
  expiresAt?: Date | undefined;
}
