// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const PrimaryEmailUpdateStatus = {
  ACCEPTED: "ACCEPTED",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  PENDING: "PENDING",
  PENDING_APPROVAL: "PENDING_APPROVAL",
} as const;
/**
 * @public
 */
export type PrimaryEmailUpdateStatus = (typeof PrimaryEmailUpdateStatus)[keyof typeof PrimaryEmailUpdateStatus];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  FIELD_VALIDATION_FAILED: "fieldValidationFailed",
  INVALID_REGION_OPT_TARGET: "invalidRegionOptTarget",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const AccountState = {
  ACTIVE: "ACTIVE",
  CLOSED: "CLOSED",
  PENDING_ACTIVATION: "PENDING_ACTIVATION",
  SUSPENDED: "SUSPENDED",
} as const;
/**
 * @public
 */
export type AccountState = (typeof AccountState)[keyof typeof AccountState];

/**
 * @public
 * @enum
 */
export const AlternateContactType = {
  BILLING: "BILLING",
  OPERATIONS: "OPERATIONS",
  SECURITY: "SECURITY",
} as const;
/**
 * @public
 */
export type AlternateContactType = (typeof AlternateContactType)[keyof typeof AlternateContactType];

/**
 * @public
 * @enum
 */
export const AwsAccountState = {
  ACTIVE: "ACTIVE",
  CLOSED: "CLOSED",
  PENDING_ACTIVATION: "PENDING_ACTIVATION",
  SUSPENDED: "SUSPENDED",
} as const;
/**
 * @public
 */
export type AwsAccountState = (typeof AwsAccountState)[keyof typeof AwsAccountState];

/**
 * @public
 * @enum
 */
export const PhoneNumberVerificationStatus = {
  NOT_SUPPORTED: "NOT_SUPPORTED",
  PENDING: "PENDING",
  UNVERIFIED: "UNVERIFIED",
  VERIFIED: "VERIFIED",
} as const;
/**
 * @public
 */
export type PhoneNumberVerificationStatus =
  (typeof PhoneNumberVerificationStatus)[keyof typeof PhoneNumberVerificationStatus];

/**
 * @public
 * @enum
 */
export const Operation = {
  DeleteMpaConfiguration: "DeleteMpaConfiguration",
  PutMpaConfiguration: "PutMpaConfiguration",
} as const;
/**
 * @public
 */
export type Operation = (typeof Operation)[keyof typeof Operation];

/**
 * @public
 * @enum
 */
export const ProtectedActionsVersion = {
  V1: "V1",
} as const;
/**
 * @public
 */
export type ProtectedActionsVersion = (typeof ProtectedActionsVersion)[keyof typeof ProtectedActionsVersion];

/**
 * @public
 * @enum
 */
export const RequestStatus = {
  APPROVED: "APPROVED",
  CANCELLED: "CANCELLED",
  FAILED: "FAILED",
  PENDING: "PENDING",
} as const;
/**
 * @public
 */
export type RequestStatus = (typeof RequestStatus)[keyof typeof RequestStatus];

/**
 * @public
 * @enum
 */
export const PrimaryEmailMpaSessionStatus = {
  APPROVED: "APPROVED",
  CANCELLED: "CANCELLED",
  FAILED: "FAILED",
  PENDING_APPROVAL: "PENDING_APPROVAL",
} as const;
/**
 * @public
 */
export type PrimaryEmailMpaSessionStatus =
  (typeof PrimaryEmailMpaSessionStatus)[keyof typeof PrimaryEmailMpaSessionStatus];

/**
 * @public
 * @enum
 */
export const RegionOptStatus = {
  DISABLED: "DISABLED",
  DISABLING: "DISABLING",
  ENABLED: "ENABLED",
  ENABLED_BY_DEFAULT: "ENABLED_BY_DEFAULT",
  ENABLING: "ENABLING",
} as const;
/**
 * @public
 */
export type RegionOptStatus = (typeof RegionOptStatus)[keyof typeof RegionOptStatus];
