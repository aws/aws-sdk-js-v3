// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const ConnectionState = {
  AVAILABLE: "available",
  DELETED: "deleted",
  DELETING: "deleting",
  DOWN: "down",
  FAILED: "failed",
  PENDING: "pending",
  REQUESTED: "requested",
  UPDATING: "updating",
} as const;
/**
 * @public
 */
export type ConnectionState = (typeof ConnectionState)[keyof typeof ConnectionState];

/**
 * @public
 * @enum
 */
export const AttachPointType = {
  DirectConnectGateway: "DirectConnectGateway",
} as const;
/**
 * @public
 */
export type AttachPointType = (typeof AttachPointType)[keyof typeof AttachPointType];

/**
 * @public
 * @enum
 */
export const RemoteAccountIdentifierType = {
  ACCOUNT: "account",
  EMAIL: "email",
} as const;
/**
 * @public
 */
export type RemoteAccountIdentifierType =
  (typeof RemoteAccountIdentifierType)[keyof typeof RemoteAccountIdentifierType];

/**
 * @public
 * @enum
 */
export const EnvironmentState = {
  AVAILABLE: "available",
  LIMITED: "limited",
  UNAVAILABLE: "unavailable",
} as const;
/**
 * @public
 */
export type EnvironmentState = (typeof EnvironmentState)[keyof typeof EnvironmentState];

/**
 * @public
 * @enum
 */
export const EstimatedInstallationTimeUnit = {
  BUSINESS_DAYS: "BUSINESS_DAYS",
  CALENDAR_DAYS: "CALENDAR_DAYS",
  WEEKS: "WEEKS",
} as const;
/**
 * @public
 */
export type EstimatedInstallationTimeUnit =
  (typeof EstimatedInstallationTimeUnit)[keyof typeof EstimatedInstallationTimeUnit];

/**
 * @public
 * @enum
 */
export const SearchStatus = {
  COMPLETE: "COMPLETE",
  FAILED: "FAILED",
  PARTIAL: "PARTIAL",
  PENDING: "PENDING",
} as const;
/**
 * @public
 */
export type SearchStatus = (typeof SearchStatus)[keyof typeof SearchStatus];
