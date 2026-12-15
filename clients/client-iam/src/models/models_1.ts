// smithy-typescript generated code
import type {
  AssertionEncryptionModeType,
  AssignmentStatusType,
  AttachmentType,
  ContextKeyTypeEnum,
  GlobalEndpointTokenVersion,
  PolicyEvaluationDecisionType,
  PolicyIdentifierPolicyType,
  PolicySourceType,
  StatusType,
  WorkloadIdentityOutboundSignerStatusType,
  WorkloadIdentityOutboundSignerTypeType,
  WorkloadIdentityProviderSchemeType,
  WorkloadIdentityProviderScopeType,
  WorkloadIdentityResourceScopeType,
} from "./enums";
import type {
  ContextProvider,
  Role,
  ServerCertificateMetadata,
  ServiceSpecificCredential,
  SigningCertificate,
  SSHPublicKey,
  Tag,
  User,
  VirtualMFADevice,
  WorkloadIdentityJwtSignerConfiguration,
  WorkloadIdentityOutboundSignerConfiguration,
  WorkloadIdentityPrivateCa,
} from "./models_0";

/**
 * Contains information about an SSH public key, without the key's body or fingerprint.
 *
 * This data type is used as a response element in the
 * [ListSSHPublicKeys](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListSSHPublicKeys.html) operation.
 *
 * @public
 */
export interface SSHPublicKeyMetadata {
  /**
   * The name of the IAM user associated with the SSH public key.
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The unique identifier for the SSH public key.
   *
   * @public
   */
  SSHPublicKeyId: string | undefined;

  /**
   * The status of the SSH public key. `Active` means that the key can be used for authentication with an CodeCommit repository. `Inactive`
   * means that the key cannot be used.
   *
   * @public
   */
  Status: StatusType | undefined;

  /**
   * The date and time, in [ISO 8601 date-time format](http://www.iso.org/iso/iso8601), when the SSH public key was uploaded.
   *
   * @public
   */
  UploadDate: Date | undefined;
}

/**
 * Contains the response to a successful
 * [ListSSHPublicKeys](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListSSHPublicKeys.html) request.
 *
 * @public
 */
export interface ListSSHPublicKeysResponse {
  /**
   * A list of the SSH public keys assigned to IAM user.
   *
   * @public
   */
  SSHPublicKeys?: SSHPublicKeyMetadata[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListUserPoliciesRequest {
  /**
   * The name of the user to list policies for.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * @public
   */
  Marker?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist
   * beyond the maximum you specify, the `IsTruncated` response element is `true`.
   *
   * If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there
   * are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a value to include
   * in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * Contains the response to a successful [ListUserPolicies](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListUserPolicies.html)
 * request.
 *
 * @public
 */
export interface ListUserPoliciesResponse {
  /**
   * A list of policy names.
   *
   * @public
   */
  PolicyNames: string[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListUsersRequest {
  /**
   * The path prefix for filtering the results. For example: `/division_abc/subdivision_xyz/`, which would get all user names whose path
   * starts with `/division_abc/subdivision_xyz/`.
   *
   * This parameter is optional. If it is not included, it defaults to a slash (/), listing all user names. This parameter allows (through
   * its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of either a forward slash (/) by itself or a
   * string that must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (`\u0021`) through the
   * DEL character (`\u007F`), including most punctuation characters, digits, and upper and lowercased letters.
   *
   * @public
   */
  PathPrefix?: string | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * @public
   */
  Marker?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist
   * beyond the maximum you specify, the `IsTruncated` response element is `true`.
   *
   * If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there
   * are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a value to include
   * in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * Contains the response to a successful [ListUsers](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListUsers.html) request.
 *
 * @public
 */
export interface ListUsersResponse {
  /**
   * A list of users.
   *
   * @public
   */
  Users: User[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListUserTagsRequest {
  /**
   * The name of the IAM user whose tags you want to see.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * @public
   */
  Marker?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist
   * beyond the maximum you specify, the `IsTruncated` response element is `true`.
   *
   * If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there
   * are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a value to include
   * in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListUserTagsResponse {
  /**
   * The list of tags that are currently attached to the user. Each tag consists of a key name and an associated value. If no tags are
   * attached to the specified resource, the response contains an empty list.
   *
   * @public
   */
  Tags: Tag[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListVirtualMFADevicesRequest {
  /**
   * The status (`Unassigned` or `Assigned`) of the devices to list. If you do not specify an `AssignmentStatus`, the operation defaults to
   * `Any`, which lists both assigned and unassigned virtual MFA devices.,
   *
   * @public
   */
  AssignmentStatus?: AssignmentStatusType | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * @public
   */
  Marker?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist
   * beyond the maximum you specify, the `IsTruncated` response element is `true`.
   *
   * If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there
   * are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a value to include
   * in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * Contains the response to a successful
 * [ListVirtualMFADevices](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListVirtualMFADevices.html) request.
 *
 * @public
 */
export interface ListVirtualMFADevicesResponse {
  /**
   * The list of virtual MFA devices in the current account that match the `AssignmentStatus` value that was passed in the request.
   *
   * @public
   */
  VirtualMFADevices: VirtualMFADevice[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityProviderOutboundSignersRequest {
  /**
   * The Amazon Resource Name (ARN) of the workload identity provider.
   *
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * Pass the value unmodified. A marker only works with the same provider ARN, spelled exactly as in the request that returned it.
   *
   * @public
   */
  Marker?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist
   * beyond the maximum you specify, the `IsTruncated` response element is `true`.
   *
   * If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there
   * are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a value to include
   * in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * Contains the authority of a listed outbound signer.
 *
 * This data type is a union: only one member is set, and `SignerType` on the enclosing
 * [WorkloadIdentityOutboundSignerSummary](https://docs.aws.amazon.com/IAM/latest/APIReference/API_WorkloadIdentityOutboundSignerSummary.html)
 * says which one.
 *
 * @public
 */
export type WorkloadIdentityOutboundSignerDetailConfiguration =
  | WorkloadIdentityOutboundSignerDetailConfiguration.JwtMember
  | WorkloadIdentityOutboundSignerDetailConfiguration.X509Member
  | WorkloadIdentityOutboundSignerDetailConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace WorkloadIdentityOutboundSignerDetailConfiguration {
  /**
   * The Amazon Web Services Private CA certificate authority of the signer. Set when `SignerType` is `X509`.
   *
   * @public
   */
  export interface X509Member {
    X509: WorkloadIdentityPrivateCa;
    Jwt?: never;
    $unknown?: never;
  }

  /**
   * The IAM-managed signing key of the signer. Set when `SignerType` is `JWT`.
   *
   * @public
   */
  export interface JwtMember {
    X509?: never;
    Jwt: WorkloadIdentityJwtSignerConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    X509?: never;
    Jwt?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    X509: (value: WorkloadIdentityPrivateCa) => T;
    Jwt: (value: WorkloadIdentityJwtSignerConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Contains information about one outbound signer of a workload identity provider.
 *
 * This data type is used as a response element in the
 * [ListWorkloadIdentityProviderOutboundSigners](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviderOutboundSigners.html)
 * operation. It is the flat form of what
 * [WorkloadIdentityOutboundSigners](https://docs.aws.amazon.com/IAM/latest/APIReference/API_WorkloadIdentityOutboundSigners.html) reports
 * per credential format, so `SignerType` tells you an entry's format and which member of `Configuration` is set.
 *
 * @public
 */
export interface WorkloadIdentityOutboundSignerSummary {
  /**
   * The credential format of the signer. It is also the value you pass to
   * [DisableWorkloadIdentityProviderOutboundSigner](https://docs.aws.amazon.com/IAM/latest/APIReference/API_DisableWorkloadIdentityProviderOutboundSigner.html)
   * or
   * [EnableWorkloadIdentityProviderOutboundSigner](https://docs.aws.amazon.com/IAM/latest/APIReference/API_EnableWorkloadIdentityProviderOutboundSigner.html)
   * to act on the signers of that format.
   *
   * @public
   */
  SignerType: WorkloadIdentityOutboundSignerTypeType | undefined;

  /**
   * The signer's authority. The `X509` member is set for X.509 signers and the `Jwt` member for JWT signers.
   *
   * @public
   */
  Configuration?: WorkloadIdentityOutboundSignerDetailConfiguration | undefined;

  /**
   * The signer's status. IAM calculates it from the signer's times rather than storing it. The start time counts as inside the signing
   * window and the end time as outside it. Returned for X.509 signers only.
   *
   * - `IN_TRANSITION` – Attached, but `StartSigningTime` has not arrived. IAM publishes the signer's trust material so that verifiers can
   *   obtain it before the signer starts signing.
   * - `ACTIVE` – Signing new credentials. This is the only status that issues credentials.
   * - `VALIDATING` – No longer signing, but IAM still publishes the signer's trust material, so credentials it issued still verify.
   * - `INACTIVE` – Retired. The signer neither signs nor verifies.
   *
   * @public
   */
  Status?: WorkloadIdentityOutboundSignerStatusType | undefined;

  /**
   * The JSON Web Signature (JWS) algorithm, `alg`, that the signer uses. Returned for JWT signers only.
   *
   * @public
   */
  SigningAlgorithm?: string | undefined;

  /**
   * The date and time, in ISO 8601 date-time format, when the signer starts or started signing. For JWT signers, this is when the provider
   * was created.
   *
   * @public
   */
  StartSigningTime: Date | undefined;

  /**
   * The date and time, in ISO 8601 date-time format, when the signer stops or stopped signing. Absent while there is no end to the signing
   * window. Returned for X.509 signers only.
   *
   * @public
   */
  EndSigningTime?: Date | undefined;

  /**
   * The date and time, in ISO 8601 date-time format, when the signer's trust material stops being published. Absent while the trust
   * material remains published. Returned for X.509 signers only.
   *
   * @public
   */
  DiscoveryExpirationTime?: Date | undefined;
}

/**
 * Contains the response to a successful
 * [ListWorkloadIdentityProviderOutboundSigners](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviderOutboundSigners.html)
 * request.
 *
 * @public
 */
export interface ListWorkloadIdentityProviderOutboundSignersResponse {
  /**
   * The outbound signers on this page. The list is empty when the provider has no signers.
   *
   * @public
   */
  OutboundSigners: WorkloadIdentityOutboundSignerSummary[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityProvidersRequest {
  /**
   * The collection to list. `ACCOUNT` lists the providers in your account and `ORGANIZATION` lists the providers in your organization. If
   * you do not include this parameter, it defaults to `ACCOUNT`.
   *
   * @public
   */
  ResourceScope?: WorkloadIdentityProviderScopeType | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * @public
   */
  Marker?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist
   * beyond the maximum you specify, the `IsTruncated` response element is `true`. Note that IAM might return fewer results, even when there
   * are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a value to include
   * in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * Contains information about one workload identity provider. This data type is used as a response element in the
 * [ListWorkloadIdentityProviders](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviders.html) operation.
 *
 * The entry is trimmed for enumeration, so a principal that is granted the list operation does not thereby read every provider's full
 * configuration. To read a provider whole, call
 * [GetWorkloadIdentityProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityProvider.html).
 *
 * @public
 */
export interface WorkloadIdentityProviderListEntry {
  /**
   * The Amazon Resource Name (ARN) specifying the provider. For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The friendly name that identifies the provider.
   *
   * @public
   */
  ProviderName: string | undefined;

  /**
   * The unique identifier of the provider, which does not change for the life of the provider. IAM prefixes it with `AWPA` for an
   * account-scoped provider and `AWPO` for an organization-scoped provider.
   *
   * @public
   */
  ProviderId: string | undefined;

  /**
   * The scope the provider was created at.
   *
   * @public
   */
  ResourceScope: WorkloadIdentityProviderScopeType | undefined;

  /**
   * The naming scheme of the identifiers minted under the provider. `SPIFFE` roots every identifier at the provider's domain, and `NONE`
   * renders the path alone.
   *
   * @public
   */
  Scheme: WorkloadIdentityProviderSchemeType | undefined;

  /**
   * The description of the provider. Present only when the provider carries one.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The rendered naming root of the provider. Present only when a domain is claimed.
   *
   * @public
   */
  WorkloadIdentityDomain?: string | undefined;

  /**
   * The date and time, in ISO 8601 date-time format, when the provider was created.
   *
   * @public
   */
  CreateDate: Date | undefined;
}

/**
 * Contains the response to a successful
 * [ListWorkloadIdentityProviders](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviders.html) request.
 *
 * @public
 */
export interface ListWorkloadIdentityProvidersResponse {
  /**
   * A list of providers. The list is empty when the collection holds no provider.
   *
   * @public
   */
  WorkloadIdentityProviders: WorkloadIdentityProviderListEntry[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityProviderTagsRequest {
  /**
   * The Amazon Resource Name (ARN) of the workload identity provider for which you want to see the list of tags.
   *
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * Omit it on the first call.
   *
   * @public
   */
  Marker?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of tags you want in the response. If additional tags exist beyond
   * the maximum you specify, the `IsTruncated` response element is `true`.
   *
   * There is no default value, so a request that omits this parameter leaves the page size to the service. IAM might return fewer results
   * even when there are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a
   * value to include in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * Contains the response to a successful
 * [ListWorkloadIdentityProviderTags](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviderTags.html)
 * request.
 *
 * @public
 */
export interface ListWorkloadIdentityProviderTagsResponse {
  /**
   * The tags that are currently attached to the workload identity provider. Each tag consists of a key name and an associated value. The
   * list is empty when the provider carries no tags.
   *
   * @public
   */
  Tags: Tag[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityTemplatesRequest {
  /**
   * The Amazon Resource Name (ARN) of the workload identity provider whose templates are listed.
   *
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * The scope to list templates at.
   *
   * @public
   */
  ResourceScope?: WorkloadIdentityResourceScopeType | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * @public
   */
  Marker?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist
   * beyond the maximum you specify, the `IsTruncated` response element is `true`. Note that IAM might return fewer results, even when there
   * are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a value to include
   * in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;

  /**
   * A filter expression that narrows the page to templates whose attestation policy admits a given service principal.
   *
   * The only supported attribute is `service_principal` and the only supported filter type is `=`, so an expression reads
   * `service_principal = "eks.amazonaws.com"`. The value is the service principal as it is written in a policy, for example
   * `eks.amazonaws.com`. Whitespace around `=` is optional. If you omit the filter, the list is not filtered. A filter that is present but
   * blank is rejected. A value that IAM does not recognize as a service principal returns `InvalidInputException` rather than an empty
   * page.
   *
   * @public
   */
  Filter?: string | undefined;
}

/**
 * Contains information about one workload identity template, as the template appears on a
 * [ListWorkloadIdentityTemplates](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityTemplates.html) page.
 *
 * The summary does not carry the attestation policy or the tags. Both are read through their own operations,
 * [GetWorkloadIdentityTemplateAttestationPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityTemplateAttestationPolicy.html)
 * and [ListWorkloadIdentityTemplateTags](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityTemplateTags.html).
 *
 * @public
 */
export interface WorkloadIdentityTemplateSummary {
  /**
   * The name of the template, and the leaf of its own resource ARN.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The template's own Amazon Resource Name (ARN). For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  Arn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the provider the template was created under.
   *
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * The scope the template is stored at.
   *
   * @public
   */
  ResourceScope: WorkloadIdentityResourceScopeType | undefined;

  /**
   * The description of the template.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The namespace the pattern sits under.
   *
   * @public
   */
  PathPrefix?: string | undefined;

  /**
   * The pattern that workload identifiers are rendered from.
   *
   * @public
   */
  PathPattern: string | undefined;

  /**
   * The date and time, in ISO 8601 date-time format, when the template was created.
   *
   * @public
   */
  CreateDate: Date | undefined;
}

/**
 * Contains the response to a successful
 * [ListWorkloadIdentityTemplates](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityTemplates.html) request.
 *
 * @public
 */
export interface ListWorkloadIdentityTemplatesResponse {
  /**
   * A list of templates. The list is empty when nothing matches.
   *
   * @public
   */
  WorkloadIdentityTemplates: WorkloadIdentityTemplateSummary[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityTemplateTagsRequest {
  /**
   * The Amazon Resource Name (ARN) of the workload identity template for which you want to see the list of tags.
   *
   * @public
   */
  WorkloadIdentityTemplateArn: string | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * Omit it on the first call.
   *
   * @public
   */
  Marker?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of tags you want in the response. If additional tags exist beyond
   * the maximum you specify, the `IsTruncated` response element is `true`.
   *
   * There is no default value, so a request that omits this parameter leaves the page size to the service. IAM might return fewer results
   * even when there are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a
   * value to include in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * Contains the response to a successful
 * [ListWorkloadIdentityTemplateTags](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityTemplateTags.html)
 * request.
 *
 * @public
 */
export interface ListWorkloadIdentityTemplateTagsResponse {
  /**
   * The tags that are currently attached to the workload identity template. Each tag consists of a key name and an associated value. The
   * list is empty when the template carries no tags.
   *
   * @public
   */
  Tags: Tag[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface PutAccountPropertiesRequest {
  /**
   * A map of property key-value pairs to set. All keys must belong to the same namespace.
   *
   * Each key uses the format `Namespace/PropertyName`. The key must contain exactly one `/` separating the namespace from the property
   * name, and cannot start or end with `/`.
   *
   * The service validates each value based on the property key's expected type. For example, boolean properties expect `true` or `false`.
   *
   * @public
   */
  Properties: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface PutAccountPropertiesResponse {}

/**
 * @public
 */
export interface PutGroupPolicyRequest {
  /**
   * The name of the group to associate the policy with.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-.
   *
   * @public
   */
  GroupName: string | undefined;

  /**
   * The name of the policy document.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  PolicyName: string | undefined;

  /**
   * The policy document.
   *
   * You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in
   * JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface PutRolePermissionsBoundaryRequest {
  /**
   * The name (friendly name, not ARN) of the IAM role for which you want to set the permissions boundary.
   *
   * @public
   */
  RoleName: string | undefined;

  /**
   * The ARN of the managed policy that is used to set the permissions boundary for the role.
   *
   * A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant
   * permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn
   * more, see [Permissions boundaries for IAM entities](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)
   * in the *IAM User Guide*.
   *
   * For more information about policy types, see [Policy
   * types](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types) in the *IAM User Guide*.
   *
   * @public
   */
  PermissionsBoundary: string | undefined;
}

/**
 * @public
 */
export interface PutRolePolicyRequest {
  /**
   * The name of the role to associate the policy with.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  RoleName: string | undefined;

  /**
   * The name of the policy document.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  PolicyName: string | undefined;

  /**
   * The policy document.
   *
   * You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in
   * JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface PutUserPermissionsBoundaryRequest {
  /**
   * The name (friendly name, not ARN) of the IAM user for which you want to set the permissions boundary.
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The ARN of the managed policy that is used to set the permissions boundary for the user.
   *
   * A permissions boundary policy defines the maximum permissions that identity-based policies can grant to an entity, but does not grant
   * permissions. Permissions boundaries do not define the maximum permissions that a resource-based policy can grant to an entity. To learn
   * more, see [Permissions boundaries for IAM entities](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html)
   * in the *IAM User Guide*.
   *
   * For more information about policy types, see [Policy
   * types](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types) in the *IAM User Guide*.
   *
   * @public
   */
  PermissionsBoundary: string | undefined;
}

/**
 * @public
 */
export interface PutUserPolicyRequest {
  /**
   * The name of the user to associate the policy with.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The name of the policy document.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  PolicyName: string | undefined;

  /**
   * The policy document.
   *
   * You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in
   * JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface PutWorkloadIdentityProviderResourcePolicyRequest {
  /**
   * The Amazon Resource Name (ARN) of the provider to attach the policy to.
   *
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * The resource policy to attach, written whole.
   *
   * Application-level quotas can bind sooner than the length constraint shown here, in which case the request returns
   * `LimitExceededException`.
   *
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface PutWorkloadIdentityProviderResourcePolicyResponse {}

/**
 * @public
 */
export interface PutWorkloadIdentityTemplateAttestationPolicyRequest {
  /**
   * The Amazon Resource Name (ARN) of the template whose policy is set.
   *
   * @public
   */
  WorkloadIdentityTemplateArn: string | undefined;

  /**
   * The attestation policy to set on the template.
   *
   * The policy's conditions must fit the template's stored `PathPattern`. A policy that does not returns `InvalidInputException`.
   *
   * @public
   */
  AttestationPolicy: string | undefined;
}

/**
 * @public
 */
export interface PutWorkloadIdentityTemplateAttestationPolicyResponse {}

/**
 * @public
 */
export interface RejectDelegationRequestRequest {
  /**
   * The unique identifier of the delegation request to reject.
   *
   * @public
   */
  DelegationRequestId: string | undefined;

  /**
   * Optional notes explaining the reason for rejecting the delegation request.
   *
   * @public
   */
  Notes?: string | undefined;
}

/**
 * @public
 */
export interface RemoveClientIDFromOpenIDConnectProviderRequest {
  /**
   * The Amazon Resource Name (ARN) of the IAM OIDC provider resource to remove the client ID from. You can get a list of OIDC provider ARNs
   * by using the [ListOpenIDConnectProviders](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListOpenIDConnectProviders.html)
   * operation.
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * The client ID (also known as audience) to remove from the IAM OIDC provider resource. For more information about client IDs, see
   * [CreateOpenIDConnectProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateOpenIDConnectProvider.html).
   *
   * @public
   */
  ClientID: string | undefined;
}

/**
 * @public
 */
export interface RemoveRoleFromInstanceProfileRequest {
  /**
   * The name of the instance profile to update.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  InstanceProfileName: string | undefined;

  /**
   * The name of the role to remove.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  RoleName: string | undefined;
}

/**
 * @public
 */
export interface RemoveUserFromGroupRequest {
  /**
   * The name of the group to update.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  GroupName: string | undefined;

  /**
   * The name of the user to remove.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;
}

/**
 * @public
 */
export interface ResetServiceSpecificCredentialRequest {
  /**
   * The name of the IAM user associated with the service-specific credential. If this value is not specified, then the operation assumes
   * the user whose credentials are used to call the operation.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName?: string | undefined;

  /**
   * The unique identifier of the service-specific credential.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters that can consist of any
   * upper or lowercased letter or digit.
   *
   * @public
   */
  ServiceSpecificCredentialId: string | undefined;
}

/**
 * @public
 */
export interface ResetServiceSpecificCredentialResponse {
  /**
   * A structure with details about the updated service-specific credential, including the new password.
   *
   * > **Important:** This is the **only** time that you can access the password. You cannot recover the password later, but you can reset
   * > it again.
   *
   * @public
   */
  ServiceSpecificCredential?: ServiceSpecificCredential | undefined;
}

/**
 * @public
 */
export interface ResyncMFADeviceRequest {
  /**
   * The name of the user whose MFA device you want to resynchronize.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * Serial number that uniquely identifies the MFA device.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  SerialNumber: string | undefined;

  /**
   * An authentication code emitted by the device.
   *
   * The format for this parameter is a sequence of six digits.
   *
   * @public
   */
  AuthenticationCode1: string | undefined;

  /**
   * A subsequent authentication code emitted by the device.
   *
   * The format for this parameter is a sequence of six digits.
   *
   * @public
   */
  AuthenticationCode2: string | undefined;
}

/**
 * @public
 */
export interface SendDelegationTokenRequest {
  /**
   * The unique identifier of the delegation request for which to send the token.
   *
   * @public
   */
  DelegationRequestId: string | undefined;
}

/**
 * @public
 */
export interface SetDefaultPolicyVersionRequest {
  /**
   * The Amazon Resource Name (ARN) of the IAM policy whose default version you want to set.
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  PolicyArn: string | undefined;

  /**
   * The version of the policy to set as the default (operative) version.
   *
   * For more information about managed policy versions, see [Versioning for managed
   * policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html) in the *IAM User Guide*.
   *
   * @public
   */
  VersionId: string | undefined;
}

/**
 * @public
 */
export interface SetSecurityTokenServicePreferencesRequest {
  /**
   * The version of the global endpoint token. Version 1 tokens are valid only in Amazon Web Services Regions that are available by default.
   * These tokens do not work in manually enabled Regions, such as Asia Pacific (Hong Kong). Version 2 tokens are valid in all Regions.
   * However, version 2 tokens are longer and might affect systems where you temporarily store tokens.
   *
   * For information, see [Activating and deactivating STS in an Amazon Web Services
   * Region](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html) in the *IAM User Guide*.
   *
   * @public
   */
  GlobalEndpointTokenVersion: GlobalEndpointTokenVersion | undefined;
}

/**
 * Contains information about a condition context key. It includes the name of the key and specifies the value (or values, if the context
 * key supports multiple values) to use in the simulation. This information is used when evaluating the `Condition` elements of the input
 * policies.
 *
 * This data type is used as an input parameter to
 * [SimulateCustomPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulateCustomPolicy.html) and
 * [SimulatePrincipalPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulatePrincipalPolicy.html).
 *
 * @public
 */
export interface ContextEntry {
  /**
   * The full name of a condition context key, including the service prefix. For example, `aws:SourceIp` or `s3:VersionId`.
   *
   * @public
   */
  ContextKeyName?: string | undefined;

  /**
   * The value (or values, if the condition context key supports multiple values) to provide to the simulation when the key is referenced by
   * a `Condition` element in an input policy.
   *
   * @public
   */
  ContextKeyValues?: string[] | undefined;

  /**
   * The data type of the value (or values) specified in the `ContextKeyValues` parameter.
   *
   * @public
   */
  ContextKeyType?: ContextKeyTypeEnum | undefined;
}

/**
 * Represents one level of an Organizations hierarchy—the organization root, an organizational unit (OU), or an account—together with the
 * service control policies (SCPs) that apply at that level. Each element in the list represents one level of the hierarchy, ordered from
 * the organization root down to the account.
 *
 * For more information about SCPs, see [Service control policies
 * (SCPs)](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html) in the *Organizations User Guide*.
 *
 * @public
 */
export interface OrderedOrganizationPolicyType {
  /**
   * A list of SCP documents that apply at this level of the Organizations hierarchy. Each document is specified as a string containing the
   * complete, valid JSON text of an SCP.
   *
   * @public
   */
  ServiceControlPolicyInputList?: string[] | undefined;
}

/**
 * @public
 */
export interface SimulateCustomPolicyRequest {
  /**
   * A list of policy documents to include in the simulation. Each document is specified as a string containing the complete, valid JSON
   * text of an IAM policy. Do not include any resource-based policies in this parameter. Any resource-based policy must be submitted with
   * the `ResourcePolicy` parameter. The policies cannot be "scope-down" policies, such as you could include in a call to
   * [GetFederationToken](https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetFederationToken.html) or one of the
   * [AssumeRole](https://docs.aws.amazon.com/IAM/latest/APIReference/API_AssumeRole.html) API operations. In other words, do not use
   * policies designed to restrict what a user can do while using the temporary credentials.
   *
   * The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the
   * maximum character counts of a managed policy with no whitespaces, see [IAM and STS character
   * quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length).
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  PolicyInputList: string[] | undefined;

  /**
   * The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that an IAM entity can have. You
   * can input only one permissions boundary when you pass a policy to this operation. For more information about permissions boundaries,
   * see [Permissions boundaries for IAM entities](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html) in
   * the *IAM User Guide*. The policy input is specified as a string that contains the complete, valid JSON text of a permissions boundary
   * policy.
   *
   * The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the
   * maximum character counts of a managed policy with no whitespaces, see [IAM and STS character
   * quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length).
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  PermissionsBoundaryPolicyInputList?: string[] | undefined;

  /**
   * An ordered list of service control policies (SCPs) to include in the simulation. Each element represents one level of an Organizations
   * hierarchy, from the organization root to the account.
   *
   * The simulator evaluates SCPs in the order that you provide, consistent with how Organizations enforces SCPs. The first element must
   * represent the organization root, and the last element must represent the account. Any elements between them represent organizational
   * units (OUs) in descending order.
   *
   * Use this parameter to simulate the effect of an SCP hierarchy without calling
   * [SimulatePrincipalPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulatePrincipalPolicy.html).
   *
   * @public
   */
  OrderedOrganizationPolicyInputList?: OrderedOrganizationPolicyType[] | undefined;

  /**
   * A list of names of API operations to evaluate in the simulation. Each operation is evaluated against each resource. Each operation must
   * include the service identifier, such as `iam:CreateUser`. This operation does not support using wildcards (*) in an action name.
   *
   * @public
   */
  ActionNames: string[] | undefined;

  /**
   * A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value
   * defaults to `*` (all resources). Each API in the `ActionNames` parameter is evaluated for each resource in this list. The simulation
   * determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that
   * don't exist in your account.
   *
   * The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the
   * simulation, then you must include the policy as a string in the `ResourcePolicy` parameter.
   *
   * If you include a `ResourcePolicy`, then it must be applicable to all of the resources included in the simulation or you receive an
   * invalid input error.
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * > **Note:** Simulation of resource-based policies isn't supported for IAM roles.
   *
   * @public
   */
  ResourceArns?: string[] | undefined;

  /**
   * A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this
   * policy attached. You can include only one resource-based policy in a simulation.
   *
   * The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the
   * maximum character counts of a managed policy with no whitespaces, see [IAM and STS character
   * quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length).
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * > **Note:** Simulation of resource-based policies isn't supported for IAM roles.
   *
   * @public
   */
  ResourcePolicy?: string | undefined;

  /**
   * An ARN representing the Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its
   * owner in the resource ARN. Examples of resource ARNs include an S3 bucket or object. If `ResourceOwner` is specified, it is also used
   * as the account owner of any `ResourcePolicy` included in the simulation. If the `ResourceOwner` parameter is not specified, then the
   * owner of the resources and the resource policy defaults to the account of the identity provided in `CallerArn`. This parameter is
   * required only if you specify a resource-based policy and account that owns the resource is different from the account that owns the
   * simulated calling user `CallerArn`.
   *
   * The ARN for an account uses the following syntax: `arn:aws:iam::AWS-account-ID:root`. For example, to represent the account with the
   * 112233445566 ID, use the following ARN: `arn:aws:iam::112233445566-ID:root`.
   *
   * @public
   */
  ResourceOwner?: string | undefined;

  /**
   * The ARN of the IAM user, group, or role that you want to use as the simulated caller of the API operations. `CallerArn` is required if
   * you include a `ResourcePolicy` so that the policy's `Principal` element has a value to use in evaluating the policy.
   *
   * You cannot specify the ARN of an assumed role, federated user, or a service principal.
   *
   * @public
   */
  CallerArn?: string | undefined;

  /**
   * A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated
   * IAM permissions policies, the corresponding value is supplied.
   *
   * @public
   */
  ContextEntries?: ContextEntry[] | undefined;

  /**
   * Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations
   * of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required
   * resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit
   * this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the
   * simulation.
   *
   * Each of the Amazon EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an
   * EBS volume, then you must specify that volume as a resource. If the Amazon EC2 scenario includes VPC, then you must supply the network
   * interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the Amazon EC2
   * scenario options, see [Supported platforms](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html) in
   * the *Amazon EC2 User Guide*.
   *
   * - **EC2-VPC-InstanceStore**
   *
   *   instance, image, security group, network interface
   * - **EC2-VPC-InstanceStore-Subnet**
   *
   *   instance, image, security group, network interface, subnet
   * - **EC2-VPC-EBS**
   *
   *   instance, image, security group, network interface, volume
   * - **EC2-VPC-EBS-Subnet**
   *
   *   instance, image, security group, network interface, subnet, volume
   *
   * @public
   */
  ResourceHandlingOption?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist
   * beyond the maximum you specify, the `IsTruncated` response element is `true`.
   *
   * If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there
   * are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a value to include
   * in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * Contains the row and column of a location of a `Statement` element in a policy document.
 *
 * This data type is used as a member of the `Statement` type.
 *
 * @public
 */
export interface Position {
  /**
   * The line containing the specified position in the document.
   *
   * @public
   */
  Line?: number | undefined;

  /**
   * The column in the line containing the specified position in the document.
   *
   * @public
   */
  Column?: number | undefined;
}

/**
 * Contains a reference to a `Statement` element in a policy document that determines the result of the simulation.
 *
 * This data type is used by the `MatchedStatements` member of the `EvaluationResult` type.
 *
 * @public
 */
export interface Statement {
  /**
   * The identifier of the policy that was provided as an input.
   *
   * @public
   */
  SourcePolicyId?: string | undefined;

  /**
   * The type of the policy.
   *
   * @public
   */
  SourcePolicyType?: PolicySourceType | undefined;

  /**
   * The row and column of the beginning of the `Statement` in an IAM policy.
   *
   * @public
   */
  StartPosition?: Position | undefined;

  /**
   * The row and column of the end of a `Statement` in an IAM policy.
   *
   * @public
   */
  EndPosition?: Position | undefined;
}

/**
 * Contains information about the effect that Organizations has on a policy simulation.
 *
 * @public
 */
export interface OrganizationsDecisionDetail {
  /**
   * Specifies whether the simulated operation is allowed by the Organizations service control policies that impact the simulated user's
   * account.
   *
   * @public
   */
  AllowedByOrganizations?: boolean | undefined;
}

/**
 * Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM
 * entity.
 *
 * @public
 */
export interface PermissionsBoundaryDecisionDetail {
  /**
   * Specifies whether an action is allowed by a permissions boundary that is applied to an IAM entity (user or role). A value of `true`
   * means that the permissions boundary does not deny the action. This means that the policy includes an `Allow` statement that matches the
   * request. In this case, if an identity-based policy also allows the action, the request is allowed. A value of `false` means that either
   * the requested action is not allowed (implicitly denied) or that the action is explicitly denied by the permissions boundary. In both of
   * these cases, the action is not allowed, regardless of the identity-based policy.
   *
   * @public
   */
  AllowedByPermissionsBoundary?: boolean | undefined;
}

/**
 * Contains the result of the simulation of a single API operation call on a single resource.
 *
 * This data type is used by a member of the
 * [EvaluationResult](https://docs.aws.amazon.com/IAM/latest/APIReference/API_EvaluationResult.html) data type.
 *
 * @public
 */
export interface ResourceSpecificResult {
  /**
   * The name of the simulated resource, in Amazon Resource Name (ARN) format.
   *
   * @public
   */
  EvalResourceName: string | undefined;

  /**
   * The result of the simulation of the simulated API operation on the resource specified in `EvalResourceName`.
   *
   * @public
   */
  EvalResourceDecision: PolicyEvaluationDecisionType | undefined;

  /**
   * A list of the statements in the input policies that determine the result for this part of the simulation. Remember that even if
   * multiple statements allow the operation on the resource, if *any* statement denies that operation, then the explicit deny overrides any
   * allow. In addition, the deny statement is the only entry included in the result.
   *
   * @public
   */
  MatchedStatements?: Statement[] | undefined;

  /**
   * A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This
   * list is used when a list of ARNs is included in the `ResourceArns` parameter instead of "*". If you do not specify individual
   * resources, by setting `ResourceArns` to "*" or by not including the `ResourceArns` parameter, then any missing context values are
   * instead included under the `EvaluationResults` section. To discover the context keys used by a set of policies, you can call
   * [GetContextKeysForCustomPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetContextKeysForCustomPolicy.html) or
   * [GetContextKeysForPrincipalPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetContextKeysForPrincipalPolicy.html).
   *
   * @public
   */
  MissingContextValues?: string[] | undefined;

  /**
   * Additional details about the results of the evaluation decision on a single resource. This parameter is returned only for cross-account
   * simulations. This parameter explains how each policy type contributes to the resource-specific evaluation decision.
   *
   * @public
   */
  EvalDecisionDetails?: Record<string, PolicyEvaluationDecisionType> | undefined;

  /**
   * Contains information about the effect that a permissions boundary has on a policy simulation when that boundary is applied to an IAM
   * entity.
   *
   * @public
   */
  PermissionsBoundaryDecisionDetail?: PermissionsBoundaryDecisionDetail | undefined;
}

/**
 * Contains the results of a simulation.
 *
 * This data type is used by the return parameter of `SimulateCustomPolicy` and `SimulatePrincipalPolicy`.
 *
 * > **Important:**
 * >
 * > The simulator now returns a single `EvaluationResult` per action, regardless of how many resource ARNs are provided. Previously,
 * > simulating one action against N resources returned N evaluation results, each containing the same aggregate decision. The top-level
 * > fields (`EvalDecision`, `MatchedStatements`, `MissingContextValues`, `EvalDecisionDetails`) now represent the *aggregate* decision
 * > across all requested resources. The top-level `EvalDecision` reflects the most restrictive decision across all resources (for
 * > example, if any resource produces `explicitDeny`, the top-level decision is `explicitDeny`).
 * >
 * > To see the decision for each individual resource, use `ResourceSpecificResults`. If your application parses evaluation results per
 * > resource ARN, update your code to read per-resource decisions from `ResourceSpecificResults` rather than from the top-level result.
 *
 * @public
 */
export interface EvaluationResult {
  /**
   * The name of the API operation tested on the indicated resource.
   *
   * @public
   */
  EvalActionName: string | undefined;

  /**
   * The ARN template for the simulated resource type (for example, `arn:$\{Partition\}:s3:::$\{BucketName\}/$\{KeyName\}`), or `*` if no
   * ARN format is defined for the action. This is not a specific customer-provided resource ARN. To find the decision for a specific
   * resource, use `ResourceSpecificResults`.
   *
   * > **Note:** If you previously relied on `EvalResourceName` to identify which specific resource a result applies to, you must now use
   * > the `EvalResourceName` field within individual entries in `ResourceSpecificResults` instead.
   *
   * @public
   */
  EvalResourceName?: string | undefined;

  /**
   * The result of the simulation.
   *
   * @public
   */
  EvalDecision: PolicyEvaluationDecisionType | undefined;

  /**
   * A list of the statements in the input policies that determine the result for this scenario. Remember that even if multiple statements
   * allow the operation on the resource, if only one statement denies that operation, then the explicit deny overrides any allow. In
   * addition, the deny statement is the only entry included in the result.
   *
   * In the top-level result, this field contains the union of matched statements across all requested resources. Only statements that
   * contributed to the reported decision are included. For per-resource matched statements, see `ResourceSpecificResults`. This field
   * doesn't include statements from service control policies (SCPs). Only statements from identity-based and resource-based policies appear
   * here.
   *
   * @public
   */
  MatchedStatements?: Statement[] | undefined;

  /**
   * A list of context keys that are required by the included input policies but that were not provided by one of the input parameters. This
   * list is used when the resource in a simulation is "*", either explicitly, or when the `ResourceArns` parameter blank. If you include a
   * list of resources, then any missing context values are instead included under the `ResourceSpecificResults` section. To discover the
   * context keys used by a set of policies, you can call
   * [GetContextKeysForCustomPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetContextKeysForCustomPolicy.html) or
   * [GetContextKeysForPrincipalPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetContextKeysForPrincipalPolicy.html).
   *
   * In the top-level result, this field contains the deduplicated set of missing context values across all requested resources. This field
   * doesn't include context keys referenced by service control policies (SCPs). Only context keys referenced by identity-based and
   * resource-based policies appear here.
   *
   * @public
   */
  MissingContextValues?: string[] | undefined;

  /**
   * A structure that details how Organizations and its service control policies affect the results of the simulation. Only applies if the
   * simulated user's account is part of an organization.
   *
   * For resources that don't support organization-level evaluation, this field is omitted from the top-level result. For per-resource
   * details, see `ResourceSpecificResults`.
   *
   * @public
   */
  OrganizationsDecisionDetail?: OrganizationsDecisionDetail | undefined;

  /**
   * Contains information about the effect that a permissions boundary has on a policy simulation when the boundary is applied to an IAM
   * entity.
   *
   * @public
   */
  PermissionsBoundaryDecisionDetail?: PermissionsBoundaryDecisionDetail | undefined;

  /**
   * Additional details about the results of the cross-account evaluation decision. This parameter is populated for only cross-account
   * simulations. It contains a brief summary of how each policy type contributes to the final evaluation decision.
   *
   * In the top-level result, this map reports the most restrictive decision per policy type across all requested resources.
   *
   * If the simulation evaluates policies within the same account and includes a resource ARN, then the parameter is present but the
   * response is empty. If the simulation evaluates policies within the same account and specifies all resources (`*`), then the parameter
   * is not returned.
   *
   * When you make a cross-account request, Amazon Web Services evaluates the request in the trusting account and the trusted account. The
   * request is allowed only if both evaluations return `true`. For more information about how policies are evaluated, see [Evaluating
   * policies within a single
   * account](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#policy-eval-basics).
   *
   * If an Organizations SCP included in the evaluation denies access, the simulation ends. In this case, policy evaluation does not proceed
   * any further and this parameter is not returned.
   *
   * @public
   */
  EvalDecisionDetails?: Record<string, PolicyEvaluationDecisionType> | undefined;

  /**
   * The individual results of the simulation of the API operation specified in EvalActionName on each resource.
   *
   * @public
   */
  ResourceSpecificResults?: ResourceSpecificResult[] | undefined;
}

/**
 * Contains the response to a successful
 * [SimulatePrincipalPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulatePrincipalPolicy.html) or
 * [SimulateCustomPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulateCustomPolicy.html) request.
 *
 * @public
 */
export interface SimulatePolicyResponse {
  /**
   * The results of the simulation.
   *
   * @public
   */
  EvaluationResults?: EvaluationResult[] | undefined;

  /**
   * A flag that indicates whether there are more items to return. If your results were truncated, you can make a subsequent pagination
   * request using the `Marker` request parameter to retrieve more items. Note that IAM might return fewer than the `MaxItems` number of
   * results even when there are more results available. We recommend that you check `IsTruncated` after every call to ensure that you
   * receive all your results.
   *
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * When `IsTruncated` is `true`, this element is present and contains the value to use for the `Marker` parameter in a subsequent
   * pagination request.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * Identifies one or more inline policies that are embedded in IAM users, groups, or roles, by the name of the policy together with the
 * type and name of the entity that it is attached to. Wildcard characters in the entity name can match multiple entities, so a single
 * identifier can select more than one attached inline policy.
 *
 * @public
 */
export interface InlinePolicyIdentifierType {
  /**
   * The name of the inline policy.
   *
   * @public
   */
  PolicyName: string | undefined;

  /**
   * The type of IAM entity that the inline policy is attached to.
   *
   * @public
   */
  AttachmentType: AttachmentType | undefined;

  /**
   * The name of the IAM user, group, or role that the inline policy is attached to. Wildcard characters are supported to match multiple
   * entities: use at most one `*` (matches any sequence of characters, including none), and any number of `?` (each matches exactly one
   * character).
   *
   * @public
   */
  AttachmentName: string | undefined;
}

/**
 * Identifies one or more policies as a union type. Specify exactly one of `PolicyType`, `PolicyArn`, or `InlinePolicyIdentifier` to
 * identify policies by their type, by Amazon Resource Name (ARN), or by the name of an inline policy and the entity it is attached to.
 *
 * @public
 */
export type PolicyIdentifier =
  | PolicyIdentifier.InlinePolicyIdentifierMember
  | PolicyIdentifier.PolicyArnMember
  | PolicyIdentifier.PolicyTypeMember
  | PolicyIdentifier.$UnknownMember;

/**
 * @public
 */
export namespace PolicyIdentifier {
  /**
   * The policy type to identify. All policies of the specified type are matched.
   *
   * @public
   */
  export interface PolicyTypeMember {
    PolicyType: PolicyIdentifierPolicyType;
    PolicyArn?: never;
    InlinePolicyIdentifier?: never;
    $unknown?: never;
  }

  /**
   * The Amazon Resource Name (ARN) of an Amazon Web Services managed policy or a customer managed policy that is attached to an IAM user,
   * group, or role. Wildcard characters are supported in the resource name portion of the ARN to match multiple managed policies: use at
   * most one `*` (matches any sequence of characters, including none), and any number of `?` (each matches exactly one character).
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  export interface PolicyArnMember {
    PolicyType?: never;
    PolicyArn: string;
    InlinePolicyIdentifier?: never;
    $unknown?: never;
  }

  /**
   * An inline policy identifier consisting of a policy name and the entity it is attached to. Wildcard characters (`*` and `?`) in the
   * entity name can match multiple entities.
   *
   * @public
   */
  export interface InlinePolicyIdentifierMember {
    PolicyType?: never;
    PolicyArn?: never;
    InlinePolicyIdentifier: InlinePolicyIdentifierType;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    PolicyType?: never;
    PolicyArn?: never;
    InlinePolicyIdentifier?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    PolicyType: (value: PolicyIdentifierPolicyType) => T;
    PolicyArn: (value: string) => T;
    InlinePolicyIdentifier: (value: InlinePolicyIdentifierType) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface SimulatePrincipalPolicyRequest {
  /**
   * The Amazon Resource Name (ARN) of a user, group, or role whose policies you want to include in the simulation. If you specify a user,
   * group, or role, the simulation includes all policies that are associated with that entity. If you specify a user, the simulation also
   * includes all policies that are attached to any groups the user belongs to.
   *
   * The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the
   * maximum character counts of a managed policy with no whitespaces, see [IAM and STS character
   * quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length).
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  PolicySourceArn: string | undefined;

  /**
   * An optional list of additional policy documents to include in the simulation. Each document is specified as a string containing the
   * complete, valid JSON text of an IAM policy.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  PolicyInputList?: string[] | undefined;

  /**
   * The IAM permissions boundary policy to simulate. The permissions boundary sets the maximum permissions that the entity can have. You
   * can input only one permissions boundary when you pass a policy to this operation. An IAM entity can only have one permissions boundary
   * in effect at a time. For example, if a permissions boundary is attached to an entity and you pass in a different permissions boundary
   * policy using this parameter, then the new permissions boundary policy is used for the simulation. For more information about
   * permissions boundaries, see [Permissions boundaries for IAM
   * entities](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html) in the *IAM User Guide*. The policy input
   * is specified as a string containing the complete, valid JSON text of a permissions boundary policy.
   *
   * The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the
   * maximum character counts of a managed policy with no whitespaces, see [IAM and STS character
   * quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length).
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  PermissionsBoundaryPolicyInputList?: string[] | undefined;

  /**
   * A list of policies to exclude from the simulation. Use this parameter to test what the simulation result would be if a policy were
   * removed, without changing which policies are actually attached to the principal identified by `PolicySourceArn`.
   *
   * Each entry is a [PolicyIdentifier](https://docs.aws.amazon.com/IAM/latest/APIReference/API_PolicyIdentifier.html) that identifies one
   * or more policies to exclude by policy type, by Amazon Resource Name (ARN), or by the name of an inline policy and the entity it is
   * attached to.
   *
   * Syntactically invalid identifiers, such as malformed ARNs or wildcards in disallowed positions, cause the request to fail with an
   * `InvalidInput` error. Syntactically valid identifiers that don't match any attached policy are ignored. Resource control policies
   * (RCPs) are not supported in this release; identifiers that target RCPs are also ignored.
   *
   * @public
   */
  PolicyExclusionList?: PolicyIdentifier[] | undefined;

  /**
   * A list of names of API operations to evaluate in the simulation. Each operation is evaluated for each resource. Each operation must
   * include the service identifier, such as `iam:CreateUser`.
   *
   * @public
   */
  ActionNames: string[] | undefined;

  /**
   * A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is not provided, then the value
   * defaults to `*` (all resources). Each API in the `ActionNames` parameter is evaluated for each resource in this list. The simulation
   * determines the access result (allowed or denied) of each combination and reports it in the response. You can simulate resources that
   * don't exist in your account.
   *
   * The simulation does not automatically retrieve policies for the specified resources. If you want to include a resource policy in the
   * simulation, then you must include the policy as a string in the `ResourcePolicy` parameter.
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * > **Note:** Simulation of resource-based policies isn't supported for IAM roles.
   *
   * @public
   */
  ResourceArns?: string[] | undefined;

  /**
   * A resource-based policy to include in the simulation provided as a string. Each resource in the simulation is treated as if it had this
   * policy attached. You can include only one resource-based policy in a simulation.
   *
   * The maximum length of the policy document that you can pass in this operation, including whitespace, is listed below. To view the
   * maximum character counts of a managed policy with no whitespaces, see [IAM and STS character
   * quotas](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length).
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * > **Note:** Simulation of resource-based policies isn't supported for IAM roles.
   *
   * @public
   */
  ResourcePolicy?: string | undefined;

  /**
   * An Amazon Web Services account ID that specifies the owner of any simulated resource that does not identify its owner in the resource
   * ARN. Examples of resource ARNs include an S3 bucket or object. If `ResourceOwner` is specified, it is also used as the account owner of
   * any `ResourcePolicy` included in the simulation. If the `ResourceOwner` parameter is not specified, then the owner of the resources and
   * the resource policy defaults to the account of the identity provided in `CallerArn`. This parameter is required only if you specify a
   * resource-based policy and account that owns the resource is different from the account that owns the simulated calling user
   * `CallerArn`.
   *
   * @public
   */
  ResourceOwner?: string | undefined;

  /**
   * The ARN of the IAM user, group, or role that you want to specify as the simulated caller of the API operations. If you do not specify a
   * `CallerArn`, it defaults to the ARN of the user, group, or role that you specify in `PolicySourceArn`. If you include both a
   * `PolicySourceArn` (for example, `arn:aws:iam::123456789012:user/David`) and a `CallerArn` (for example,
   * `arn:aws:iam::123456789012:user/Bob`), the result is that you simulate calling the API operations as Bob, as if Bob had David's
   * policies.
   *
   * You can specify the ARN of an IAM user, group, or role. You cannot specify the ARN of an assumed role, federated user, or a service
   * principal.
   *
   * `CallerArn` is required if you include a `ResourcePolicy` and the `PolicySourceArn` is not the ARN for an IAM user, group, or role.
   * This is required so that the resource-based policy's `Principal` element has a value to use in evaluating the policy.
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  CallerArn?: string | undefined;

  /**
   * A list of context keys and corresponding values for the simulation to use. Whenever a context key is evaluated in one of the simulated
   * IAM permissions policies, the corresponding value is supplied.
   *
   * @public
   */
  ContextEntries?: ContextEntry[] | undefined;

  /**
   * Specifies the type of simulation to run. Different API operations that support resource-based policies require different combinations
   * of resources. By specifying the type of simulation to run, you enable the policy simulator to enforce the presence of the required
   * resources to ensure reliable simulation results. If your simulation does not match one of the following scenarios, then you can omit
   * this parameter. The following list shows each of the supported scenario values and the resources that you must define to run the
   * simulation.
   *
   * Each of the Amazon EC2 scenarios requires that you specify instance, image, and security group resources. If your scenario includes an
   * EBS volume, then you must specify that volume as a resource. If the Amazon EC2 scenario includes VPC, then you must supply the network
   * interface resource. If it includes an IP subnet, then you must specify the subnet resource. For more information on the Amazon EC2
   * scenario options, see [Supported platforms](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html) in
   * the *Amazon EC2 User Guide*.
   *
   * - **EC2-VPC-InstanceStore**
   *
   *   instance, image, security group, network interface
   * - **EC2-VPC-InstanceStore-Subnet**
   *
   *   instance, image, security group, network interface, subnet
   * - **EC2-VPC-EBS**
   *
   *   instance, image, security group, network interface, volume
   * - **EC2-VPC-EBS-Subnet**
   *
   *   instance, image, security group, network interface, subnet, volume
   *
   * @public
   */
  ResourceHandlingOption?: string | undefined;

  /**
   * Use this only when paginating results to indicate the maximum number of items you want in the response. If additional items exist
   * beyond the maximum you specify, the `IsTruncated` response element is `true`.
   *
   * If you do not include this parameter, the number of items defaults to 100. Note that IAM might return fewer results, even when there
   * are more results available. In that case, the `IsTruncated` response element returns `true`, and `Marker` contains a value to include
   * in the subsequent call that tells the service where to continue from.
   *
   * @public
   */
  MaxItems?: number | undefined;

  /**
   * Use this parameter only when paginating results and only after you receive a response indicating that the results are truncated. Set it
   * to the value of the `Marker` element in the response that you received to indicate where the next call should start.
   *
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface TagInstanceProfileRequest {
  /**
   * The name of the IAM instance profile to which you want to add tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  InstanceProfileName: string | undefined;

  /**
   * The list of tags that you want to attach to the IAM instance profile. Each tag consists of a key name and an associated value.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagMFADeviceRequest {
  /**
   * The unique identifier for the IAM virtual MFA device to which you want to add tags. For virtual MFA devices, the serial number is the
   * same as the ARN.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  SerialNumber: string | undefined;

  /**
   * The list of tags that you want to attach to the IAM virtual MFA device. Each tag consists of a key name and an associated value.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagOpenIDConnectProviderRequest {
  /**
   * The ARN of the OIDC identity provider in IAM to which you want to add tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * The list of tags that you want to attach to the OIDC identity provider in IAM. Each tag consists of a key name and an associated value.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagPolicyRequest {
  /**
   * The ARN of the IAM customer managed policy to which you want to add tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  PolicyArn: string | undefined;

  /**
   * The list of tags that you want to attach to the IAM customer managed policy. Each tag consists of a key name and an associated value.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagRoleRequest {
  /**
   * The name of the IAM role to which you want to add tags.
   *
   * This parameter accepts (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters that consist of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  RoleName: string | undefined;

  /**
   * The list of tags that you want to attach to the IAM role. Each tag consists of a key name and an associated value.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagSAMLProviderRequest {
  /**
   * The ARN of the SAML identity provider in IAM to which you want to add tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  SAMLProviderArn: string | undefined;

  /**
   * The list of tags that you want to attach to the SAML identity provider in IAM. Each tag consists of a key name and an associated value.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagServerCertificateRequest {
  /**
   * The name of the IAM server certificate to which you want to add tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  ServerCertificateName: string | undefined;

  /**
   * The list of tags that you want to attach to the IAM server certificate. Each tag consists of a key name and an associated value.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagUserRequest {
  /**
   * The name of the IAM user to which you want to add tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The list of tags that you want to attach to the IAM user. Each tag consists of a key name and an associated value.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagWorkloadIdentityProviderRequest {
  /**
   * The Amazon Resource Name (ARN) of the workload identity provider to which you want to add tags.
   *
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * The tags to add to the workload identity provider. Each tag consists of a key name and an associated value. No member can be null, and
   * IAM rejects a tag key in the reserved `aws:` namespace.
   *
   * > **Note:** If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and
   * > the provider's tags are not changed.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagWorkloadIdentityTemplateRequest {
  /**
   * The Amazon Resource Name (ARN) of the workload identity template to which you want to add tags.
   *
   * @public
   */
  WorkloadIdentityTemplateArn: string | undefined;

  /**
   * The tags to add to the workload identity template. Each tag consists of a key name and an associated value. No member can be null, and
   * IAM rejects a tag key in the reserved `aws:` namespace.
   *
   * > **Note:** If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and
   * > the template's tags are not changed.
   *
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface UntagInstanceProfileRequest {
  /**
   * The name of the IAM instance profile from which you want to remove tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  InstanceProfileName: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagMFADeviceRequest {
  /**
   * The unique identifier for the IAM virtual MFA device from which you want to remove tags. For virtual MFA devices, the serial number is
   * the same as the ARN.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  SerialNumber: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified instance profile.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagOpenIDConnectProviderRequest {
  /**
   * The ARN of the OIDC provider in IAM from which you want to remove tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified OIDC provider.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagPolicyRequest {
  /**
   * The ARN of the IAM customer managed policy from which you want to remove tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  PolicyArn: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified policy.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagRoleRequest {
  /**
   * The name of the IAM role from which you want to remove tags.
   *
   * This parameter accepts (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters that consist of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  RoleName: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified role.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagSAMLProviderRequest {
  /**
   * The ARN of the SAML identity provider in IAM from which you want to remove tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  SAMLProviderArn: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified SAML identity provider.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagServerCertificateRequest {
  /**
   * The name of the IAM server certificate from which you want to remove tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  ServerCertificateName: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified IAM server certificate.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagUserRequest {
  /**
   * The name of the IAM user from which you want to remove tags.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified user.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagWorkloadIdentityProviderRequest {
  /**
   * The Amazon Resource Name (ARN) of the workload identity provider from which you want to remove tags.
   *
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified workload identity
   * provider. No member can be null.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagWorkloadIdentityTemplateRequest {
  /**
   * The Amazon Resource Name (ARN) of the workload identity template from which you want to remove tags.
   *
   * @public
   */
  WorkloadIdentityTemplateArn: string | undefined;

  /**
   * A list of key names as a simple array of strings. The tags with matching keys are removed from the specified workload identity
   * template. No member can be null.
   *
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateAccessKeyRequest {
  /**
   * The name of the user whose key you want to update.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName?: string | undefined;

  /**
   * The access key ID of the secret access key you want to update.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters that can consist of any
   * upper or lowercased letter or digit.
   *
   * @public
   */
  AccessKeyId: string | undefined;

  /**
   * The status you want to assign to the secret access key. `Active` means that the key can be used for programmatic calls to Amazon Web
   * Services, while `Inactive` means that the key cannot be used.
   *
   * @public
   */
  Status: StatusType | undefined;
}

/**
 * @public
 */
export interface UpdateAccountPasswordPolicyRequest {
  /**
   * The minimum number of characters allowed in an IAM user password.
   *
   * If you do not specify a value for this parameter, then the operation uses the default value of `6`.
   *
   * @public
   */
  MinimumPasswordLength?: number | undefined;

  /**
   * Specifies whether IAM user passwords must contain at least one of the following non-alphanumeric characters:
   *
   * ! @ # $ % ^ &amp; * ( ) _ + - = [ ] \{ \} | '
   *
   * If you do not specify a value for this parameter, then the operation uses the default value of `false`. The result is that passwords do
   * not require at least one symbol character.
   *
   * @public
   */
  RequireSymbols?: boolean | undefined;

  /**
   * Specifies whether IAM user passwords must contain at least one numeric character (0 to 9).
   *
   * If you do not specify a value for this parameter, then the operation uses the default value of `false`. The result is that passwords do
   * not require at least one numeric character.
   *
   * @public
   */
  RequireNumbers?: boolean | undefined;

  /**
   * Specifies whether IAM user passwords must contain at least one uppercase character from the ISO basic Latin alphabet (A to Z).
   *
   * If you do not specify a value for this parameter, then the operation uses the default value of `false`. The result is that passwords do
   * not require at least one uppercase character.
   *
   * @public
   */
  RequireUppercaseCharacters?: boolean | undefined;

  /**
   * Specifies whether IAM user passwords must contain at least one lowercase character from the ISO basic Latin alphabet (a to z).
   *
   * If you do not specify a value for this parameter, then the operation uses the default value of `false`. The result is that passwords do
   * not require at least one lowercase character.
   *
   * @public
   */
  RequireLowercaseCharacters?: boolean | undefined;

  /**
   * Allows all IAM users in your account to use the Amazon Web Services Management Console to change their own passwords. For more
   * information, see [Permitting IAM users to change their own
   * passwords](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_enable-user-change.html) in the *IAM User Guide*.
   *
   * If you do not specify a value for this parameter, then the operation uses the default value of `false`. The result is that IAM users in
   * the account do not automatically have permissions to change their own password.
   *
   * @public
   */
  AllowUsersToChangePassword?: boolean | undefined;

  /**
   * The number of days that an IAM user password is valid.
   *
   * If you do not specify a value for this parameter, then the operation uses the default value of `0`. The result is that IAM user
   * passwords never expire.
   *
   * @public
   */
  MaxPasswordAge?: number | undefined;

  /**
   * Specifies the number of previous passwords that IAM users are prevented from reusing.
   *
   * If you do not specify a value for this parameter, then the operation uses the default value of `0`. The result is that IAM users are
   * not prevented from reusing previous passwords.
   *
   * @public
   */
  PasswordReusePrevention?: number | undefined;

  /**
   * Prevents IAM users who are accessing the account via the Amazon Web Services Management Console from setting a new console password
   * after their password has expired. The IAM user cannot access the console until an administrator resets the password.
   *
   * If you do not specify a value for this parameter, then the operation uses the default value of `false`. The result is that IAM users
   * can change their passwords after they expire and continue to sign in as the user.
   *
   * > **Note:** In the Amazon Web Services Management Console, the custom password policy option **Allow users to change their own
   * > password** gives IAM users permissions to `iam:ChangePassword` for only their user and to the `iam:GetAccountPasswordPolicy` action.
   * > This option does not attach a permissions policy to each user, rather the permissions are applied at the account-level for all users
   * > by IAM. IAM users with `iam:ChangePassword` permission and active access keys can reset their own expired console password using the
   * > CLI or API.
   *
   * @public
   */
  HardExpiry?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateAssumeRolePolicyRequest {
  /**
   * The name of the role to update with the new policy.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  RoleName: string | undefined;

  /**
   * The policy that grants an entity permission to assume the role.
   *
   * You must provide policies in JSON format in IAM. However, for CloudFormation templates formatted in YAML, you can provide the policy in
   * JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to IAM.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface UpdateDelegationRequestRequest {
  /**
   * The unique identifier of the delegation request to update.
   *
   * @public
   */
  DelegationRequestId: string | undefined;

  /**
   * Additional notes or comments to add to the delegation request.
   *
   * @public
   */
  Notes?: string | undefined;
}

/**
 * @public
 */
export interface UpdateGroupRequest {
  /**
   * Name of the IAM group to update. If you're changing the name of the group, this is the original name.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  GroupName: string | undefined;

  /**
   * New path for the IAM group. Only include this if changing the group's path.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of either a
   * forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character
   * from the ! (`\u0021`) through the DEL character (`\u007F`), including most punctuation characters, digits, and upper and lowercased
   * letters.
   *
   * @public
   */
  NewPath?: string | undefined;

  /**
   * New name for the IAM group. Only include this if changing the group's name.
   *
   * IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot
   * create resources named both "MyResource" and "myresource".
   *
   * @public
   */
  NewGroupName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLoginProfileRequest {
  /**
   * The name of the user whose password you want to update.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The new password for the specified IAM user.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * However, the format can be further restricted by the account administrator by setting a password policy on the Amazon Web Services
   * account. For more information, see
   * [UpdateAccountPasswordPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_UpdateAccountPasswordPolicy.html).
   *
   * @public
   */
  Password?: string | undefined;

  /**
   * Allows this new password to be used only once by requiring the specified IAM user to set a new password on next sign-in.
   *
   * @public
   */
  PasswordResetRequired?: boolean | undefined;

  /**
   * The maximum duration (in seconds) of an Amazon Web Services Sign-In session that uses the specified IAM user's login profile (user name
   * and password). This setting can have a value from 1 hour (3600 seconds) to 90 days (7776000 seconds), inclusive.
   *
   * This setting applies only to sessions created through OAuth-based flows (`signin:CreateOAuth2Token`). It does not affect Amazon Web
   * Services Management Console browser sessions or traditional STS sessions.
   *
   * If you omit both this parameter and `ResetMaxSigninSessionDuration`, the current setting is unchanged. You cannot specify this
   * parameter and set `ResetMaxSigninSessionDuration` to `true` in the same request. If you update only the sign-in session duration, the
   * user's password and `PasswordResetRequired` setting do not change.
   *
   * Changes to this setting apply to new sign-in sessions. Sessions that are already established are not affected.
   *
   * > **Note:** This setting is not supported for the root user.
   *
   * @public
   */
  MaxSigninSessionDuration?: number | undefined;

  /**
   * Specifies whether to clear the maximum sign-in session duration on the specified IAM user's login profile. Set this value to `true` to
   * return the setting to its unset state, so that the existing sign-in session behavior applies.
   *
   * If you set this value to `false` or omit it, the current setting is not cleared. You cannot set this value to `true` and specify
   * `MaxSigninSessionDuration` in the same request. Clearing a setting that is already unset has no effect.
   *
   * @public
   */
  ResetMaxSigninSessionDuration?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateOpenIDConnectProviderRequest {
  /**
   * The Amazon Resource Name (ARN) of the IAM OIDC provider resource object to update. You can get a list of OIDC provider resource ARNs by
   * using the [ListOpenIDConnectProviders](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListOpenIDConnectProviders.html)
   * operation.
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * The trusted identity propagation context provider configuration to set on the OIDC provider. This configuration defines the subject
   * mapping and the source-to-target key mappings that are used when trusted context is injected. For more information, see
   * [ContextProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ContextProvider.html).
   *
   * To remove the existing context provider instead of replacing it, use `RemoveContextProvider`. Do not specify both `ContextProvider` and
   * `RemoveContextProvider` in the same request.
   *
   * @public
   */
  ContextProvider?: ContextProvider | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM Identity Center instance to associate with the OIDC provider.
   *
   * For the format, see [InstanceMetadata](https://docs.aws.amazon.com/singlesignon/latest/APIReference/API_InstanceMetadata.html) in
   * the *IAM Identity Center API Reference*.
   *
   * To disassociate the currently associated instance instead of changing it, use `RemoveIdentityCenterInstance`. Do not specify both
   * `IdentityCenterInstanceArn` and `RemoveIdentityCenterInstance` in the same request.
   *
   * @public
   */
  IdentityCenterInstanceArn?: string | undefined;

  /**
   * Specifies whether to remove the existing context provider configuration from the OIDC provider. Set this value to `true` to remove the
   * context provider.
   *
   * This parameter is mutually exclusive with `ContextProvider`. In a single request, specify either a new `ContextProvider` value or
   * `RemoveContextProvider`, but not both.
   *
   * @public
   */
  RemoveContextProvider?: boolean | undefined;

  /**
   * Specifies whether to disassociate the IAM Identity Center instance from the OIDC provider. Set this value to `true` to remove the
   * association.
   *
   * This parameter is mutually exclusive with `IdentityCenterInstanceArn`. In a single request, specify either a new
   * `IdentityCenterInstanceArn` value or `RemoveIdentityCenterInstance`, but not both.
   *
   * @public
   */
  RemoveIdentityCenterInstance?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateOpenIDConnectProviderThumbprintRequest {
  /**
   * The Amazon Resource Name (ARN) of the IAM OIDC provider resource object for which you want to update the thumbprint. You can get a list
   * of OIDC provider ARNs by using the
   * [ListOpenIDConnectProviders](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListOpenIDConnectProviders.html) operation.
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * A list of certificate thumbprints that are associated with the specified IAM OpenID Connect provider. For more information, see
   * [CreateOpenIDConnectProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateOpenIDConnectProvider.html).
   *
   * @public
   */
  ThumbprintList: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateRoleRequest {
  /**
   * The name of the role that you want to modify.
   *
   * @public
   */
  RoleName: string | undefined;

  /**
   * The new description that you want to apply to the specified role.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The maximum session duration (in seconds) that you want to set for the specified role. If you do not specify a value for this setting,
   * the default value of one hour is applied. This setting can have a value from 1 hour to 12 hours.
   *
   * Anyone who assumes the role from the CLI or API can use the `DurationSeconds` API parameter or the `duration-seconds` CLI parameter to
   * request a longer session. The `MaxSessionDuration` setting determines the maximum duration that can be requested using the
   * `DurationSeconds` parameter. If users don't specify a value for the `DurationSeconds` parameter, their security credentials are valid
   * for one hour by default. This applies when you use the `AssumeRole*` API operations or the `assume-role*` CLI operations but does not
   * apply when you use those operations to create a console URL. For more information, see [Using IAM
   * roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html) in the *IAM User Guide*.
   *
   * > **Note:** IAM role credentials provided by Amazon EC2 instances assigned to the role are not subject to the specified maximum session
   * > duration.
   *
   * @public
   */
  MaxSessionDuration?: number | undefined;

  /**
   * The maximum Amazon Web Services Sign-In duration (in seconds) for users who authenticate with the specified role through OAuth-based
   * flows (`signin:CreateOAuth2Token`), such as the AWS CLI (`aws login`), Amazon Web Services SDKs, and MCP clients. This setting does not
   * affect Amazon Web Services Management Console browser sessions or traditional STS sessions. This setting can have a value from 1 hour
   * (3600 seconds) to 90 days (7776000 seconds), inclusive, and overrides any value currently configured for the role. This setting is
   * independent of `MaxSessionDuration`. If this parameter is not set, the default session duration equals the role's `MaxSessionDuration`.
   *
   * If you omit both this parameter and `ResetMaxSigninSessionDuration`, the current setting is unchanged. You cannot specify this
   * parameter and set `ResetMaxSigninSessionDuration` to `true` in the same request.
   *
   * Changes to this setting apply to new sign-in sessions. Sessions that are already established are not affected.
   *
   * > **Note:** You cannot set this value on a service-linked role.
   *
   * @public
   */
  MaxSigninSessionDuration?: number | undefined;

  /**
   * Specifies whether to clear the role's maximum sign-in session duration. Set this value to `true` to return the setting to its unset
   * state, so that the existing sign-in session behavior applies.
   *
   * If you set this value to `false` or omit it, the current setting is not cleared. You cannot set this value to `true` and specify
   * `MaxSigninSessionDuration` in the same request. Clearing a setting that is already unset has no effect.
   *
   * > **Note:** You cannot reset this value on a service-linked role.
   *
   * @public
   */
  ResetMaxSigninSessionDuration?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateRoleResponse {}

/**
 * @public
 */
export interface UpdateRoleDescriptionRequest {
  /**
   * The name of the role that you want to modify.
   *
   * @public
   */
  RoleName: string | undefined;

  /**
   * The new description that you want to apply to the specified role.
   *
   * @public
   */
  Description: string | undefined;
}

/**
 * @public
 */
export interface UpdateRoleDescriptionResponse {
  /**
   * A structure that contains details about the modified role.
   *
   * @public
   */
  Role?: Role | undefined;
}

/**
 * @public
 */
export interface UpdateSAMLProviderRequest {
  /**
   * An XML document generated by an identity provider (IdP) that supports SAML 2.0. The document includes the issuer's name, expiration
   * information, and keys that can be used to validate the SAML authentication response (assertions) that are received from the IdP. You
   * must generate the metadata document using the identity management software that is used as your IdP.
   *
   * @public
   */
  SAMLMetadataDocument?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the SAML provider to update.
   *
   * For more information about ARNs, see [Amazon Resource Names
   * (ARNs)](https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html) in the *Amazon Web Services General Reference*.
   *
   * @public
   */
  SAMLProviderArn: string | undefined;

  /**
   * Specifies the encryption setting for the SAML provider.
   *
   * @public
   */
  AssertionEncryptionMode?: AssertionEncryptionModeType | undefined;

  /**
   * Specifies the new private key from your external identity provider. The private key must be a .pem file that uses AES-GCM or AES-CBC
   * encryption algorithm to decrypt SAML assertions.
   *
   * @public
   */
  AddPrivateKey?: string | undefined;

  /**
   * The Key ID of the private key to remove.
   *
   * @public
   */
  RemovePrivateKey?: string | undefined;

  /**
   * The trusted identity propagation context provider configuration to associate with the SAML provider. This replaces the existing context
   * provider configuration. For more information, see
   * [ContextProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_ContextProvider.html).
   *
   * @public
   */
  ContextProvider?: ContextProvider | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM Identity Center instance to associate with the SAML provider.
   *
   * For the format, see [InstanceMetadata](https://docs.aws.amazon.com/singlesignon/latest/APIReference/API_InstanceMetadata.html) in
   * the *IAM Identity Center API Reference*.
   *
   * @public
   */
  IdentityCenterInstanceArn?: string | undefined;

  /**
   * Specifies whether to remove the existing trusted identity propagation context provider configuration from the SAML provider. When set
   * to `true`, the context provider is removed. This parameter is mutually exclusive with `ContextProvider`.
   *
   * @public
   */
  RemoveContextProvider?: boolean | undefined;

  /**
   * Specifies whether to disassociate the IAM Identity Center instance from the SAML provider. When set to `true`, the instance is
   * disassociated. This parameter is mutually exclusive with `IdentityCenterInstanceArn`.
   *
   * @public
   */
  RemoveIdentityCenterInstance?: boolean | undefined;
}

/**
 * Contains the response to a successful
 * [UpdateSAMLProvider](https://docs.aws.amazon.com/IAM/latest/APIReference/API_UpdateSAMLProvider.html) request.
 *
 * @public
 */
export interface UpdateSAMLProviderResponse {
  /**
   * The Amazon Resource Name (ARN) of the SAML provider that was updated.
   *
   * @public
   */
  SAMLProviderArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateServerCertificateRequest {
  /**
   * The name of the server certificate that you want to update.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  ServerCertificateName: string | undefined;

  /**
   * The new path for the server certificate. Include this only if you are updating the server certificate's path.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of either a
   * forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character
   * from the ! (`\u0021`) through the DEL character (`\u007F`), including most punctuation characters, digits, and upper and lowercased
   * letters.
   *
   * @public
   */
  NewPath?: string | undefined;

  /**
   * The new name for the server certificate. Include this only if you are updating the server certificate's name. The name of the
   * certificate cannot contain any spaces.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  NewServerCertificateName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateServiceSpecificCredentialRequest {
  /**
   * The name of the IAM user associated with the service-specific credential. If you do not specify this value, then the operation assumes
   * the user whose credentials are used to call the operation.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName?: string | undefined;

  /**
   * The unique identifier of the service-specific credential.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters that can consist of any
   * upper or lowercased letter or digit.
   *
   * @public
   */
  ServiceSpecificCredentialId: string | undefined;

  /**
   * The status to be assigned to the service-specific credential.
   *
   * @public
   */
  Status: StatusType | undefined;
}

/**
 * @public
 */
export interface UpdateSigningCertificateRequest {
  /**
   * The name of the IAM user the signing certificate belongs to.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName?: string | undefined;

  /**
   * The ID of the signing certificate you want to update.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters that can consist of any
   * upper or lowercased letter or digit.
   *
   * @public
   */
  CertificateId: string | undefined;

  /**
   * The status you want to assign to the certificate. `Active` means that the certificate can be used for programmatic calls to Amazon Web
   * Services `Inactive` means that the certificate cannot be used.
   *
   * @public
   */
  Status: StatusType | undefined;
}

/**
 * @public
 */
export interface UpdateSSHPublicKeyRequest {
  /**
   * The name of the IAM user associated with the SSH public key.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The unique identifier for the SSH public key.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters that can consist of any
   * upper or lowercased letter or digit.
   *
   * @public
   */
  SSHPublicKeyId: string | undefined;

  /**
   * The status to assign to the SSH public key. `Active` means that the key can be used for authentication with an CodeCommit repository.
   * `Inactive` means that the key cannot be used.
   *
   * @public
   */
  Status: StatusType | undefined;
}

/**
 * @public
 */
export interface UpdateUserRequest {
  /**
   * Name of the user to update. If you're changing the name of the user, this is the original user name.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * New path for the IAM user. Include this parameter only if you're changing the user's path.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of either a
   * forward slash (/) by itself or a string that must begin and end with forward slashes. In addition, it can contain any ASCII character
   * from the ! (`\u0021`) through the DEL character (`\u007F`), including most punctuation characters, digits, and upper and lowercased
   * letters.
   *
   * @public
   */
  NewPath?: string | undefined;

  /**
   * New name for the user. Include this parameter only if you're changing the user's name.
   *
   * IAM user, group, role, and policy names must be unique within the account. Names are not distinguished by case. For example, you cannot
   * create resources named both "MyResource" and "myresource".
   *
   * @public
   */
  NewUserName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateWorkloadIdentityProviderOutboundSignerRequest {
  /**
   * The Amazon Resource Name (ARN) of the workload identity provider.
   *
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * The certificate authority to rotate to. Specify the `X509` member.
   *
   * @public
   */
  OutboundSigner: WorkloadIdentityOutboundSignerConfiguration | undefined;

  /**
   * The number of hours before the incoming authority starts signing.
   *
   * Default: 24.
   *
   * @public
   */
  SigningDelayInHours?: number | undefined;
}

/**
 * @public
 */
export interface UpdateWorkloadIdentityProviderOutboundSignerResponse {}

/**
 * @public
 */
export interface UploadServerCertificateRequest {
  /**
   * The path for the server certificate. For more information about paths, see [IAM
   * identifiers](https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html) in the *IAM User Guide*.
   *
   * This parameter is optional. If it is not included, it defaults to a slash (/). This parameter allows (through its [regex
   * pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of either a forward slash (/) by itself or a string that
   * must begin and end with forward slashes. In addition, it can contain any ASCII character from the ! (`\u0021`) through the DEL
   * character (`\u007F`), including most punctuation characters, digits, and upper and lowercased letters.
   *
   * > **Note:** If you are uploading a server certificate specifically for use with Amazon CloudFront distributions, you must specify a
   * > path using the `path` parameter. The path must begin with `/cloudfront` and must include a trailing slash (for example,
   * > `/cloudfront/test/`).
   *
   * @public
   */
  Path?: string | undefined;

  /**
   * The name for the server certificate. Do not include the path in this value. The name of the certificate cannot contain any spaces.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  ServerCertificateName: string | undefined;

  /**
   * The contents of the public key certificate in PEM-encoded format.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  CertificateBody: string | undefined;

  /**
   * The contents of the private key in PEM-encoded format.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  PrivateKey: string | undefined;

  /**
   * The contents of the certificate chain. This is typically a concatenation of the PEM-encoded public key certificates of the chain.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  CertificateChain?: string | undefined;

  /**
   * A list of tags that you want to attach to the new IAM server certificate resource. Each tag consists of a key name and an associated
   * value. For more information about tagging, see [Tagging IAM resources](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html)
   * in the *IAM User Guide*.
   *
   * > **Note:** If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request fails and
   * > the resource is not created.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * Contains the response to a successful
 * [UploadServerCertificate](https://docs.aws.amazon.com/IAM/latest/APIReference/API_UploadServerCertificate.html) request.
 *
 * @public
 */
export interface UploadServerCertificateResponse {
  /**
   * The meta information of the uploaded server certificate without its certificate body, certificate chain, and private key.
   *
   * @public
   */
  ServerCertificateMetadata?: ServerCertificateMetadata | undefined;

  /**
   * A list of tags that are attached to the new IAM server certificate. The returned list of tags is sorted by tag key. For more
   * information about tagging, see [Tagging IAM resources](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html) in the *IAM User
   * Guide*.
   *
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface UploadSigningCertificateRequest {
  /**
   * The name of the user the signing certificate is for.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName?: string | undefined;

  /**
   * The contents of the signing certificate.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  CertificateBody: string | undefined;
}

/**
 * Contains the response to a successful
 * [UploadSigningCertificate](https://docs.aws.amazon.com/IAM/latest/APIReference/API_UploadSigningCertificate.html) request.
 *
 * @public
 */
export interface UploadSigningCertificateResponse {
  /**
   * Information about the certificate.
   *
   * @public
   */
  Certificate: SigningCertificate | undefined;
}

/**
 * @public
 */
export interface UploadSSHPublicKeyRequest {
  /**
   * The name of the IAM user to associate the SSH public key with.
   *
   * This parameter allows (through its [regex pattern](http://wikipedia.org/wiki/regex)) a string of characters consisting of upper and
   * lowercase alphanumeric characters with no spaces. You can also include any of the following characters: _+=,.@-
   *
   * @public
   */
  UserName: string | undefined;

  /**
   * The SSH public key. The public key must be encoded in ssh-rsa format or PEM format. The minimum bit-length of the public key is 2048
   * bits. For example, you can generate a 2048-bit key, and the resulting PEM file is 1679 bytes long.
   *
   * The [regex pattern](http://wikipedia.org/wiki/regex) used to validate this parameter is a string of characters consisting of the
   * following:
   *
   * - Any printable ASCII character ranging from the space character (`\u0020`) through the end of the ASCII character range
   * - The printable characters in the Basic Latin and Latin-1 Supplement character set (through `\u00FF`)
   * - The special characters tab (`\u0009`), line feed (`\u000A`), and carriage return (`\u000D`)
   *
   * @public
   */
  SSHPublicKeyBody: string | undefined;
}

/**
 * Contains the response to a successful
 * [UploadSSHPublicKey](https://docs.aws.amazon.com/IAM/latest/APIReference/API_UploadSSHPublicKey.html) request.
 *
 * @public
 */
export interface UploadSSHPublicKeyResponse {
  /**
   * Contains information about the SSH public key.
   *
   * @public
   */
  SSHPublicKey?: SSHPublicKey | undefined;
}
