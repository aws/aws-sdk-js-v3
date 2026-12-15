// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AccessDeniedReason = {
  /**
   * The external IdP failed client authentication — unknown client, bad secret,
   * or unsupported auth method (RFC 6749 §5.2 `invalid_client`).
   */
  EXTERNAL_IDP_INVALID_CLIENT: "EXTERNAL_IDP_INVALID_CLIENT",
  /**
   * The external IdP rejected the provided grant as invalid, expired, or revoked
   * (RFC 6749 §5.2 `invalid_grant`).
   */
  EXTERNAL_IDP_INVALID_GRANT: "EXTERNAL_IDP_INVALID_GRANT",
  /**
   * The external IdP rejected the request as malformed or invalid
   * (RFC 6749 §5.2 `invalid_request`).
   */
  EXTERNAL_IDP_INVALID_REQUEST: "EXTERNAL_IDP_INVALID_REQUEST",
  /**
   * The external IdP rejected the requested scope as invalid, unknown, or exceeding
   * what was granted (RFC 6749 §5.2 `invalid_scope`).
   */
  EXTERNAL_IDP_INVALID_SCOPE: "EXTERNAL_IDP_INVALID_SCOPE",
  /**
   * The external IdP rejected the requested resource or audience
   * (RFC 8707 `invalid_target`).
   */
  EXTERNAL_IDP_INVALID_TARGET: "EXTERNAL_IDP_INVALID_TARGET",
  /**
   * The external IdP rejected the token request for another configuration-related reason
   * not covered by a more specific code. See logs for the upstream error detail.
   */
  EXTERNAL_IDP_REQUEST_DENIED: "EXTERNAL_IDP_REQUEST_DENIED",
  /**
   * The external IdP determined the authenticated client is not authorized to use this
   * grant type (RFC 6749 §5.2 `unauthorized_client`).
   */
  EXTERNAL_IDP_UNAUTHORIZED_CLIENT: "EXTERNAL_IDP_UNAUTHORIZED_CLIENT",
  /**
   * The external IdP does not support the requested grant type
   * (RFC 6749 §5.2 `unsupported_grant_type`).
   */
  EXTERNAL_IDP_UNSUPPORTED_GRANT_TYPE: "EXTERNAL_IDP_UNSUPPORTED_GRANT_TYPE",
  /**
   * The service was denied access to the IAM Identity Center instance or application the
   * request needed.
   */
  IDENTITY_CENTER_ACCESS_DENIED: "IDENTITY_CENTER_ACCESS_DENIED",
  /**
   * The required IAM Identity Center application grant is not configured.
   */
  IDENTITY_CENTER_GRANT_MISSING: "IDENTITY_CENTER_GRANT_MISSING",
  /**
   * The IAM Identity Center token associated with the request's session is not authorized to
   * perform this operation.
   */
  IDENTITY_CENTER_SESSION_ACCESS_DENIED: "IDENTITY_CENTER_SESSION_ACCESS_DENIED",
  /**
   * The IAM Identity Center session has expired. Re-authenticate.
   */
  IDENTITY_CENTER_SESSION_EXPIRED: "IDENTITY_CENTER_SESSION_EXPIRED",
  /**
   * Caller does not have permission to use the customer-managed KMS key
   * (key policy missing required grants such as kms:Encrypt, kms:Decrypt, kms:ReEncrypt*).
   */
  KMS_KEY_ACCESS_DENIED: "KMS_KEY_ACCESS_DENIED",
  /**
   * The service was denied access to a Secrets Manager secret you own. Check the secret's
   * resource policy and, if it is encrypted with a customer-managed key, that key's policy.
   */
  SECRET_ACCESS_DENIED: "SECRET_ACCESS_DENIED",
  /**
   * The identity that completed the session-binding call is not the identity that started the
   * consent flow. The same identity must do both.
   */
  SESSION_BINDING_IDENTITY_MISMATCH: "SESSION_BINDING_IDENTITY_MISMATCH",
  /**
   * No stored user token is available to exchange for the requested target. The end user must
   * complete the consent flow for this provider before a token can be issued on their behalf.
   */
  SUBJECT_TOKEN_MISSING: "SUBJECT_TOKEN_MISSING",
} as const;
/**
 * @public
 */
export type AccessDeniedReason = (typeof AccessDeniedReason)[keyof typeof AccessDeniedReason];

/**
 * @public
 * @enum
 */
export const ActorTokenContent = {
  M2M: "M2M",
  NONE: "NONE",
} as const;
/**
 * @public
 */
export type ActorTokenContent = (typeof ActorTokenContent)[keyof typeof ActorTokenContent];

/**
 * @public
 * @enum
 */
export const GrantType = {
  /**
   * The end user grants consent in a browser and the resulting authorization code is redeemed
   * for a token (RFC 6749 section 4.1). The token represents that user.
   */
  AUTHORIZATION_CODE: "AUTHORIZATION_CODE",
  /**
   * The client authenticates as itself and receives a token representing the application
   * rather than a user (RFC 6749 section 4.4). No user is involved.
   */
  CLIENT_CREDENTIALS: "CLIENT_CREDENTIALS",
  /**
   * A signed JWT is presented as the authorization grant (RFC 7523), so no client secret is
   * sent on the token request.
   */
  JWT_AUTHORIZATION_GRANT: "JWT_AUTHORIZATION_GRANT",
  /**
   * An existing token is exchanged for a token scoped to a different audience, preserving the
   * identity it represents (RFC 8693). Used to act on behalf of a caller downstream.
   */
  TOKEN_EXCHANGE: "TOKEN_EXCHANGE",
} as const;
/**
 * @public
 */
export type GrantType = (typeof GrantType)[keyof typeof GrantType];

/**
 * @public
 * @enum
 */
export const SecretSource = {
  EXTERNAL: "EXTERNAL",
  MANAGED: "MANAGED",
} as const;
/**
 * @public
 */
export type SecretSource = (typeof SecretSource)[keyof typeof SecretSource];

/**
 * @public
 * @enum
 */
export const ClientAuthenticationMethod = {
  CLIENT_SECRET_BASIC: "CLIENT_SECRET_BASIC",
  CLIENT_SECRET_POST: "CLIENT_SECRET_POST",
  NONE: "NONE",
} as const;
/**
 * @public
 */
export type ClientAuthenticationMethod = (typeof ClientAuthenticationMethod)[keyof typeof ClientAuthenticationMethod];

/**
 * @public
 * @enum
 */
export const ClientSecretSource = {
  EXTERNAL: "EXTERNAL",
  MANAGED: "MANAGED",
} as const;
/**
 * @public
 */
export type ClientSecretSource = (typeof ClientSecretSource)[keyof typeof ClientSecretSource];

/**
 * @public
 * @enum
 */
export const ConflictExceptionReason = {
  /**
   * Another request modified the resource at the same time. Read the resource again and retry.
   */
  CONCURRENT_MODIFICATION: "CONCURRENT_MODIFICATION",
  /**
   * The resource's stored credentials are being re-encrypted under a different key. The
   * operation conflicts with that transition and can be retried once it completes.
   */
  KEY_TRANSITION_IN_PROGRESS: "KEY_TRANSITION_IN_PROGRESS",
  /**
   * A resource with the requested name already exists in the same scope. Choose a different
   * name.
   */
  RESOURCE_ALREADY_EXISTS: "RESOURCE_ALREADY_EXISTS",
  /**
   * The resource's current status does not permit this operation. Wait until it reaches a
   * settled state and retry.
   */
  RESOURCE_STATE_CONFLICT: "RESOURCE_STATE_CONFLICT",
  /**
   * The user consent session is already bound, has expired, or is not waiting to be bound,
   * so it cannot be bound again. Start a new consent session.
   */
  SESSION_STATE_CONFLICT: "SESSION_STATE_CONFLICT",
} as const;
/**
 * @public
 */
export type ConflictExceptionReason = (typeof ConflictExceptionReason)[keyof typeof ConflictExceptionReason];

/**
 * @public
 * @enum
 */
export const Status = {
  /**
   * The resource is being created and is not yet usable. It becomes `READY` when creation
   * finishes, or `FAILED` if it does not.
   */
  CREATING: "CREATING",
  /**
   * The resource is being deleted and can no longer be used. Terminal from the caller's
   * perspective: the resource disappears when deletion finishes, and subsequent reads return
   * a resource-not-found error.
   */
  DELETING: "DELETING",
  /**
   * The resource could not be created or updated. Check `statusReason` for the cause. The
   * resource is not usable in this state; delete it and create it again once the cause is
   * addressed.
   */
  FAILED: "FAILED",
  /**
   * The resource is fully provisioned and usable.
   */
  READY: "READY",
  /**
   * An update is being applied. The resource remains usable with its previous configuration
   * until the update completes.
   */
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type Status = (typeof Status)[keyof typeof Status];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  /**
   * The external identity provider that the caller configured did not return a usable response
   * to the token or discovery request — for example its endpoint could not be reached, or it
   * answered with something other than the expected token or metadata. This is a problem with the
   * caller's IdP configuration or that external dependency, surfaced as a client-side validation
   * error — it is not a failure or unavailability of this service. Verify the configured IdP
   * endpoint is correct and responding as expected.
   */
  EXTERNAL_IDP_UNAVAILABLE: "EXTERNAL_IDP_UNAVAILABLE",
  /**
   * Two fields were supplied that are mutually exclusive, or a field that requires exactly one
   * of several alternatives received none or more than one — for example how the secret is
   * supplied, how endpoints are discovered, or how the requester is identified for an
   * on-behalf-of exchange.
   */
  FIELD_COMBINATION_INVALID: "FIELD_COMBINATION_INVALID",
  /**
   * The provider's `allowedGrantTypes` does not include `AUTHORIZATION_CODE`, so it cannot
   * start a user consent flow. Update the provider to allow that grant type.
   */
  GRANT_TYPE_NOT_ALLOWED: "GRANT_TYPE_NOT_ALLOWED",
  /**
   * The same idempotency token was reused with different request parameters. Use a new token,
   * or resend the original request unchanged.
   */
  IDEMPOTENT_PARAMETER_MISMATCH: "IDEMPOTENT_PARAMETER_MISMATCH",
  /**
   * The update tried to change a field that is fixed once the resource is created, such as its
   * vendor or its provider type.
   */
  IMMUTABLE_FIELD_CHANGE: "IMMUTABLE_FIELD_CHANGE",
  /**
   * The OAuth discovery document is missing, unparseable, or lacks required fields
   * (e.g. token_endpoint). Fix the discovery URL or the IdP's .well-known document.
   */
  INVALID_DISCOVERY_METADATA: "INVALID_DISCOVERY_METADATA",
  /**
   * A single field's value violates a format/length/pattern rule.
   */
  INVALID_FIELD_VALUE: "INVALID_FIELD_VALUE",
  /**
   * The referenced IAM Identity Center instance does not exist or is not accessible.
   */
  INVALID_IDENTITY_CENTER_INSTANCE_REFERENCE: "INVALID_IDENTITY_CENTER_INSTANCE_REFERENCE",
  /**
   * The external IdP returned an HTTP 200 token response that violates RFC 6749 §5.1 —
   * the body is unparseable or is missing the required access_token.
   */
  INVALID_IDP_RESPONSE: "INVALID_IDP_RESPONSE",
  /**
   * The referenced AWS Secrets Manager secret could not be found or read, the JSON key named
   * in the reference is absent from the secret, or the secret's value is not valid JSON.
   */
  INVALID_SECRET_REFERENCE: "INVALID_SECRET_REFERENCE",
  /**
   * The customer-managed KMS key is disabled.
   */
  KMS_KEY_DISABLED: "KMS_KEY_DISABLED",
  /**
   * The customer-managed KMS key is in an invalid state (e.g. pending deletion or pending import).
   */
  KMS_KEY_INVALID_STATE: "KMS_KEY_INVALID_STATE",
  /**
   * The customer-managed KMS key usage is not compatible (must support ENCRYPT_DECRYPT).
   */
  KMS_KEY_INVALID_USAGE: "KMS_KEY_INVALID_USAGE",
  /**
   * The customer-managed KMS key ARN is malformed or does not exist.
   */
  KMS_KEY_NOT_FOUND: "KMS_KEY_NOT_FOUND",
  /**
   * A required or conditionally-required field is absent.
   */
  MISSING_REQUIRED_FIELD: "MISSING_REQUIRED_FIELD",
  /**
   * The supplied `sessionBindingUrl` is not one of the provider's
   * `allowedSessionBindingUrls`. Add the URL to the provider, or use one that is
   * already allowed.
   */
  SESSION_BINDING_URL_NOT_ALLOWED: "SESSION_BINDING_URL_NOT_ALLOWED",
  /**
   * Every field is individually valid, but the service does not support this combination — for
   * example a capability the chosen vendor does not offer, or a feature not yet available in
   * this Region.
   */
  UNSUPPORTED_CONFIGURATION: "UNSUPPORTED_CONFIGURATION",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const EncryptionSource = {
  INHERITED: "INHERITED",
  PROVIDER_OVERRIDE: "PROVIDER_OVERRIDE",
} as const;
/**
 * @public
 */
export type EncryptionSource = (typeof EncryptionSource)[keyof typeof EncryptionSource];

/**
 * @public
 * @enum
 */
export const ProviderType = {
  /**
   * The provider presents a static API key, supplied at creation or referenced in a secret you
   * own.
   */
  API_KEY: "API_KEY",
  /**
   * The provider obtains OAuth 2.0 access tokens from an authorization server, using client
   * credentials and endpoints you configure.
   */
  OAUTH: "OAUTH",
} as const;
/**
 * @public
 */
export type ProviderType = (typeof ProviderType)[keyof typeof ProviderType];

/**
 * @public
 * @enum
 */
export const ProviderStatus = {
  /**
   * The provider is being created and cannot yet issue credentials. It becomes `READY` when
   * creation finishes, or `FAILED` if it does not.
   */
  CREATING: "CREATING",
  /**
   * The provider is being deleted and can no longer issue credentials. Terminal from the
   * caller's perspective: the provider disappears when deletion finishes, and subsequent reads
   * return a resource-not-found error.
   */
  DELETING: "DELETING",
  /**
   * The provider could not be created or updated and cannot issue credentials. Check
   * `statusReason` for the cause; delete the provider and create it again once the cause is
   * addressed.
   */
  FAILED: "FAILED",
  /**
   * The provider is fully configured and can issue credentials.
   */
  READY: "READY",
  /**
   * An update is being applied. The provider keeps issuing credentials using its previous
   * configuration until the update completes.
   */
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type ProviderStatus = (typeof ProviderStatus)[keyof typeof ProviderStatus];
