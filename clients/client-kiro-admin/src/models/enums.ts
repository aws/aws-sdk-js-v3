// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AssignmentCategory = {
  /**
   * A user or group in your account's credit pool.
   */
  CREDIT_POOL: "CREDIT_POOL",
  /**
   * A user or group subscribed to a Kiro tier.
   */
  SUBSCRIPTION: "SUBSCRIPTION",
} as const;
/**
 * @public
 */
export type AssignmentCategory = (typeof AssignmentCategory)[keyof typeof AssignmentCategory];

/**
 * @public
 * @enum
 */
export const AssignmentType = {
  /**
   * Subscribes a user or group, or adds them to the credit pool.
   */
  ASSIGN_PRINCIPAL: "ASSIGN_PRINCIPAL",
  /**
   * Creates the credit pool. Use with `subscriptionType` set to `CREDIT_POOL`, and don't specify a user or group.
   */
  CREATE_POOL: "CREATE_POOL",
} as const;
/**
 * @public
 */
export type AssignmentType = (typeof AssignmentType)[keyof typeof AssignmentType];

/**
 * @public
 * @enum
 */
export const PrincipalType = {
  /**
   * The principal is a group in the identity source of the Kiro profile.
   */
  GROUP: "GROUP",
  /**
   * The principal is a user in the identity source of the Kiro profile.
   */
  USER: "USER",
} as const;
/**
 * @public
 */
export type PrincipalType = (typeof PrincipalType)[keyof typeof PrincipalType];

/**
 * @public
 * @enum
 */
export const SubscriptionType = {
  /**
   * Membership in your account's credit pool, instead of an individual subscription.
   */
  CREDIT_POOL: "CREDIT_POOL",
  /**
   * The Kiro Power subscription tier.
   */
  KIRO_POWER: "KIRO_POWER",
  /**
   * The Kiro Pro subscription tier.
   */
  KIRO_PRO: "KIRO_PRO",
  /**
   * The Kiro Pro Max subscription tier.
   */
  KIRO_PRO_MAX: "KIRO_PRO_MAX",
  /**
   * The Kiro Pro+ subscription tier.
   */
  KIRO_PRO_PLUS: "KIRO_PRO_PLUS",
} as const;
/**
 * @public
 */
export type SubscriptionType = (typeof SubscriptionType)[keyof typeof SubscriptionType];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  /**
   * The request would exceed a quota, such as the IAM Identity Center quota on application assignments.
   */
  EXCEEDED_RESOURCE_LIMIT: "ExceededResourceLimit",
  /**
   * A field in the request isn't valid.
   */
  FIELD_VALIDATION_FAILED: "FieldValidationFailed",
  /**
   * Another validation error. For details, see the error message.
   */
  OTHER: "Other",
  /**
   * The requested operation doesn't exist.
   */
  UNKNOWN_OPERATION: "UnknownOperation",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const DeletionMode = {
  /**
   * Access and billing both end at the end of the billing period.
   */
  END_OF_PERIOD: "END_OF_PERIOD",
  /**
   * Access ends now, and billing continues to the end of the billing period.
   */
  IMMEDIATE: "IMMEDIATE",
} as const;
/**
 * @public
 */
export type DeletionMode = (typeof DeletionMode)[keyof typeof DeletionMode];

/**
 * @public
 * @enum
 */
export const DeletionScope = {
  /**
   * Deletes the assignment for the specified user or group.
   */
  PRINCIPAL: "PRINCIPAL",
  /**
   * Removes the IAM Identity Center application assignments of users and groups in the profile that no longer have a Kiro subscription.
   * Don't specify a user or group.
   */
  RECONCILE_STALE: "RECONCILE_STALE",
} as const;
/**
 * @public
 */
export type DeletionScope = (typeof DeletionScope)[keyof typeof DeletionScope];

/**
 * @public
 * @enum
 */
export const BatchDescribeErrorCode = {
  /**
   * The user or group couldn't be described this time. Retry the request for this ID.
   */
  INTERNAL_FAILURE: "INTERNAL_FAILURE",
  /**
   * The external identity provider has no user or group with this ID. Retrying won't help.
   */
  NOT_FOUND: "NOT_FOUND",
} as const;
/**
 * @public
 */
export type BatchDescribeErrorCode = (typeof BatchDescribeErrorCode)[keyof typeof BatchDescribeErrorCode];

/**
 * @public
 * @enum
 */
export const SubscriptionStartType = {
  /**
   * An administrator subscribes users and groups with CreateAssignment.
   */
  ADMIN: "ADMIN",
  /**
   * Users are subscribed the first time they sign in.
   */
  JUST_IN_TIME: "JUST_IN_TIME",
} as const;
/**
 * @public
 */
export type SubscriptionStartType = (typeof SubscriptionStartType)[keyof typeof SubscriptionStartType];

/**
 * @public
 * @enum
 */
export const RecommendationsWithReferencesPreference = {
  /**
   * Return code suggestions that match public code, with a reference to the code.
   */
  ALLOW: "ALLOW",
  /**
   * Don't return code suggestions that match public code.
   */
  BLOCK: "BLOCK",
} as const;
/**
 * @public
 */
export type RecommendationsWithReferencesPreference =
  (typeof RecommendationsWithReferencesPreference)[keyof typeof RecommendationsWithReferencesPreference];

/**
 * @public
 * @enum
 */
export const CreditPurchaseStatus = {
  /**
   * The purchased credits are available to the pool.
   */
  ACTIVE: "ACTIVE",
  /**
   * The purchase was cancelled.
   */
  CANCELLED: "CANCELLED",
} as const;
/**
 * @public
 */
export type CreditPurchaseStatus = (typeof CreditPurchaseStatus)[keyof typeof CreditPurchaseStatus];

/**
 * @public
 * @enum
 */
export const CreditPurchaseSource = {
  /**
   * An administrator bought the credits.
   */
  MANUAL: "MANUAL",
} as const;
/**
 * @public
 */
export type CreditPurchaseSource = (typeof CreditPurchaseSource)[keyof typeof CreditPurchaseSource];

/**
 * @public
 * @enum
 */
export const ResourceType = {
  /**
   * Kiro credits.
   */
  CREDIT: "CREDIT",
} as const;
/**
 * @public
 */
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType];

/**
 * @public
 * @enum
 */
export const UsageLimitScope = {
  /**
   * The users in a group.
   */
  GROUP: "GROUP",
  /**
   * The whole credit pool.
   */
  POOL: "POOL",
  /**
   * A single user, identified by the user ID in `scopeId`.
   */
  USER: "USER",
} as const;
/**
 * @public
 */
export type UsageLimitScope = (typeof UsageLimitScope)[keyof typeof UsageLimitScope];

/**
 * @public
 * @enum
 */
export const PaymentModel = {
  /**
   * Usage is billed at the end of the billing cycle.
   */
  POSTPAID: "POSTPAID",
  /**
   * Seats and credits are bought in advance.
   */
  PREPAID: "PREPAID",
} as const;
/**
 * @public
 */
export type PaymentModel = (typeof PaymentModel)[keyof typeof PaymentModel];

/**
 * @public
 * @enum
 */
export const ProfileStatus = {
  /**
   * The profile is ready to use.
   */
  ACTIVE: "ACTIVE",
  /**
   * The profile couldn't be created.
   */
  CREATE_FAILED: "CREATE_FAILED",
  /**
   * The profile is being created.
   */
  CREATING: "CREATING",
  /**
   * The profile couldn't be deleted.
   */
  DELETE_FAILED: "DELETE_FAILED",
  /**
   * The profile is being deleted.
   */
  DELETING: "DELETING",
  /**
   * The profile couldn't be updated.
   */
  UPDATE_FAILED: "UPDATE_FAILED",
  /**
   * The profile is being updated.
   */
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type ProfileStatus = (typeof ProfileStatus)[keyof typeof ProfileStatus];
