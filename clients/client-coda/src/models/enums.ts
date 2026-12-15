// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const DelegationAcknowledgment = {
  /**
   * The customer acknowledges that they have reviewed the delegation's description and IAM
   * roles, including the underlying policies, understand the access that the delegation's
   * capability grants provide in the linked accounts, and are responsible for all actions taken
   * under the delegation using that access.
   */
  POLICY_AND_SCOPE_REVIEWED: "POLICY_AND_SCOPE_REVIEWED",
} as const;
/**
 * @public
 */
export type DelegationAcknowledgment = (typeof DelegationAcknowledgment)[keyof typeof DelegationAcknowledgment];

/**
 * @public
 * @enum
 */
export const RenewalStatus = {
  /**
   * The service provider proposed a renewal, and the customer has not accepted or rejected it.
   * `ProposedExpiresAt` has the proposed expiration.
   */
  PENDING_RENEWAL: "PENDING_RENEWAL",
  /**
   * The customer rejected the renewal. The delegation keeps its `ExpiresAt`.
   */
  RENEWAL_REJECTED: "RENEWAL_REJECTED",
  /**
   * The delegation expired or was revoked while the renewal was pending.
   */
  RENEWAL_REQUEST_EXPIRED: "RENEWAL_REQUEST_EXPIRED",
  /**
   * The customer accepted the renewal. The delegation's `ExpiresAt` has the new expiration.
   */
  RENEWED: "RENEWED",
} as const;
/**
 * @public
 */
export type RenewalStatus = (typeof RenewalStatus)[keyof typeof RenewalStatus];

/**
 * @public
 * @enum
 */
export const DelegationStatus = {
  /**
   * The customer accepted the delegation, and IAM CODA creates its capability grants. The status
   * remains `ACCEPTED` throughout a renewal.
   */
  ACCEPTED: "ACCEPTED",
  /**
   * The service provider canceled the delegation before it was accepted.
   */
  CANCELLED: "CANCELLED",
  /**
   * The accepted delegation reached its `ExpiresAt`. Its grants become `INACTIVE`.
   */
  EXPIRED: "EXPIRED",
  /**
   * The customer rejected the delegation.
   */
  REJECTED: "REJECTED",
  /**
   * The delegation is offered, and the customer has not accepted or rejected it.
   */
  REQUESTED: "REQUESTED",
  /**
   * The customer did not accept or reject the delegation within 7 days.
   */
  REQUEST_EXPIRED: "REQUEST_EXPIRED",
  /**
   * The service provider or the customer revoked the delegation. Its grants become `REVOKED`.
   */
  REVOKED: "REVOKED",
  /**
   * The delegation's target account is suspended or closed. The delegation returns to `ACCEPTED`
   * when the account is reinstated.
   */
  SUSPENDED: "SUSPENDED",
} as const;
/**
 * @public
 */
export type DelegationStatus = (typeof DelegationStatus)[keyof typeof DelegationStatus];

/**
 * @public
 * @enum
 */
export const ResourceType = {
  /**
   * The resource is an access group.
   */
  ACCESS_GROUP: "ACCESS_GROUP",
  /**
   * The resource is a capability.
   */
  CAPABILITY: "CAPABILITY",
  /**
   * The resource is a capability grant.
   */
  CAPABILITY_GRANT: "CAPABILITY_GRANT",
  /**
   * The resource is the association of a capability grant with an access group. An
   * association has no ARN, so the error has no `ResourceId`.
   */
  CAPABILITY_GRANT_ASSOCIATION: "CAPABILITY_GRANT_ASSOCIATION",
  /**
   * The resource is a delegation.
   */
  DELEGATION: "DELEGATION",
  /**
   * The resource is a linked account.
   */
  LINKED_ACCOUNT: "LINKED_ACCOUNT",
  /**
   * The resource is a package.
   */
  PACKAGE: "PACKAGE",
} as const;
/**
 * @public
 */
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType];

/**
 * @public
 * @enum
 */
export const OwnerType = {
  /**
   * The resource is owned by AWS.
   */
  AWS_MANAGED: "AWS_MANAGED",
  /**
   * The resource is owned by a service provider.
   */
  SERVICE_PROVIDER: "SERVICE_PROVIDER",
} as const;
/**
 * @public
 */
export type OwnerType = (typeof OwnerType)[keyof typeof OwnerType];

/**
 * @public
 * @enum
 */
export const ParameterSource = {
  /**
   * The service provider supplies the value when it creates the delegation.
   */
  SERVICE_PROVIDER: "SERVICE_PROVIDER",
} as const;
/**
 * @public
 */
export type ParameterSource = (typeof ParameterSource)[keyof typeof ParameterSource];

/**
 * @public
 * @enum
 */
export const ParameterType = {
  /**
   * The value is `true` or `false`.
   */
  BOOLEAN: "BOOLEAN",
  /**
   * The value is a number.
   */
  NUMBER: "NUMBER",
  /**
   * The value is a string.
   */
  STRING: "STRING",
} as const;
/**
 * @public
 */
export type ParameterType = (typeof ParameterType)[keyof typeof ParameterType];

/**
 * @public
 * @enum
 */
export const CapabilityType = {
  /**
   * The capability provisions an IAM role in each linked account.
   */
  DELEGATION_AND_ACCESS: "DELEGATION_AND_ACCESS",
  /**
   * The capability provisions no IAM role, and no grant context is issued for its grants.
   */
  DELEGATION_ONLY: "DELEGATION_ONLY",
} as const;
/**
 * @public
 */
export type CapabilityType = (typeof CapabilityType)[keyof typeof CapabilityType];

/**
 * @public
 * @enum
 */
export const GrantStatus = {
  /**
   * The grant can be used. A grant context is issued only for an `ACTIVE` grant.
   */
  ACTIVE: "ACTIVE",
  /**
   * The grant could not be activated because the IAM roles of its delegation could not be
   * created or are not usable in the linked account.
   */
  FAILED: "FAILED",
  /**
   * The grant ended because its delegation expired or its account is no longer covered by the
   * delegation.
   */
  INACTIVE: "INACTIVE",
  /**
   * The grant ended because its delegation was revoked.
   */
  REVOKED: "REVOKED",
  /**
   * The grant cannot be used because its linked account, or its delegation's target account, is
   * suspended or closed. The grant leaves `SUSPENDED` when the account is reinstated.
   */
  SUSPENDED: "SUSPENDED",
} as const;
/**
 * @public
 */
export type GrantStatus = (typeof GrantStatus)[keyof typeof GrantStatus];

/**
 * @public
 * @enum
 */
export const GrantType = {
  /**
   * The grant has an IAM role in the linked account, which you access with a grant context.
   */
  DELEGATION_AND_ACCESS: "DELEGATION_AND_ACCESS",
  /**
   * The grant has no IAM role, and no grant context is issued for it.
   */
  DELEGATION_ONLY: "DELEGATION_ONLY",
} as const;
/**
 * @public
 */
export type GrantType = (typeof GrantType)[keyof typeof GrantType];

/**
 * @public
 * @enum
 */
export const FilterComparison = {
  /**
   * The attribute contains the value as a case-sensitive substring.
   */
  CONTAINS: "CONTAINS",
  /**
   * The attribute equals the value.
   */
  EQUALS: "EQUALS",
} as const;
/**
 * @public
 */
export type FilterComparison = (typeof FilterComparison)[keyof typeof FilterComparison];

/**
 * @public
 * @enum
 */
export const DelegationDirection = {
  /**
   * The listing contains delegations that target your account.
   */
  INCOMING: "INCOMING",
  /**
   * The listing contains delegations that you offered.
   */
  OUTGOING: "OUTGOING",
} as const;
/**
 * @public
 */
export type DelegationDirection = (typeof DelegationDirection)[keyof typeof DelegationDirection];
