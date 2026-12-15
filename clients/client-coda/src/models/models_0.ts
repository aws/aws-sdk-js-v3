// smithy-typescript generated code
import type {
  CapabilityType,
  DelegationAcknowledgment,
  DelegationDirection,
  DelegationStatus,
  FilterComparison,
  GrantStatus,
  GrantType,
  OwnerType,
  ParameterSource,
  ParameterType,
  RenewalStatus,
} from "./enums";

/**
 * A value supplied for a capability parameter.
 *
 * @public
 */
export interface ParameterValue {
  /**
   * The name of the parameter, which must match one of the capability's parameter definitions.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The value of the parameter, which must match the parameter's declared type.
   *
   * @public
   */
  Value: string | undefined;
}

/**
 * Per-capability inputs for one capability in a delegation: parameter values and an IAM role name. On AcceptDelegation, an entry must set
 * a member other than `CapabilityArn`. On CreateDelegation, an entry that sets no other member has no effect.
 *
 * @public
 */
export interface DelegationCapabilityParameter {
  /**
   * The ARN of the capability that the entry applies to.
   *
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * Values for the capability's parameters, each naming one of its parameter definitions. You can set this member only on CreateDelegation,
   * and the values cannot be changed after creation.
   *
   * @public
   */
  Parameters?: ParameterValue[] | undefined;

  /**
   * The name of the IAM role to provision in linked accounts for the capability. On CreateDelegation, the name replaces the capability's
   * `DefaultRoleName`. On AcceptDelegation, it replaces the name set on CreateDelegation.
   *
   * @public
   */
  RoleName?: string | undefined;
}

/**
 * @public
 */
export interface AcceptDelegationInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the delegation to accept.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The acknowledgments that you make when accepting the delegation. The list must contain `POLICY_AND_SCOPE_REVIEWED`; otherwise, the
   * request fails. By providing this value, you confirm that you have reviewed the request description and the underlying policies, and
   * that you understand the scope of access being granted. You understand that you are responsible for all actions taken by the delegated
   * party using credentials issued under this delegation.
   *
   * @public
   */
  Acknowledgments: DelegationAcknowledgment[] | undefined;

  /**
   * Per-capability inputs, keyed by capability ARN. You can set only `RoleName`, which replaces the role name set on CreateDelegation.
   * `RoleName` is required for a capability that provisions an IAM role and has no role name set, and is not allowed for a capability that
   * provisions no IAM role. If an entry sets `Parameters` or sets neither member, the request fails.
   *
   * @public
   */
  CapabilityParameters?: DelegationCapabilityParameter[] | undefined;
}

/**
 * An entire customer organization in Organizations, identified by its management account. The delegation covers every account in the
 * organization, including the organization's management account. Accounts that join the organization later are covered, and accounts that
 * leave it are no longer covered. IAM CODA does not create capability grants for accounts that are suspended or closed.
 *
 * @public
 */
export interface OrganizationTarget {
  /**
   * The account ID of the organization's management account. The delegation can be accepted only from this account.
   *
   * @public
   */
  ManagementAccountId: string | undefined;
}

/**
 * Specific organizational units (OUs) within a customer organization in Organizations. The delegation covers every account in the
 * specified OUs and in any OUs nested beneath them. The organization's management account is not covered, even if it belongs to one of
 * those OUs. Accounts that later move into or out of those OUs gain or lose coverage. IAM CODA does not create capability grants for
 * accounts that are suspended or closed.
 *
 * @public
 */
export interface OrganizationalUnitsTarget {
  /**
   * The account ID of the organization's management account. The delegation can be accepted only from this account.
   *
   * @public
   */
  ManagementAccountId: string | undefined;

  /**
   * The IDs of the organizational units (OUs) that the delegation targets. Specify at least one, each only once. Every OU must belong to
   * the organization whose management account is `ManagementAccountId`; otherwise, the delegation cannot be accepted.
   *
   * @public
   */
  OrganizationalUnitIds: string[] | undefined;
}

/**
 * The customer target of a delegation: a single account, an entire organization in Organizations, or specific organizational units (OUs)
 * within an organization.
 *
 * @public
 */
export type DelegationTarget =
  | DelegationTarget.AccountMember
  | DelegationTarget.OrganizationMember
  | DelegationTarget.OrganizationalUnitsMember
  | DelegationTarget.$UnknownMember;

/**
 * @public
 */
export namespace DelegationTarget {
  /**
   * A single customer account.
   *
   * @public
   */
  export interface AccountMember {
    Account: string;
    Organization?: never;
    OrganizationalUnits?: never;
    $unknown?: never;
  }

  /**
   * An entire customer organization.
   *
   * @public
   */
  export interface OrganizationMember {
    Account?: never;
    Organization: OrganizationTarget;
    OrganizationalUnits?: never;
    $unknown?: never;
  }

  /**
   * Specific organizational units (OUs) within a customer organization.
   *
   * @public
   */
  export interface OrganizationalUnitsMember {
    Account?: never;
    Organization?: never;
    OrganizationalUnits: OrganizationalUnitsTarget;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Account?: never;
    Organization?: never;
    OrganizationalUnits?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Account: (value: string) => T;
    Organization: (value: OrganizationTarget) => T;
    OrganizationalUnits: (value: OrganizationalUnitsTarget) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A delegation as returned by the operations that accept, reject, or revoke it, and by the operations that accept or reject its renewal.
 * For full detail, call GetDelegation.
 *
 * @public
 */
export interface DelegationTransition {
  /**
   * The ARN of the delegation.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The ARN of the delegated package.
   *
   * @public
   */
  PackageArn: string | undefined;

  /**
   * The account that the delegation is offered to and that accepts it: the target account, or the organization's management account for an
   * organization or organizational unit (OU) target. An OU target does not cover this account. For the full scope, see the delegation's
   * `Target`.
   *
   * @public
   */
  TargetAccountId: string | undefined;

  /**
   * The status of the delegation.
   *
   * @public
   */
  Status: DelegationStatus | undefined;

  /**
   * The reason most recently given when the delegation was rejected or revoked, or when a renewal was rejected.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * A description of the delegation, set by the service provider and shown to the customer. It cannot be changed after creation.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The date and time when the delegation and its grants expire.
   *
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * The date and time when the delegation was accepted.
   *
   * @public
   */
  AcceptedAt?: Date | undefined;

  /**
   * The date and time when the delegation was revoked.
   *
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * The date and time when the delegation was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the delegation was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The status of the delegation's most recent renewal. `Status` remains `ACCEPTED` throughout a renewal.
   *
   * @public
   */
  RenewalStatus?: RenewalStatus | undefined;

  /**
   * The target as the delegation was created: a single account, an entire organization, or specific organizational units (OUs).
   *
   * @public
   */
  Target: DelegationTarget | undefined;

  /**
   * The acknowledgments that the customer made when accepting the delegation.
   *
   * @public
   */
  AcceptanceAcknowledgments?: DelegationAcknowledgment[] | undefined;
}

/**
 * @public
 */
export interface AcceptDelegationOutput {
  /**
   * The updated delegation.
   *
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * @public
 */
export interface AcceptDelegationRenewalInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the delegation whose pending renewal to accept.
   *
   * @public
   */
  DelegationArn: string | undefined;
}

/**
 * @public
 */
export interface AcceptDelegationRenewalOutput {
  /**
   * The updated delegation.
   *
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * An access group. The resource policy of an access group controls which principals can call the IssueGrantContext operation of IAM CODA
 * Access for the capability grants associated with it. To get the resource policy, call GetAccessGroupPolicy.
 *
 * @public
 */
export interface AccessGroupDetail {
  /**
   * The ARN of the access group.
   *
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * The name of the access group.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The date and time when the access group was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the access group was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * A description of the access group.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The tags attached to the access group.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * An access group as returned by ListAccessGroups. For full detail, call GetAccessGroup.
 *
 * @public
 */
export interface AccessGroupSummary {
  /**
   * The ARN of the access group.
   *
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * The name of the access group.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The date and time when the access group was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the access group was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface AssociateCapabilityGrantInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the access group to associate the capability grant with.
   *
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * The ARN of the capability grant to associate.
   *
   * @public
   */
  CapabilityGrantArn: string | undefined;
}

/**
 * @public
 */
export interface AssociateCapabilityGrantOutput {}

/**
 * @public
 */
export interface CancelDelegationInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the delegation to cancel.
   *
   * @public
   */
  DelegationArn: string | undefined;
}

/**
 * A service provider's offer to provision one or more capabilities in a customer account, or in an organization or organizational units
 * (OUs) in Organizations.
 *
 * A delegation in `REJECTED`, `CANCELLED`, `REQUEST_EXPIRED`, `EXPIRED`, or `REVOKED` status continues to appear in ListDelegations
 * results.
 *
 * @public
 */
export interface DelegationDetail {
  /**
   * The ARN of the delegation.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The ARN of the delegated package.
   *
   * @public
   */
  PackageArn: string | undefined;

  /**
   * The account that the delegation is offered to and that accepts it: the target account, or the organization's management account for an
   * organization or organizational unit (OU) target. An OU target does not cover this account. For the full scope, see the delegation's
   * `Target`.
   *
   * @public
   */
  TargetAccountId: string | undefined;

  /**
   * The status of the delegation.
   *
   * @public
   */
  Status: DelegationStatus | undefined;

  /**
   * The reason most recently given when the delegation was rejected or revoked, or when a renewal was rejected.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * A description of the delegation, set by the service provider and shown to the customer. It cannot be changed after creation.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The date and time when the delegation and its grants expire.
   *
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * The date and time when the delegation was accepted.
   *
   * @public
   */
  AcceptedAt?: Date | undefined;

  /**
   * The date and time when the delegation was revoked.
   *
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * The date and time when the delegation was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the delegation was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The status of the delegation's most recent renewal. `Status` remains `ACCEPTED` throughout a renewal.
   *
   * @public
   */
  RenewalStatus?: RenewalStatus | undefined;

  /**
   * The expiration date and time that the service provider most recently proposed in a renewal. The proposal is pending only while
   * `RenewalStatus` is `PENDING_RENEWAL`. After a rejection, this member keeps the rejected value. After an acceptance, this member is
   * removed and `ExpiresAt` has the accepted value.
   *
   * @public
   */
  ProposedExpiresAt?: Date | undefined;

  /**
   * The ARN of the access group that capability grants are associated with when the delegation is accepted. This member is returned only to
   * the service provider that created the delegation.
   *
   * @public
   */
  DefaultAccessGroupArn?: string | undefined;

  /**
   * The target as the delegation was created: a single account, an entire organization, or specific organizational units (OUs).
   *
   * @public
   */
  Target: DelegationTarget | undefined;

  /**
   * A label that the service provider assigns to the delegation's target, such as the customer's name. It is returned only to the service
   * provider that created the delegation and cannot be changed after creation.
   *
   * @public
   */
  TargetName?: string | undefined;

  /**
   * The message most recently delivered to the customer: from the original offer, or the latest renewal proposal.
   *
   * @public
   */
  Message?: string | undefined;

  /**
   * The tags attached to the delegation. This member is returned only to the service provider that created the delegation.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * The tags applied to the IAM roles provisioned in linked accounts.
   *
   * @public
   */
  RoleTags?: Record<string, string> | undefined;

  /**
   * The acknowledgments that the customer made when accepting the delegation.
   *
   * @public
   */
  AcceptanceAcknowledgments?: DelegationAcknowledgment[] | undefined;
}

/**
 * @public
 */
export interface CancelDelegationOutput {
  /**
   * The updated delegation.
   *
   * @public
   */
  Delegation: DelegationDetail | undefined;
}

/**
 * A parameter that a capability accepts when it is delegated.
 *
 * @public
 */
export interface CapabilityParameterDefinition {
  /**
   * The name of the parameter.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The data type of the parameter's value.
   *
   * @public
   */
  Type: ParameterType | undefined;

  /**
   * A description of the parameter.
   *
   * @public
   */
  Description: string | undefined;

  /**
   * Specifies whether a value for the parameter is required.
   *
   * @public
   */
  IsRequired: boolean | undefined;

  /**
   * The source of the parameter's value.
   *
   * @public
   */
  Source: ParameterSource | undefined;
}

/**
 * A permission template that a service provider can delegate to a customer's accounts. A `DELEGATION_AND_ACCESS` capability provisions an
 * IAM role; a `DELEGATION_ONLY` capability does not. A capability cannot be changed after creation.
 *
 * @public
 */
export interface CapabilityDetail {
  /**
   * The ARN of the capability.
   *
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * The type of owner of the capability.
   *
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * The name of the capability.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description of the capability.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The type of the capability.
   *
   * @public
   */
  Type: CapabilityType | undefined;

  /**
   * The default name for the IAM role provisioned in linked accounts.
   *
   * @public
   */
  DefaultRoleName?: string | undefined;

  /**
   * The date and time when the capability was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the capability was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The ARNs of the Amazon Web Services managed policies attached to the role.
   *
   * @public
   */
  ManagedPolicyArns?: string[] | undefined;

  /**
   * The inline IAM policy template of a `DELEGATION_AND_ACCESS` capability. String values can use `\{\{AccountId\}\}`, which resolves to
   * the account that each role is created in, and `\{\{params.<name>\}\}`, where `<name>` is a parameter declared in
   * `ParameterDefinitions`.
   *
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * The parameters that the capability accepts.
   *
   * @public
   */
  ParameterDefinitions?: CapabilityParameterDefinition[] | undefined;

  /**
   * The tags attached to the capability.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * A capability grant for one capability of an accepted delegation in one linked account. A `DELEGATION_AND_ACCESS` grant has an IAM role
 * in the linked account; a `DELEGATION_ONLY` grant is an entitlement with no role.
 *
 * @public
 */
export interface CapabilityGrantDetail {
  /**
   * The ARN of the grant.
   *
   * @public
   */
  CapabilityGrantArn: string | undefined;

  /**
   * The ARN of the delegation that the grant belongs to.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The ARN of the capability that the grant was issued against.
   *
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * The ARN of the linked account that the grant is for. For a `DELEGATION_AND_ACCESS` grant, the grant's IAM role is in this account.
   *
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * The type of the grant.
   *
   * @public
   */
  Type: GrantType | undefined;

  /**
   * The status of the grant.
   *
   * @public
   */
  Status: GrantStatus | undefined;

  /**
   * The delegation's expiration date and time when the grant was created. A renewal does not update this value; for the current expiration,
   * see the delegation's `ExpiresAt`.
   *
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * The date and time when the grant was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the grant was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The ARN of the IAM role provisioned for the grant. This member is present only for `DELEGATION_AND_ACCESS` grants.
   *
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * The parameter values of the grant, as supplied on its delegation.
   *
   * @public
   */
  Parameters?: ParameterValue[] | undefined;

  /**
   * The tags attached to the grant.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * A capability grant as returned by ListCapabilityGrants. For full detail, call GetCapabilityGrant.
 *
 * @public
 */
export interface CapabilityGrantSummary {
  /**
   * The ARN of the grant.
   *
   * @public
   */
  CapabilityGrantArn: string | undefined;

  /**
   * The ARN of the delegation that the grant belongs to.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The ARN of the capability that the grant was issued against.
   *
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * The ARN of the linked account that the grant is for. For a `DELEGATION_AND_ACCESS` grant, the grant's IAM role is in this account.
   *
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * The type of the grant.
   *
   * @public
   */
  Type: GrantType | undefined;

  /**
   * The status of the grant.
   *
   * @public
   */
  Status: GrantStatus | undefined;

  /**
   * The delegation's expiration date and time when the grant was created. A renewal does not update this value; for the current expiration,
   * see the delegation's `ExpiresAt`.
   *
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * The date and time when the grant was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the grant was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * A capability as returned by ListCapabilities. For full detail, call GetCapability.
 *
 * @public
 */
export interface CapabilitySummary {
  /**
   * The ARN of the capability.
   *
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * The type of owner of the capability.
   *
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * The name of the capability.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description of the capability.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The type of the capability.
   *
   * @public
   */
  Type: CapabilityType | undefined;

  /**
   * The default name for the IAM role provisioned in linked accounts.
   *
   * @public
   */
  DefaultRoleName?: string | undefined;

  /**
   * The date and time when the capability was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the capability was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * A list filter condition on the type of a capability.
 *
 * @public
 */
export interface CapabilityTypeFilter {
  /**
   * The comparison applied to `Value`.
   *
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * The type to compare with. If the condition has no value, the request fails.
   *
   * @public
   */
  Value?: CapabilityType | undefined;
}

/**
 * @public
 */
export interface CreateAccessGroupInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The name of the access group. Names do not have to be unique.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description of the access group.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The tags to attach to the access group.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateAccessGroupOutput {
  /**
   * The created access group.
   *
   * @public
   */
  AccessGroup: AccessGroupDetail | undefined;
}

/**
 * @public
 */
export interface CreateCapabilityInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The name of the capability. Names do not have to be unique.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The type of the capability. A `DELEGATION_AND_ACCESS` capability must specify `ManagedPolicyArns`, `PolicyDocument`, or both. A
   * `DELEGATION_ONLY` capability cannot specify `DefaultRoleName`, `ManagedPolicyArns`, or `PolicyDocument`.
   *
   * @public
   */
  Type: CapabilityType | undefined;

  /**
   * A description of the capability, shown to the customer in each delegation that includes the capability.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The default name for the IAM role provisioned in linked accounts.
   *
   * @public
   */
  DefaultRoleName?: string | undefined;

  /**
   * The ARNs of the Amazon Web Services managed policies to attach to the role. Each ARN must identify an existing Amazon Web Services
   * managed policy.
   *
   * @public
   */
  ManagedPolicyArns?: string[] | undefined;

  /**
   * The inline IAM policy template of the capability. String values can use `\{\{AccountId\}\}`, which resolves to the account that each
   * role is created in, and `\{\{params.<name>\}\}`, where `<name>` is a parameter declared in `ParameterDefinitions`. If the template
   * contains any other `\{\{...\}\}` text, the request fails. With its variables resolved, the document must be a valid IAM identity-based
   * policy of at most 10,240 characters, not counting white space.
   *
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * The parameters that the capability accepts.
   *
   * @public
   */
  ParameterDefinitions?: CapabilityParameterDefinition[] | undefined;

  /**
   * The tags to attach to the capability.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateCapabilityOutput {
  /**
   * The created capability.
   *
   * @public
   */
  Capability: CapabilityDetail | undefined;
}

/**
 * @public
 */
export interface CreateDelegationInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the package to delegate. You must own the package.
   *
   * @public
   */
  PackageArn: string | undefined;

  /**
   * The ARN of the access group that capability grants are associated with when the delegation is accepted. You must own the access group.
   *
   * @public
   */
  DefaultAccessGroupArn: string | undefined;

  /**
   * The customer target: a single account, an entire organization, or specific organizational units (OUs). The target account, or the
   * management account of the target organization, cannot be your account.
   *
   * @public
   */
  Target: DelegationTarget | undefined;

  /**
   * A label that you assign to the delegation's target, such as the customer's name. It cannot be changed after creation.
   *
   * @public
   */
  TargetName?: string | undefined;

  /**
   * The date and time when the delegation and its grants expire. The value must be at least 8 days after the request and no later than
   * 23:59:59 UTC on the date 3 calendar years after the UTC date of the request (February 28 for a request on February 29). Both bounds are
   * inclusive.
   *
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * A message delivered to the customer with the offer.
   *
   * @public
   */
  Message?: string | undefined;

  /**
   * A description of the delegation, shown to the customer.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * Per-capability inputs for the package's capabilities, one entry per capability, keyed by capability ARN. An entry can set parameter
   * values and a `RoleName` to use for the capability in place of its `DefaultRoleName`. An entry that sets neither has no effect.
   *
   * @public
   */
  CapabilityParameters?: DelegationCapabilityParameter[] | undefined;

  /**
   * The tags to apply to the IAM roles provisioned in linked accounts. Tag keys cannot begin with `aws:` or `coda:`.
   *
   * @public
   */
  RoleTags?: Record<string, string> | undefined;

  /**
   * The tags to attach to the delegation.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateDelegationOutput {
  /**
   * The created delegation.
   *
   * @public
   */
  Delegation: DelegationDetail | undefined;
}

/**
 * @public
 */
export interface CreateDelegationRenewalInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the delegation to renew.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The proposed expiration date and time. The value must be in the future, after the delegation's current `ExpiresAt`, and no later than
   * 23:59:59 UTC (inclusive) on the date 3 calendar years after the UTC date of the request (February 28 for a request on February 29).
   *
   * @public
   */
  ProposedExpiresAt: Date | undefined;

  /**
   * A message delivered to the customer with the renewal proposal.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface CreateDelegationRenewalOutput {
  /**
   * The updated delegation.
   *
   * @public
   */
  Delegation: DelegationDetail | undefined;
}

/**
 * @public
 */
export interface CreatePackageInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The name of the package. Names do not have to be unique.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The ARNs of the capabilities to bundle.
   *
   * @public
   */
  CapabilityArns: string[] | undefined;

  /**
   * A description of the package.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The tags to attach to the package.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * A reusable bundle of capabilities that can be delegated together. A package cannot be changed after creation.
 *
 * @public
 */
export interface PackageDetail {
  /**
   * The ARN of the package.
   *
   * @public
   */
  PackageArn: string | undefined;

  /**
   * The type of owner of the package.
   *
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * The name of the package.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description of the package.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ARNs of the capabilities bundled in the package.
   *
   * @public
   */
  CapabilityArns: string[] | undefined;

  /**
   * The date and time when the package was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the package was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The tags attached to the package.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreatePackageOutput {
  /**
   * The created package.
   *
   * @public
   */
  Package: PackageDetail | undefined;
}

/**
 * @public
 */
export interface DeleteAccessGroupInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the access group to delete.
   *
   * @public
   */
  AccessGroupArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteAccessGroupOutput {}

/**
 * @public
 */
export interface DeleteCapabilityInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the capability to delete.
   *
   * @public
   */
  CapabilityArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteCapabilityOutput {}

/**
 * @public
 */
export interface DeletePackageInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the package to delete.
   *
   * @public
   */
  PackageArn: string | undefined;
}

/**
 * @public
 */
export interface DeletePackageOutput {}

/**
 * @public
 */
export interface DisassociateCapabilityGrantInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the access group to disassociate the capability grant from.
   *
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * The ARN of the capability grant to disassociate.
   *
   * @public
   */
  CapabilityGrantArn: string | undefined;
}

/**
 * @public
 */
export interface DisassociateCapabilityGrantOutput {}

/**
 * @public
 */
export interface GetAccessGroupInput {
  /**
   * The ARN of the access group to return.
   *
   * @public
   */
  AccessGroupArn: string | undefined;
}

/**
 * @public
 */
export interface GetAccessGroupOutput {
  /**
   * The access group.
   *
   * @public
   */
  AccessGroup: AccessGroupDetail | undefined;
}

/**
 * @public
 */
export interface GetAccessGroupPolicyInput {
  /**
   * The ARN of the access group whose resource policy to return.
   *
   * @public
   */
  AccessGroupArn: string | undefined;
}

/**
 * @public
 */
export interface GetAccessGroupPolicyOutput {
  /**
   * The resource policy of the access group.
   *
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface GetCapabilityInput {
  /**
   * The ARN of the capability to return.
   *
   * @public
   */
  CapabilityArn: string | undefined;
}

/**
 * @public
 */
export interface GetCapabilityOutput {
  /**
   * The capability.
   *
   * @public
   */
  Capability: CapabilityDetail | undefined;
}

/**
 * @public
 */
export interface GetCapabilityGrantInput {
  /**
   * The ARN of the capability grant to return.
   *
   * @public
   */
  CapabilityGrantArn: string | undefined;
}

/**
 * @public
 */
export interface GetCapabilityGrantOutput {
  /**
   * The capability grant.
   *
   * @public
   */
  CapabilityGrant: CapabilityGrantDetail | undefined;
}

/**
 * @public
 */
export interface GetDelegationInput {
  /**
   * The ARN of the delegation to return.
   *
   * @public
   */
  DelegationArn: string | undefined;
}

/**
 * The permissions that a delegation provisions for one capability, shown to the customer before acceptance.
 *
 * @public
 */
export interface DelegationCapability {
  /**
   * The ARN of the capability.
   *
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * The name of the capability as it was when the delegation was created.
   *
   * @public
   */
  CapabilityName?: string | undefined;

  /**
   * A description of the capability, shown to the customer before acceptance.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The type of capability grant that the capability provisions.
   *
   * @public
   */
  GrantType?: GrantType | undefined;

  /**
   * The name of the IAM role provisioned in each linked account for the capability. This member is present only when the capability
   * provisions an IAM role and a role name is set.
   *
   * @public
   */
  RoleName?: string | undefined;

  /**
   * The parameter values supplied for the capability on the delegation.
   *
   * @public
   */
  Parameters?: ParameterValue[] | undefined;

  /**
   * The ARNs of the Amazon Web Services managed policies attached to the role.
   *
   * @public
   */
  ManagedPolicyArns?: string[] | undefined;

  /**
   * The inline IAM policy template of the capability as it was when the delegation was created. Variables are not substituted.
   *
   * @public
   */
  PolicyDocument?: string | undefined;
}

/**
 * @public
 */
export interface GetDelegationOutput {
  /**
   * The delegation.
   *
   * @public
   */
  Delegation: DelegationDetail | undefined;

  /**
   * The permissions that each capability of the delegation provisions, shown to the customer before acceptance.
   *
   * @public
   */
  Capabilities?: DelegationCapability[] | undefined;
}

/**
 * @public
 */
export interface GetLinkedAccountInput {
  /**
   * The ARN of the linked account to return.
   *
   * @public
   */
  LinkedAccountArn: string | undefined;
}

/**
 * A customer Amazon Web Services account for which the service provider has at least one capability grant. IAM CODA creates the linked
 * account when it first creates a grant for the account and deletes it when the service provider's last grant for the account ends. The
 * display name and tags are set by the service provider; a linked account that is created again later starts without them.
 *
 * @public
 */
export interface LinkedAccountDetail {
  /**
   * The ARN of the linked account.
   *
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * The display name that the service provider set for the linked account.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The date and time when the linked account was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the linked account was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The tags attached to the linked account.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetLinkedAccountOutput {
  /**
   * The linked account.
   *
   * @public
   */
  LinkedAccount: LinkedAccountDetail | undefined;
}

/**
 * @public
 */
export interface GetPackageInput {
  /**
   * The ARN of the package to return.
   *
   * @public
   */
  PackageArn: string | undefined;
}

/**
 * @public
 */
export interface GetPackageOutput {
  /**
   * The package.
   *
   * @public
   */
  Package: PackageDetail | undefined;
}

/**
 * @public
 */
export interface GetSettingsInput {}

/**
 * Maps operator attributes to value expressions. IAM CODA uses the mapping to set the operator context keys of each grant context that
 * the IssueGrantContext operation of IAM CODA Access returns: `aws:CodaOperator`, `aws:CodaOperatorEntity`, `aws:CodaOperatorDepartment`,
 * and `aws:CodaOperatorTeam`. You can use these keys in IAM policy conditions. They are not session tags, and they are not present in
 * sessions that a capability provider obtains through IAM CODA Capability. If `Operator` or `OperatorEntity` cannot be resolved, that
 * operation fails with `ValidationException`. If a resolved value is longer than 256 characters or contains characters that are not
 * allowed, it fails with `AccessDeniedException`.
 *
 * @public
 */
export interface SessionContextMapping {
  /**
   * The value expression for the operator entity, which sets `aws:CodaOperatorEntity`.
   *
   * @public
   */
  OperatorEntity: string | undefined;

  /**
   * The value expression for the operator department, which sets `aws:CodaOperatorDepartment`.
   *
   * @public
   */
  OperatorDepartment?: string | undefined;

  /**
   * The value expression for the operator team, which sets `aws:CodaOperatorTeam`.
   *
   * @public
   */
  OperatorTeam?: string | undefined;

  /**
   * The value expression for the operator, which sets `aws:CodaOperator`.
   *
   * @public
   */
  Operator: string | undefined;
}

/**
 * The settings of a service provider account.
 *
 * @public
 */
export interface SettingsDetail {
  /**
   * The session context mapping of the account.
   *
   * @public
   */
  SessionContextMapping: SessionContextMapping | undefined;

  /**
   * The date and time when the settings were created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the settings were last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetSettingsOutput {
  /**
   * The settings of the account. This member is present only when the account has settings.
   *
   * @public
   */
  Settings?: SettingsDetail | undefined;
}

/**
 * A list filter condition on a text attribute, such as a name, an ARN, or an account ID.
 *
 * @public
 */
export interface StringFilter {
  /**
   * The comparison applied to `Value`.
   *
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * The value to compare with the attribute. If the condition has no value, the request fails.
   *
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessGroupsInput {
  /**
   * The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer
   * results, or none, when more are available.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the
   * request fails.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A filter that returns only access groups whose name contains the specified value (case-sensitive). The value can have up to 256
   * characters. This filter accepts the `CONTAINS` comparison.
   *
   * @public
   */
  Name?: StringFilter[] | undefined;

  /**
   * A filter that returns only access groups that the specified capability grant is associated with. This filter accepts the `EQUALS`
   * comparison. To list the grants associated with an access group, call ListCapabilityGrants with `AccessGroupArn`.
   *
   * @public
   */
  CapabilityGrantArn?: StringFilter[] | undefined;

  /**
   * A filter that returns only access groups that have associated grants for the specified linked account. This filter accepts the `EQUALS`
   * comparison. To list the grants associated with an access group, call ListCapabilityGrants with `AccessGroupArn`.
   *
   * @public
   */
  LinkedAccountArn?: StringFilter[] | undefined;
}

/**
 * @public
 */
export interface ListAccessGroupsOutput {
  /**
   * The pagination token to pass to the next request. This member is present only when more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of access groups.
   *
   * @public
   */
  AccessGroups: AccessGroupSummary[] | undefined;
}

/**
 * @public
 */
export interface ListCapabilitiesInput {
  /**
   * The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer
   * results, or none, when more are available.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the
   * request fails.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The ownership scope to list. `SERVICE_PROVIDER` lists your capabilities, and `AWS_MANAGED` lists Amazon Web Services managed
   * capabilities.
   *
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * A filter that returns only capabilities whose name contains the specified value (case-sensitive). The value can have up to 128
   * characters. This filter accepts the `CONTAINS` comparison.
   *
   * @public
   */
  Name?: StringFilter[] | undefined;

  /**
   * A filter that returns only capabilities of the specified type. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  Type?: CapabilityTypeFilter[] | undefined;
}

/**
 * @public
 */
export interface ListCapabilitiesOutput {
  /**
   * The pagination token to pass to the next request. This member is present only when more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of capabilities.
   *
   * @public
   */
  Capabilities: CapabilitySummary[] | undefined;
}

/**
 * A list filter condition on the status of a capability grant.
 *
 * @public
 */
export interface GrantStatusFilter {
  /**
   * The comparison applied to `Value`.
   *
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * The status to compare with. If the condition has no value, the request fails.
   *
   * @public
   */
  Value?: GrantStatus | undefined;
}

/**
 * A list filter condition on the type of a capability grant.
 *
 * @public
 */
export interface GrantTypeFilter {
  /**
   * The comparison applied to `Value`.
   *
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * The type to compare with. If the condition has no value, the request fails.
   *
   * @public
   */
  Value?: GrantType | undefined;
}

/**
 * @public
 */
export interface ListCapabilityGrantsInput {
  /**
   * The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer
   * results, or none, when more are available.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the
   * request fails.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A filter that returns only grants associated with the specified access group. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  AccessGroupArn?: StringFilter[] | undefined;

  /**
   * A filter on the capability of the grants. If you own the grants, only grants for the specified capability are returned. If you are the
   * delegation's target account, you must specify this filter with `DelegationArn`, the capability must be in the delegation, and the
   * grants of all of the delegation's capabilities are returned. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  CapabilityArn?: StringFilter[] | undefined;

  /**
   * A filter that returns only grants produced by the specified delegation. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  DelegationArn?: StringFilter[] | undefined;

  /**
   * A filter that returns only grants for the specified linked account. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  LinkedAccountArn?: StringFilter[] | undefined;

  /**
   * A filter that returns only grants with the specified status. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  Status?: GrantStatusFilter[] | undefined;

  /**
   * A filter that returns only grants of the specified type. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  Type?: GrantTypeFilter[] | undefined;
}

/**
 * @public
 */
export interface ListCapabilityGrantsOutput {
  /**
   * The pagination token to pass to the next request. This member is present only when more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of capability grants.
   *
   * @public
   */
  CapabilityGrants: CapabilityGrantSummary[] | undefined;
}

/**
 * A list filter condition on the renewal status of a delegation.
 *
 * @public
 */
export interface RenewalStatusFilter {
  /**
   * The comparison applied to `Value`.
   *
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * The renewal status to compare with. If the condition has no value, the request fails.
   *
   * @public
   */
  Value?: RenewalStatus | undefined;
}

/**
 * A list filter condition on the status of a delegation.
 *
 * @public
 */
export interface DelegationStatusFilter {
  /**
   * The comparison applied to `Value`.
   *
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * The status to compare with. If the condition has no value, the request fails.
   *
   * @public
   */
  Value?: DelegationStatus | undefined;
}

/**
 * @public
 */
export interface ListDelegationsInput {
  /**
   * The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer
   * results, or none, when more are available.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the
   * request fails.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * The direction of the listing. `OUTGOING` lists delegations that you offered. `INCOMING` lists delegations whose `TargetAccountId` is
   * your account; member accounts of a targeted organization do not see the delegation. If you do not specify this parameter, the default
   * is `OUTGOING`.
   *
   * @public
   */
  Direction?: DelegationDirection | undefined;

  /**
   * A filter that returns only delegations with the specified status. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  Status?: DelegationStatusFilter[] | undefined;

  /**
   * A filter that returns only delegations with the specified renewal status. You can combine this filter with `Status`, which remains
   * `ACCEPTED` throughout a renewal. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  RenewalStatus?: RenewalStatusFilter[] | undefined;

  /**
   * A filter that returns only delegations that target the specified Amazon Web Services account. For a delegation that targets an
   * organization or organizational units (OUs), this is the organization's management account, not a member account. If `Direction` is
   * `INCOMING`, the request fails. This filter accepts the `EQUALS` comparison.
   *
   * @public
   */
  TargetAccountId?: StringFilter[] | undefined;
}

/**
 * A delegation as returned by ListDelegations. For full detail, call GetDelegation.
 *
 * @public
 */
export interface DelegationSummary {
  /**
   * The ARN of the delegation.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The ARN of the delegated package.
   *
   * @public
   */
  PackageArn: string | undefined;

  /**
   * The account that the delegation is offered to and that accepts it: the target account, or the organization's management account for an
   * organization or organizational unit (OU) target. An OU target does not cover this account. For the full scope, see the delegation's
   * `Target`.
   *
   * @public
   */
  TargetAccountId: string | undefined;

  /**
   * The status of the delegation.
   *
   * @public
   */
  Status: DelegationStatus | undefined;

  /**
   * The reason most recently given when the delegation was rejected or revoked, or when a renewal was rejected.
   *
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * A description of the delegation, set by the service provider and shown to the customer. It cannot be changed after creation.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The date and time when the delegation and its grants expire.
   *
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * The date and time when the delegation was accepted.
   *
   * @public
   */
  AcceptedAt?: Date | undefined;

  /**
   * The date and time when the delegation was revoked.
   *
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * The date and time when the delegation was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the delegation was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * The status of the delegation's most recent renewal. `Status` remains `ACCEPTED` throughout a renewal.
   *
   * @public
   */
  RenewalStatus?: RenewalStatus | undefined;

  /**
   * A label that the service provider assigns to the delegation's target, such as the customer's name. It is returned only to the service
   * provider that created the delegation and cannot be changed after creation.
   *
   * @public
   */
  TargetName?: string | undefined;

  /**
   * The tags attached to the delegation. This member is returned only to the service provider that created the delegation.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListDelegationsOutput {
  /**
   * The pagination token to pass to the next request. This member is present only when more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of delegations.
   *
   * @public
   */
  Delegations: DelegationSummary[] | undefined;
}

/**
 * @public
 */
export interface ListLinkedAccountsInput {
  /**
   * The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer
   * results, or none, when more are available.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the
   * request fails.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A filter that returns only linked accounts whose display name contains the specified value (case-sensitive). The value can have up to
   * 256 characters. This filter accepts the `CONTAINS` comparison.
   *
   * @public
   */
  DisplayName?: StringFilter[] | undefined;
}

/**
 * A linked account as returned by ListLinkedAccounts. For full detail, call GetLinkedAccount.
 *
 * @public
 */
export interface LinkedAccountSummary {
  /**
   * The ARN of the linked account.
   *
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * The display name that the service provider set for the linked account.
   *
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * The date and time when the linked account was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the linked account was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListLinkedAccountsOutput {
  /**
   * The pagination token to pass to the next request. This member is present only when more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of linked accounts.
   *
   * @public
   */
  LinkedAccounts: LinkedAccountSummary[] | undefined;
}

/**
 * @public
 */
export interface ListPackagesInput {
  /**
   * The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer
   * results, or none, when more are available.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the
   * request fails.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A filter that returns only packages whose name contains the specified value (case-sensitive). The value can have up to 256 characters.
   * This filter accepts the `CONTAINS` comparison.
   *
   * @public
   */
  Name?: StringFilter[] | undefined;
}

/**
 * A package as returned by ListPackages. For full detail, call GetPackage.
 *
 * @public
 */
export interface PackageSummary {
  /**
   * The ARN of the package.
   *
   * @public
   */
  PackageArn: string | undefined;

  /**
   * The type of owner of the package.
   *
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * The name of the package.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * A description of the package.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The ARNs of the capabilities bundled in the package.
   *
   * @public
   */
  CapabilityArns: string[] | undefined;

  /**
   * The date and time when the package was created.
   *
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * The date and time when the package was last updated.
   *
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPackagesOutput {
  /**
   * The pagination token to pass to the next request. This member is present only when more results are available.
   *
   * @public
   */
  NextToken?: string | undefined;

  /**
   * A list of packages.
   *
   * @public
   */
  Packages: PackageSummary[] | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * The ARN of the resource whose tags to return.
   *
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * The tags attached to the resource.
   *
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutAccessGroupPolicyInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the access group whose resource policy to set.
   *
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * The resource policy to set, in JSON format. Every principal that the policy names must exist. Specify an empty string to reset the
   * access group to its default policy.
   *
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface PutAccessGroupPolicyOutput {}

/**
 * @public
 */
export interface RejectDelegationInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the delegation to reject.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The reason for rejecting the delegation.
   *
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface RejectDelegationOutput {
  /**
   * The updated delegation.
   *
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * @public
 */
export interface RejectDelegationRenewalInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the delegation whose pending renewal to reject.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The reason for rejecting the renewal.
   *
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface RejectDelegationRenewalOutput {
  /**
   * The updated delegation.
   *
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * @public
 */
export interface RevokeDelegationInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the delegation to revoke.
   *
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * The reason for revoking the delegation.
   *
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface RevokeDelegationOutput {
  /**
   * The updated delegation.
   *
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the resource to tag.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The tags to add. A resource can have up to 50 tags.
   *
   * @public
   */
  Tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceOutput {}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the resource to untag.
   *
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * The keys of the tags to remove from the resource.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {}

/**
 * @public
 */
export interface UpdateAccessGroupInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the access group to update.
   *
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * The new name of the access group. If you do not specify this parameter, the name does not change.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The new description of the access group. If you do not specify this parameter, the description does not change. Specify an empty string
   * to remove the description.
   *
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAccessGroupOutput {
  /**
   * The updated access group.
   *
   * @public
   */
  AccessGroup: AccessGroupDetail | undefined;
}

/**
 * @public
 */
export interface UpdateLinkedAccountInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The ARN of the linked account to update.
   *
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * The new display name of the linked account. If you do not specify this parameter, the display name does not change. Specify an empty
   * string to remove the display name.
   *
   * @public
   */
  DisplayName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLinkedAccountOutput {
  /**
   * The updated linked account.
   *
   * @public
   */
  LinkedAccount: LinkedAccountDetail | undefined;
}

/**
 * @public
 */
export interface UpdateSettingsInput {
  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   *
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * The new session context mapping.
   *
   * @public
   */
  SessionContextMapping: SessionContextMapping | undefined;
}

/**
 * @public
 */
export interface UpdateSettingsOutput {
  /**
   * The updated settings.
   *
   * @public
   */
  Settings: SettingsDetail | undefined;
}
