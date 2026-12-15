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
 * <p>A value supplied for a capability parameter.</p>
 * @public
 */
export interface ParameterValue {
  /**
   * <p>The name of the parameter, which must match one of the capability's parameter definitions.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The value of the parameter, which must match the parameter's declared type.</p>
   * @public
   */
  Value: string | undefined;
}

/**
 * <p>Per-capability inputs for one capability in a delegation: parameter values and an IAM role name. On AcceptDelegation, an entry must set a member other than <code>CapabilityArn</code>. On CreateDelegation, an entry that sets no other member has no effect.</p>
 * @public
 */
export interface DelegationCapabilityParameter {
  /**
   * <p>The ARN of the capability that the entry applies to.</p>
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * <p>Values for the capability's parameters, each naming one of its parameter definitions. You can set this member only on CreateDelegation, and the values cannot be changed after creation.</p>
   * @public
   */
  Parameters?: ParameterValue[] | undefined;

  /**
   * <p>The name of the IAM role to provision in linked accounts for the capability. On CreateDelegation, the name replaces the capability's <code>DefaultRoleName</code>. On AcceptDelegation, it replaces the name set on CreateDelegation.</p>
   * @public
   */
  RoleName?: string | undefined;
}

/**
 * @public
 */
export interface AcceptDelegationInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the delegation to accept.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The acknowledgments that you make when accepting the delegation. The list must contain <code>POLICY_AND_SCOPE_REVIEWED</code>; otherwise, the request fails. By providing this value, you confirm that you have reviewed the request description and the underlying policies, and that you understand the scope of access being granted. You understand that you are responsible for all actions taken by the delegated party using credentials issued under this delegation.</p>
   * @public
   */
  Acknowledgments: DelegationAcknowledgment[] | undefined;

  /**
   * <p>Per-capability inputs, keyed by capability ARN. You can set only <code>RoleName</code>, which replaces the role name set on CreateDelegation. <code>RoleName</code> is required for a capability that provisions an IAM role and has no role name set, and is not allowed for a capability that provisions no IAM role. If an entry sets <code>Parameters</code> or sets neither member, the request fails.</p>
   * @public
   */
  CapabilityParameters?: DelegationCapabilityParameter[] | undefined;
}

/**
 * <p>An entire customer organization in Organizations, identified by its management account. The delegation covers every account in the organization, including the organization's management account. Accounts that join the organization later are covered, and accounts that leave it are no longer covered. IAM CODA does not create capability grants for accounts that are suspended or closed.</p>
 * @public
 */
export interface OrganizationTarget {
  /**
   * <p>The account ID of the organization's management account. The delegation can be accepted only from this account.</p>
   * @public
   */
  ManagementAccountId: string | undefined;
}

/**
 * <p>Specific organizational units (OUs) within a customer organization in Organizations. The delegation covers every account in the specified OUs and in any OUs nested beneath them. The organization's management account is not covered, even if it belongs to one of those OUs. Accounts that later move into or out of those OUs gain or lose coverage. IAM CODA does not create capability grants for accounts that are suspended or closed.</p>
 * @public
 */
export interface OrganizationalUnitsTarget {
  /**
   * <p>The account ID of the organization's management account. The delegation can be accepted only from this account.</p>
   * @public
   */
  ManagementAccountId: string | undefined;

  /**
   * <p>The IDs of the organizational units (OUs) that the delegation targets. Specify at least one, each only once. Every OU must belong to the organization whose management account is <code>ManagementAccountId</code>; otherwise, the delegation cannot be accepted.</p>
   * @public
   */
  OrganizationalUnitIds: string[] | undefined;
}

/**
 * <p>The customer target of a delegation: a single account, an entire organization in Organizations, or specific organizational units (OUs) within an organization.</p>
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
   * <p>A single customer account.</p>
   * @public
   */
  export interface AccountMember {
    Account: string;
    Organization?: never;
    OrganizationalUnits?: never;
    $unknown?: never;
  }

  /**
   * <p>An entire customer organization.</p>
   * @public
   */
  export interface OrganizationMember {
    Account?: never;
    Organization: OrganizationTarget;
    OrganizationalUnits?: never;
    $unknown?: never;
  }

  /**
   * <p>Specific organizational units (OUs) within a customer organization.</p>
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
 * <p>A delegation as returned by the operations that accept, reject, or revoke it, and by the operations that accept or reject its renewal. For full detail, call GetDelegation.</p>
 * @public
 */
export interface DelegationTransition {
  /**
   * <p>The ARN of the delegation.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The ARN of the delegated package.</p>
   * @public
   */
  PackageArn: string | undefined;

  /**
   * <p>The account that the delegation is offered to and that accepts it: the target account, or the organization's management account for an organization or organizational unit (OU) target. An OU target does not cover this account. For the full scope, see the delegation's <code>Target</code>.</p>
   * @public
   */
  TargetAccountId: string | undefined;

  /**
   * <p>The status of the delegation.</p>
   * @public
   */
  Status: DelegationStatus | undefined;

  /**
   * <p>The reason most recently given when the delegation was rejected or revoked, or when a renewal was rejected.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>A description of the delegation, set by the service provider and shown to the customer. It cannot be changed after creation.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The date and time when the delegation and its grants expire.</p>
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * <p>The date and time when the delegation was accepted.</p>
   * @public
   */
  AcceptedAt?: Date | undefined;

  /**
   * <p>The date and time when the delegation was revoked.</p>
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * <p>The date and time when the delegation was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the delegation was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The status of the delegation's most recent renewal. <code>Status</code> remains <code>ACCEPTED</code> throughout a renewal.</p>
   * @public
   */
  RenewalStatus?: RenewalStatus | undefined;

  /**
   * <p>The target as the delegation was created: a single account, an entire organization, or specific organizational units (OUs).</p>
   * @public
   */
  Target: DelegationTarget | undefined;

  /**
   * <p>The acknowledgments that the customer made when accepting the delegation.</p>
   * @public
   */
  AcceptanceAcknowledgments?: DelegationAcknowledgment[] | undefined;
}

/**
 * @public
 */
export interface AcceptDelegationOutput {
  /**
   * <p>The updated delegation.</p>
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * @public
 */
export interface AcceptDelegationRenewalInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the delegation whose pending renewal to accept.</p>
   * @public
   */
  DelegationArn: string | undefined;
}

/**
 * @public
 */
export interface AcceptDelegationRenewalOutput {
  /**
   * <p>The updated delegation.</p>
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * <p>An access group. The resource policy of an access group controls which principals can call the IssueGrantContext operation of IAM CODA Access for the capability grants associated with it. To get the resource policy, call GetAccessGroupPolicy.</p>
 * @public
 */
export interface AccessGroupDetail {
  /**
   * <p>The ARN of the access group.</p>
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * <p>The name of the access group.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The date and time when the access group was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the access group was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>A description of the access group.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags attached to the access group.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * <p>An access group as returned by ListAccessGroups. For full detail, call GetAccessGroup.</p>
 * @public
 */
export interface AccessGroupSummary {
  /**
   * <p>The ARN of the access group.</p>
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * <p>The name of the access group.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The date and time when the access group was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the access group was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface AssociateCapabilityGrantInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the access group to associate the capability grant with.</p>
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * <p>The ARN of the capability grant to associate.</p>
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
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the delegation to cancel.</p>
   * @public
   */
  DelegationArn: string | undefined;
}

/**
 * <p>A service provider's offer to provision one or more capabilities in a customer account, or in an organization or organizational units (OUs) in Organizations.</p> <p>A delegation in <code>REJECTED</code>, <code>CANCELLED</code>, <code>REQUEST_EXPIRED</code>, <code>EXPIRED</code>, or <code>REVOKED</code> status continues to appear in ListDelegations results.</p>
 * @public
 */
export interface DelegationDetail {
  /**
   * <p>The ARN of the delegation.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The ARN of the delegated package.</p>
   * @public
   */
  PackageArn: string | undefined;

  /**
   * <p>The account that the delegation is offered to and that accepts it: the target account, or the organization's management account for an organization or organizational unit (OU) target. An OU target does not cover this account. For the full scope, see the delegation's <code>Target</code>.</p>
   * @public
   */
  TargetAccountId: string | undefined;

  /**
   * <p>The status of the delegation.</p>
   * @public
   */
  Status: DelegationStatus | undefined;

  /**
   * <p>The reason most recently given when the delegation was rejected or revoked, or when a renewal was rejected.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>A description of the delegation, set by the service provider and shown to the customer. It cannot be changed after creation.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The date and time when the delegation and its grants expire.</p>
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * <p>The date and time when the delegation was accepted.</p>
   * @public
   */
  AcceptedAt?: Date | undefined;

  /**
   * <p>The date and time when the delegation was revoked.</p>
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * <p>The date and time when the delegation was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the delegation was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The status of the delegation's most recent renewal. <code>Status</code> remains <code>ACCEPTED</code> throughout a renewal.</p>
   * @public
   */
  RenewalStatus?: RenewalStatus | undefined;

  /**
   * <p>The expiration date and time that the service provider most recently proposed in a renewal. The proposal is pending only while <code>RenewalStatus</code> is <code>PENDING_RENEWAL</code>. After a rejection, this member keeps the rejected value. After an acceptance, this member is removed and <code>ExpiresAt</code> has the accepted value.</p>
   * @public
   */
  ProposedExpiresAt?: Date | undefined;

  /**
   * <p>The ARN of the access group that capability grants are associated with when the delegation is accepted. This member is returned only to the service provider that created the delegation.</p>
   * @public
   */
  DefaultAccessGroupArn?: string | undefined;

  /**
   * <p>The target as the delegation was created: a single account, an entire organization, or specific organizational units (OUs).</p>
   * @public
   */
  Target: DelegationTarget | undefined;

  /**
   * <p>A label that the service provider assigns to the delegation's target, such as the customer's name. It is returned only to the service provider that created the delegation and cannot be changed after creation.</p>
   * @public
   */
  TargetName?: string | undefined;

  /**
   * <p>The message most recently delivered to the customer: from the original offer, or the latest renewal proposal.</p>
   * @public
   */
  Message?: string | undefined;

  /**
   * <p>The tags attached to the delegation. This member is returned only to the service provider that created the delegation.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;

  /**
   * <p>The tags applied to the IAM roles provisioned in linked accounts.</p>
   * @public
   */
  RoleTags?: Record<string, string> | undefined;

  /**
   * <p>The acknowledgments that the customer made when accepting the delegation.</p>
   * @public
   */
  AcceptanceAcknowledgments?: DelegationAcknowledgment[] | undefined;
}

/**
 * @public
 */
export interface CancelDelegationOutput {
  /**
   * <p>The updated delegation.</p>
   * @public
   */
  Delegation: DelegationDetail | undefined;
}

/**
 * <p>A parameter that a capability accepts when it is delegated.</p>
 * @public
 */
export interface CapabilityParameterDefinition {
  /**
   * <p>The name of the parameter.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The data type of the parameter's value.</p>
   * @public
   */
  Type: ParameterType | undefined;

  /**
   * <p>A description of the parameter.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>Specifies whether a value for the parameter is required.</p>
   * @public
   */
  IsRequired: boolean | undefined;

  /**
   * <p>The source of the parameter's value.</p>
   * @public
   */
  Source: ParameterSource | undefined;
}

/**
 * <p>A permission template that a service provider can delegate to a customer's accounts. A <code>DELEGATION_AND_ACCESS</code> capability provisions an IAM role; a <code>DELEGATION_ONLY</code> capability does not. A capability cannot be changed after creation.</p>
 * @public
 */
export interface CapabilityDetail {
  /**
   * <p>The ARN of the capability.</p>
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * <p>The type of owner of the capability.</p>
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * <p>The name of the capability.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description of the capability.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of the capability.</p>
   * @public
   */
  Type: CapabilityType | undefined;

  /**
   * <p>The default name for the IAM role provisioned in linked accounts.</p>
   * @public
   */
  DefaultRoleName?: string | undefined;

  /**
   * <p>The date and time when the capability was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the capability was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The ARNs of the Amazon Web Services managed policies attached to the role.</p>
   * @public
   */
  ManagedPolicyArns?: string[] | undefined;

  /**
   * <p>The inline IAM policy template of a <code>DELEGATION_AND_ACCESS</code> capability. String values can use <code>\{\{AccountId\}\}</code>, which resolves to the account that each role is created in, and <code>\{\{params.&lt;name&gt;\}\}</code>, where <code>&lt;name&gt;</code> is a parameter declared in <code>ParameterDefinitions</code>.</p>
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * <p>The parameters that the capability accepts.</p>
   * @public
   */
  ParameterDefinitions?: CapabilityParameterDefinition[] | undefined;

  /**
   * <p>The tags attached to the capability.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * <p>A capability grant for one capability of an accepted delegation in one linked account. A <code>DELEGATION_AND_ACCESS</code> grant has an IAM role in the linked account; a <code>DELEGATION_ONLY</code> grant is an entitlement with no role.</p>
 * @public
 */
export interface CapabilityGrantDetail {
  /**
   * <p>The ARN of the grant.</p>
   * @public
   */
  CapabilityGrantArn: string | undefined;

  /**
   * <p>The ARN of the delegation that the grant belongs to.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The ARN of the capability that the grant was issued against.</p>
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * <p>The ARN of the linked account that the grant is for. For a <code>DELEGATION_AND_ACCESS</code> grant, the grant's IAM role is in this account.</p>
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * <p>The type of the grant.</p>
   * @public
   */
  Type: GrantType | undefined;

  /**
   * <p>The status of the grant.</p>
   * @public
   */
  Status: GrantStatus | undefined;

  /**
   * <p>The delegation's expiration date and time when the grant was created. A renewal does not update this value; for the current expiration, see the delegation's <code>ExpiresAt</code>.</p>
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * <p>The date and time when the grant was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the grant was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The ARN of the IAM role provisioned for the grant. This member is present only for <code>DELEGATION_AND_ACCESS</code> grants.</p>
   * @public
   */
  RoleArn?: string | undefined;

  /**
   * <p>The parameter values of the grant, as supplied on its delegation.</p>
   * @public
   */
  Parameters?: ParameterValue[] | undefined;

  /**
   * <p>The tags attached to the grant.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * <p>A capability grant as returned by ListCapabilityGrants. For full detail, call GetCapabilityGrant.</p>
 * @public
 */
export interface CapabilityGrantSummary {
  /**
   * <p>The ARN of the grant.</p>
   * @public
   */
  CapabilityGrantArn: string | undefined;

  /**
   * <p>The ARN of the delegation that the grant belongs to.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The ARN of the capability that the grant was issued against.</p>
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * <p>The ARN of the linked account that the grant is for. For a <code>DELEGATION_AND_ACCESS</code> grant, the grant's IAM role is in this account.</p>
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * <p>The type of the grant.</p>
   * @public
   */
  Type: GrantType | undefined;

  /**
   * <p>The status of the grant.</p>
   * @public
   */
  Status: GrantStatus | undefined;

  /**
   * <p>The delegation's expiration date and time when the grant was created. A renewal does not update this value; for the current expiration, see the delegation's <code>ExpiresAt</code>.</p>
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * <p>The date and time when the grant was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the grant was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * <p>A capability as returned by ListCapabilities. For full detail, call GetCapability.</p>
 * @public
 */
export interface CapabilitySummary {
  /**
   * <p>The ARN of the capability.</p>
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * <p>The type of owner of the capability.</p>
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * <p>The name of the capability.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description of the capability.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of the capability.</p>
   * @public
   */
  Type: CapabilityType | undefined;

  /**
   * <p>The default name for the IAM role provisioned in linked accounts.</p>
   * @public
   */
  DefaultRoleName?: string | undefined;

  /**
   * <p>The date and time when the capability was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the capability was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * <p>A list filter condition on the type of a capability.</p>
 * @public
 */
export interface CapabilityTypeFilter {
  /**
   * <p>The comparison applied to <code>Value</code>.</p>
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * <p>The type to compare with. If the condition has no value, the request fails.</p>
   * @public
   */
  Value?: CapabilityType | undefined;
}

/**
 * @public
 */
export interface CreateAccessGroupInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The name of the access group. Names do not have to be unique.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description of the access group.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to attach to the access group.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateAccessGroupOutput {
  /**
   * <p>The created access group.</p>
   * @public
   */
  AccessGroup: AccessGroupDetail | undefined;
}

/**
 * @public
 */
export interface CreateCapabilityInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The name of the capability. Names do not have to be unique.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The type of the capability. A <code>DELEGATION_AND_ACCESS</code> capability must specify <code>ManagedPolicyArns</code>, <code>PolicyDocument</code>, or both. A <code>DELEGATION_ONLY</code> capability cannot specify <code>DefaultRoleName</code>, <code>ManagedPolicyArns</code>, or <code>PolicyDocument</code>.</p>
   * @public
   */
  Type: CapabilityType | undefined;

  /**
   * <p>A description of the capability, shown to the customer in each delegation that includes the capability.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The default name for the IAM role provisioned in linked accounts.</p>
   * @public
   */
  DefaultRoleName?: string | undefined;

  /**
   * <p>The ARNs of the Amazon Web Services managed policies to attach to the role. Each ARN must identify an existing Amazon Web Services managed policy.</p>
   * @public
   */
  ManagedPolicyArns?: string[] | undefined;

  /**
   * <p>The inline IAM policy template of the capability. String values can use <code>\{\{AccountId\}\}</code>, which resolves to the account that each role is created in, and <code>\{\{params.&lt;name&gt;\}\}</code>, where <code>&lt;name&gt;</code> is a parameter declared in <code>ParameterDefinitions</code>. If the template contains any other <code>\{\{...\}\}</code> text, the request fails. With its variables resolved, the document must be a valid IAM identity-based policy of at most 10,240 characters, not counting white space.</p>
   * @public
   */
  PolicyDocument?: string | undefined;

  /**
   * <p>The parameters that the capability accepts.</p>
   * @public
   */
  ParameterDefinitions?: CapabilityParameterDefinition[] | undefined;

  /**
   * <p>The tags to attach to the capability.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateCapabilityOutput {
  /**
   * <p>The created capability.</p>
   * @public
   */
  Capability: CapabilityDetail | undefined;
}

/**
 * @public
 */
export interface CreateDelegationInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the package to delegate. You must own the package.</p>
   * @public
   */
  PackageArn: string | undefined;

  /**
   * <p>The ARN of the access group that capability grants are associated with when the delegation is accepted. You must own the access group.</p>
   * @public
   */
  DefaultAccessGroupArn: string | undefined;

  /**
   * <p>The customer target: a single account, an entire organization, or specific organizational units (OUs). The target account, or the management account of the target organization, cannot be your account.</p>
   * @public
   */
  Target: DelegationTarget | undefined;

  /**
   * <p>A label that you assign to the delegation's target, such as the customer's name. It cannot be changed after creation.</p>
   * @public
   */
  TargetName?: string | undefined;

  /**
   * <p>The date and time when the delegation and its grants expire. The value must be at least 8 days after the request and no later than 23:59:59 UTC on the date 3 calendar years after the UTC date of the request (February 28 for a request on February 29). Both bounds are inclusive.</p>
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * <p>A message delivered to the customer with the offer.</p>
   * @public
   */
  Message?: string | undefined;

  /**
   * <p>A description of the delegation, shown to the customer.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Per-capability inputs for the package's capabilities, one entry per capability, keyed by capability ARN. An entry can set parameter values and a <code>RoleName</code> to use for the capability in place of its <code>DefaultRoleName</code>. An entry that sets neither has no effect.</p>
   * @public
   */
  CapabilityParameters?: DelegationCapabilityParameter[] | undefined;

  /**
   * <p>The tags to apply to the IAM roles provisioned in linked accounts. Tag keys cannot begin with <code>aws:</code> or <code>coda:</code>.</p>
   * @public
   */
  RoleTags?: Record<string, string> | undefined;

  /**
   * <p>The tags to attach to the delegation.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateDelegationOutput {
  /**
   * <p>The created delegation.</p>
   * @public
   */
  Delegation: DelegationDetail | undefined;
}

/**
 * @public
 */
export interface CreateDelegationRenewalInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the delegation to renew.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The proposed expiration date and time. The value must be in the future, after the delegation's current <code>ExpiresAt</code>, and no later than 23:59:59 UTC (inclusive) on the date 3 calendar years after the UTC date of the request (February 28 for a request on February 29).</p>
   * @public
   */
  ProposedExpiresAt: Date | undefined;

  /**
   * <p>A message delivered to the customer with the renewal proposal.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface CreateDelegationRenewalOutput {
  /**
   * <p>The updated delegation.</p>
   * @public
   */
  Delegation: DelegationDetail | undefined;
}

/**
 * @public
 */
export interface CreatePackageInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The name of the package. Names do not have to be unique.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The ARNs of the capabilities to bundle.</p>
   * @public
   */
  CapabilityArns: string[] | undefined;

  /**
   * <p>A description of the package.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The tags to attach to the package.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * <p>A reusable bundle of capabilities that can be delegated together. A package cannot be changed after creation.</p>
 * @public
 */
export interface PackageDetail {
  /**
   * <p>The ARN of the package.</p>
   * @public
   */
  PackageArn: string | undefined;

  /**
   * <p>The type of owner of the package.</p>
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * <p>The name of the package.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description of the package.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The ARNs of the capabilities bundled in the package.</p>
   * @public
   */
  CapabilityArns: string[] | undefined;

  /**
   * <p>The date and time when the package was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the package was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The tags attached to the package.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreatePackageOutput {
  /**
   * <p>The created package.</p>
   * @public
   */
  Package: PackageDetail | undefined;
}

/**
 * @public
 */
export interface DeleteAccessGroupInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the access group to delete.</p>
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
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the capability to delete.</p>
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
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the package to delete.</p>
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
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the access group to disassociate the capability grant from.</p>
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * <p>The ARN of the capability grant to disassociate.</p>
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
   * <p>The ARN of the access group to return.</p>
   * @public
   */
  AccessGroupArn: string | undefined;
}

/**
 * @public
 */
export interface GetAccessGroupOutput {
  /**
   * <p>The access group.</p>
   * @public
   */
  AccessGroup: AccessGroupDetail | undefined;
}

/**
 * @public
 */
export interface GetAccessGroupPolicyInput {
  /**
   * <p>The ARN of the access group whose resource policy to return.</p>
   * @public
   */
  AccessGroupArn: string | undefined;
}

/**
 * @public
 */
export interface GetAccessGroupPolicyOutput {
  /**
   * <p>The resource policy of the access group.</p>
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface GetCapabilityInput {
  /**
   * <p>The ARN of the capability to return.</p>
   * @public
   */
  CapabilityArn: string | undefined;
}

/**
 * @public
 */
export interface GetCapabilityOutput {
  /**
   * <p>The capability.</p>
   * @public
   */
  Capability: CapabilityDetail | undefined;
}

/**
 * @public
 */
export interface GetCapabilityGrantInput {
  /**
   * <p>The ARN of the capability grant to return.</p>
   * @public
   */
  CapabilityGrantArn: string | undefined;
}

/**
 * @public
 */
export interface GetCapabilityGrantOutput {
  /**
   * <p>The capability grant.</p>
   * @public
   */
  CapabilityGrant: CapabilityGrantDetail | undefined;
}

/**
 * @public
 */
export interface GetDelegationInput {
  /**
   * <p>The ARN of the delegation to return.</p>
   * @public
   */
  DelegationArn: string | undefined;
}

/**
 * <p>The permissions that a delegation provisions for one capability, shown to the customer before acceptance.</p>
 * @public
 */
export interface DelegationCapability {
  /**
   * <p>The ARN of the capability.</p>
   * @public
   */
  CapabilityArn: string | undefined;

  /**
   * <p>The name of the capability as it was when the delegation was created.</p>
   * @public
   */
  CapabilityName?: string | undefined;

  /**
   * <p>A description of the capability, shown to the customer before acceptance.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of capability grant that the capability provisions.</p>
   * @public
   */
  GrantType?: GrantType | undefined;

  /**
   * <p>The name of the IAM role provisioned in each linked account for the capability. This member is present only when the capability provisions an IAM role and a role name is set.</p>
   * @public
   */
  RoleName?: string | undefined;

  /**
   * <p>The parameter values supplied for the capability on the delegation.</p>
   * @public
   */
  Parameters?: ParameterValue[] | undefined;

  /**
   * <p>The ARNs of the Amazon Web Services managed policies attached to the role.</p>
   * @public
   */
  ManagedPolicyArns?: string[] | undefined;

  /**
   * <p>The inline IAM policy template of the capability as it was when the delegation was created. Variables are not substituted.</p>
   * @public
   */
  PolicyDocument?: string | undefined;
}

/**
 * @public
 */
export interface GetDelegationOutput {
  /**
   * <p>The delegation.</p>
   * @public
   */
  Delegation: DelegationDetail | undefined;

  /**
   * <p>The permissions that each capability of the delegation provisions, shown to the customer before acceptance.</p>
   * @public
   */
  Capabilities?: DelegationCapability[] | undefined;
}

/**
 * @public
 */
export interface GetLinkedAccountInput {
  /**
   * <p>The ARN of the linked account to return.</p>
   * @public
   */
  LinkedAccountArn: string | undefined;
}

/**
 * <p>A customer Amazon Web Services account for which the service provider has at least one capability grant. IAM CODA creates the linked account when it first creates a grant for the account and deletes it when the service provider's last grant for the account ends. The display name and tags are set by the service provider; a linked account that is created again later starts without them.</p>
 * @public
 */
export interface LinkedAccountDetail {
  /**
   * <p>The ARN of the linked account.</p>
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * <p>The display name that the service provider set for the linked account.</p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>The date and time when the linked account was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the linked account was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The tags attached to the linked account.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetLinkedAccountOutput {
  /**
   * <p>The linked account.</p>
   * @public
   */
  LinkedAccount: LinkedAccountDetail | undefined;
}

/**
 * @public
 */
export interface GetPackageInput {
  /**
   * <p>The ARN of the package to return.</p>
   * @public
   */
  PackageArn: string | undefined;
}

/**
 * @public
 */
export interface GetPackageOutput {
  /**
   * <p>The package.</p>
   * @public
   */
  Package: PackageDetail | undefined;
}

/**
 * @public
 */
export interface GetSettingsInput {}

/**
 * <p>Maps operator attributes to value expressions. IAM CODA uses the mapping to set the operator context keys of each grant context that the IssueGrantContext operation of IAM CODA Access returns: <code>aws:CodaOperator</code>, <code>aws:CodaOperatorEntity</code>, <code>aws:CodaOperatorDepartment</code>, and <code>aws:CodaOperatorTeam</code>. You can use these keys in IAM policy conditions. They are not session tags, and they are not present in sessions that a capability provider obtains through IAM CODA Capability. If <code>Operator</code> or <code>OperatorEntity</code> cannot be resolved, that operation fails with <code>ValidationException</code>. If a resolved value is longer than 256 characters or contains characters that are not allowed, it fails with <code>AccessDeniedException</code>.</p>
 * @public
 */
export interface SessionContextMapping {
  /**
   * <p>The value expression for the operator entity, which sets <code>aws:CodaOperatorEntity</code>.</p>
   * @public
   */
  OperatorEntity: string | undefined;

  /**
   * <p>The value expression for the operator department, which sets <code>aws:CodaOperatorDepartment</code>.</p>
   * @public
   */
  OperatorDepartment?: string | undefined;

  /**
   * <p>The value expression for the operator team, which sets <code>aws:CodaOperatorTeam</code>.</p>
   * @public
   */
  OperatorTeam?: string | undefined;

  /**
   * <p>The value expression for the operator, which sets <code>aws:CodaOperator</code>.</p>
   * @public
   */
  Operator: string | undefined;
}

/**
 * <p>The settings of a service provider account.</p>
 * @public
 */
export interface SettingsDetail {
  /**
   * <p>The session context mapping of the account.</p>
   * @public
   */
  SessionContextMapping: SessionContextMapping | undefined;

  /**
   * <p>The date and time when the settings were created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the settings were last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetSettingsOutput {
  /**
   * <p>The settings of the account. This member is present only when the account has settings.</p>
   * @public
   */
  Settings?: SettingsDetail | undefined;
}

/**
 * <p>A list filter condition on a text attribute, such as a name, an ARN, or an account ID.</p>
 * @public
 */
export interface StringFilter {
  /**
   * <p>The comparison applied to <code>Value</code>.</p>
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * <p>The value to compare with the attribute. If the condition has no value, the request fails.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessGroupsInput {
  /**
   * <p>The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer results, or none, when more are available.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the request fails.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A filter that returns only access groups whose name contains the specified value (case-sensitive). The value can have up to 256 characters. This filter accepts the <code>CONTAINS</code> comparison.</p>
   * @public
   */
  Name?: StringFilter[] | undefined;

  /**
   * <p>A filter that returns only access groups that the specified capability grant is associated with. This filter accepts the <code>EQUALS</code> comparison. To list the grants associated with an access group, call ListCapabilityGrants with <code>AccessGroupArn</code>.</p>
   * @public
   */
  CapabilityGrantArn?: StringFilter[] | undefined;

  /**
   * <p>A filter that returns only access groups that have associated grants for the specified linked account. This filter accepts the <code>EQUALS</code> comparison. To list the grants associated with an access group, call ListCapabilityGrants with <code>AccessGroupArn</code>.</p>
   * @public
   */
  LinkedAccountArn?: StringFilter[] | undefined;
}

/**
 * @public
 */
export interface ListAccessGroupsOutput {
  /**
   * <p>The pagination token to pass to the next request. This member is present only when more results are available.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of access groups.</p>
   * @public
   */
  AccessGroups: AccessGroupSummary[] | undefined;
}

/**
 * @public
 */
export interface ListCapabilitiesInput {
  /**
   * <p>The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer results, or none, when more are available.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the request fails.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The ownership scope to list. <code>SERVICE_PROVIDER</code> lists your capabilities, and <code>AWS_MANAGED</code> lists Amazon Web Services managed capabilities.</p>
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * <p>A filter that returns only capabilities whose name contains the specified value (case-sensitive). The value can have up to 128 characters. This filter accepts the <code>CONTAINS</code> comparison.</p>
   * @public
   */
  Name?: StringFilter[] | undefined;

  /**
   * <p>A filter that returns only capabilities of the specified type. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  Type?: CapabilityTypeFilter[] | undefined;
}

/**
 * @public
 */
export interface ListCapabilitiesOutput {
  /**
   * <p>The pagination token to pass to the next request. This member is present only when more results are available.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of capabilities.</p>
   * @public
   */
  Capabilities: CapabilitySummary[] | undefined;
}

/**
 * <p>A list filter condition on the status of a capability grant.</p>
 * @public
 */
export interface GrantStatusFilter {
  /**
   * <p>The comparison applied to <code>Value</code>.</p>
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * <p>The status to compare with. If the condition has no value, the request fails.</p>
   * @public
   */
  Value?: GrantStatus | undefined;
}

/**
 * <p>A list filter condition on the type of a capability grant.</p>
 * @public
 */
export interface GrantTypeFilter {
  /**
   * <p>The comparison applied to <code>Value</code>.</p>
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * <p>The type to compare with. If the condition has no value, the request fails.</p>
   * @public
   */
  Value?: GrantType | undefined;
}

/**
 * @public
 */
export interface ListCapabilityGrantsInput {
  /**
   * <p>The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer results, or none, when more are available.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the request fails.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A filter that returns only grants associated with the specified access group. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  AccessGroupArn?: StringFilter[] | undefined;

  /**
   * <p>A filter on the capability of the grants. If you own the grants, only grants for the specified capability are returned. If you are the delegation's target account, you must specify this filter with <code>DelegationArn</code>, the capability must be in the delegation, and the grants of all of the delegation's capabilities are returned. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  CapabilityArn?: StringFilter[] | undefined;

  /**
   * <p>A filter that returns only grants produced by the specified delegation. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  DelegationArn?: StringFilter[] | undefined;

  /**
   * <p>A filter that returns only grants for the specified linked account. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  LinkedAccountArn?: StringFilter[] | undefined;

  /**
   * <p>A filter that returns only grants with the specified status. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  Status?: GrantStatusFilter[] | undefined;

  /**
   * <p>A filter that returns only grants of the specified type. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  Type?: GrantTypeFilter[] | undefined;
}

/**
 * @public
 */
export interface ListCapabilityGrantsOutput {
  /**
   * <p>The pagination token to pass to the next request. This member is present only when more results are available.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of capability grants.</p>
   * @public
   */
  CapabilityGrants: CapabilityGrantSummary[] | undefined;
}

/**
 * <p>A list filter condition on the renewal status of a delegation.</p>
 * @public
 */
export interface RenewalStatusFilter {
  /**
   * <p>The comparison applied to <code>Value</code>.</p>
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * <p>The renewal status to compare with. If the condition has no value, the request fails.</p>
   * @public
   */
  Value?: RenewalStatus | undefined;
}

/**
 * <p>A list filter condition on the status of a delegation.</p>
 * @public
 */
export interface DelegationStatusFilter {
  /**
   * <p>The comparison applied to <code>Value</code>.</p>
   * @public
   */
  Comparison: FilterComparison | undefined;

  /**
   * <p>The status to compare with. If the condition has no value, the request fails.</p>
   * @public
   */
  Value?: DelegationStatus | undefined;
}

/**
 * @public
 */
export interface ListDelegationsInput {
  /**
   * <p>The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer results, or none, when more are available.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the request fails.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The direction of the listing. <code>OUTGOING</code> lists delegations that you offered. <code>INCOMING</code> lists delegations whose <code>TargetAccountId</code> is your account; member accounts of a targeted organization do not see the delegation. If you do not specify this parameter, the default is <code>OUTGOING</code>.</p>
   * @public
   */
  Direction?: DelegationDirection | undefined;

  /**
   * <p>A filter that returns only delegations with the specified status. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  Status?: DelegationStatusFilter[] | undefined;

  /**
   * <p>A filter that returns only delegations with the specified renewal status. You can combine this filter with <code>Status</code>, which remains <code>ACCEPTED</code> throughout a renewal. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  RenewalStatus?: RenewalStatusFilter[] | undefined;

  /**
   * <p>A filter that returns only delegations that target the specified Amazon Web Services account. For a delegation that targets an organization or organizational units (OUs), this is the organization's management account, not a member account. If <code>Direction</code> is <code>INCOMING</code>, the request fails. This filter accepts the <code>EQUALS</code> comparison.</p>
   * @public
   */
  TargetAccountId?: StringFilter[] | undefined;
}

/**
 * <p>A delegation as returned by ListDelegations. For full detail, call GetDelegation.</p>
 * @public
 */
export interface DelegationSummary {
  /**
   * <p>The ARN of the delegation.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The ARN of the delegated package.</p>
   * @public
   */
  PackageArn: string | undefined;

  /**
   * <p>The account that the delegation is offered to and that accepts it: the target account, or the organization's management account for an organization or organizational unit (OU) target. An OU target does not cover this account. For the full scope, see the delegation's <code>Target</code>.</p>
   * @public
   */
  TargetAccountId: string | undefined;

  /**
   * <p>The status of the delegation.</p>
   * @public
   */
  Status: DelegationStatus | undefined;

  /**
   * <p>The reason most recently given when the delegation was rejected or revoked, or when a renewal was rejected.</p>
   * @public
   */
  StatusReason?: string | undefined;

  /**
   * <p>A description of the delegation, set by the service provider and shown to the customer. It cannot be changed after creation.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The date and time when the delegation and its grants expire.</p>
   * @public
   */
  ExpiresAt: Date | undefined;

  /**
   * <p>The date and time when the delegation was accepted.</p>
   * @public
   */
  AcceptedAt?: Date | undefined;

  /**
   * <p>The date and time when the delegation was revoked.</p>
   * @public
   */
  RevokedAt?: Date | undefined;

  /**
   * <p>The date and time when the delegation was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the delegation was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;

  /**
   * <p>The status of the delegation's most recent renewal. <code>Status</code> remains <code>ACCEPTED</code> throughout a renewal.</p>
   * @public
   */
  RenewalStatus?: RenewalStatus | undefined;

  /**
   * <p>A label that the service provider assigns to the delegation's target, such as the customer's name. It is returned only to the service provider that created the delegation and cannot be changed after creation.</p>
   * @public
   */
  TargetName?: string | undefined;

  /**
   * <p>The tags attached to the delegation. This member is returned only to the service provider that created the delegation.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListDelegationsOutput {
  /**
   * <p>The pagination token to pass to the next request. This member is present only when more results are available.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of delegations.</p>
   * @public
   */
  Delegations: DelegationSummary[] | undefined;
}

/**
 * @public
 */
export interface ListLinkedAccountsInput {
  /**
   * <p>The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer results, or none, when more are available.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the request fails.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A filter that returns only linked accounts whose display name contains the specified value (case-sensitive). The value can have up to 256 characters. This filter accepts the <code>CONTAINS</code> comparison.</p>
   * @public
   */
  DisplayName?: StringFilter[] | undefined;
}

/**
 * <p>A linked account as returned by ListLinkedAccounts. For full detail, call GetLinkedAccount.</p>
 * @public
 */
export interface LinkedAccountSummary {
  /**
   * <p>The ARN of the linked account.</p>
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * <p>The display name that the service provider set for the linked account.</p>
   * @public
   */
  DisplayName?: string | undefined;

  /**
   * <p>The date and time when the linked account was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the linked account was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListLinkedAccountsOutput {
  /**
   * <p>The pagination token to pass to the next request. This member is present only when more results are available.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of linked accounts.</p>
   * @public
   */
  LinkedAccounts: LinkedAccountSummary[] | undefined;
}

/**
 * @public
 */
export interface ListPackagesInput {
  /**
   * <p>The maximum number of results to return per page. If you do not specify this parameter, the default is 50. A page can contain fewer results, or none, when more are available.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it with the same request parameters. If the token is expired or not valid, the request fails.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A filter that returns only packages whose name contains the specified value (case-sensitive). The value can have up to 256 characters. This filter accepts the <code>CONTAINS</code> comparison.</p>
   * @public
   */
  Name?: StringFilter[] | undefined;
}

/**
 * <p>A package as returned by ListPackages. For full detail, call GetPackage.</p>
 * @public
 */
export interface PackageSummary {
  /**
   * <p>The ARN of the package.</p>
   * @public
   */
  PackageArn: string | undefined;

  /**
   * <p>The type of owner of the package.</p>
   * @public
   */
  OwnerType: OwnerType | undefined;

  /**
   * <p>The name of the package.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description of the package.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The ARNs of the capabilities bundled in the package.</p>
   * @public
   */
  CapabilityArns: string[] | undefined;

  /**
   * <p>The date and time when the package was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The date and time when the package was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPackagesOutput {
  /**
   * <p>The pagination token to pass to the next request. This member is present only when more results are available.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>A list of packages.</p>
   * @public
   */
  Packages: PackageSummary[] | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * <p>The ARN of the resource whose tags to return.</p>
   * @public
   */
  ResourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * <p>The tags attached to the resource.</p>
   * @public
   */
  Tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutAccessGroupPolicyInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the access group whose resource policy to set.</p>
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * <p>The resource policy to set, in JSON format. Every principal that the policy names must exist. Specify an empty string to reset the access group to its default policy.</p>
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
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the delegation to reject.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The reason for rejecting the delegation.</p>
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface RejectDelegationOutput {
  /**
   * <p>The updated delegation.</p>
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * @public
 */
export interface RejectDelegationRenewalInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the delegation whose pending renewal to reject.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The reason for rejecting the renewal.</p>
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface RejectDelegationRenewalOutput {
  /**
   * <p>The updated delegation.</p>
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * @public
 */
export interface RevokeDelegationInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the delegation to revoke.</p>
   * @public
   */
  DelegationArn: string | undefined;

  /**
   * <p>The reason for revoking the delegation.</p>
   * @public
   */
  StatusReason?: string | undefined;
}

/**
 * @public
 */
export interface RevokeDelegationOutput {
  /**
   * <p>The updated delegation.</p>
   * @public
   */
  Delegation: DelegationTransition | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the resource to tag.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The tags to add. A resource can have up to 50 tags.</p>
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
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the resource to untag.</p>
   * @public
   */
  ResourceArn: string | undefined;

  /**
   * <p>The keys of the tags to remove from the resource.</p>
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
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the access group to update.</p>
   * @public
   */
  AccessGroupArn: string | undefined;

  /**
   * <p>The new name of the access group. If you do not specify this parameter, the name does not change.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The new description of the access group. If you do not specify this parameter, the description does not change. Specify an empty string to remove the description.</p>
   * @public
   */
  Description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAccessGroupOutput {
  /**
   * <p>The updated access group.</p>
   * @public
   */
  AccessGroup: AccessGroupDetail | undefined;
}

/**
 * @public
 */
export interface UpdateLinkedAccountInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The ARN of the linked account to update.</p>
   * @public
   */
  LinkedAccountArn: string | undefined;

  /**
   * <p>The new display name of the linked account. If you do not specify this parameter, the display name does not change. Specify an empty string to remove the display name.</p>
   * @public
   */
  DisplayName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLinkedAccountOutput {
  /**
   * <p>The updated linked account.</p>
   * @public
   */
  LinkedAccount: LinkedAccountDetail | undefined;
}

/**
 * @public
 */
export interface UpdateSettingsInput {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The new session context mapping.</p>
   * @public
   */
  SessionContextMapping: SessionContextMapping | undefined;
}

/**
 * @public
 */
export interface UpdateSettingsOutput {
  /**
   * <p>The updated settings.</p>
   * @public
   */
  Settings: SettingsDetail | undefined;
}
