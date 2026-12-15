// smithy-typescript generated code
import type { GrantType, SessionStatus } from "./enums";

/**
 * @public
 */
export interface CompleteOAuthSessionBindingRequest {
  /**
   * <p>The session handle from StartOAuthSession.</p>
   * @public
   */
  sessionUri: string | undefined;
}

/**
 * @public
 */
export interface CompleteOAuthSessionBindingResponse {
  /**
   * <p>Echoes the bound session handle.</p>
   * @public
   */
  sessionUri: string | undefined;
}

/**
 * @public
 */
export interface GetApiKeyRequest {
  /**
   * <p>Amazon Resource Name of the credential provider to obtain the key from. The provider must be an API key provider and must be READY.</p>
   * @public
   */
  credentialProviderArn: string | undefined;
}

/**
 * @public
 */
export interface GetApiKeyResponse {
  /**
   * <p>The API key. Present it to the third-party API however that API expects, commonly a header or query parameter.</p>
   * @public
   */
  apiKey: string | undefined;
}

/**
 * @public
 */
export interface GetOAuthTokenRequest {
  /**
   * <p>Amazon Resource Name of the credential provider to obtain the token from. The provider must be an OAuth provider and must be READY.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>How the token is obtained. Must be one of the grant types the provider allows; a grant the provider does not allow is rejected.</p>
   * @public
   */
  grantType: GrantType | undefined;

  /**
   * <p>The OAuth scopes to request from the authorization server.</p>
   * @public
   */
  scopes?: string[] | undefined;

  /**
   * <p>Resource indicators (RFC 8707) naming the APIs this token is for. Omit unless the authorization server requires them.</p>
   * @public
   */
  resources?: string[] | undefined;

  /**
   * <p>Audience values (RFC 8693) naming the intended recipients of this token. Omit unless the authorization server requires them.</p>
   * @public
   */
  audiences?: string[] | undefined;

  /**
   * <p>Extra parameters to include in the request to the authorization server, for vendor extensions. Added to the standard OAuth parameters; they never override them.</p>
   * @public
   */
  customParameters?: Record<string, string> | undefined;

  /**
   * <p>Request a new token from the authorization server even when the broker already holds a valid one for this provider. Defaults to false, which returns the held token when one is available.</p>
   * @public
   */
  forceAuthentication?: boolean | undefined;

  /**
   * <p>Return the token obtained for a consent session that a user has already completed. Supply the handle returned when the session was started.</p>
   * @public
   */
  sessionUri?: string | undefined;
}

/**
 * @public
 */
export interface GetOAuthTokenResponse {
  /**
   * <p>The access token. Present it to the third-party API as a bearer credential.</p>
   * @public
   */
  accessToken?: string | undefined;

  /**
   * <p>When the access token expires. Absent when the authorization server does not report an expiry, in which case the token's lifetime is whatever that server applies.</p>
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * <p>Status of the consent session named in the request, so a repeated call can tell whether the user has finished granting consent.</p>
   * @public
   */
  sessionStatus?: SessionStatus | undefined;
}

/**
 * @public
 */
export interface StartOAuthSessionRequest {
  /**
   * <p>Amazon Resource Name of the credential provider the user is granting consent for.</p>
   * @public
   */
  credentialProviderArn: string | undefined;

  /**
   * <p>The OAuth scopes to request from the authorization server.</p>
   * @public
   */
  scopes?: string[] | undefined;

  /**
   * <p>The URL the end user's browser is returned to once they have responded to the consent prompt. Must match one of the session-binding URLs allowed on the provider.</p>
   * @public
   */
  sessionBindingUrl: string | undefined;

  /**
   * <p>Resource indicators (RFC 8707) naming the APIs this token is for. Omit unless the authorization server requires them.</p>
   * @public
   */
  resources?: string[] | undefined;

  /**
   * <p>Audience values (RFC 8693) naming the intended recipients of this token. Omit unless the authorization server requires them.</p>
   * @public
   */
  audiences?: string[] | undefined;

  /**
   * <p>Extra parameters to include in the request to the authorization server, for vendor extensions. Added to the standard OAuth parameters; they never override them.</p>
   * @public
   */
  customParameters?: Record<string, string> | undefined;

  /**
   * <p>An opaque string of your own that is sent back to your session-binding URL unchanged. Use it to tie the response to the request you issued, so your handler can reject a response it did not initiate.</p>
   * @public
   */
  customState?: string | undefined;
}

/**
 * @public
 */
export interface StartOAuthSessionResponse {
  /**
   * <p>The URL to send the end user's browser to so they can grant consent. Present only when consent is required; absent when a token was available and is returned instead.</p>
   * @public
   */
  authorizationUrl?: string | undefined;

  /**
   * <p>Opaque handle to the pending consent session. Present only when interactive consent is required (absent when accessToken is returned).</p>
   * @public
   */
  sessionUri?: string | undefined;

  /**
   * <p>Status of the session (IN_PROGRESS when consent is required).</p>
   * @public
   */
  sessionStatus?: SessionStatus | undefined;

  /**
   * <p>Present only when a valid token already existed (no consent needed).</p>
   * @public
   */
  accessToken?: string | undefined;

  /**
   * <p>Expiry of accessToken when returned.</p>
   * @public
   */
  expiresAt?: Date | undefined;
}
