// smithy-typescript generated code
import type {
  AssignmentCategory,
  AssignmentType,
  BatchDescribeErrorCode,
  CreditPurchaseSource,
  CreditPurchaseStatus,
  DeletionMode,
  DeletionScope,
  PaymentModel,
  PrincipalType,
  ProfileStatus,
  RecommendationsWithReferencesPreference,
  ResourceType,
  SubscriptionStartType,
  SubscriptionType,
  UsageLimitScope,
} from "./enums";

/**
 * @public
 */
export interface CreateAssignmentRequest {
  /**
   * The ID of the user or group. Required unless `assignmentType` is `CREATE_POOL`.
   * @public
   */
  principalId?: string | undefined;

  /**
   * Whether `principalId` is a user or a group. Required unless `assignmentType` is `CREATE_POOL`.
   * @public
   */
  principalType?: PrincipalType | undefined;

  /**
   * The Kiro subscription tier to assign, or `CREDIT_POOL` to add the user or group to the credit pool.
   * @public
   */
  subscriptionType?: SubscriptionType | undefined;

  /**
   * The type of request. The default is `ASSIGN_PRINCIPAL`.
   *
   * - `ASSIGN_PRINCIPAL` - Subscribes a user or group, or adds them to the credit pool.
   * - `CREATE_POOL` - Creates the credit pool. Use with `subscriptionType` set to `CREDIT_POOL`, and don't specify a user or group.
   * @public
   */
  assignmentType?: AssignmentType | undefined;
}

/**
 * @public
 */
export interface CreateAssignmentResponse {}

/**
 * @public
 */
export interface DeleteAssignmentRequest {
  /**
   * The ID of the user or group. Required unless `deletionScope` is `RECONCILE_STALE`.
   * @public
   */
  principalId?: string | undefined;

  /**
   * Whether `principalId` is a user or a group. Required unless `deletionScope` is `RECONCILE_STALE`.
   * @public
   */
  principalType?: PrincipalType | undefined;

  /**
   * When access ends.
   *
   * - `IMMEDIATE` - Access ends now. Billing continues to the end of the billing period.
   * - `END_OF_PERIOD` - Access and billing both end at the end of the billing period.
   * @public
   */
  deletionMode?: DeletionMode | undefined;

  /**
   * The subscription type of the assignment to delete. Use `CREDIT_POOL` to remove the user or group
   * from the credit pool.
   * @public
   */
  subscriptionType?: SubscriptionType | undefined;

  /**
   * The scope of the request. The default is `PRINCIPAL`.
   *
   * - `PRINCIPAL` - Deletes the assignment for `principalId`.
   * - `RECONCILE_STALE` - Removes the IAM Identity Center application assignments of users and groups
   *   in the profile that no longer have a Kiro subscription. Don't specify `principalId` or
   *   `principalType`.
   * @public
   */
  deletionScope?: DeletionScope | undefined;
}

/**
 * @public
 */
export interface DeleteAssignmentResponse {}

/**
 * @public
 */
export interface ListAssignmentsRequest {
  /**
   * Which assignments to list: subscriptions to a Kiro tier, or credit pool assignments.
   * @public
   */
  assignmentCategory: AssignmentCategory | undefined;

  /**
   * The maximum number of results to return in one response. The response can contain fewer results even
   * when more are available; use `nextToken` to get them.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results, from the `nextToken` of a previous response. Use the same
   * filter values as the request that returned the token.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A user or group assigned to a Kiro subscription tier or to the credit pool.
 * @public
 */
export interface AssignmentSummary {
  /**
   * The ID of the user or group.
   * @public
   */
  principalId: string | undefined;

  /**
   * Whether `principalId` is a user or a group.
   * @public
   */
  principalType: PrincipalType | undefined;

  /**
   * The subscription tier the user or group is assigned to, or `CREDIT_POOL`.
   * @public
   */
  subscriptionType: SubscriptionType | undefined;

  /**
   * The date and time when the assignment was created. Absent for credit pool assignments and for
   * subscriptions that have no recorded creation time.
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The date and time when the subscription ends. Present only for a cancelled subscription, which is removed
   * after this time. Absent for active subscriptions and for credit pool assignments.
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * The subscription tier the user or group is scheduled to change to, at `scheduledChangeAt`. Absent when no
   * change is scheduled, when the new tier is not a Kiro subscription tier, and for credit pool assignments.
   * @public
   */
  scheduledSubscriptionType?: SubscriptionType | undefined;

  /**
   * The date and time when the scheduled tier change takes effect. Present only together with
   * `scheduledSubscriptionType`, so absent for credit pool assignments.
   * @public
   */
  scheduledChangeAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListAssignmentsResponse {
  /**
   * The users and groups assigned to a Kiro subscription tier or to the credit pool, according to
   * `assignmentCategory`.
   * @public
   */
  assignments: AssignmentSummary[] | undefined;

  /**
   * The token to use in a later request to get the next page of results. Absent when there are no more
   * results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAssignmentRequest {
  /**
   * The ID of the user or group.
   * @public
   */
  principalId: string | undefined;

  /**
   * Whether `principalId` is a user or a group.
   * @public
   */
  principalType: PrincipalType | undefined;

  /**
   * The new Kiro subscription tier.
   * @public
   */
  subscriptionType?: SubscriptionType | undefined;
}

/**
 * @public
 */
export interface UpdateAssignmentResponse {}

/**
 * @public
 */
export interface BatchDescribeGroupsRequest {
  /**
   * The Amazon Resource Name (ARN) of your Kiro profile.
   * @public
   */
  profileArn: string | undefined;

  /**
   * The IDs of the groups to describe, up to 50.
   * @public
   */
  groupIds: string[] | undefined;
}

/**
 * A requested group ID that wasn't described.
 * @public
 */
export interface BatchDescribeGroupsError {
  /**
   * The requested group ID.
   * @public
   */
  groupId: string | undefined;

  /**
   * Why the group wasn't described. `NOT_FOUND` means the external identity provider has no group with this ID.
   * `INTERNAL_FAILURE` means the group couldn't be described this time; retry the request for this ID.
   * @public
   */
  code: BatchDescribeErrorCode | undefined;

  /**
   * A description of why the group wasn't described.
   * @public
   */
  message: string | undefined;
}

/**
 * A group in your external identity provider.
 * @public
 */
export interface Group {
  /**
   * The group's ID in your external identity provider.
   * @public
   */
  groupId: string | undefined;

  /**
   * The group's display name.
   * @public
   */
  name?: string | undefined;
}

/**
 * @public
 */
export interface BatchDescribeGroupsResponse {
  /**
   * The groups that were found.
   * @public
   */
  groups: Group[] | undefined;

  /**
   * The requested group IDs that weren't described, one entry for each ID with the reason. Each requested ID is
   * in either `groups` or `errors`. Empty when every group was described.
   * @public
   */
  errors?: BatchDescribeGroupsError[] | undefined;
}

/**
 * @public
 */
export interface BatchDescribeUsersRequest {
  /**
   * The Amazon Resource Name (ARN) of your Kiro profile.
   * @public
   */
  profileArn: string | undefined;

  /**
   * The IDs of the users to describe, up to 50.
   * @public
   */
  userIds: string[] | undefined;
}

/**
 * A requested user ID that wasn't described.
 * @public
 */
export interface BatchDescribeUsersError {
  /**
   * The requested user ID.
   * @public
   */
  userId: string | undefined;

  /**
   * Why the user wasn't described. `NOT_FOUND` means the external identity provider has no user with this ID.
   * `INTERNAL_FAILURE` means the user couldn't be described this time; retry the request for this ID.
   * @public
   */
  code: BatchDescribeErrorCode | undefined;

  /**
   * A description of why the user wasn't described.
   * @public
   */
  message: string | undefined;
}

/**
 * The user's full name.
 * @public
 */
export interface Name {
  /**
   * The user's family name.
   * @public
   */
  familyName?: string | undefined;

  /**
   * The user's given name.
   * @public
   */
  givenName?: string | undefined;
}

/**
 * A user in your external identity provider.
 * @public
 */
export interface User {
  /**
   * The user's ID in your external identity provider.
   * @public
   */
  userId: string | undefined;

  /**
   * The user name that identifies the user in the external identity provider.
   * @public
   */
  name?: string | undefined;

  /**
   * The user's full name.
   * @public
   */
  fullName?: Name | undefined;
}

/**
 * @public
 */
export interface BatchDescribeUsersResponse {
  /**
   * The users that were found.
   * @public
   */
  users: User[] | undefined;

  /**
   * The requested user IDs that weren't described, one entry for each ID with the reason. Each requested ID is
   * in either `users` or `errors`. Empty when every user was described.
   * @public
   */
  errors?: BatchDescribeUsersError[] | undefined;
}

/**
 * The names of the claims in an identity provider's tokens that Kiro reads to identify users.
 * @public
 */
export interface OIDCClaimKeys {
  /**
   * The name of the claim that holds the token's unique ID.
   * @public
   */
  tokenIdClaimKey: string | undefined;

  /**
   * The name of the claim that holds the user's ID, such as `sub`.
   * @public
   */
  userIdClaimKey: string | undefined;

  /**
   * The name of the claim that holds the application's client ID. Must be `aud`.
   * @public
   */
  appClaimKey: string | undefined;
}

/**
 * An external OpenID Connect (OIDC) identity provider to use as a profile's identity source.
 * @public
 */
export interface ExternalIdentitySource {
  /**
   * The issuer URL of the identity provider. For Microsoft Entra ID and Okta, Kiro reads the user claims
   * without extra configuration. For other providers, specify `oidcClaimKeys` and set
   * `subscriptionStartType` to `JUST_IN_TIME`.
   * @public
   */
  issuerUrl: string | undefined;

  /**
   * The client ID of the application you registered for Kiro in the identity provider.
   * @public
   */
  clientId: string | undefined;

  /**
   * How users get a Kiro subscription. The default is `ADMIN`.
   *
   * - `ADMIN` - You subscribe users and groups with CreateAssignment.
   * - `JUST_IN_TIME` - Users are subscribed the first time they sign in. Requires
   *   `jitSubscriptionRoleArn`.
   * @public
   */
  subscriptionStartType?: SubscriptionStartType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that Kiro assumes to subscribe users when they first
   * sign in. Required when `subscriptionStartType` is `JUST_IN_TIME`, and not allowed otherwise. You need
   * `iam:PassRole` permission for this role.
   * @public
   */
  jitSubscriptionRoleArn?: string | undefined;

  /**
   * The names of the token claims Kiro reads to identify users. Required for identity providers
   * other than Microsoft Entra ID and Okta.
   * @public
   */
  oidcClaimKeys?: OIDCClaimKeys | undefined;
}

/**
 * An IAM Identity Center instance to use as a profile's identity source.
 * @public
 */
export interface SSOIdentitySource {
  /**
   * The Amazon Resource Name (ARN) of the IAM Identity Center instance.
   * @public
   */
  instanceArn: string | undefined;

  /**
   * The AWS Region of the IAM Identity Center instance. Required when you create a profile.
   * @public
   */
  ssoRegion?: string | undefined;
}

/**
 * The identity source of a profile. Specify exactly one of the members.
 * @public
 */
export type IdentitySource =
  | IdentitySource.ExternalIdentitySourceMember
  | IdentitySource.SsoIdentitySourceMember
  | IdentitySource.$UnknownMember;

/**
 * @public
 */
export namespace IdentitySource {
  /**
   * Use an IAM Identity Center instance.
   * @public
   */
  export interface SsoIdentitySourceMember {
    ssoIdentitySource: SSOIdentitySource;
    externalIdentitySource?: never;
    $unknown?: never;
  }

  /**
   * Use an external OpenID Connect (OIDC) identity provider.
   * @public
   */
  export interface ExternalIdentitySourceMember {
    ssoIdentitySource?: never;
    externalIdentitySource: ExternalIdentitySource;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    ssoIdentitySource?: never;
    externalIdentitySource?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    ssoIdentitySource: (value: SSOIdentitySource) => T;
    externalIdentitySource: (value: ExternalIdentitySource) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The configuration for code suggestions that match publicly available code.
 * @public
 */
export interface ReferenceTrackerConfiguration {
  /**
   * Whether Kiro returns code suggestions that match public code and include a reference to it.
   *
   * - `ALLOW` - Return these suggestions, with their references.
   * - `BLOCK` - Don't return these suggestions.
   * @public
   */
  recommendationsWithReferences: RecommendationsWithReferencesPreference | undefined;
}

/**
 * A key-value pair that you attach to a resource.
 * @public
 */
export interface Tag {
  /**
   * The key of the tag.
   * @public
   */
  key: string | undefined;

  /**
   * The value of the tag.
   * @public
   */
  value: string | undefined;
}

/**
 * @public
 */
export interface CreateProfileRequest {
  /**
   * The identity source whose users and groups can use Kiro through this profile.
   * @public
   */
  identitySource: IdentitySource | undefined;

  /**
   * The name of the profile.
   * @public
   */
  profileName: string | undefined;

  /**
   * A description of the profile.
   * @public
   */
  description?: string | undefined;

  /**
   * The configuration for code suggestions that match publicly available code.
   * @public
   */
  referenceTrackerConfiguration: ReferenceTrackerConfiguration | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request.
   * If you retry a request with the same client token within 8 hours, Kiro returns the profile that the
   * first request created. If you reuse the token with a different identity source, profile name, or
   * reference tracker configuration, the request fails with a `ConflictException`. If you don't specify a
   * client token, the AWS SDK generates one.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of a customer managed AWS KMS key that Kiro uses to encrypt the
   * profile's data. Specify a key ARN, not a key ID, alias name, or alias ARN. If you don't specify
   * a key, Kiro uses an AWS owned key.
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * The tags to attach to the profile. Each tag is a key-value pair.
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateProfileResponse {
  /**
   * The Amazon Resource Name (ARN) of the profile.
   * @public
   */
  profileArn: string | undefined;
}

/**
 * The credit pool that belongs to a Kiro profile.
 * @public
 */
export interface CreditPool {
  /**
   * The Amazon Resource Name (ARN) of the credit pool.
   * @public
   */
  arn: string | undefined;
}

/**
 * @public
 */
export interface ListCreditPurchasesRequest {
  /**
   * Return only purchases with this status.
   * @public
   */
  status?: CreditPurchaseStatus | undefined;

  /**
   * The maximum number of results to return in one response. The response can contain fewer results even
   * when more are available; use `nextToken` to get them.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results, from the `nextToken` of a previous response. Use the same
   * filter values as the request that returned the token.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A credit purchase for the credit pool.
 * @public
 */
export interface CreditPurchase {
  /**
   * The ID of the credit purchase.
   * @public
   */
  entitlementId: string | undefined;

  /**
   * The number of credits bought.
   * @public
   */
  quantity: number | undefined;

  /**
   * The status of the purchase.
   * @public
   */
  status: CreditPurchaseStatus | undefined;

  /**
   * How the purchase was made.
   * @public
   */
  source?: CreditPurchaseSource | undefined;

  /**
   * The date and time when the credits were bought.
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The date and time when unused credits from this purchase expire.
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCreditPurchasesResponse {
  /**
   * The credit purchases for the credit pool that match `status`, if you specified one.
   * @public
   */
  creditPurchases: CreditPurchase[] | undefined;

  /**
   * The token to use in a later request to get the next page of results. Absent when there are no more
   * results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListUsageLimitsRequest {
  /**
   * Return only limits set at this scope. If you don't specify a scope, the response includes limits at every scope.
   * @public
   */
  scope?: UsageLimitScope | undefined;

  /**
   * Return only the limit for this ID: your AWS account ID for `POOL`, the group ID for `GROUP`, or the
   * user ID for `USER`. Use with `scope`.
   * @public
   */
  scopeId?: string | undefined;

  /**
   * Return only limits on this resource. If you don't specify a resource type, the response includes limits on every resource.
   * @public
   */
  resourceType?: ResourceType | undefined;

  /**
   * The maximum number of results to return in one response. The response can contain fewer results even when more are available; use
   * `nextToken` to get them.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results, from the `nextToken` of a previous response. Use the same filter values as the request that
   * returned the token.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A credit usage limit in effect for the credit pool, a group, or a user.
 * @public
 */
export interface UsageLimitSummary {
  /**
   * What the limit applies to.
   * @public
   */
  scope: UsageLimitScope | undefined;

  /**
   * The ID of what the limit applies to: your AWS account ID for `POOL`, the group ID for `GROUP`, or the user ID for `USER`.
   * @public
   */
  scopeId: string | undefined;

  /**
   * The resource that is limited.
   * @public
   */
  resourceType: ResourceType | undefined;

  /**
   * The limit, in credits. Absent when the scope has no limit.
   * @public
   */
  usageLimit?: number | undefined;

  /**
   * The date and time when the limit took effect.
   * @public
   */
  effectiveFrom: Date | undefined;
}

/**
 * @public
 */
export interface ListUsageLimitsResponse {
  /**
   * The credit usage limits that match the request filters.
   * @public
   */
  usageLimits: UsageLimitSummary[] | undefined;

  /**
   * The token to use in a later request to get the next page of results. Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface SetUsageLimitRequest {
  /**
   * What the limit applies to.
   * @public
   */
  scope: UsageLimitScope | undefined;

  /**
   * The ID of what the limit applies to: your AWS account ID for `POOL`, the group ID for `GROUP`, or the user ID for `USER`.
   * @public
   */
  scopeId: string | undefined;

  /**
   * The resource to limit. Use `CREDIT`.
   * @public
   */
  resourceType: ResourceType | undefined;

  /**
   * The limit, in credits. If you don't specify a limit, Kiro removes the existing limit for this scope.
   * @public
   */
  usageLimit?: number | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If you don't specify one, the AWS SDK
   * generates one.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface SetUsageLimitResponse {
  /**
   * What the limit applies to.
   * @public
   */
  scope: UsageLimitScope | undefined;

  /**
   * The ID of what the limit applies to.
   * @public
   */
  scopeId: string | undefined;

  /**
   * The resource that is limited.
   * @public
   */
  resourceType: ResourceType | undefined;

  /**
   * The limit that was set. Absent if the limit was removed.
   * @public
   */
  usageLimit?: number | undefined;

  /**
   * The date and time when the change takes effect.
   * @public
   */
  effectiveFrom: Date | undefined;
}

/**
 * @public
 */
export interface DeleteProfileRequest {
  /**
   * The Amazon Resource Name (ARN) of the profile to delete.
   * @public
   */
  profileArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteProfileResponse {}

/**
 * The external identity provider a profile uses.
 * @public
 */
export interface ExternalIdentityDetails {
  /**
   * The issuer URL of the external identity provider.
   * @public
   */
  issuerUrl?: string | undefined;

  /**
   * The client ID of the application registered for Kiro in the identity provider.
   * @public
   */
  clientId?: string | undefined;

  /**
   * The SCIM endpoint your identity provider uses to provision users and groups to Kiro.
   * @public
   */
  scimEndpoint?: string | undefined;

  /**
   * How users get a Kiro subscription. If this value is absent, the profile behaves as `ADMIN`.
   * @public
   */
  subscriptionStartType?: SubscriptionStartType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that Kiro assumes to subscribe users when they first
   * sign in.
   * @public
   */
  jitSubscriptionRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface GetPaymentModelEligibilityRequest {}

/**
 * @public
 */
export interface GetPaymentModelEligibilityResponse {
  /**
   * How your account pays, or would pay, for its credit pool.
   * @public
   */
  paymentModel: PaymentModel | undefined;

  /**
   * Indicates whether another account pays for this account. `true` for a member account in consolidated
   * billing, or an account whose billing was transferred to another account. `false` for an account that pays
   * for itself. Always returned on a successful response.
   * @public
   */
  isMemberAccount?: boolean | undefined;

  /**
   * Indicates whether credit pooling is available for your account's seller of record, the AWS entity that
   * bills you.
   * @public
   */
  isSorSupported?: boolean | undefined;

  /**
   * Indicates whether your account can add individual Kiro subscriptions, outside the credit pool, with
   * CreateAssignment. CreateAssignment applies the same rule. When `false`, give users access through the credit
   * pool. If the field is absent, treat individual subscriptions as not allowed.
   * @public
   */
  isIndividualSubscriptionAllowed?: boolean | undefined;
}

/**
 * @public
 */
export interface ListGroupsRequest {
  /**
   * The Amazon Resource Name (ARN) of your Kiro profile, or of its credit pool.
   * @public
   */
  profileArn: string | undefined;

  /**
   * The maximum number of results to return in one response. The response can contain fewer results even
   * when more are available; use `nextToken` to get them.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results, from the `nextToken` of a previous response.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListGroupsResponse {
  /**
   * The groups in the external identity provider that is connected to the specified Kiro profile, or in the
   * specified credit pool.
   * @public
   */
  groups: Group[] | undefined;

  /**
   * The token to use in a later request to get the next page of results. Absent when there are no more
   * results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The IAM Identity Center instance a profile uses.
 * @public
 */
export interface SSOIdentityDetails {
  /**
   * The Amazon Resource Name (ARN) of the IAM Identity Center instance.
   * @public
   */
  instanceArn: string | undefined;

  /**
   * The AWS Region of the IAM Identity Center instance.
   * @public
   */
  ssoRegion?: string | undefined;
}

/**
 * The identity source of a profile: IAM Identity Center or an external identity provider.
 * @public
 */
export type IdentityDetails =
  | IdentityDetails.ExternalIdentityDetailsMember
  | IdentityDetails.SsoIdentityDetailsMember
  | IdentityDetails.$UnknownMember;

/**
 * @public
 */
export namespace IdentityDetails {
  /**
   * Set when the profile uses IAM Identity Center.
   * @public
   */
  export interface SsoIdentityDetailsMember {
    ssoIdentityDetails: SSOIdentityDetails;
    externalIdentityDetails?: never;
    $unknown?: never;
  }

  /**
   * Set when the profile uses an external identity provider.
   * @public
   */
  export interface ExternalIdentityDetailsMember {
    ssoIdentityDetails?: never;
    externalIdentityDetails: ExternalIdentityDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    ssoIdentityDetails?: never;
    externalIdentityDetails?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    ssoIdentityDetails: (value: SSOIdentityDetails) => T;
    externalIdentityDetails: (value: ExternalIdentityDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface ListProfilesRequest {
  /**
   * The maximum number of results to return in one response.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results, from the previous response.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A Kiro profile, with its identity source and credit pools.
 * @public
 */
export interface Profile {
  /**
   * The Amazon Resource Name (ARN) of the profile.
   * @public
   */
  arn: string | undefined;

  /**
   * The identity source that the profile's users and groups come from.
   * @public
   */
  identityDetails?: IdentityDetails | undefined;

  /**
   * The name of the profile.
   * @public
   */
  profileName: string | undefined;

  /**
   * The description of the profile.
   * @public
   */
  description?: string | undefined;

  /**
   * The status of the profile.
   * @public
   */
  status?: ProfileStatus | undefined;

  /**
   * The profile's credit pool. Absent until the credit pool is created.
   * @public
   */
  creditPools?: CreditPool[] | undefined;
}

/**
 * @public
 */
export interface ListProfilesResponse {
  /**
   * The Kiro profiles in your AWS account.
   * @public
   */
  profiles: Profile[] | undefined;

  /**
   * The token for the next page of results. Absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateProfileRequest {
  /**
   * The Amazon Resource Name (ARN) of the profile to update.
   * @public
   */
  profileArn: string | undefined;

  /**
   * The new name of the profile. If you don't specify a name, the profile keeps its current name.
   * @public
   */
  profileName?: string | undefined;

  /**
   * The new description of the profile. If you don't specify a description, the profile keeps its current
   * description.
   * @public
   */
  description?: string | undefined;

  /**
   * The new configuration for code suggestions that match publicly available code. If you don't specify
   * it, the profile keeps its current configuration.
   * @public
   */
  referenceTrackerConfiguration?: ReferenceTrackerConfiguration | undefined;

  /**
   * The Amazon Resource Name (ARN) of a customer managed AWS KMS key that Kiro uses to encrypt the
   * profile's data. Specify a key ARN, not a key ID, alias name, or alias ARN. If you don't specify
   * a key, Kiro uses an AWS owned key, even if the profile currently uses a customer managed key. To
   * keep using a customer managed key, specify its ARN in every UpdateProfile request.
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateProfileResponse {
  /**
   * The Amazon Resource Name (ARN) of the profile.
   * @public
   */
  profileArn: string | undefined;
}

/**
 * @public
 */
export interface ListUsersRequest {
  /**
   * The Amazon Resource Name (ARN) of your Kiro profile.
   * @public
   */
  profileArn: string | undefined;

  /**
   * The maximum number of results to return in one response. The response can contain fewer results even
   * when more are available; use `nextToken` to get them.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results, from the `nextToken` of a previous response.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListUsersResponse {
  /**
   * The users in the external identity provider that is connected to the specified Kiro profile.
   * @public
   */
  users: User[] | undefined;

  /**
   * The token to use in a later request to get the next page of results. Absent when there are no more
   * results.
   * @public
   */
  nextToken?: string | undefined;
}
