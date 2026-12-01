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
 * <p>Contains information about an SSH public key, without the key's body or
 *          fingerprint.</p>
 *          <p>This data type is used as a response element in the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListSSHPublicKeys.html">ListSSHPublicKeys</a>
 *          operation.</p>
 * @public
 */
export interface SSHPublicKeyMetadata {
  /**
   * <p>The name of the IAM user associated with the SSH public key.</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>The unique identifier for the SSH public key.</p>
   * @public
   */
  SSHPublicKeyId: string | undefined;

  /**
   * <p>The status of the SSH public key. <code>Active</code> means that the key can be used for
   *          authentication with an CodeCommit repository. <code>Inactive</code> means that the key cannot be
   *          used.</p>
   * @public
   */
  Status: StatusType | undefined;

  /**
   * <p>The date and time, in <a href="http://www.iso.org/iso/iso8601">ISO 8601 date-time
   *             format</a>, when the SSH public key was uploaded.</p>
   * @public
   */
  UploadDate: Date | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListSSHPublicKeys.html">ListSSHPublicKeys</a>
 *       request.</p>
 * @public
 */
export interface ListSSHPublicKeysResponse {
  /**
   * <p>A list of the SSH public keys assigned to IAM user.</p>
   * @public
   */
  SSHPublicKeys?: SSHPublicKeyMetadata[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListUserPoliciesRequest {
  /**
   * <p>The name of the user to list policies for.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the
   *     maximum number of items you want in the response. If additional items exist beyond the maximum
   *     you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p>
   *          <p>If you do not include this parameter, the number of items defaults to 100. Note that
   *     IAM might return fewer results, even when there are more results available. In that case, the
   *     <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code>
   *     contains a value to include in the subsequent call that tells the service where to continue
   *     from.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListUserPolicies.html">ListUserPolicies</a> request.
 *     </p>
 * @public
 */
export interface ListUserPoliciesResponse {
  /**
   * <p>A list of policy names.</p>
   * @public
   */
  PolicyNames: string[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListUsersRequest {
  /**
   * <p> The path prefix for filtering the results. For example:
   *                 <code>/division_abc/subdivision_xyz/</code>, which would get all user names whose
   *             path starts with <code>/division_abc/subdivision_xyz/</code>.</p>
   *          <p>This parameter is optional. If it is not included, it defaults to a slash (/), listing
   *             all user names. This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting
   *     of either a forward slash (/) by itself or a string that must begin and end with forward slashes.
   *     In addition, it can contain any ASCII character from the ! (<code>\u0021</code>) through the DEL character (<code>\u007F</code>), including
   *     most punctuation characters, digits, and upper and lowercased letters.</p>
   * @public
   */
  PathPrefix?: string | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the
   *     maximum number of items you want in the response. If additional items exist beyond the maximum
   *     you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p>
   *          <p>If you do not include this parameter, the number of items defaults to 100. Note that
   *     IAM might return fewer results, even when there are more results available. In that case, the
   *     <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code>
   *     contains a value to include in the subsequent call that tells the service where to continue
   *     from.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListUsers.html">ListUsers</a> request. </p>
 * @public
 */
export interface ListUsersResponse {
  /**
   * <p>A list of users.</p>
   * @public
   */
  Users: User[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListUserTagsRequest {
  /**
   * <p>The name of the IAM user whose tags you want to see.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the
   *     maximum number of items you want in the response. If additional items exist beyond the maximum
   *     you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p>
   *          <p>If you do not include this parameter, the number of items defaults to 100. Note that
   *     IAM might return fewer results, even when there are more results available. In that case, the
   *     <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code>
   *     contains a value to include in the subsequent call that tells the service where to continue
   *     from.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * @public
 */
export interface ListUserTagsResponse {
  /**
   * <p>The list of tags that are currently attached to the user. Each tag consists of a key name and an associated value. If no tags are attached to the specified resource, the response contains an empty list.</p>
   * @public
   */
  Tags: Tag[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListVirtualMFADevicesRequest {
  /**
   * <p> The status (<code>Unassigned</code> or <code>Assigned</code>) of the devices to list.
   *             If you do not specify an <code>AssignmentStatus</code>, the operation defaults to
   *                 <code>Any</code>, which lists both assigned and unassigned virtual MFA
   *             devices.,</p>
   * @public
   */
  AssignmentStatus?: AssignmentStatusType | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the
   *     maximum number of items you want in the response. If additional items exist beyond the maximum
   *     you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p>
   *          <p>If you do not include this parameter, the number of items defaults to 100. Note that
   *     IAM might return fewer results, even when there are more results available. In that case, the
   *     <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code>
   *     contains a value to include in the subsequent call that tells the service where to continue
   *     from.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListVirtualMFADevices.html">ListVirtualMFADevices</a>
 *       request. </p>
 * @public
 */
export interface ListVirtualMFADevicesResponse {
  /**
   * <p> The list of virtual MFA devices in the current account that match the
   *                 <code>AssignmentStatus</code> value that was passed in the request.</p>
   * @public
   */
  VirtualMFADevices: VirtualMFADevice[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element is present and
   *             contains the value to use for the <code>Marker</code> parameter in a subsequent
   *             pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityProviderOutboundSignersRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity provider.</p>
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   *          <p>Pass the value unmodified. A marker only works with the same provider ARN, spelled
   *             exactly as in the request that returned it.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the
   *     maximum number of items you want in the response. If additional items exist beyond the maximum
   *     you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p>
   *          <p>If you do not include this parameter, the number of items defaults to 100. Note that
   *     IAM might return fewer results, even when there are more results available. In that case, the
   *     <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code>
   *     contains a value to include in the subsequent call that tells the service where to continue
   *     from.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Contains the authority of a listed outbound signer.</p>
 *          <p>This data type is a union: only one member is set, and <code>SignerType</code> on the
 *          enclosing <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_WorkloadIdentityOutboundSignerSummary.html">WorkloadIdentityOutboundSignerSummary</a> says which one.</p>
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
   * <p>The Amazon Web Services Private CA certificate authority of the signer. Set when
   *             <code>SignerType</code> is <code>X509</code>.</p>
   * @public
   */
  export interface X509Member {
    X509: WorkloadIdentityPrivateCa;
    Jwt?: never;
    $unknown?: never;
  }

  /**
   * <p>The IAM-managed signing key of the signer. Set when <code>SignerType</code> is
   *             <code>JWT</code>.</p>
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
 * <p>Contains information about one outbound signer of a workload identity provider.</p>
 *          <p>This data type is used as a response element in the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviderOutboundSigners.html">ListWorkloadIdentityProviderOutboundSigners</a> operation. It is the flat form of
 *          what <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_WorkloadIdentityOutboundSigners.html">WorkloadIdentityOutboundSigners</a> reports per credential format, so
 *             <code>SignerType</code> tells you an entry's format and which member of
 *             <code>Configuration</code> is set.</p>
 * @public
 */
export interface WorkloadIdentityOutboundSignerSummary {
  /**
   * <p>The credential format of the signer. It is also the value you pass to <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_DisableWorkloadIdentityProviderOutboundSigner.html">DisableWorkloadIdentityProviderOutboundSigner</a> or <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_EnableWorkloadIdentityProviderOutboundSigner.html">EnableWorkloadIdentityProviderOutboundSigner</a> to act on the signers of that
   *          format.</p>
   * @public
   */
  SignerType: WorkloadIdentityOutboundSignerTypeType | undefined;

  /**
   * <p>The signer's authority. The <code>X509</code> member is set for X.509 signers and the
   *             <code>Jwt</code> member for JWT signers.</p>
   * @public
   */
  Configuration?: WorkloadIdentityOutboundSignerDetailConfiguration | undefined;

  /**
   * <p>The signer's status. IAM calculates it from the signer's times rather than storing
   *          it. The start time counts as inside the signing window and the end time as outside it.
   *          Returned for X.509 signers only.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>IN_TRANSITION</code> – Attached, but <code>StartSigningTime</code>
   *                has not arrived. IAM publishes the signer's trust material so that verifiers can
   *                obtain it before the signer starts signing.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code> – Signing new credentials. This is the only status
   *                that issues credentials.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>VALIDATING</code> – No longer signing, but IAM still publishes the
   *                signer's trust material, so credentials it issued still verify.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>INACTIVE</code> – Retired. The signer neither signs nor
   *                verifies.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Status?: WorkloadIdentityOutboundSignerStatusType | undefined;

  /**
   * <p>The JSON Web Signature (JWS) algorithm, <code>alg</code>, that the signer uses.
   *          Returned for JWT signers only.</p>
   * @public
   */
  SigningAlgorithm?: string | undefined;

  /**
   * <p>The date and time, in ISO 8601 date-time format, when the signer starts or started
   *          signing. For JWT signers, this is when the provider was created.</p>
   * @public
   */
  StartSigningTime: Date | undefined;

  /**
   * <p>The date and time, in ISO 8601 date-time format, when the signer stops or stopped
   *          signing. Absent while there is no end to the signing window. Returned for X.509 signers
   *          only.</p>
   * @public
   */
  EndSigningTime?: Date | undefined;

  /**
   * <p>The date and time, in ISO 8601 date-time format, when the signer's trust material stops
   *          being published. Absent while the trust material remains published. Returned for X.509
   *          signers only.</p>
   * @public
   */
  DiscoveryExpirationTime?: Date | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviderOutboundSigners.html">ListWorkloadIdentityProviderOutboundSigners</a> request. </p>
 * @public
 */
export interface ListWorkloadIdentityProviderOutboundSignersResponse {
  /**
   * <p>The outbound signers on this page. The list is empty when the provider has no
   *             signers.</p>
   * @public
   */
  OutboundSigners: WorkloadIdentityOutboundSignerSummary[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityProvidersRequest {
  /**
   * <p>The collection to list. <code>ACCOUNT</code> lists the providers in your account and
   *             <code>ORGANIZATION</code> lists the providers in your organization. If you do not
   *             include this parameter, it defaults to <code>ACCOUNT</code>.</p>
   * @public
   */
  ResourceScope?: WorkloadIdentityProviderScopeType | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the maximum number of items you want
   *             in the response. If additional items exist beyond the maximum you specify, the
   *             <code>IsTruncated</code> response element is <code>true</code>. Note that IAM might
   *             return fewer results, even when there are more results available. In that case, the
   *             <code>IsTruncated</code> response element returns <code>true</code>, and
   *             <code>Marker</code> contains a value to include in the subsequent call that tells the
   *             service where to continue from.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Contains information about one workload identity provider. This data type is used as a
 *          response element in the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviders.html">ListWorkloadIdentityProviders</a> operation.</p>
 *          <p>The entry is trimmed for enumeration, so a principal that is granted the list
 *          operation does not thereby read every provider's full configuration. To read a provider
 *          whole, call
 *             <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityProvider.html">GetWorkloadIdentityProvider</a>.</p>
 * @public
 */
export interface WorkloadIdentityProviderListEntry {
  /**
   * <p>The Amazon Resource Name (ARN) specifying the provider. For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The friendly name that identifies the provider.</p>
   * @public
   */
  ProviderName: string | undefined;

  /**
   * <p>The unique identifier of the provider, which does not change for the life of the
   *          provider. IAM prefixes it with <code>AWPA</code> for an
   *          account-scoped provider and <code>AWPO</code> for an organization-scoped provider.</p>
   * @public
   */
  ProviderId: string | undefined;

  /**
   * <p>The scope the provider was created at.</p>
   * @public
   */
  ResourceScope: WorkloadIdentityProviderScopeType | undefined;

  /**
   * <p>The naming scheme of the identifiers minted under the provider. <code>SPIFFE</code>
   *          roots every identifier at the provider's domain, and <code>NONE</code> renders the path
   *          alone.</p>
   * @public
   */
  Scheme: WorkloadIdentityProviderSchemeType | undefined;

  /**
   * <p>The description of the provider. Present only when the provider carries one.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The rendered naming root of the provider. Present only when a domain is claimed.</p>
   * @public
   */
  WorkloadIdentityDomain?: string | undefined;

  /**
   * <p>The date and time, in ISO 8601 date-time format, when the provider was created.</p>
   * @public
   */
  CreateDate: Date | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviders.html">ListWorkloadIdentityProviders</a> request. </p>
 * @public
 */
export interface ListWorkloadIdentityProvidersResponse {
  /**
   * <p>A list of providers. The list is empty when the collection holds no provider.</p>
   * @public
   */
  WorkloadIdentityProviders: WorkloadIdentityProviderListEntry[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityProviderTagsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity provider for which you want to
   *             see the list of tags.</p>
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   *          <p>Omit it on the first call.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the maximum number of tags you want
   *             in the response. If additional tags exist beyond the maximum you specify, the
   *             <code>IsTruncated</code> response element is <code>true</code>.</p>
   *          <p>There is no default value, so a request that omits this parameter leaves the page size
   *             to the service. IAM might return fewer results even when there are more results
   *             available. In that case, the <code>IsTruncated</code> response element returns
   *             <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent
   *             call that tells the service where to continue from.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityProviderTags.html">ListWorkloadIdentityProviderTags</a> request. </p>
 * @public
 */
export interface ListWorkloadIdentityProviderTagsResponse {
  /**
   * <p>The tags that are currently attached to the workload identity provider.
   *             Each tag consists of a key name and an associated value. The list is empty when the provider carries no tags.</p>
   * @public
   */
  Tags: Tag[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityTemplatesRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity provider whose templates are
   *             listed.</p>
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * <p>The scope to list templates at.</p>
   * @public
   */
  ResourceScope?: WorkloadIdentityResourceScopeType | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the maximum number of items you want
   *             in the response. If additional items exist beyond the maximum you specify, the
   *             <code>IsTruncated</code> response element is <code>true</code>. Note that IAM might
   *             return fewer results, even when there are more results available. In that case, the
   *             <code>IsTruncated</code> response element returns <code>true</code>, and
   *             <code>Marker</code> contains a value to include in the subsequent call that tells the
   *             service where to continue from.</p>
   * @public
   */
  MaxItems?: number | undefined;

  /**
   * <p>A filter expression that narrows the page to templates whose attestation policy admits
   *             a given service principal.</p>
   *          <p>The only supported attribute is <code>service_principal</code> and the only supported
   *             filter type is <code>=</code>, so an expression reads <code>service_principal =
   *                 "eks.amazonaws.com"</code>. The value is the service principal as it is written
   *             in a policy, for example <code>eks.amazonaws.com</code>. Whitespace around
   *             <code>=</code> is optional. If you omit the filter, the list is not filtered. A filter
   *             that is present but blank is rejected. A value that IAM does not
   *             recognize as a service principal returns <code>InvalidInputException</code> rather than
   *             an empty page.</p>
   * @public
   */
  Filter?: string | undefined;
}

/**
 * <p>Contains information about one workload identity template, as the template appears on a
 *             <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityTemplates.html">ListWorkloadIdentityTemplates</a> page.</p>
 *          <p>The summary does not carry the attestation policy or the tags. Both are read through
 *          their own operations, <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityTemplateAttestationPolicy.html">GetWorkloadIdentityTemplateAttestationPolicy</a> and <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityTemplateTags.html">ListWorkloadIdentityTemplateTags</a>.</p>
 * @public
 */
export interface WorkloadIdentityTemplateSummary {
  /**
   * <p>The name of the template, and the leaf of its own resource ARN.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The template's own Amazon Resource Name (ARN). For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  Arn: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the provider the template was created under.</p>
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * <p>The scope the template is stored at.</p>
   * @public
   */
  ResourceScope: WorkloadIdentityResourceScopeType | undefined;

  /**
   * <p>The description of the template.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The namespace the pattern sits under.</p>
   * @public
   */
  PathPrefix?: string | undefined;

  /**
   * <p>The pattern that workload identifiers are rendered from.</p>
   * @public
   */
  PathPattern: string | undefined;

  /**
   * <p>The date and time, in ISO 8601 date-time format, when the template was created.</p>
   * @public
   */
  CreateDate: Date | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityTemplates.html">ListWorkloadIdentityTemplates</a> request. </p>
 * @public
 */
export interface ListWorkloadIdentityTemplatesResponse {
  /**
   * <p>A list of templates. The list is empty when nothing matches.</p>
   * @public
   */
  WorkloadIdentityTemplates: WorkloadIdentityTemplateSummary[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkloadIdentityTemplateTagsRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity template for which you want to
   *             see the list of tags.</p>
   * @public
   */
  WorkloadIdentityTemplateArn: string | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   *          <p>Omit it on the first call.</p>
   * @public
   */
  Marker?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the maximum number of tags you want
   *             in the response. If additional tags exist beyond the maximum you specify, the
   *             <code>IsTruncated</code> response element is <code>true</code>.</p>
   *          <p>There is no default value, so a request that omits this parameter leaves the page size
   *             to the service. IAM might return fewer results even when there are more results
   *             available. In that case, the <code>IsTruncated</code> response element returns
   *             <code>true</code>, and <code>Marker</code> contains a value to include in the subsequent
   *             call that tells the service where to continue from.</p>
   * @public
   */
  MaxItems?: number | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListWorkloadIdentityTemplateTags.html">ListWorkloadIdentityTemplateTags</a> request. </p>
 * @public
 */
export interface ListWorkloadIdentityTemplateTagsResponse {
  /**
   * <p>The tags that are currently attached to the workload identity template.
   *             Each tag consists of a key name and an associated value. The list is empty when the template carries no tags.</p>
   * @public
   */
  Tags: Tag[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface PutAccountPropertiesRequest {
  /**
   * <p>A map of property key-value pairs to set. All keys must belong to the same
   *             namespace.</p>
   *          <p>Each key uses the format <code>Namespace/PropertyName</code>. The key must contain
   *             exactly one <code>/</code> separating the namespace from the property name, and cannot
   *             start or end with <code>/</code>.</p>
   *          <p>The service validates each value based on the property key's expected type. For
   *             example, boolean properties expect <code>true</code> or <code>false</code>.</p>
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
   * <p>The name of the group to associate the policy with.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-.</p>
   * @public
   */
  GroupName: string | undefined;

  /**
   * <p>The name of the policy document.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  PolicyName: string | undefined;

  /**
   * <p>The policy document.</p>
   *          <p>You must provide policies in JSON format in IAM. However, for CloudFormation templates
   *             formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always
   *             converts a YAML policy to JSON format before submitting it to IAM.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface PutRolePermissionsBoundaryRequest {
  /**
   * <p>The name (friendly name, not ARN) of the IAM role for which you want to set the
   *             permissions boundary.</p>
   * @public
   */
  RoleName: string | undefined;

  /**
   * <p>The ARN of the managed policy that is used to set the permissions boundary for the
   *             role.</p>
   *          <p>A permissions boundary policy defines the maximum permissions that identity-based
   *             policies can grant to an entity, but does not grant permissions. Permissions boundaries
   *             do not define the maximum permissions that a resource-based policy can grant to an
   *             entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries
   *                 for IAM entities</a> in the <i>IAM User Guide</i>.</p>
   *          <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types
   *             </a> in the <i>IAM User Guide</i>.</p>
   * @public
   */
  PermissionsBoundary: string | undefined;
}

/**
 * @public
 */
export interface PutRolePolicyRequest {
  /**
   * <p>The name of the role to associate the policy with.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  RoleName: string | undefined;

  /**
   * <p>The name of the policy document.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  PolicyName: string | undefined;

  /**
   * <p>The policy document.</p>
   *          <p>You must provide policies in JSON format in IAM. However, for CloudFormation
   *             templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to
   *             IAM.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface PutUserPermissionsBoundaryRequest {
  /**
   * <p>The name (friendly name, not ARN) of the IAM user for which you want to set the
   *             permissions boundary.</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>The ARN of the managed policy that is used to set the permissions boundary for the
   *             user.</p>
   *          <p>A permissions boundary policy defines the maximum permissions that identity-based
   *             policies can grant to an entity, but does not grant permissions. Permissions boundaries
   *             do not define the maximum permissions that a resource-based policy can grant to an
   *             entity. To learn more, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries
   *                 for IAM entities</a> in the <i>IAM User Guide</i>.</p>
   *          <p>For more information about policy types, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html#access_policy-types">Policy types
   *             </a> in the <i>IAM User Guide</i>.</p>
   * @public
   */
  PermissionsBoundary: string | undefined;
}

/**
 * @public
 */
export interface PutUserPolicyRequest {
  /**
   * <p>The name of the user to associate the policy with.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>The name of the policy document.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  PolicyName: string | undefined;

  /**
   * <p>The policy document.</p>
   *          <p>You must provide policies in JSON format in IAM. However, for CloudFormation
   *             templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to
   *             IAM.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface PutWorkloadIdentityProviderResourcePolicyRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the provider to attach the policy to.</p>
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * <p>The resource policy to attach, written whole.</p>
   *          <p>Application-level quotas can bind sooner than the length constraint shown here, in
   *             which case the request returns <code>LimitExceededException</code>.</p>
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
   * <p>The Amazon Resource Name (ARN) of the template whose policy is set.</p>
   * @public
   */
  WorkloadIdentityTemplateArn: string | undefined;

  /**
   * <p>The attestation policy to set on the template.</p>
   *          <p>The policy's conditions must fit the template's stored <code>PathPattern</code>. A
   *             policy that does not returns <code>InvalidInputException</code>.</p>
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
   * <p>The unique identifier of the delegation request to reject.</p>
   * @public
   */
  DelegationRequestId: string | undefined;

  /**
   * <p>Optional notes explaining the reason for rejecting the delegation request.</p>
   * @public
   */
  Notes?: string | undefined;
}

/**
 * @public
 */
export interface RemoveClientIDFromOpenIDConnectProviderRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource to remove the
   *             client ID from. You can get a list of OIDC provider ARNs by using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListOpenIDConnectProviders.html">ListOpenIDConnectProviders</a> operation.</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * <p>The client ID (also known as audience) to remove from the IAM OIDC provider
   *             resource. For more information about client IDs, see <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateOpenIDConnectProvider.html">CreateOpenIDConnectProvider</a>.</p>
   * @public
   */
  ClientID: string | undefined;
}

/**
 * @public
 */
export interface RemoveRoleFromInstanceProfileRequest {
  /**
   * <p>The name of the instance profile to update.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  InstanceProfileName: string | undefined;

  /**
   * <p>The name of the role to remove.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  RoleName: string | undefined;
}

/**
 * @public
 */
export interface RemoveUserFromGroupRequest {
  /**
   * <p>The name of the group to update.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  GroupName: string | undefined;

  /**
   * <p>The name of the user to remove.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;
}

/**
 * @public
 */
export interface ResetServiceSpecificCredentialRequest {
  /**
   * <p>The name of the IAM user associated with the service-specific credential. If this
   *             value is not specified, then the operation assumes the user whose credentials are used
   *             to call the operation.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName?: string | undefined;

  /**
   * <p>The unique identifier of the service-specific credential.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can
   *     consist of any upper or lowercased letter or digit.</p>
   * @public
   */
  ServiceSpecificCredentialId: string | undefined;
}

/**
 * @public
 */
export interface ResetServiceSpecificCredentialResponse {
  /**
   * <p>A structure with details about the updated service-specific credential, including the
   *             new password.</p>
   *          <important>
   *             <p>This is the <b>only</b> time that you can access the
   *                 password. You cannot recover the password later, but you can reset it again.</p>
   *          </important>
   * @public
   */
  ServiceSpecificCredential?: ServiceSpecificCredential | undefined;
}

/**
 * @public
 */
export interface ResyncMFADeviceRequest {
  /**
   * <p>The name of the user whose MFA device you want to resynchronize.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>Serial number that uniquely identifies the MFA device.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  SerialNumber: string | undefined;

  /**
   * <p>An authentication code emitted by the device.</p>
   *          <p>The format for this parameter is a sequence of six digits.</p>
   * @public
   */
  AuthenticationCode1: string | undefined;

  /**
   * <p>A subsequent authentication code emitted by the device.</p>
   *          <p>The format for this parameter is a sequence of six digits.</p>
   * @public
   */
  AuthenticationCode2: string | undefined;
}

/**
 * @public
 */
export interface SendDelegationTokenRequest {
  /**
   * <p>The unique identifier of the delegation request for which to send the token.</p>
   * @public
   */
  DelegationRequestId: string | undefined;
}

/**
 * @public
 */
export interface SetDefaultPolicyVersionRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM policy whose default version you want to
   *             set.</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  PolicyArn: string | undefined;

  /**
   * <p>The version of the policy to set as the default (operative) version.</p>
   *          <p>For more information about managed policy versions, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/policies-managed-versions.html">Versioning for managed
   *                 policies</a> in the <i>IAM User Guide</i>.</p>
   * @public
   */
  VersionId: string | undefined;
}

/**
 * @public
 */
export interface SetSecurityTokenServicePreferencesRequest {
  /**
   * <p>The version of the global endpoint token. Version 1 tokens are valid only in Amazon Web Services Regions that are available by default. These tokens do not work in
   *             manually enabled Regions, such as Asia Pacific (Hong Kong). Version 2 tokens are valid
   *             in all Regions. However, version 2 tokens are longer and might affect systems where you
   *             temporarily store tokens.</p>
   *          <p>For information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp_enable-regions.html">Activating and
   *                 deactivating STS in an Amazon Web Services Region</a> in the
   *                 <i>IAM User Guide</i>.</p>
   * @public
   */
  GlobalEndpointTokenVersion: GlobalEndpointTokenVersion | undefined;
}

/**
 * <p>Contains information about a condition context key. It includes the name of the key and
 *          specifies the value (or values, if the context key supports multiple values) to use in the
 *          simulation. This information is used when evaluating the <code>Condition</code> elements of
 *          the input policies.</p>
 *          <p>This data type is used as an input parameter to <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulateCustomPolicy.html">SimulateCustomPolicy</a>
 *          and <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulatePrincipalPolicy.html">SimulatePrincipalPolicy</a>.</p>
 * @public
 */
export interface ContextEntry {
  /**
   * <p>The full name of a condition context key, including the service prefix. For example,
   *             <code>aws:SourceIp</code> or <code>s3:VersionId</code>.</p>
   * @public
   */
  ContextKeyName?: string | undefined;

  /**
   * <p>The value (or values, if the condition context key supports multiple values) to provide
   *          to the simulation when the key is referenced by a <code>Condition</code> element in an
   *          input policy.</p>
   * @public
   */
  ContextKeyValues?: string[] | undefined;

  /**
   * <p>The data type of the value (or values) specified in the <code>ContextKeyValues</code>
   *          parameter.</p>
   * @public
   */
  ContextKeyType?: ContextKeyTypeEnum | undefined;
}

/**
 * <p>Represents one level of an Organizations hierarchy—the organization root, an organizational
 *          unit (OU), or an account—together with the service control policies (SCPs) that apply at
 *          that level. Each element in the list represents one level of the hierarchy, ordered from
 *          the organization root down to the account.</p>
 *          <p>For more information about SCPs, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html">Service control
 *             policies (SCPs)</a> in the <i>Organizations User Guide</i>.</p>
 * @public
 */
export interface OrderedOrganizationPolicyType {
  /**
   * <p>A list of SCP documents that apply at this level of the Organizations hierarchy. Each document
   *          is specified as a string containing the complete, valid JSON text of an SCP.</p>
   * @public
   */
  ServiceControlPolicyInputList?: string[] | undefined;
}

/**
 * @public
 */
export interface SimulateCustomPolicyRequest {
  /**
   * <p>A list of policy documents to include in the simulation. Each document is specified as
   *             a string containing the complete, valid JSON text of an IAM policy. Do not include any
   *             resource-based policies in this parameter. Any resource-based policy must be submitted
   *             with the <code>ResourcePolicy</code> parameter. The policies cannot be "scope-down"
   *             policies, such as you could include in a call to <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetFederationToken.html">GetFederationToken</a> or one of
   *             the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_AssumeRole.html">AssumeRole</a> API operations. In other words, do not use policies designed to
   *             restrict what a user can do while using the temporary credentials.</p>
   *          <p>The maximum length of the policy document that you can pass in this operation,
   *             including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  PolicyInputList: string[] | undefined;

  /**
   * <p>The IAM permissions boundary policy to simulate. The permissions boundary sets the
   *             maximum permissions that an IAM entity can have. You can input only one permissions
   *             boundary when you pass a policy to this operation. For more information about
   *             permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM
   *                 entities</a> in the <i>IAM User Guide</i>. The policy input is
   *             specified as a string that contains the complete, valid JSON text of a permissions
   *             boundary policy.</p>
   *          <p>The maximum length of the policy document that you can pass in this operation,
   *             including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  PermissionsBoundaryPolicyInputList?: string[] | undefined;

  /**
   * <p>An ordered list of service control policies (SCPs) to include in the simulation. Each
   *             element represents one level of an Organizations hierarchy, from the organization root to the
   *             account.</p>
   *          <p>The simulator evaluates SCPs in the order that you provide, consistent with how Organizations
   *             enforces SCPs. The first element must represent the organization root, and the last
   *             element must represent the account. Any elements between them represent organizational
   *             units (OUs) in descending order.</p>
   *          <p>Use this parameter to simulate the effect of an SCP hierarchy without calling <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulatePrincipalPolicy.html">SimulatePrincipalPolicy</a>.</p>
   * @public
   */
  OrderedOrganizationPolicyInputList?: OrderedOrganizationPolicyType[] | undefined;

  /**
   * <p>A list of names of API operations to evaluate in the simulation. Each operation is
   *             evaluated against each resource. Each operation must include the service identifier,
   *             such as <code>iam:CreateUser</code>. This operation does not support using wildcards (*)
   *             in an action name.</p>
   * @public
   */
  ActionNames: string[] | undefined;

  /**
   * <p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is
   *             not provided, then the value defaults to <code>*</code> (all resources). Each API in the
   *                 <code>ActionNames</code> parameter is evaluated for each resource in this list. The
   *             simulation determines the access result (allowed or denied) of each combination and
   *             reports it in the response. You can simulate resources that don't exist in your
   *             account.</p>
   *          <p>The simulation does not automatically retrieve policies for the specified resources.
   *             If you want to include a resource policy in the simulation, then you must include the
   *             policy as a string in the <code>ResourcePolicy</code> parameter.</p>
   *          <p>If you include a <code>ResourcePolicy</code>, then it must be applicable to all of the
   *             resources included in the simulation or you receive an invalid input error.</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   *          <note>
   *             <p>Simulation of resource-based policies isn't supported for IAM roles.</p>
   *          </note>
   * @public
   */
  ResourceArns?: string[] | undefined;

  /**
   * <p>A resource-based policy to include in the simulation provided as a string. Each
   *             resource in the simulation is treated as if it had this policy attached. You can include
   *             only one resource-based policy in a simulation.</p>
   *          <p>The maximum length of the policy document that you can pass in this operation,
   *             including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>Simulation of resource-based policies isn't supported for IAM roles.</p>
   *          </note>
   * @public
   */
  ResourcePolicy?: string | undefined;

  /**
   * <p>An ARN representing the Amazon Web Services account ID that specifies the owner of any simulated
   *             resource that does not identify its owner in the resource ARN. Examples of resource ARNs
   *             include an S3 bucket or object. If <code>ResourceOwner</code> is specified, it is also
   *             used as the account owner of any <code>ResourcePolicy</code> included in the simulation.
   *             If the <code>ResourceOwner</code> parameter is not specified, then the owner of the
   *             resources and the resource policy defaults to the account of the identity provided in
   *                 <code>CallerArn</code>. This parameter is required only if you specify a
   *             resource-based policy and account that owns the resource is different from the account
   *             that owns the simulated calling user <code>CallerArn</code>.</p>
   *          <p>The ARN for an account uses the following syntax:
   *                     <code>arn:aws:iam::<i>AWS-account-ID</i>:root</code>. For example,
   *             to represent the account with the 112233445566 ID, use the following ARN:
   *                 <code>arn:aws:iam::112233445566-ID:root</code>. </p>
   * @public
   */
  ResourceOwner?: string | undefined;

  /**
   * <p>The ARN of the IAM user, group, or role that you want to use as the simulated
   *             caller of the API operations. <code>CallerArn</code> is required if you include a
   *                 <code>ResourcePolicy</code> so that the policy's <code>Principal</code> element has
   *             a value to use in evaluating the policy.</p>
   *          <p>You cannot specify the ARN of an assumed role, federated user, or a service
   *             principal.</p>
   * @public
   */
  CallerArn?: string | undefined;

  /**
   * <p>A list of context keys and corresponding values for the simulation to use. Whenever a
   *             context key is evaluated in one of the simulated IAM permissions policies, the
   *             corresponding value is supplied.</p>
   * @public
   */
  ContextEntries?: ContextEntry[] | undefined;

  /**
   * <p>Specifies the type of simulation to run. Different API operations that support
   *             resource-based policies require different combinations of resources. By specifying the
   *             type of simulation to run, you enable the policy simulator to enforce the presence of
   *             the required resources to ensure reliable simulation results. If your simulation does
   *             not match one of the following scenarios, then you can omit this parameter. The
   *             following list shows each of the supported scenario values and the resources that you
   *             must define to run the simulation.</p>
   *          <p>Each of the Amazon EC2 scenarios requires that you specify instance, image, and security
   *             group resources. If your scenario includes an EBS volume, then you must specify that
   *             volume as a resource. If the Amazon EC2 scenario includes VPC, then you must supply the
   *             network interface resource. If it includes an IP subnet, then you must specify the
   *             subnet resource. For more information on the Amazon EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>EC2-VPC-InstanceStore</b>
   *                </p>
   *                <p>instance, image, security group, network interface</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>EC2-VPC-InstanceStore-Subnet</b>
   *                </p>
   *                <p>instance, image, security group, network interface, subnet</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>EC2-VPC-EBS</b>
   *                </p>
   *                <p>instance, image, security group, network interface, volume</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>EC2-VPC-EBS-Subnet</b>
   *                </p>
   *                <p>instance, image, security group, network interface, subnet, volume</p>
   *             </li>
   *          </ul>
   * @public
   */
  ResourceHandlingOption?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the
   *     maximum number of items you want in the response. If additional items exist beyond the maximum
   *     you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p>
   *          <p>If you do not include this parameter, the number of items defaults to 100. Note that
   *     IAM might return fewer results, even when there are more results available. In that case, the
   *     <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code>
   *     contains a value to include in the subsequent call that tells the service where to continue
   *     from.</p>
   * @public
   */
  MaxItems?: number | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * <p>Contains the row and column of a location of a <code>Statement</code> element in a
 *          policy document.</p>
 *          <p>This data type is used as a member of the <code>
 *                <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_Statement.html">Statement</a>
 *             </code> type.</p>
 * @public
 */
export interface Position {
  /**
   * <p>The line containing the specified position in the document.</p>
   * @public
   */
  Line?: number | undefined;

  /**
   * <p>The column in the line containing the specified position in the document.</p>
   * @public
   */
  Column?: number | undefined;
}

/**
 * <p>Contains a reference to a <code>Statement</code> element in a policy document that
 *          determines the result of the simulation.</p>
 *          <p>This data type is used by the <code>MatchedStatements</code> member of the <code>
 *                <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_EvaluationResult.html">EvaluationResult</a>
 *             </code> type.</p>
 * @public
 */
export interface Statement {
  /**
   * <p>The identifier of the policy that was provided as an input.</p>
   * @public
   */
  SourcePolicyId?: string | undefined;

  /**
   * <p>The type of the policy.</p>
   * @public
   */
  SourcePolicyType?: PolicySourceType | undefined;

  /**
   * <p>The row and column of the beginning of the <code>Statement</code> in an IAM
   *          policy.</p>
   * @public
   */
  StartPosition?: Position | undefined;

  /**
   * <p>The row and column of the end of a <code>Statement</code> in an IAM policy.</p>
   * @public
   */
  EndPosition?: Position | undefined;
}

/**
 * <p>Contains information about the effect that Organizations has on a policy simulation.</p>
 * @public
 */
export interface OrganizationsDecisionDetail {
  /**
   * <p>Specifies whether the simulated operation is allowed by the Organizations service control
   *          policies that impact the simulated user's account.</p>
   * @public
   */
  AllowedByOrganizations?: boolean | undefined;
}

/**
 * <p>Contains information about the effect that a permissions boundary has on a policy
 *          simulation when the boundary is applied to an IAM entity.</p>
 * @public
 */
export interface PermissionsBoundaryDecisionDetail {
  /**
   * <p>Specifies whether an action is allowed by a permissions boundary that is applied to an
   *          IAM entity (user or role). A value of <code>true</code> means that the permissions
   *          boundary does not deny the action. This means that the policy includes an
   *             <code>Allow</code> statement that matches the request. In this case, if an
   *          identity-based policy also allows the action, the request is allowed. A value of
   *             <code>false</code> means that either the requested action is not allowed (implicitly
   *          denied) or that the action is explicitly denied by the permissions boundary. In both of
   *          these cases, the action is not allowed, regardless of the identity-based policy.</p>
   * @public
   */
  AllowedByPermissionsBoundary?: boolean | undefined;
}

/**
 * <p>Contains the result of the simulation of a single API operation call on a single
 *          resource.</p>
 *          <p>This data type is used by a member of the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_EvaluationResult.html">EvaluationResult</a> data
 *          type.</p>
 * @public
 */
export interface ResourceSpecificResult {
  /**
   * <p>The name of the simulated resource, in Amazon Resource Name (ARN) format.</p>
   * @public
   */
  EvalResourceName: string | undefined;

  /**
   * <p>The result of the simulation of the simulated API operation on the resource specified in
   *             <code>EvalResourceName</code>.</p>
   * @public
   */
  EvalResourceDecision: PolicyEvaluationDecisionType | undefined;

  /**
   * <p>A list of the statements in the input policies that determine the result for this part
   *          of the simulation. Remember that even if multiple statements allow the operation on the
   *          resource, if <i>any</i> statement denies that operation, then the explicit
   *          deny overrides any allow. In addition, the deny statement is the only entry included in the
   *          result.</p>
   * @public
   */
  MatchedStatements?: Statement[] | undefined;

  /**
   * <p>A list of context keys that are required by the included input policies but that were
   *          not provided by one of the input parameters. This list is used when a list of ARNs is
   *          included in the <code>ResourceArns</code> parameter instead of "*". If you do not specify
   *          individual resources, by setting <code>ResourceArns</code> to "*" or by not including the
   *             <code>ResourceArns</code> parameter, then any missing context values are instead
   *          included under the <code>EvaluationResults</code> section. To discover the context keys
   *          used by a set of policies, you can call <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetContextKeysForCustomPolicy.html">GetContextKeysForCustomPolicy</a> or <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetContextKeysForPrincipalPolicy.html">GetContextKeysForPrincipalPolicy</a>.</p>
   * @public
   */
  MissingContextValues?: string[] | undefined;

  /**
   * <p>Additional details about the results of the evaluation decision on a single resource.
   *          This parameter is returned only for cross-account simulations. This parameter explains how
   *          each policy type contributes to the resource-specific evaluation decision.</p>
   * @public
   */
  EvalDecisionDetails?: Record<string, PolicyEvaluationDecisionType> | undefined;

  /**
   * <p>Contains information about the effect that a permissions boundary has on a policy
   *          simulation when that boundary is applied to an IAM entity.</p>
   * @public
   */
  PermissionsBoundaryDecisionDetail?: PermissionsBoundaryDecisionDetail | undefined;
}

/**
 * <p>Contains the results of a simulation.</p>
 *          <p>This data type is used by the return parameter of <code>
 *                <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulateCustomPolicy.html">SimulateCustomPolicy</a>
 *             </code> and <code>
 *                <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulatePrincipalPolicy.html">SimulatePrincipalPolicy</a>
 *             </code>.</p>
 *          <important>
 *             <p>The simulator now returns a single <code>EvaluationResult</code> per action,
 *             regardless of how many resource ARNs are provided. Previously, simulating one action
 *             against N resources returned N evaluation results, each containing the same aggregate
 *             decision. The top-level fields (<code>EvalDecision</code>,
 *             <code>MatchedStatements</code>, <code>MissingContextValues</code>,
 *             <code>EvalDecisionDetails</code>) now represent the
 *             <i>aggregate</i> decision across all requested resources. The top-level
 *             <code>EvalDecision</code> reflects the most restrictive decision across all resources
 *             (for example, if any resource produces <code>explicitDeny</code>, the top-level
 *             decision is <code>explicitDeny</code>).</p>
 *             <p>To see the decision for each individual resource, use
 *             <code>ResourceSpecificResults</code>. If your application parses evaluation results per
 *             resource ARN, update your code to read per-resource decisions from
 *                <code>ResourceSpecificResults</code> rather than from the top-level result.</p>
 *          </important>
 * @public
 */
export interface EvaluationResult {
  /**
   * <p>The name of the API operation tested on the indicated resource.</p>
   * @public
   */
  EvalActionName: string | undefined;

  /**
   * <p>The ARN template for the simulated resource type (for example,
   *             <code>arn:$\{Partition\}:s3:::$\{BucketName\}/$\{KeyName\}</code>), or <code>*</code> if no
   *          ARN format is defined for the action. This is not a specific customer-provided resource
   *          ARN. To find the decision for a specific resource, use
   *             <code>ResourceSpecificResults</code>.</p>
   *          <note>
   *             <p>If you previously relied on <code>EvalResourceName</code> to identify which specific
   *             resource a result applies to, you must now use the <code>EvalResourceName</code> field
   *             within individual entries in <code>ResourceSpecificResults</code> instead.</p>
   *          </note>
   * @public
   */
  EvalResourceName?: string | undefined;

  /**
   * <p>The result of the simulation.</p>
   * @public
   */
  EvalDecision: PolicyEvaluationDecisionType | undefined;

  /**
   * <p>A list of the statements in the input policies that determine the result for this
   *          scenario. Remember that even if multiple statements allow the operation on the resource, if
   *          only one statement denies that operation, then the explicit deny overrides any allow. In
   *          addition, the deny statement is the only entry included in the result.</p>
   *          <p>In the top-level result, this field contains the union of matched statements across all
   *          requested resources. Only statements that contributed to the reported decision are
   *          included. For per-resource matched statements, see
   *             <code>ResourceSpecificResults</code>. This field doesn't include statements from
   *          service control policies (SCPs). Only statements from identity-based and resource-based
   *          policies appear here.</p>
   * @public
   */
  MatchedStatements?: Statement[] | undefined;

  /**
   * <p>A list of context keys that are required by the included input policies but that were
   *          not provided by one of the input parameters. This list is used when the resource in a
   *          simulation is "*", either explicitly, or when the <code>ResourceArns</code> parameter
   *          blank. If you include a list of resources, then any missing context values are instead
   *          included under the <code>ResourceSpecificResults</code> section. To discover the context
   *          keys used by a set of policies, you can call <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetContextKeysForCustomPolicy.html">GetContextKeysForCustomPolicy</a> or <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetContextKeysForPrincipalPolicy.html">GetContextKeysForPrincipalPolicy</a>.</p>
   *          <p>In the top-level result, this field contains the deduplicated set of missing context
   *          values across all requested resources. This field doesn't include context keys referenced
   *          by service control policies (SCPs). Only context keys referenced by identity-based and
   *          resource-based policies appear here.</p>
   * @public
   */
  MissingContextValues?: string[] | undefined;

  /**
   * <p>A structure that details how Organizations and its service control policies affect the results of
   *          the simulation. Only applies if the simulated user's account is part of an
   *          organization.</p>
   *          <p>For resources that don't support organization-level evaluation, this field is omitted
   *          from the top-level result. For per-resource details, see
   *             <code>ResourceSpecificResults</code>.</p>
   * @public
   */
  OrganizationsDecisionDetail?: OrganizationsDecisionDetail | undefined;

  /**
   * <p>Contains information about the effect that a permissions boundary has on a policy
   *          simulation when the boundary is applied to an IAM entity.</p>
   * @public
   */
  PermissionsBoundaryDecisionDetail?: PermissionsBoundaryDecisionDetail | undefined;

  /**
   * <p>Additional details about the results of the cross-account evaluation decision. This
   *          parameter is populated for only cross-account simulations. It contains a brief summary of
   *          how each policy type contributes to the final evaluation decision.</p>
   *          <p>In the top-level result, this map reports the most restrictive decision per policy
   *          type across all requested resources.</p>
   *          <p>If the simulation evaluates policies within the same account and includes a resource
   *          ARN, then the parameter is present but the response is empty. If the simulation evaluates
   *          policies within the same account and specifies all resources (<code>*</code>), then the
   *          parameter is not returned.</p>
   *          <p>When you make a cross-account request, Amazon Web Services evaluates the request in the trusting
   *          account and the trusted account. The request is allowed only if both evaluations return
   *             <code>true</code>. For more information about how policies are evaluated, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html#policy-eval-basics">Evaluating policies within a single account</a>.</p>
   *          <p>If an Organizations SCP included in the evaluation denies access, the simulation ends. In
   *          this case, policy evaluation does not proceed any further and this parameter is not
   *          returned.</p>
   * @public
   */
  EvalDecisionDetails?: Record<string, PolicyEvaluationDecisionType> | undefined;

  /**
   * <p>The individual results of the simulation of the API operation specified in
   *          EvalActionName on each resource.</p>
   * @public
   */
  ResourceSpecificResults?: ResourceSpecificResult[] | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulatePrincipalPolicy.html">SimulatePrincipalPolicy</a> or <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_SimulateCustomPolicy.html">SimulateCustomPolicy</a>
 *       request.</p>
 * @public
 */
export interface SimulatePolicyResponse {
  /**
   * <p>The results of the simulation.</p>
   * @public
   */
  EvaluationResults?: EvaluationResult[] | undefined;

  /**
   * <p>A flag that indicates whether there are more items to return. If your
   *     results were truncated, you can make a subsequent pagination request using the <code>Marker</code>
   *     request parameter to retrieve more items. Note that IAM might return fewer than the
   *     <code>MaxItems</code> number of results even when there are more results available. We recommend
   *     that you check <code>IsTruncated</code> after every call to ensure that you receive all your
   *     results.</p>
   * @public
   */
  IsTruncated?: boolean | undefined;

  /**
   * <p>When <code>IsTruncated</code> is <code>true</code>, this element
   *     is present and contains the value to use for the <code>Marker</code> parameter in a subsequent
   *     pagination request.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * <p>Identifies one or more inline policies that are embedded in IAM users, groups, or
 *          roles, by the name of the policy together with the type and name of the entity that it is
 *          attached to. Wildcard characters in the entity name can match multiple entities, so a
 *          single identifier can select more than one attached inline policy.</p>
 * @public
 */
export interface InlinePolicyIdentifierType {
  /**
   * <p>The name of the inline policy.</p>
   * @public
   */
  PolicyName: string | undefined;

  /**
   * <p>The type of IAM entity that the inline policy is attached to.</p>
   * @public
   */
  AttachmentType: AttachmentType | undefined;

  /**
   * <p>The name of the IAM user, group, or role that the inline policy is attached to.
   *          Wildcard characters are supported to match multiple entities: use at most one
   *          <code>*</code> (matches any sequence of characters, including none), and any number of
   *          <code>?</code> (each matches exactly one character).</p>
   * @public
   */
  AttachmentName: string | undefined;
}

/**
 * <p>Identifies one or more policies as a union type. Specify exactly one of
 *          <code>PolicyType</code>, <code>PolicyArn</code>, or
 *          <code>InlinePolicyIdentifier</code> to identify policies by their type, by Amazon
 *          Resource Name (ARN), or by the name of an inline policy and the entity it is attached
 *          to.</p>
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
   * <p>The policy type to identify. All policies of the specified type are matched.</p>
   * @public
   */
  export interface PolicyTypeMember {
    PolicyType: PolicyIdentifierPolicyType;
    PolicyArn?: never;
    InlinePolicyIdentifier?: never;
    $unknown?: never;
  }

  /**
   * <p>The Amazon Resource Name (ARN) of an Amazon Web Services managed policy or a customer managed policy
   *          that is attached to an IAM user, group, or role. Wildcard characters are supported in
   *          the resource name portion of the ARN to match multiple managed policies: use at most one
   *          <code>*</code> (matches any sequence of characters, including none), and any number of
   *          <code>?</code> (each matches exactly one character).</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  export interface PolicyArnMember {
    PolicyType?: never;
    PolicyArn: string;
    InlinePolicyIdentifier?: never;
    $unknown?: never;
  }

  /**
   * <p>An inline policy identifier consisting of a policy name and the entity it is attached
   *          to. Wildcard characters (<code>*</code> and <code>?</code>) in the entity name can match
   *          multiple entities.</p>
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
   * <p>The Amazon Resource Name (ARN) of a user, group, or role whose policies you want to
   *             include in the simulation. If you specify a user, group, or role, the simulation
   *             includes all policies that are associated with that entity. If you specify a user, the
   *             simulation also includes all policies that are attached to any groups the user belongs
   *             to.</p>
   *          <p>The maximum length of the policy document that you can pass in this operation,
   *             including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  PolicySourceArn: string | undefined;

  /**
   * <p>An optional list of additional policy documents to include in the simulation. Each
   *             document is specified as a string containing the complete, valid JSON text of an IAM
   *             policy.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  PolicyInputList?: string[] | undefined;

  /**
   * <p>The IAM permissions boundary policy to simulate. The permissions boundary sets the
   *             maximum permissions that the entity can have. You can input only one permissions
   *             boundary when you pass a policy to this operation. An IAM entity can only have one
   *             permissions boundary in effect at a time. For example, if a permissions boundary is
   *             attached to an entity and you pass in a different permissions boundary policy using this
   *             parameter, then the new permissions boundary policy is used for the simulation. For more
   *             information about permissions boundaries, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html">Permissions boundaries for IAM
   *                 entities</a> in the <i>IAM User Guide</i>. The policy input is
   *             specified as a string containing the complete, valid JSON text of a permissions boundary
   *             policy.</p>
   *          <p>The maximum length of the policy document that you can pass in this operation,
   *             including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  PermissionsBoundaryPolicyInputList?: string[] | undefined;

  /**
   * <p>A list of policies to exclude from the simulation. Use this parameter to test what
   *             the simulation result would be if a policy were removed, without changing which
   *             policies are actually attached to the principal identified by
   *             <code>PolicySourceArn</code>.</p>
   *          <p>Each entry is a <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_PolicyIdentifier.html">PolicyIdentifier</a>
   *             that identifies one or more policies to exclude by policy type, by Amazon Resource Name
   *             (ARN), or by the name of an inline policy and the entity it is attached to.</p>
   *          <p>Syntactically invalid identifiers, such as malformed ARNs or wildcards in disallowed
   *             positions, cause the request to fail with an <code>InvalidInput</code> error.
   *             Syntactically valid identifiers that don't match any attached policy are ignored.
   *             Resource control policies (RCPs) are not supported in this release; identifiers that
   *             target RCPs are also ignored.</p>
   * @public
   */
  PolicyExclusionList?: PolicyIdentifier[] | undefined;

  /**
   * <p>A list of names of API operations to evaluate in the simulation. Each operation is
   *             evaluated for each resource. Each operation must include the service identifier, such as
   *                 <code>iam:CreateUser</code>.</p>
   * @public
   */
  ActionNames: string[] | undefined;

  /**
   * <p>A list of ARNs of Amazon Web Services resources to include in the simulation. If this parameter is
   *             not provided, then the value defaults to <code>*</code> (all resources). Each API in the
   *                 <code>ActionNames</code> parameter is evaluated for each resource in this list. The
   *             simulation determines the access result (allowed or denied) of each combination and
   *             reports it in the response. You can simulate resources that don't exist in your
   *             account.</p>
   *          <p>The simulation does not automatically retrieve policies for the specified resources.
   *             If you want to include a resource policy in the simulation, then you must include the
   *             policy as a string in the <code>ResourcePolicy</code> parameter.</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   *          <note>
   *             <p>Simulation of resource-based policies isn't supported for IAM roles.</p>
   *          </note>
   * @public
   */
  ResourceArns?: string[] | undefined;

  /**
   * <p>A resource-based policy to include in the simulation provided as a string. Each
   *             resource in the simulation is treated as if it had this policy attached. You can include
   *             only one resource-based policy in a simulation.</p>
   *          <p>The maximum length of the policy document that you can pass in this operation,
   *             including whitespace, is listed below. To view the maximum character counts of a managed policy with no whitespaces, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_iam-quotas.html#reference_iam-quotas-entity-length">IAM and STS character quotas</a>.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>Simulation of resource-based policies isn't supported for IAM roles.</p>
   *          </note>
   * @public
   */
  ResourcePolicy?: string | undefined;

  /**
   * <p>An Amazon Web Services account ID that specifies the owner of any simulated resource that does not
   *             identify its owner in the resource ARN. Examples of resource ARNs include an S3 bucket
   *             or object. If <code>ResourceOwner</code> is specified, it is also used as the account
   *             owner of any <code>ResourcePolicy</code> included in the simulation. If the
   *                 <code>ResourceOwner</code> parameter is not specified, then the owner of the
   *             resources and the resource policy defaults to the account of the identity provided in
   *                 <code>CallerArn</code>. This parameter is required only if you specify a
   *             resource-based policy and account that owns the resource is different from the account
   *             that owns the simulated calling user <code>CallerArn</code>.</p>
   * @public
   */
  ResourceOwner?: string | undefined;

  /**
   * <p>The ARN of the IAM user, group, or role that you want to specify as the simulated
   *             caller of the API operations. If you do not specify a <code>CallerArn</code>, it
   *             defaults to the ARN of the user, group, or role that you specify in
   *                 <code>PolicySourceArn</code>. If you include both a <code>PolicySourceArn</code>
   *             (for example, <code>arn:aws:iam::123456789012:user/David</code>) and a
   *                 <code>CallerArn</code> (for example,
   *                 <code>arn:aws:iam::123456789012:user/Bob</code>), the result is that you simulate
   *             calling the API operations as Bob, as if Bob had David's policies.</p>
   *          <p>You can specify the ARN of an IAM user, group, or role. You cannot specify the ARN
   *             of an assumed role, federated user, or a service principal.</p>
   *          <p>
   *             <code>CallerArn</code> is required if you include a <code>ResourcePolicy</code> and
   *             the <code>PolicySourceArn</code> is not the ARN for an IAM user, group, or role. This
   *             is required so that the resource-based policy's <code>Principal</code> element has a
   *             value to use in evaluating the policy.</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  CallerArn?: string | undefined;

  /**
   * <p>A list of context keys and corresponding values for the simulation to use. Whenever a
   *             context key is evaluated in one of the simulated IAM permissions policies, the
   *             corresponding value is supplied.</p>
   * @public
   */
  ContextEntries?: ContextEntry[] | undefined;

  /**
   * <p>Specifies the type of simulation to run. Different API operations that support
   *             resource-based policies require different combinations of resources. By specifying the
   *             type of simulation to run, you enable the policy simulator to enforce the presence of
   *             the required resources to ensure reliable simulation results. If your simulation does
   *             not match one of the following scenarios, then you can omit this parameter. The
   *             following list shows each of the supported scenario values and the resources that you
   *             must define to run the simulation.</p>
   *          <p>Each of the Amazon EC2 scenarios requires that you specify instance, image, and security
   *             group resources. If your scenario includes an EBS volume, then you must specify that
   *             volume as a resource. If the Amazon EC2 scenario includes VPC, then you must supply the
   *             network interface resource. If it includes an IP subnet, then you must specify the
   *             subnet resource. For more information on the Amazon EC2 scenario options, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-supported-platforms.html">Supported platforms</a> in the <i>Amazon EC2 User Guide</i>.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>EC2-VPC-InstanceStore</b>
   *                </p>
   *                <p>instance, image, security group, network interface</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>EC2-VPC-InstanceStore-Subnet</b>
   *                </p>
   *                <p>instance, image, security group, network interface, subnet</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>EC2-VPC-EBS</b>
   *                </p>
   *                <p>instance, image, security group, network interface, volume</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>EC2-VPC-EBS-Subnet</b>
   *                </p>
   *                <p>instance, image, security group, network interface, subnet, volume</p>
   *             </li>
   *          </ul>
   * @public
   */
  ResourceHandlingOption?: string | undefined;

  /**
   * <p>Use this only when paginating results to indicate the
   *     maximum number of items you want in the response. If additional items exist beyond the maximum
   *     you specify, the <code>IsTruncated</code> response element is <code>true</code>.</p>
   *          <p>If you do not include this parameter, the number of items defaults to 100. Note that
   *     IAM might return fewer results, even when there are more results available. In that case, the
   *     <code>IsTruncated</code> response element returns <code>true</code>, and <code>Marker</code>
   *     contains a value to include in the subsequent call that tells the service where to continue
   *     from.</p>
   * @public
   */
  MaxItems?: number | undefined;

  /**
   * <p>Use this parameter only when paginating results and only after
   *     you receive a response indicating that the results are truncated. Set it to the value of the
   *     <code>Marker</code> element in the response that you received to indicate where the next call
   *     should start.</p>
   * @public
   */
  Marker?: string | undefined;
}

/**
 * @public
 */
export interface TagInstanceProfileRequest {
  /**
   * <p>The name of the IAM instance profile to which you want to add tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  InstanceProfileName: string | undefined;

  /**
   * <p>The list of tags that you want to attach to the IAM instance profile.
   *       Each tag consists of a key name and an associated value.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagMFADeviceRequest {
  /**
   * <p>The unique identifier for the IAM virtual MFA device to which you want to add tags.
   *       For virtual MFA devices, the serial number is the same as the ARN.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  SerialNumber: string | undefined;

  /**
   * <p>The list of tags that you want to attach to the IAM virtual MFA device.
   *       Each tag consists of a key name and an associated value.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagOpenIDConnectProviderRequest {
  /**
   * <p>The ARN of the OIDC identity provider in IAM to which you want to add tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * <p>The list of tags that you want to attach to the OIDC identity provider in IAM.
   *       Each tag consists of a key name and an associated value.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagPolicyRequest {
  /**
   * <p>The ARN of the IAM customer managed policy to which you want to add tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  PolicyArn: string | undefined;

  /**
   * <p>The list of tags that you want to attach to the IAM customer managed policy.
   *       Each tag consists of a key name and an associated value.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagRoleRequest {
  /**
   * <p>The name of the IAM role to which you want to add tags.</p>
   *          <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  RoleName: string | undefined;

  /**
   * <p>The list of tags that you want to attach to the IAM role. Each tag consists of a key name and an associated value.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagSAMLProviderRequest {
  /**
   * <p>The ARN of the SAML identity provider in IAM to which you want to add tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  SAMLProviderArn: string | undefined;

  /**
   * <p>The list of tags that you want to attach to the SAML identity provider in IAM.
   *       Each tag consists of a key name and an associated value.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagServerCertificateRequest {
  /**
   * <p>The name of the IAM server certificate to which you want to add tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  ServerCertificateName: string | undefined;

  /**
   * <p>The list of tags that you want to attach to the IAM server certificate.
   *       Each tag consists of a key name and an associated value.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagUserRequest {
  /**
   * <p>The name of the IAM user to which you want to add tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>The list of tags that you want to attach to the IAM user. Each tag consists of a key name and an associated value.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagWorkloadIdentityProviderRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity provider to which you want to
   *             add tags.</p>
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * <p>The tags to add to the workload identity provider. Each tag consists of a key name and an associated value. No member can
   *             be null, and IAM rejects a tag key in the reserved <code>aws:</code>
   *             namespace.</p>
   *          <note>
   *             <p>If any one of the tags is invalid or if you exceed the allowed maximum number of
   *                 tags, then the entire request fails and the provider's tags are not changed.</p>
   *          </note>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagWorkloadIdentityTemplateRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity template to which you want to
   *             add tags.</p>
   * @public
   */
  WorkloadIdentityTemplateArn: string | undefined;

  /**
   * <p>The tags to add to the workload identity template. Each tag consists of a key name and an associated value. No member can
   *             be null, and IAM rejects a tag key in the reserved <code>aws:</code>
   *             namespace.</p>
   *          <note>
   *             <p>If any one of the tags is invalid or if you exceed the allowed maximum number of
   *                 tags, then the entire request fails and the template's tags are not changed.</p>
   *          </note>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface UntagInstanceProfileRequest {
  /**
   * <p>The name of the IAM instance profile from which you want to remove tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  InstanceProfileName: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *       removed from the specified instance profile.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagMFADeviceRequest {
  /**
   * <p>The unique identifier for the IAM virtual MFA device from which you want to remove
   *       tags. For virtual MFA devices, the serial number is the same as the ARN.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  SerialNumber: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *       removed from the specified instance profile.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagOpenIDConnectProviderRequest {
  /**
   * <p>The ARN of the OIDC provider in IAM from which you want to remove tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *       removed from the specified OIDC provider.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagPolicyRequest {
  /**
   * <p>The ARN of the IAM customer managed policy from which you want to remove
   *       tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  PolicyArn: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *       removed from the specified policy.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagRoleRequest {
  /**
   * <p>The name of the IAM role from which you want to remove tags.</p>
   *          <p>This parameter accepts (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that consist of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  RoleName: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *       removed from the specified role.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagSAMLProviderRequest {
  /**
   * <p>The ARN of the SAML identity provider in IAM from which you want to remove
   *       tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  SAMLProviderArn: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *       removed from the specified SAML identity provider.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagServerCertificateRequest {
  /**
   * <p>The name of the IAM server certificate from which you want to remove tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  ServerCertificateName: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *       removed from the specified IAM server certificate.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagUserRequest {
  /**
   * <p>The name of the IAM user from which you want to remove tags.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *       removed from the specified user.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagWorkloadIdentityProviderRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity provider from which you want
   *             to remove tags.</p>
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *             removed from the specified workload identity provider. No member can be null.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagWorkloadIdentityTemplateRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity template from which you want
   *             to remove tags.</p>
   * @public
   */
  WorkloadIdentityTemplateArn: string | undefined;

  /**
   * <p>A list of key names as a simple array of strings. The tags with matching keys are
   *             removed from the specified workload identity template. No member can be null.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateAccessKeyRequest {
  /**
   * <p>The name of the user whose key you want to update.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName?: string | undefined;

  /**
   * <p>The access key ID of the secret access key you want to update.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can
   *     consist of any upper or lowercased letter or digit.</p>
   * @public
   */
  AccessKeyId: string | undefined;

  /**
   * <p> The status you want to assign to the secret access key. <code>Active</code> means
   *             that the key can be used for programmatic calls to Amazon Web Services, while <code>Inactive</code>
   *             means that the key cannot be used.</p>
   * @public
   */
  Status: StatusType | undefined;
}

/**
 * @public
 */
export interface UpdateAccountPasswordPolicyRequest {
  /**
   * <p>The minimum number of characters allowed in an IAM user password.</p>
   *          <p>If you do not specify a value for this parameter, then the operation uses the default
   *             value of <code>6</code>.</p>
   * @public
   */
  MinimumPasswordLength?: number | undefined;

  /**
   * <p>Specifies whether IAM user passwords must contain at least one of the following
   *             non-alphanumeric characters:</p>
   *          <p>! @ # $ % ^ &amp; * ( ) _ + - = [ ] \{ \} | '</p>
   *          <p>If you do not specify a value for this parameter, then the operation uses the default
   *             value of <code>false</code>. The result is that passwords do not require at least one
   *             symbol character.</p>
   * @public
   */
  RequireSymbols?: boolean | undefined;

  /**
   * <p>Specifies whether IAM user passwords must contain at least one numeric character (0
   *             to 9).</p>
   *          <p>If you do not specify a value for this parameter, then the operation uses the default
   *             value of <code>false</code>. The result is that passwords do not require at least one
   *             numeric character.</p>
   * @public
   */
  RequireNumbers?: boolean | undefined;

  /**
   * <p>Specifies whether IAM user passwords must contain at least one uppercase character
   *             from the ISO basic Latin alphabet (A to Z).</p>
   *          <p>If you do not specify a value for this parameter, then the operation uses the default
   *             value of <code>false</code>. The result is that passwords do not require at least one
   *             uppercase character.</p>
   * @public
   */
  RequireUppercaseCharacters?: boolean | undefined;

  /**
   * <p>Specifies whether IAM user passwords must contain at least one lowercase character
   *             from the ISO basic Latin alphabet (a to z).</p>
   *          <p>If you do not specify a value for this parameter, then the operation uses the default
   *             value of <code>false</code>. The result is that passwords do not require at least one
   *             lowercase character.</p>
   * @public
   */
  RequireLowercaseCharacters?: boolean | undefined;

  /**
   * <p> Allows all IAM users in your account to use the Amazon Web Services Management Console to change their own
   *             passwords. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_passwords_enable-user-change.html">Permitting
   *                 IAM users to change their own passwords</a> in the
   *                 <i>IAM User Guide</i>.</p>
   *          <p>If you do not specify a value for this parameter, then the operation uses the default
   *             value of <code>false</code>. The result is that IAM users in the account do not
   *             automatically have permissions to change their own password.</p>
   * @public
   */
  AllowUsersToChangePassword?: boolean | undefined;

  /**
   * <p>The number of days that an IAM user password is valid.</p>
   *          <p>If you do not specify a value for this parameter, then the operation uses the default
   *             value of <code>0</code>. The result is that IAM user passwords never expire.</p>
   * @public
   */
  MaxPasswordAge?: number | undefined;

  /**
   * <p>Specifies the number of previous passwords that IAM users are prevented from
   *             reusing.</p>
   *          <p>If you do not specify a value for this parameter, then the operation uses the default
   *             value of <code>0</code>. The result is that IAM users are not prevented from reusing
   *             previous passwords.</p>
   * @public
   */
  PasswordReusePrevention?: number | undefined;

  /**
   * <p> Prevents IAM users who are accessing the account via the Amazon Web Services Management Console from setting a
   *             new console password after their password has expired. The IAM user cannot access the
   *             console until an administrator resets the password.</p>
   *          <p>If you do not specify a value for this parameter, then the operation uses the default
   *             value of <code>false</code>. The result is that IAM users can change their passwords
   *             after they expire and continue to sign in as the user.</p>
   *          <note>
   *             <p> In the Amazon Web Services Management Console, the custom password policy option <b>Allow
   *                     users to change their own password</b> gives IAM users permissions to
   *                     <code>iam:ChangePassword</code> for only their user and to the
   *                     <code>iam:GetAccountPasswordPolicy</code> action. This option does not attach a
   *                 permissions policy to each user, rather the permissions are applied at the
   *                 account-level for all users by IAM. IAM users with
   *                     <code>iam:ChangePassword</code> permission and active access keys can reset
   *                 their own expired console password using the CLI or API.</p>
   *          </note>
   * @public
   */
  HardExpiry?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateAssumeRolePolicyRequest {
  /**
   * <p>The name of the role to update with the new policy.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  RoleName: string | undefined;

  /**
   * <p>The policy that grants an entity permission to assume the role.</p>
   *          <p>You must provide policies in JSON format in IAM. However, for CloudFormation
   *             templates formatted in YAML, you can provide the policy in JSON or YAML format. CloudFormation always converts a YAML policy to JSON format before submitting it to
   *             IAM.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  PolicyDocument: string | undefined;
}

/**
 * @public
 */
export interface UpdateDelegationRequestRequest {
  /**
   * <p>The unique identifier of the delegation request to update.</p>
   * @public
   */
  DelegationRequestId: string | undefined;

  /**
   * <p>Additional notes or comments to add to the delegation request.</p>
   * @public
   */
  Notes?: string | undefined;
}

/**
 * @public
 */
export interface UpdateGroupRequest {
  /**
   * <p>Name of the IAM group to update. If you're changing the name of the group, this is
   *             the original name.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  GroupName: string | undefined;

  /**
   * <p>New path for the IAM group. Only include this if changing the group's path.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting
   *     of either a forward slash (/) by itself or a string that must begin and end with forward slashes.
   *     In addition, it can contain any ASCII character from the ! (<code>\u0021</code>) through the DEL character (<code>\u007F</code>), including
   *     most punctuation characters, digits, and upper and lowercased letters.</p>
   * @public
   */
  NewPath?: string | undefined;

  /**
   * <p>New name for the IAM group. Only include this if changing the group's name.</p>
   *          <p>IAM user, group, role, and policy names must be unique within the account. Names are
   *             not distinguished by case. For example, you cannot create resources named both
   *             "MyResource" and "myresource".</p>
   * @public
   */
  NewGroupName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateLoginProfileRequest {
  /**
   * <p>The name of the user whose password you want to update.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>The new password for the specified IAM user.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   *          <p>However, the format can be further restricted by the account administrator by setting
   *             a password policy on the Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_UpdateAccountPasswordPolicy.html">UpdateAccountPasswordPolicy</a>.</p>
   * @public
   */
  Password?: string | undefined;

  /**
   * <p>Allows this new password to be used only once by requiring the specified IAM user to
   *             set a new password on next sign-in.</p>
   * @public
   */
  PasswordResetRequired?: boolean | undefined;

  /**
   * <p>The maximum duration (in seconds) of an Amazon Web Services Sign-In session that uses the specified
   *             IAM user's login profile (user name and password). This setting can have a value from
   *             1 hour (3600 seconds) to 90 days (7776000 seconds), inclusive.</p>
   *          <p>This setting applies only to sessions created through OAuth-based flows
   *             (<code>signin:CreateOAuth2Token</code>). It does not affect Amazon Web Services Management Console browser
   *             sessions or traditional STS sessions.</p>
   *          <p>If you omit both this parameter and <code>ResetMaxSigninSessionDuration</code>, the
   *             current setting is unchanged. You cannot specify this parameter and set
   *                 <code>ResetMaxSigninSessionDuration</code> to <code>true</code> in the same request.
   *             If you update only the sign-in session duration, the user's password and
   *                 <code>PasswordResetRequired</code> setting do not change.</p>
   *          <p>Changes to this setting apply to new sign-in sessions. Sessions that are already
   *             established are not affected.</p>
   *          <note>
   *             <p>This setting is not supported for the root user.</p>
   *          </note>
   * @public
   */
  MaxSigninSessionDuration?: number | undefined;

  /**
   * <p>Specifies whether to clear the maximum sign-in session duration on the specified
   *             IAM user's login profile. Set this value to <code>true</code> to return the setting to its unset
   *             state, so that the existing sign-in session behavior applies.</p>
   *          <p>If you set this value to <code>false</code> or omit it, the current setting is not
   *             cleared. You cannot set this value to <code>true</code> and specify
   *                 <code>MaxSigninSessionDuration</code> in the same request. Clearing a setting that
   *             is already unset has no effect.</p>
   * @public
   */
  ResetMaxSigninSessionDuration?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateOpenIDConnectProviderRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource object to update.
   *             You can get a list of OIDC provider resource ARNs by using the <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListOpenIDConnectProviders.html">ListOpenIDConnectProviders</a> operation.</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * <p>The trusted identity propagation context provider configuration to set on the OIDC
   *             provider. This configuration defines the subject mapping and the source-to-target key
   *             mappings that are used when trusted context is injected. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ContextProvider.html">ContextProvider</a>.</p>
   *          <p>To remove the existing context provider instead of replacing it, use
   *                 <code>RemoveContextProvider</code>. Do not specify both <code>ContextProvider</code>
   *             and <code>RemoveContextProvider</code> in the same request.</p>
   * @public
   */
  ContextProvider?: ContextProvider | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM Identity Center instance to associate with
   *             the OIDC provider.</p>
   *          <p>For the format, see <a href="https://docs.aws.amazon.com/singlesignon/latest/APIReference/API_InstanceMetadata.html">InstanceMetadata</a> in the <i>IAM Identity Center API Reference</i>.</p>
   *          <p>To disassociate the currently associated instance instead of changing it, use
   *                 <code>RemoveIdentityCenterInstance</code>. Do not specify both
   *                 <code>IdentityCenterInstanceArn</code> and
   *                 <code>RemoveIdentityCenterInstance</code> in the same request.</p>
   * @public
   */
  IdentityCenterInstanceArn?: string | undefined;

  /**
   * <p>Specifies whether to remove the existing context provider configuration from the OIDC
   *             provider. Set this value to <code>true</code> to remove the context provider.</p>
   *          <p>This parameter is mutually exclusive with <code>ContextProvider</code>. In a single
   *             request, specify either a new <code>ContextProvider</code> value or
   *                 <code>RemoveContextProvider</code>, but not both.</p>
   * @public
   */
  RemoveContextProvider?: boolean | undefined;

  /**
   * <p>Specifies whether to disassociate the IAM Identity Center instance from the OIDC
   *             provider. Set this value to <code>true</code> to remove the association.</p>
   *          <p>This parameter is mutually exclusive with <code>IdentityCenterInstanceArn</code>. In a
   *             single request, specify either a new <code>IdentityCenterInstanceArn</code> value or
   *                 <code>RemoveIdentityCenterInstance</code>, but not both.</p>
   * @public
   */
  RemoveIdentityCenterInstance?: boolean | undefined;
}

/**
 * @public
 */
export interface UpdateOpenIDConnectProviderThumbprintRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM OIDC provider resource object for which
   *             you want to update the thumbprint. You can get a list of OIDC provider ARNs by using the
   *                 <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ListOpenIDConnectProviders.html">ListOpenIDConnectProviders</a> operation.</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  OpenIDConnectProviderArn: string | undefined;

  /**
   * <p>A list of certificate thumbprints that are associated with the specified IAM OpenID
   *             Connect provider. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_CreateOpenIDConnectProvider.html">CreateOpenIDConnectProvider</a>. </p>
   * @public
   */
  ThumbprintList: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateRoleRequest {
  /**
   * <p>The name of the role that you want to modify.</p>
   * @public
   */
  RoleName: string | undefined;

  /**
   * <p>The new description that you want to apply to the specified role.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The maximum session duration (in seconds) that you want to set for the specified role.
   *             If you do not specify a value for this setting, the default value of one hour is
   *             applied. This setting can have a value from 1 hour to 12 hours.</p>
   *          <p>Anyone who assumes the role from the CLI or API can use the
   *                 <code>DurationSeconds</code> API parameter or the <code>duration-seconds</code>
   *             CLI parameter to request a longer session. The <code>MaxSessionDuration</code> setting
   *             determines the maximum duration that can be requested using the
   *                 <code>DurationSeconds</code> parameter. If users don't specify a value for the
   *                 <code>DurationSeconds</code> parameter, their security credentials are valid for one
   *             hour by default. This applies when you use the <code>AssumeRole*</code> API operations
   *             or the <code>assume-role*</code> CLI operations but does not apply when you use those
   *             operations to create a console URL. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use.html">Using IAM
   *                 roles</a> in the <i>IAM User Guide</i>.</p>
   *          <note>
   *             <p>IAM role credentials provided by Amazon EC2 instances assigned to the role are not
   *                 subject to the specified maximum session duration.</p>
   *          </note>
   * @public
   */
  MaxSessionDuration?: number | undefined;

  /**
   * <p>The maximum Amazon Web Services Sign-In duration (in seconds) for users who authenticate with the
   *             specified role through OAuth-based flows (<code>signin:CreateOAuth2Token</code>), such
   *             as the AWS CLI (<code>aws login</code>), Amazon Web Services SDKs, and MCP clients. This setting does not
   *             affect Amazon Web Services Management Console browser sessions or traditional STS sessions. This setting
   *             can have a value from 1 hour (3600 seconds) to 90 days (7776000 seconds), inclusive, and
   *             overrides any value currently configured for the role. This setting is independent of
   *             <code>MaxSessionDuration</code>. If this parameter is not set, the default session
   *             duration equals the role's <code>MaxSessionDuration</code>.</p>
   *          <p>If you omit both this parameter and <code>ResetMaxSigninSessionDuration</code>,
   *             the current setting is unchanged. You cannot specify this parameter and set
   *                 <code>ResetMaxSigninSessionDuration</code> to <code>true</code> in the same
   *             request.</p>
   *          <p>Changes to this setting apply to new sign-in sessions. Sessions that are already
   *             established are not affected.</p>
   *          <note>
   *             <p>You cannot set this value on a service-linked role.</p>
   *          </note>
   * @public
   */
  MaxSigninSessionDuration?: number | undefined;

  /**
   * <p>Specifies whether to clear the role's maximum sign-in session duration. Set this value
   *             to <code>true</code> to return the setting to its unset state, so that the existing
   *             sign-in session behavior applies.</p>
   *          <p>If you set this value to <code>false</code> or omit it, the current setting is not
   *             cleared. You cannot set this value to <code>true</code> and specify
   *                 <code>MaxSigninSessionDuration</code> in the same request. Clearing a setting that
   *             is already unset has no effect.</p>
   *          <note>
   *             <p>You cannot reset this value on a service-linked role.</p>
   *          </note>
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
   * <p>The name of the role that you want to modify.</p>
   * @public
   */
  RoleName: string | undefined;

  /**
   * <p>The new description that you want to apply to the specified role.</p>
   * @public
   */
  Description: string | undefined;
}

/**
 * @public
 */
export interface UpdateRoleDescriptionResponse {
  /**
   * <p>A structure that contains details about the modified role.</p>
   * @public
   */
  Role?: Role | undefined;
}

/**
 * @public
 */
export interface UpdateSAMLProviderRequest {
  /**
   * <p>An XML document generated by an identity provider (IdP) that supports SAML 2.0. The
   *             document includes the issuer's name, expiration information, and keys that can be used
   *             to validate the SAML authentication response (assertions) that are received from the
   *             IdP. You must generate the metadata document using the identity management software that
   *             is used as your IdP.</p>
   * @public
   */
  SAMLMetadataDocument?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the SAML provider to update.</p>
   *          <p>For more information about ARNs, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>.</p>
   * @public
   */
  SAMLProviderArn: string | undefined;

  /**
   * <p>Specifies the encryption setting for the SAML provider.</p>
   * @public
   */
  AssertionEncryptionMode?: AssertionEncryptionModeType | undefined;

  /**
   * <p>Specifies the new private key from your external identity provider. The private key
   *             must be a .pem file that uses AES-GCM or AES-CBC encryption algorithm to decrypt SAML
   *             assertions.</p>
   * @public
   */
  AddPrivateKey?: string | undefined;

  /**
   * <p>The Key ID of the private key to remove.</p>
   * @public
   */
  RemovePrivateKey?: string | undefined;

  /**
   * <p>The trusted identity propagation context provider configuration to associate with the
   *             SAML provider. This replaces the existing context provider configuration. For more
   *             information, see <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_ContextProvider.html">ContextProvider</a>.</p>
   * @public
   */
  ContextProvider?: ContextProvider | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM Identity Center instance to associate with
   *             the SAML provider.</p>
   *          <p>For the format, see <a href="https://docs.aws.amazon.com/singlesignon/latest/APIReference/API_InstanceMetadata.html">InstanceMetadata</a> in the <i>IAM Identity Center API Reference</i>.</p>
   * @public
   */
  IdentityCenterInstanceArn?: string | undefined;

  /**
   * <p>Specifies whether to remove the existing trusted identity propagation context provider
   *             configuration from the SAML provider. When set to <code>true</code>, the context
   *             provider is removed. This parameter is mutually exclusive with
   *             <code>ContextProvider</code>.</p>
   * @public
   */
  RemoveContextProvider?: boolean | undefined;

  /**
   * <p>Specifies whether to disassociate the IAM Identity Center instance from the SAML
   *             provider. When set to <code>true</code>, the instance is disassociated. This parameter
   *             is mutually exclusive with <code>IdentityCenterInstanceArn</code>.</p>
   * @public
   */
  RemoveIdentityCenterInstance?: boolean | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_UpdateSAMLProvider.html">UpdateSAMLProvider</a>
 *       request. </p>
 * @public
 */
export interface UpdateSAMLProviderResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the SAML provider that was updated.</p>
   * @public
   */
  SAMLProviderArn?: string | undefined;
}

/**
 * @public
 */
export interface UpdateServerCertificateRequest {
  /**
   * <p>The name of the server certificate that you want to update.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  ServerCertificateName: string | undefined;

  /**
   * <p>The new path for the server certificate. Include this only if you are updating the
   *             server certificate's path.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting
   *     of either a forward slash (/) by itself or a string that must begin and end with forward slashes.
   *     In addition, it can contain any ASCII character from the ! (<code>\u0021</code>) through the DEL character (<code>\u007F</code>), including
   *     most punctuation characters, digits, and upper and lowercased letters.</p>
   * @public
   */
  NewPath?: string | undefined;

  /**
   * <p>The new name for the server certificate. Include this only if you are updating the
   *             server certificate's name. The name of the certificate cannot contain any spaces.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  NewServerCertificateName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateServiceSpecificCredentialRequest {
  /**
   * <p>The name of the IAM user associated with the service-specific credential. If you do
   *             not specify this value, then the operation assumes the user whose credentials are used
   *             to call the operation.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName?: string | undefined;

  /**
   * <p>The unique identifier of the service-specific credential.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can
   *     consist of any upper or lowercased letter or digit.</p>
   * @public
   */
  ServiceSpecificCredentialId: string | undefined;

  /**
   * <p>The status to be assigned to the service-specific credential.</p>
   * @public
   */
  Status: StatusType | undefined;
}

/**
 * @public
 */
export interface UpdateSigningCertificateRequest {
  /**
   * <p>The name of the IAM user the signing certificate belongs to.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName?: string | undefined;

  /**
   * <p>The ID of the signing certificate you want to update.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can
   *     consist of any upper or lowercased letter or digit.</p>
   * @public
   */
  CertificateId: string | undefined;

  /**
   * <p> The status you want to assign to the certificate. <code>Active</code> means that the
   *             certificate can be used for programmatic calls to Amazon Web Services <code>Inactive</code> means that
   *             the certificate cannot be used.</p>
   * @public
   */
  Status: StatusType | undefined;
}

/**
 * @public
 */
export interface UpdateSSHPublicKeyRequest {
  /**
   * <p>The name of the IAM user associated with the SSH public key.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>The unique identifier for the SSH public key.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters that can
   *     consist of any upper or lowercased letter or digit.</p>
   * @public
   */
  SSHPublicKeyId: string | undefined;

  /**
   * <p>The status to assign to the SSH public key. <code>Active</code> means that the key can
   *             be used for authentication with an CodeCommit repository. <code>Inactive</code> means that
   *             the key cannot be used.</p>
   * @public
   */
  Status: StatusType | undefined;
}

/**
 * @public
 */
export interface UpdateUserRequest {
  /**
   * <p>Name of the user to update. If you're changing the name of the user, this is the
   *             original user name.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>New path for the IAM user. Include this parameter only if you're changing the user's
   *             path.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting
   *     of either a forward slash (/) by itself or a string that must begin and end with forward slashes.
   *     In addition, it can contain any ASCII character from the ! (<code>\u0021</code>) through the DEL character (<code>\u007F</code>), including
   *     most punctuation characters, digits, and upper and lowercased letters.</p>
   * @public
   */
  NewPath?: string | undefined;

  /**
   * <p>New name for the user. Include this parameter only if you're changing the user's
   *             name.</p>
   *          <p>IAM user, group, role, and policy names must be unique within the account. Names are
   *             not distinguished by case. For example, you cannot create resources named both
   *             "MyResource" and "myresource".</p>
   * @public
   */
  NewUserName?: string | undefined;
}

/**
 * @public
 */
export interface UpdateWorkloadIdentityProviderOutboundSignerRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the workload identity provider.</p>
   * @public
   */
  WorkloadIdentityProviderArn: string | undefined;

  /**
   * <p>The certificate authority to rotate to. Specify the <code>X509</code> member.</p>
   * @public
   */
  OutboundSigner: WorkloadIdentityOutboundSignerConfiguration | undefined;

  /**
   * <p>The number of hours before the incoming authority starts signing.</p>
   *          <p>Default: 24.</p>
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
   * <p>The path for the server certificate. For more information about paths, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/Using_Identifiers.html">IAM
   *                 identifiers</a> in the <i>IAM User Guide</i>.</p>
   *          <p>This parameter is optional. If it is not included, it defaults to a slash (/).
   *             This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting
   *     of either a forward slash (/) by itself or a string that must begin and end with forward slashes.
   *     In addition, it can contain any ASCII character from the ! (<code>\u0021</code>) through the DEL character (<code>\u007F</code>), including
   *     most punctuation characters, digits, and upper and lowercased letters.</p>
   *          <note>
   *             <p> If you are uploading a server certificate specifically for use with Amazon
   *                 CloudFront distributions, you must specify a path using the <code>path</code>
   *                 parameter. The path must begin with <code>/cloudfront</code> and must include a
   *                 trailing slash (for example, <code>/cloudfront/test/</code>).</p>
   *          </note>
   * @public
   */
  Path?: string | undefined;

  /**
   * <p>The name for the server certificate. Do not include the path in this value. The name
   *             of the certificate cannot contain any spaces.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  ServerCertificateName: string | undefined;

  /**
   * <p>The contents of the public key certificate in PEM-encoded format.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  CertificateBody: string | undefined;

  /**
   * <p>The contents of the private key in PEM-encoded format.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  PrivateKey: string | undefined;

  /**
   * <p>The contents of the certificate chain. This is typically a concatenation of the
   *             PEM-encoded public key certificates of the chain.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  CertificateChain?: string | undefined;

  /**
   * <p>A list of tags that you want to attach to the new IAM server certificate resource.
   *       Each tag consists of a key name and an associated value. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the
   *       <i>IAM User Guide</i>.</p>
   *          <note>
   *             <p>If any one of the tags is invalid or if you exceed the allowed maximum number of tags, then the entire request
   *    fails and the resource is not created.</p>
   *          </note>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_UploadServerCertificate.html">UploadServerCertificate</a> request. </p>
 * @public
 */
export interface UploadServerCertificateResponse {
  /**
   * <p>The meta information of the uploaded server certificate without its certificate body,
   *             certificate chain, and private key.</p>
   * @public
   */
  ServerCertificateMetadata?: ServerCertificateMetadata | undefined;

  /**
   * <p>A list of tags that are attached to the new IAM server certificate. The returned list of tags is sorted by tag key.
   *       For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the
   *       <i>IAM User Guide</i>.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface UploadSigningCertificateRequest {
  /**
   * <p>The name of the user the signing certificate is for.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName?: string | undefined;

  /**
   * <p>The contents of the signing certificate.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  CertificateBody: string | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_UploadSigningCertificate.html">UploadSigningCertificate</a> request. </p>
 * @public
 */
export interface UploadSigningCertificateResponse {
  /**
   * <p>Information about the certificate.</p>
   * @public
   */
  Certificate: SigningCertificate | undefined;
}

/**
 * @public
 */
export interface UploadSSHPublicKeyRequest {
  /**
   * <p>The name of the IAM user to associate the SSH public key with.</p>
   *          <p>This parameter allows (through its <a href="http://wikipedia.org/wiki/regex">regex pattern</a>) a string of characters consisting of upper and lowercase alphanumeric
   *     characters with no spaces. You can also include any of the following characters: _+=,.@-</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>The SSH public key. The public key must be encoded in ssh-rsa format or PEM format.
   *             The minimum bit-length of the public key is 2048 bits. For example, you can generate a
   *             2048-bit key, and the resulting PEM file is 1679 bytes long.</p>
   *          <p>The <a href="http://wikipedia.org/wiki/regex">regex pattern</a>
   *     used to validate this parameter is a string of characters consisting of the following:</p>
   *          <ul>
   *             <li>
   *                <p>Any printable ASCII
   *     character ranging from the space character (<code>\u0020</code>) through the end of the ASCII character range</p>
   *             </li>
   *             <li>
   *                <p>The printable characters in the Basic Latin and  Latin-1 Supplement character set
   *     (through <code>\u00FF</code>)</p>
   *             </li>
   *             <li>
   *                <p>The special characters tab (<code>\u0009</code>), line feed (<code>\u000A</code>), and
   *     carriage return (<code>\u000D</code>)</p>
   *             </li>
   *          </ul>
   * @public
   */
  SSHPublicKeyBody: string | undefined;
}

/**
 * <p>Contains the response to a successful <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_UploadSSHPublicKey.html">UploadSSHPublicKey</a>
 *       request.</p>
 * @public
 */
export interface UploadSSHPublicKeyResponse {
  /**
   * <p>Contains information about the SSH public key.</p>
   * @public
   */
  SSHPublicKey?: SSHPublicKey | undefined;
}
