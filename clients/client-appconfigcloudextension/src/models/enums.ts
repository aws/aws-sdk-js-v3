// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AccessDeniedReason = {
  /**
   * A service the Extension calls denied it access, such as an IAM policy that doesn't allow the call, or
   * credentials the service doesn't accept. The message gives the service's error.
   */
  ACCESS_DENIED_BY_REMOTE: "ACCESS_DENIED_BY_REMOTE",
  /**
   * The request is signed with an IAM credential rather than the access key id issued for the profile.
   */
  IAM_CREDENTIAL_USED: "IAM_CREDENTIAL_USED",
  /**
   * The request isn't signed.
   */
  MISSING_AUTHENTICATION: "MISSING_AUTHENTICATION",
  /**
   * The request's signing time is too far from the clock of AWS Cloud Extensions.
   */
  SIGNATURE_EXPIRED: "SIGNATURE_EXPIRED",
  /**
   * The request's signature doesn't match the one AWS Cloud Extensions calculated, or the Authorization header
   * can't be read.
   */
  SIGNATURE_MISMATCH: "SIGNATURE_MISMATCH",
  /**
   * The request is signed with an access key id the Extension doesn't accept.
   */
  UNKNOWN_ACCESS_KEY: "UNKNOWN_ACCESS_KEY",
} as const;
/**
 * @public
 */
export type AccessDeniedReason = (typeof AccessDeniedReason)[keyof typeof AccessDeniedReason];

/**
 * @public
 * @enum
 */
export const BadGatewayReason = {
  /**
   * The Extension failed while handling the call.
   */
  EXTENSION_CRASHED: "EXTENSION_CRASHED",
  /**
   * The Extension's initialize failed, which is often a setting the Extension can't use.
   */
  EXTENSION_INITIALIZE_FAILED: "EXTENSION_INITIALIZE_FAILED",
  /**
   * The Extension returned an error the operation doesn't declare, or output that doesn't fit the model.
   */
  EXTENSION_INVALID_RESPONSE: "EXTENSION_INVALID_RESPONSE",
  /**
   * The Extension failed to load for another reason. That version isn't retried.
   */
  EXTENSION_LOAD_FAILED: "EXTENSION_LOAD_FAILED",
  /**
   * The Extension's code can't be run: it doesn't compile, or it was built in a mode AWS Cloud Extensions
   * doesn't support.
   */
  EXTENSION_UNREADABLE: "EXTENSION_UNREADABLE",
  /**
   * The credentials of AWS Cloud Extensions aren't allowed to retrieve its profile.
   */
  PROFILE_ACCESS_DENIED: "PROFILE_ACCESS_DENIED",
  /**
   * The AWS Cloud Extensions profile doesn't exist, or the account has no default profile.
   */
  PROFILE_NOT_FOUND: "PROFILE_NOT_FOUND",
  /**
   * Retrieving the profile failed for another reason, such as the network.
   */
  PROFILE_RETRIEVAL_FAILED: "PROFILE_RETRIEVAL_FAILED",
  /**
   * Retrieving the profile was throttled. If it persists, request a higher limit.
   */
  PROFILE_RETRIEVAL_THROTTLED: "PROFILE_RETRIEVAL_THROTTLED",
  /**
   * The profile that was retrieved can't be read.
   */
  PROFILE_UNREADABLE: "PROFILE_UNREADABLE",
  /**
   * The Extension couldn't reach a service it calls, for example because of DNS, a refused connection, or
   * TLS. The Extension doesn't raise it today; such failures are an InternalServerException.
   */
  REMOTE_UNREACHABLE: "REMOTE_UNREACHABLE",
} as const;
/**
 * @public
 */
export type BadGatewayReason = (typeof BadGatewayReason)[keyof typeof BadGatewayReason];

/**
 * @public
 * @enum
 */
export const ServiceUnavailableReason = {
  /**
   * The Extension exited before the call finished.
   */
  EXTENSION_EXITED: "EXTENSION_EXITED",
  /**
   * The profile lists the Extension, and it is still loading.
   */
  EXTENSION_LOADING: "EXTENSION_LOADING",
  /**
   * A new version or new settings of the Extension replaced the ones running the call before it finished.
   */
  EXTENSION_RELOADED: "EXTENSION_RELOADED",
  /**
   * The Extension was removed from the profile before the call finished.
   */
  EXTENSION_REMOVED: "EXTENSION_REMOVED",
  /**
   * The first retrieval of the AWS Cloud Extensions profile hasn't finished.
   */
  PROFILE_LOADING: "PROFILE_LOADING",
  /**
   * AWS Cloud Extensions is shutting down.
   */
  RUNTIME_SHUTTING_DOWN: "RUNTIME_SHUTTING_DOWN",
  /**
   * AWS Cloud Extensions can't read the Extension's secret key, so it can't check the caller's signature.
   */
  SECRET_KEY_UNAVAILABLE: "SECRET_KEY_UNAVAILABLE",
} as const;
/**
 * @public
 */
export type ServiceUnavailableReason = (typeof ServiceUnavailableReason)[keyof typeof ServiceUnavailableReason];

/**
 * @public
 * @enum
 */
export const ThrottlingReason = {
  /**
   * A service the Extension calls throttled it.
   */
  THROTTLED_BY_REMOTE: "THROTTLED_BY_REMOTE",
  /**
   * The Extension has as many calls in progress as AWS Cloud Extensions admits on this host.
   */
  THROTTLED_BY_RUNTIME: "THROTTLED_BY_RUNTIME",
} as const;
/**
 * @public
 */
export type ThrottlingReason = (typeof ThrottlingReason)[keyof typeof ThrottlingReason];

/**
 * @public
 * @enum
 */
export const UpgradeRequiredReason = {
  /**
   * The Extension's profile entry uses an authentication only a newer version of AWS Cloud Extensions can
   * check.
   */
  AUTHENTICATION_REQUIRES_RUNTIME_UPGRADE: "AUTHENTICATION_REQUIRES_RUNTIME_UPGRADE",
  /**
   * The Extension needs a host function or module only a newer version of AWS Cloud Extensions provides.
   */
  EXTENSION_REQUIRES_RUNTIME_UPGRADE: "EXTENSION_REQUIRES_RUNTIME_UPGRADE",
} as const;
/**
 * @public
 */
export type UpgradeRequiredReason = (typeof UpgradeRequiredReason)[keyof typeof UpgradeRequiredReason];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  /**
   * The request body is not valid JSON or doesn't have the shape of the operation's input.
   */
  CANNOT_PARSE: "CANNOT_PARSE",
  /**
   * One or more members failed validation, or the request was refused for a reason in errors, such
   * as a semanticError problem of RESOURCE_NOT_FOUND, FLAG_NOT_FOUND or FLAG_UNREADABLE.
   */
  FIELD_VALIDATION_FAILED: "FIELD_VALIDATION_FAILED",
  /**
   * No operation matches the request.
   */
  UNKNOWN_OPERATION: "UNKNOWN_OPERATION",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];
