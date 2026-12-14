// smithy-typescript generated code
import type {
  AccessScopeType,
  AddonIssueCode,
  AddonStatus,
  AMITypes,
  ArgoCdRole,
  AuthenticationMode,
  CancellationStatus,
  CapabilityDeletePropagationPolicy,
  CapabilityIssueCode,
  CapabilityStatus,
  CapabilityType,
  CapacityTypes,
  Category,
  CertificateAuthorityActivatedBy,
  CertificateAuthorityCreatedBy,
  CertificateAuthorityDistributionStatus,
  CertificateAuthoritySigningStatus,
  ClusterIssueCode,
  ClusterStatus,
  ClusterVersionStatus,
  ConfigStatus,
  ConnectorConfigProvider,
  ControlPlaneEgressModeType,
  EksAnywhereSubscriptionLicenseType,
  EksAnywhereSubscriptionStatus,
  EksAnywhereSubscriptionTermUnit,
  ErrorCode,
  FargateProfileIssueCode,
  FargateProfileStatus,
  InsightsRefreshStatus,
  InsightStatusValue,
  IpFamily,
  LogType,
  NodegroupIssueCode,
  NodegroupStatus,
  NodegroupUpdateStrategies,
  ProvisionedControlPlaneTier,
  RepairAction,
  ResolveConflicts,
  ScoringStrategyType,
  SpreadLevel,
  SsoIdentityType,
  SupportType,
  TaintEffect,
  UpdateParamType,
  UpdateStatus,
  UpdateType,
  VersionStatus,
  WarmPoolState,
} from "./enums";

/**
 * <p>The access configuration for the cluster.</p>
 * @public
 */
export interface AccessConfigResponse {
  /**
   * <p>Specifies whether or not the cluster creator IAM principal was set as a cluster
   *             admin access entry during cluster creation time.</p>
   * @public
   */
  bootstrapClusterCreatorAdminPermissions?: boolean | undefined;

  /**
   * <p>The current authentication mode of the cluster.</p>
   * @public
   */
  authenticationMode?: AuthenticationMode | undefined;
}

/**
 * <p>An access entry allows an IAM principal (user or role) to access your cluster.
 *             Access entries can replace the need to maintain the <code>aws-auth</code>
 *             <code>ConfigMap</code> for authentication. For more information about access entries,
 *             see <a href="https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html">Access
 *                 entries</a> in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface AccessEntry {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The ARN of the IAM principal for the access entry. If you ever delete the IAM
   *             principal with this ARN, the access entry isn't automatically deleted. We recommend
   *             that you delete the access entry with an ARN for an IAM principal that you delete.
   *             If you don't delete the access entry and ever recreate the IAM principal, even if it
   *             has the same ARN, the access entry won't work. This is because even though the ARN
   *             is the same for the recreated IAM principal, the <code>roleID</code> or
   *                 <code>userID</code> (you can see this with the Security Token Service
   *                 <code>GetCallerIdentity</code> API) is different for the recreated IAM principal
   *             than it was for the original IAM principal. Even though you don't see the IAM
   *             principal's <code>roleID</code> or <code>userID</code> for an access entry, Amazon EKS stores
   *             it with the access entry.</p>
   * @public
   */
  principalArn?: string | undefined;

  /**
   * <p>A <code>name</code> that you've specified in a Kubernetes <code>RoleBinding</code> or
   *                 <code>ClusterRoleBinding</code> object so that Kubernetes authorizes the
   *                 <code>principalARN</code> access to cluster objects.</p>
   * @public
   */
  kubernetesGroups?: string[] | undefined;

  /**
   * <p>The ARN of the access entry.</p>
   * @public
   */
  accessEntryArn?: string | undefined;

  /**
   * <p>The Unix epoch timestamp at object creation.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The Unix epoch timestamp for the last modification to the object.</p>
   * @public
   */
  modifiedAt?: Date | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The <code>name</code> of a user that can authenticate to your cluster.</p>
   * @public
   */
  username?: string | undefined;

  /**
   * <p>The type of the access entry.</p>
   * @public
   */
  type?: string | undefined;
}

/**
 * <p>An access policy includes permissions that allow Amazon EKS to authorize an
 *             IAM principal to work with Kubernetes objects on your cluster. The policies are
 *             managed by Amazon EKS, but they're not IAM policies. You can't view the permissions in the
 *             policies using the API. The permissions for many of the policies are similar to the
 *             Kubernetes <code>cluster-admin</code>, <code>admin</code>, <code>edit</code>, and
 *                 <code>view</code> cluster roles. For more information about these cluster roles, see
 *                 <a href="https://kubernetes.io/docs/reference/access-authn-authz/rbac/#user-facing-roles">User-facing roles</a> in the Kubernetes documentation. To view the contents of the
 *             policies, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/access-policies.html#access-policy-permissions">Access
 *                 policy permissions</a> in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface AccessPolicy {
  /**
   * <p>The name of the access policy.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The ARN of the access policy.</p>
   * @public
   */
  arn?: string | undefined;
}

/**
 * <p>The scope of an <code>AccessPolicy</code> that's associated to an
 *                 <code>AccessEntry</code>.</p>
 * @public
 */
export interface AccessScope {
  /**
   * <p>The scope type of an access policy.</p>
   * @public
   */
  type?: AccessScopeType | undefined;

  /**
   * <p>A Kubernetes <code>namespace</code> that an access policy is scoped to. A value is required
   *             if you specified <code>namespace</code> for <code>Type</code>.</p>
   * @public
   */
  namespaces?: string[] | undefined;
}

/**
 * <p>Configuration settings for an ACK (Amazon Web Services Controllers for Kubernetes) capability. This includes whether controllers can resolve cross-namespace resource references and which ACK service controllers are disabled.</p>
 * @public
 */
export interface AckConfigRequest {
  /**
   * <p>Specifies whether ACK controllers resolve resource references to resources in a different Kubernetes namespace. Set this value to <code>true</code> to allow references to resolve to resources in another namespace. If you don't specify this value, or you omit the <code>ack</code> configuration entirely, the capability is created with this value set to <code>false</code> and references must remain within the same namespace.</p>
   * @public
   */
  enableCrossNamespace?: boolean | undefined;

  /**
   * <p>A list of ACK service names whose controllers are turned off for this capability, for example <code>s3</code>, <code>ec2</code>, and <code>iam</code>. Resources of a disabled service aren't reconciled until you re-enable the service. To keep all services enabled, omit this field or specify an empty list. An unrecognized service name is accepted and stored but turns nothing off, and <code>DescribeCapability</code> returns the list exactly as you supplied it. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-ack-capability.html#ack-configuration-options">ACK capability configuration options</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  disabledServices?: string[] | undefined;
}

/**
 * <p>The response object containing configuration details for an ACK (Amazon Web Services Controllers for Kubernetes) capability.</p>
 * @public
 */
export interface AckConfigResponse {
  /**
   * <p>Indicates whether ACK controllers resolve resource references to resources in a different Kubernetes namespace. This value reflects the setting that's in effect, and is <code>false</code> if you never specified a value. Capabilities that were using cross-namespace references before this setting became available have this value set to <code>true</code>, so their behavior is unchanged.</p>
   * @public
   */
  enableCrossNamespace?: boolean | undefined;

  /**
   * <p>The list of ACK service names whose controllers are turned off for this capability. Existing custom resource definitions remain installed, and resources of a disabled service aren't reconciled until the service is re-enabled.</p>
   * @public
   */
  disabledServices?: string[] | undefined;
}

/**
 * @public
 */
export interface ActivateCertificateAuthorityRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ID of the certificate authority to activate as the cluster's signing certificate
   *             authority. This certificate authority must already exist on the cluster and have a
   *                 <code>distributionStatus</code> of <code>COMPLETE</code>.</p>
   * @public
   */
  certificateAuthorityId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * <p>Summary information about a certificate authority (CA) for an Amazon EKS cluster, returned by
 *                 <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_ListCertificateAuthorities.html">
 *                <code>ListCertificateAuthorities</code>
 *             </a> and the certificate-authority write
 *             operations.</p>
 * @public
 */
export interface CertificateAuthoritySummary {
  /**
   * <p>The unique identifier of the certificate authority.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds for when the certificate authority was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The entity that created the certificate authority, either <code>CUSTOMER</code> or
   *                 <code>EKS</code>.</p>
   * @public
   */
  createdBy?: CertificateAuthorityCreatedBy | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds for when the certificate authority was last
   *             activated. This value is absent if the certificate authority has never been
   *             activated.</p>
   * @public
   */
  activatedAt?: Date | undefined;

  /**
   * <p>The entity that most recently activated the certificate authority, either
   *                 <code>CUSTOMER</code> or <code>EKS</code>.</p>
   * @public
   */
  activatedBy?: CertificateAuthorityActivatedBy | undefined;

  /**
   * <p>The signing status of the certificate authority: <code>IN_USE</code>,
   *                 <code>ACTIVATING</code>, or <code>NOT_USED</code>.</p>
   * @public
   */
  signingStatus?: CertificateAuthoritySigningStatus | undefined;

  /**
   * <p>The distribution status of the certificate authority: <code>IN_PROGRESS</code>,
   *                 <code>COMPLETE</code>, <code>FAILED</code>, or <code>DELETING</code>.</p>
   * @public
   */
  distributionStatus?: CertificateAuthorityDistributionStatus | undefined;
}

/**
 * <p>Contains information about the latest cancellation of an update to an Amazon EKS cluster.</p>
 * @public
 */
export interface Cancellation {
  /**
   * <p>The current status of the cancellation. Valid values are <code>InProgress</code>,
   *             <code>Failed</code>, and <code>Successful</code>.</p>
   * @public
   */
  status?: CancellationStatus | undefined;

  /**
   * <p>A message providing additional details about the cancellation, such as the reason for
   *             the cancellation or failure details.</p>
   * @public
   */
  reason?: string | undefined;
}

/**
 * <p>An object representing an error when an asynchronous operation fails.</p>
 * @public
 */
export interface ErrorDetail {
  /**
   * <p>A brief description of the error. </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>SubnetNotFound</b>: We couldn't find one of the
   *                     subnets associated with the cluster.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>SecurityGroupNotFound</b>: We couldn't find one
   *                     of the security groups associated with the cluster.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>EniLimitReached</b>: You have reached the elastic
   *                     network interface limit for your account.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>IpNotAvailable</b>: A subnet associated with the
   *                     cluster doesn't have any available IP addresses.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>AccessDenied</b>: You don't have permissions to
   *                     perform the specified operation.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>OperationNotPermitted</b>: The service role
   *                     associated with the cluster doesn't have the required access permissions for
   *                     Amazon EKS.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>VpcIdNotFound</b>: We couldn't find the VPC
   *                     associated with the cluster.</p>
   *             </li>
   *          </ul>
   * @public
   */
  errorCode?: ErrorCode | undefined;

  /**
   * <p>A more complete description of the error.</p>
   * @public
   */
  errorMessage?: string | undefined;

  /**
   * <p>An optional field that contains the resource IDs associated with the error.</p>
   * @public
   */
  resourceIds?: string[] | undefined;
}

/**
 * <p>An object representing the details of an update request.</p>
 * @public
 */
export interface UpdateParam {
  /**
   * <p>The keys associated with an update request.</p>
   *          <p>For a <code>PlatformVersionUpdate</code>, <code>PreviousPlatformVersion</code> is the
   *             platform version of the cluster before the update.</p>
   * @public
   */
  type?: UpdateParamType | undefined;

  /**
   * <p>The value of the keys submitted as part of an update request.</p>
   * @public
   */
  value?: string | undefined;
}

/**
 * <p>An object representing an asynchronous update.</p>
 * @public
 */
export interface Update {
  /**
   * <p>A UUID that is used to track the update.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The current status of the update.</p>
   * @public
   */
  status?: UpdateStatus | undefined;

  /**
   * <p>The type of the update.</p>
   *          <p>A <code>PlatformVersionUpdate</code> is an update that Amazon EKS applies to the platform
   *             version of your cluster. Amazon EKS starts these updates; you don't request them. The
   *             update parameters contain the Kubernetes version of the cluster (<code>Version</code>), the
   *             new platform version (<code>PlatformVersion</code>), and the platform version before the
   *             update (<code>PreviousPlatformVersion</code>).</p>
   * @public
   */
  type?: UpdateType | undefined;

  /**
   * <p>A key-value map that contains the parameters associated with the update.</p>
   * @public
   */
  params?: UpdateParam[] | undefined;

  /**
   * <p>The Unix epoch timestamp at object creation.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Any errors associated with a <code>Failed</code> update.</p>
   * @public
   */
  errors?: ErrorDetail[] | undefined;

  /**
   * <p>The latest cancellation information for the update. This field is present only if any
   *             cancellation is attempted for the update.</p>
   * @public
   */
  cancellation?: Cancellation | undefined;
}

/**
 * @public
 */
export interface ActivateCertificateAuthorityResponse {
  /**
   * <p>An object representing the asynchronous update that promotes the certificate authority
   *             to be the cluster's signer.</p>
   * @public
   */
  update?: Update | undefined;

  /**
   * <p>Summary information about the certificate authority that is being activated.</p>
   * @public
   */
  certificateAuthority?: CertificateAuthoritySummary | undefined;
}

/**
 * <p>Identifies the certificate authority that is currently signing certificates for the
 *             cluster.</p>
 * @public
 */
export interface ActiveCertificateAuthority {
  /**
   * <p>The unique identifier of the certificate authority that is currently signing
   *             certificates for the cluster.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The entity that activated the current signing certificate authority, either
   *                 <code>CUSTOMER</code> or <code>EKS</code>.</p>
   * @public
   */
  activatedBy?: CertificateAuthorityActivatedBy | undefined;
}

/**
 * <p>An issue related to an add-on.</p>
 * @public
 */
export interface AddonIssue {
  /**
   * <p>A code that describes the type of issue.</p>
   * @public
   */
  code?: AddonIssueCode | undefined;

  /**
   * <p>A message that provides details about the issue and what might cause it.</p>
   * @public
   */
  message?: string | undefined;

  /**
   * <p>The resource IDs of the issue.</p>
   * @public
   */
  resourceIds?: string[] | undefined;
}

/**
 * <p>The health of the add-on.</p>
 * @public
 */
export interface AddonHealth {
  /**
   * <p>An object representing the health issues for an add-on.</p>
   * @public
   */
  issues?: AddonIssue[] | undefined;
}

/**
 * <p>Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.</p>
 * @public
 */
export interface MarketplaceInformation {
  /**
   * <p>The product ID from the Amazon Web Services Marketplace.</p>
   * @public
   */
  productId?: string | undefined;

  /**
   * <p>The product URL from the Amazon Web Services Marketplace.</p>
   * @public
   */
  productUrl?: string | undefined;
}

/**
 * <p>The namespace configuration response object containing information about the namespace where an addon is installed.</p>
 * @public
 */
export interface AddonNamespaceConfigResponse {
  /**
   * <p>The name of the Kubernetes namespace where the addon is installed.</p>
   * @public
   */
  namespace?: string | undefined;
}

/**
 * <p>An Amazon EKS add-on. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-add-ons.html">Amazon EKS add-ons</a> in the
 *             <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface Addon {
  /**
   * <p>The name of the add-on.</p>
   * @public
   */
  addonName?: string | undefined;

  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The status of the add-on.</p>
   * @public
   */
  status?: AddonStatus | undefined;

  /**
   * <p>The version of the add-on.</p>
   * @public
   */
  addonVersion?: string | undefined;

  /**
   * <p>An object that represents the health of the add-on.</p>
   * @public
   */
  health?: AddonHealth | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the add-on.</p>
   * @public
   */
  addonArn?: string | undefined;

  /**
   * <p>The Unix epoch timestamp at object creation.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The Unix epoch timestamp for the last modification to the object.</p>
   * @public
   */
  modifiedAt?: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that's bound to the Kubernetes <code>ServiceAccount</code>
   *             object that the add-on uses.</p>
   * @public
   */
  serviceAccountRoleArn?: string | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The publisher of the add-on.</p>
   * @public
   */
  publisher?: string | undefined;

  /**
   * <p>The owner of the add-on.</p>
   * @public
   */
  owner?: string | undefined;

  /**
   * <p>Information about an Amazon EKS add-on from the Amazon Web Services Marketplace.</p>
   * @public
   */
  marketplaceInformation?: MarketplaceInformation | undefined;

  /**
   * <p>The configuration values that you provided.</p>
   * @public
   */
  configurationValues?: string | undefined;

  /**
   * <p>An array of EKS Pod Identity associations owned by the add-on. Each association maps a role to a service
   *             account in a namespace in the cluster.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/add-ons-iam.html">Attach an IAM Role to an Amazon EKS add-on
   *                 using EKS Pod Identity</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  podIdentityAssociations?: string[] | undefined;

  /**
   * <p>The namespace configuration for the addon. This specifies the Kubernetes namespace where the addon is installed.</p>
   * @public
   */
  namespaceConfig?: AddonNamespaceConfigResponse | undefined;
}

/**
 * <p>The summary information about the Amazon EKS add-on compatibility for the next Kubernetes
 *             version for an insight check in the <code>UPGRADE_READINESS</code> category.</p>
 * @public
 */
export interface AddonCompatibilityDetail {
  /**
   * <p>The name of the Amazon EKS add-on.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The list of compatible Amazon EKS add-on versions for the next Kubernetes version.</p>
   * @public
   */
  compatibleVersions?: string[] | undefined;
}

/**
 * <p>Compatibility information.</p>
 * @public
 */
export interface Compatibility {
  /**
   * <p>The supported Kubernetes version of the cluster.</p>
   * @public
   */
  clusterVersion?: string | undefined;

  /**
   * <p>The supported compute platform.</p>
   * @public
   */
  platformVersions?: string[] | undefined;

  /**
   * <p>The supported default version.</p>
   * @public
   */
  defaultVersion?: boolean | undefined;
}

/**
 * <p>Information about an add-on version.</p>
 * @public
 */
export interface AddonVersionInfo {
  /**
   * <p>The version of the add-on.</p>
   * @public
   */
  addonVersion?: string | undefined;

  /**
   * <p>The architectures that the version supports.</p>
   * @public
   */
  architecture?: string[] | undefined;

  /**
   * <p>Indicates the compute type of the add-on version.</p>
   * @public
   */
  computeTypes?: string[] | undefined;

  /**
   * <p>An object representing the compatibilities of a version.</p>
   * @public
   */
  compatibilities?: Compatibility[] | undefined;

  /**
   * <p>Whether the add-on requires configuration.</p>
   * @public
   */
  requiresConfiguration?: boolean | undefined;

  /**
   * <p>Indicates if the add-on requires IAM Permissions to operate, such as networking
   *             permissions.</p>
   * @public
   */
  requiresIamPermissions?: boolean | undefined;
}

/**
 * <p>Information about an add-on.</p>
 * @public
 */
export interface AddonInfo {
  /**
   * <p>The name of the add-on.</p>
   * @public
   */
  addonName?: string | undefined;

  /**
   * <p>The type of the add-on.</p>
   * @public
   */
  type?: string | undefined;

  /**
   * <p>An object representing information about available add-on versions and compatible
   *             Kubernetes versions.</p>
   * @public
   */
  addonVersions?: AddonVersionInfo[] | undefined;

  /**
   * <p>The publisher of the add-on.</p>
   * @public
   */
  publisher?: string | undefined;

  /**
   * <p>The owner of the add-on.</p>
   * @public
   */
  owner?: string | undefined;

  /**
   * <p>Information about the add-on from the Amazon Web Services Marketplace.</p>
   * @public
   */
  marketplaceInformation?: MarketplaceInformation | undefined;

  /**
   * <p>The default Kubernetes namespace where this addon is typically installed if no custom namespace is specified.</p>
   * @public
   */
  defaultNamespace?: string | undefined;
}

/**
 * <p>The namespace configuration request object for specifying a custom namespace when creating an addon.</p>
 * @public
 */
export interface AddonNamespaceConfigRequest {
  /**
   * <p>The name of the Kubernetes namespace to install the addon in. Must be a valid RFC 1123 DNS label.</p>
   * @public
   */
  namespace?: string | undefined;
}

/**
 * <p>A type of EKS Pod Identity association owned by an Amazon EKS add-on.</p>
 *          <p>Each association maps a role to a service account in a namespace in
 *             the cluster.</p>
 *          <p>For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/add-ons-iam.html">Attach an IAM Role to an Amazon EKS add-on
 *                 using EKS Pod Identity</a> in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface AddonPodIdentityAssociations {
  /**
   * <p>The name of a Kubernetes Service Account.</p>
   * @public
   */
  serviceAccount: string | undefined;

  /**
   * <p>The ARN of an IAM Role.</p>
   * @public
   */
  roleArn: string | undefined;
}

/**
 * <p>Information about how to configure IAM for an add-on.</p>
 * @public
 */
export interface AddonPodIdentityConfiguration {
  /**
   * <p>The Kubernetes Service Account name used by the add-on.</p>
   * @public
   */
  serviceAccount?: string | undefined;

  /**
   * <p>A suggested IAM Policy for the add-on.</p>
   * @public
   */
  recommendedManagedPolicies?: string[] | undefined;
}

/**
 * <p>A constraint specifying the allowed values for a parameter.</p>
 * @public
 */
export interface AllowedValuesConstraint {
  /**
   * <p>The list of allowed values.</p>
   * @public
   */
  allowedValues?: string[] | undefined;
}

/**
 * <p>Configuration for integrating Argo CD with IAM Identity CenterIAM; Identity Center. This allows you to use your organization's identity provider for authentication to Argo CD.</p>
 * @public
 */
export interface ArgoCdAwsIdcConfigRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM Identity CenterIAM; Identity Center instance to use for authentication.</p>
   * @public
   */
  idcInstanceArn: string | undefined;

  /**
   * <p>The Region where your IAM Identity CenterIAM; Identity Center instance is located.</p>
   * @public
   */
  idcRegion?: string | undefined;
}

/**
 * <p>The response object containing IAM Identity CenterIAM; Identity Center configuration details for an Argo CD capability.</p>
 * @public
 */
export interface ArgoCdAwsIdcConfigResponse {
  /**
   * <p>The Amazon Resource Name (ARN) of the IAM Identity CenterIAM; Identity Center instance used for authentication.</p>
   * @public
   */
  idcInstanceArn?: string | undefined;

  /**
   * <p>The Region where the IAM Identity CenterIAM; Identity Center instance is located.</p>
   * @public
   */
  idcRegion?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the managed application created in IAM Identity CenterIAM; Identity Center for this Argo CD capability. This application is automatically created and managed by Amazon EKS.</p>
   * @public
   */
  idcManagedApplicationArn?: string | undefined;
}

/**
 * <p>Configuration for network access to the Argo CD capability's managed API server endpoint. When VPC endpoint IDs are specified, public access is blocked and the Argo CD server is only accessible through the specified VPC endpoints.</p>
 * @public
 */
export interface ArgoCdNetworkAccessConfigRequest {
  /**
   * <p>A list of VPC endpoint IDs to associate with the managed Argo CD API server endpoint. Each VPC endpoint provides private connectivity from a specific VPC to the Argo CD server. You can specify multiple VPC endpoint IDs to enable access from multiple VPCs.</p>
   * @public
   */
  vpceIds?: string[] | undefined;
}

/**
 * <p>An IAM Identity CenterIAM; Identity Center identity (user or group) that can be assigned permissions in a capability.</p>
 * @public
 */
export interface SsoIdentity {
  /**
   * <p>The unique identifier of the IAM Identity CenterIAM; Identity Center user or group.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The type of identity. Valid values are <code>SSO_USER</code> or <code>SSO_GROUP</code>.</p>
   * @public
   */
  type: SsoIdentityType | undefined;
}

/**
 * <p>A mapping between an Argo CD role and IAM Identity CenterIAM; Identity Center identities. This defines which users or groups have specific permissions in Argo CD.</p>
 * @public
 */
export interface ArgoCdRoleMapping {
  /**
   * <p>The Argo CD role to assign. Valid values are:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ADMIN</code> – Full administrative access to Argo CD.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>EDITOR</code> – Edit access to Argo CD resources.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>VIEWER</code> – Read-only access to Argo CD resources.</p>
   *             </li>
   *          </ul>
   * @public
   */
  role: ArgoCdRole | undefined;

  /**
   * <p>A list of IAM Identity CenterIAM; Identity Center identities (users or groups) that should be assigned this Argo CD role.</p>
   * @public
   */
  identities: SsoIdentity[] | undefined;
}

/**
 * <p>Configuration settings for an Argo CD capability. This includes the Kubernetes namespace, IAM Identity CenterIAM; Identity Center integration, RBAC role mappings, and network access configuration.</p>
 * @public
 */
export interface ArgoCdConfigRequest {
  /**
   * <p>The Kubernetes namespace where Argo CD resources will be created. If not specified, the default namespace is used.</p>
   * @public
   */
  namespace?: string | undefined;

  /**
   * <p>Configuration for IAM Identity CenterIAM; Identity Center integration. When configured, users can authenticate to Argo CD using their IAM Identity CenterIAM; Identity Center credentials.</p>
   * @public
   */
  awsIdc: ArgoCdAwsIdcConfigRequest | undefined;

  /**
   * <p>A list of role mappings that define which IAM Identity CenterIAM; Identity Center users or groups have which Argo CD roles. Each mapping associates an Argo CD role (<code>ADMIN</code>, <code>EDITOR</code>, or <code>VIEWER</code>) with one or more IAM Identity CenterIAM; Identity Center identities.</p>
   * @public
   */
  rbacRoleMappings?: ArgoCdRoleMapping[] | undefined;

  /**
   * <p>Configuration for network access to the Argo CD capability's managed API server endpoint. By default, the Argo CD server is accessible via a public endpoint. You can optionally specify one or more VPC endpoint IDs to enable private connectivity from your VPCs. When VPC endpoints are configured, public access is blocked and the Argo CD server is only accessible through the specified VPC endpoints.</p>
   * @public
   */
  networkAccess?: ArgoCdNetworkAccessConfigRequest | undefined;

  /**
   * <p>An optional prefix used to construct the hostname of the Argo CD server endpoint. If not specified, Amazon EKS automatically generates the endpoint. This value can't be changed after the capability is created.</p>
   * @public
   */
  endpointPrefix?: string | undefined;
}

/**
 * <p>The response object containing network access configuration for the Argo CD capability's managed API server endpoint. If VPC endpoint IDs are present, public access is blocked and the Argo CD server is only accessible through the specified VPC endpoints.</p>
 * @public
 */
export interface ArgoCdNetworkAccessConfigResponse {
  /**
   * <p>The list of VPC endpoint IDs associated with the managed Argo CD API server endpoint. Each VPC endpoint provides private connectivity from a specific VPC to the Argo CD server.</p>
   * @public
   */
  vpceIds?: string[] | undefined;
}

/**
 * <p>The response object containing Argo CD configuration details, including the server URL that you use to access the Argo CD web interface and API.</p>
 * @public
 */
export interface ArgoCdConfigResponse {
  /**
   * <p>The Kubernetes namespace where Argo CD resources are monitored by your Argo CD Capability.</p>
   * @public
   */
  namespace?: string | undefined;

  /**
   * <p>The IAM Identity CenterIAM; Identity Center integration configuration.</p>
   * @public
   */
  awsIdc?: ArgoCdAwsIdcConfigResponse | undefined;

  /**
   * <p>The list of role mappings that define which IAM Identity CenterIAM; Identity Center users or groups have which Argo CD roles.</p>
   * @public
   */
  rbacRoleMappings?: ArgoCdRoleMapping[] | undefined;

  /**
   * <p>The network access configuration for the Argo CD capability's managed API server endpoint. If VPC endpoint IDs are specified, public access is blocked and the Argo CD server is only accessible through the specified VPC endpoints.</p>
   * @public
   */
  networkAccess?: ArgoCdNetworkAccessConfigResponse | undefined;

  /**
   * <p>The URL of the Argo CD server. Use this URL to access the Argo CD web interface and API.</p>
   * @public
   */
  serverUrl?: string | undefined;

  /**
   * <p>The prefix that was configured for the hostname of the Argo CD server endpoint when the capability was created.</p>
   * @public
   */
  endpointPrefix?: string | undefined;
}

/**
 * @public
 */
export interface AssociateAccessPolicyRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM user or role for the <code>AccessEntry</code> that you're
   *             associating the access policy to. </p>
   * @public
   */
  principalArn: string | undefined;

  /**
   * <p>The ARN of the <code>AccessPolicy</code> that you're associating. For a list of
   *             ARNs, use <code>ListAccessPolicies</code>.</p>
   * @public
   */
  policyArn: string | undefined;

  /**
   * <p>The scope for the <code>AccessPolicy</code>. You can scope access policies to an
   *             entire cluster or to specific Kubernetes namespaces.</p>
   * @public
   */
  accessScope: AccessScope | undefined;
}

/**
 * <p>An access policy association.</p>
 * @public
 */
export interface AssociatedAccessPolicy {
  /**
   * <p>The ARN of the <code>AccessPolicy</code>.</p>
   * @public
   */
  policyArn?: string | undefined;

  /**
   * <p>The scope of the access policy.</p>
   * @public
   */
  accessScope?: AccessScope | undefined;

  /**
   * <p>The date and time the <code>AccessPolicy</code> was associated with an
   *                 <code>AccessEntry</code>.</p>
   * @public
   */
  associatedAt?: Date | undefined;

  /**
   * <p>The Unix epoch timestamp for the last modification to the object.</p>
   * @public
   */
  modifiedAt?: Date | undefined;
}

/**
 * @public
 */
export interface AssociateAccessPolicyResponse {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The ARN of the IAM principal for the <code>AccessEntry</code>.</p>
   * @public
   */
  principalArn?: string | undefined;

  /**
   * <p>The <code>AccessPolicy</code> and scope associated to the
   *             <code>AccessEntry</code>.</p>
   * @public
   */
  associatedAccessPolicy?: AssociatedAccessPolicy | undefined;
}

/**
 * <p>Identifies the Key Management Service (KMS) key used to encrypt the secrets.</p>
 * @public
 */
export interface Provider {
  /**
   * <p>Amazon Resource Name (ARN) or alias of the KMS key. The KMS key must be symmetric and created in
   *             the same Amazon Web Services Region as the cluster. If the KMS key was created in a different
   *             account, the <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_terms-and-concepts.html">IAM principal</a> must have access to the KMS key. For more information,
   *             see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-policy-modifying-external-accounts.html">Allowing
   *                 users in other accounts to use a KMS key</a> in the <i>Key Management Service
   *                 Developer Guide</i>.</p>
   * @public
   */
  keyArn?: string | undefined;
}

/**
 * <p>The encryption configuration for the cluster.</p>
 * @public
 */
export interface EncryptionConfig {
  /**
   * <important>
   *             <p>Amazon EKS encrypts all Kubernetes API data with envelope encryption by default for
   *                 clusters running Kubernetes version 1.28 or higher, so this field no longer affects which
   *                 resources are encrypted.</p>
   *          </important>
   *          <p>Specifies the resources to be encrypted. The only supported value is
   *                 <code>secrets</code>.</p>
   *
   * @deprecated (since 2025-03-05) Deprecated. Amazon EKS encrypts all Kubernetes API data by default, so this value no longer determines which resources are encrypted.
   * @public
   */
  resources?: string[] | undefined;

  /**
   * <p>Key Management Service (KMS) key. Either the ARN or the alias can be used.</p>
   * @public
   */
  provider?: Provider | undefined;
}

/**
 * @public
 */
export interface AssociateEncryptionConfigRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The configuration you are using for encryption.</p>
   * @public
   */
  encryptionConfig: EncryptionConfig[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface AssociateEncryptionConfigResponse {
  /**
   * <p>An object representing an asynchronous update.</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * <p>An object representing an OpenID Connect (OIDC) configuration. Before associating an
 *             OIDC identity provider to your cluster, review the considerations in <a href="https://docs.aws.amazon.com/eks/latest/userguide/authenticate-oidc-identity-provider.html">Authenticating
 *                 users for your cluster from an OIDC identity provider</a> in the
 *             <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface OidcIdentityProviderConfigRequest {
  /**
   * <p>The name of the OIDC provider configuration.</p>
   * @public
   */
  identityProviderConfigName: string | undefined;

  /**
   * <p>The URL of the OIDC identity provider that allows the API server to discover public
   *             signing keys for verifying tokens. The URL must begin with <code>https://</code> and
   *             should correspond to the <code>iss</code> claim in the provider's OIDC ID tokens.
   *             Based on the OIDC standard, path components are allowed but query parameters are not.
   *             Typically the URL consists of only a hostname, like
   *                 <code>https://server.example.org</code> or <code>https://example.com</code>. This
   *             URL should point to the level below <code>.well-known/openid-configuration</code> and
   *             must be publicly accessible over the internet.</p>
   * @public
   */
  issuerUrl: string | undefined;

  /**
   * <p>This is also known as <i>audience</i>. The ID for the client application
   *             that makes authentication requests to the OIDC identity provider.</p>
   * @public
   */
  clientId: string | undefined;

  /**
   * <p>The JSON Web Token (JWT) claim to use as the username. The default is
   *             <code>sub</code>, which is expected to be a unique identifier of the end user. You can
   *             choose other claims, such as <code>email</code> or <code>name</code>, depending on the
   *             OIDC identity provider. Claims other than <code>email</code> are prefixed with the
   *             issuer URL to prevent naming clashes with other plug-ins.</p>
   * @public
   */
  usernameClaim?: string | undefined;

  /**
   * <p>The prefix that is prepended to username claims to prevent clashes with existing
   *             names. If you do not provide this field, and <code>username</code> is a value other than
   *                 <code>email</code>, the prefix defaults to <code>issuerurl#</code>. You can use the
   *             value <code>-</code> to disable all prefixing.</p>
   * @public
   */
  usernamePrefix?: string | undefined;

  /**
   * <p>The JWT claim that the provider uses to return your groups.</p>
   * @public
   */
  groupsClaim?: string | undefined;

  /**
   * <p>The prefix that is prepended to group claims to prevent clashes with existing names
   *             (such as <code>system:</code> groups). For example, the value<code> oidc:</code> will
   *             create group names like <code>oidc:engineering</code> and
   *             <code>oidc:infra</code>.</p>
   * @public
   */
  groupsPrefix?: string | undefined;

  /**
   * <p>The key value pairs that describe required claims in the identity token. If set, each
   *             claim is verified to be present in the token with a matching value. For the maximum
   *             number of claims that you can require, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service quotas</a> in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  requiredClaims?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface AssociateIdentityProviderConfigRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>An object representing an OpenID Connect (OIDC) identity provider configuration.</p>
   * @public
   */
  oidc: OidcIdentityProviderConfigRequest | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface AssociateIdentityProviderConfigResponse {
  /**
   * <p>An object representing an asynchronous update.</p>
   * @public
   */
  update?: Update | undefined;

  /**
   * <p>The tags for the resource.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>An Auto Scaling group that is associated with an Amazon EKS managed node group.</p>
 * @public
 */
export interface AutoScalingGroup {
  /**
   * <p>The name of the Auto Scaling group associated with an Amazon EKS managed node group.</p>
   * @public
   */
  name?: string | undefined;
}

/**
 * @public
 */
export interface CancelUpdateRequest {
  /**
   * <p>The name of the Amazon EKS cluster associated with the update.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ID of the update to cancel.</p>
   * @public
   */
  updateId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface CancelUpdateResponse {
  /**
   * <p>The full description of the specified update.</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * @public
 */
export interface CreateAccessEntryRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ARN of the IAM principal for the <code>AccessEntry</code>. You can specify one ARN for each access entry. You can't specify the
   *             same ARN in more than one access entry. This value can't be changed after access entry
   *             creation.</p>
   *          <p>The valid principals differ depending on the type of the access entry in the
   *                 <code>type</code> field. For <code>STANDARD</code> access entries, you can use every
   *             IAM principal type. For nodes (<code>EC2</code>,
   *                 <code>EC2_LINUX</code>, <code>EC2_WINDOWS</code>, <code>FARGATE_LINUX</code>, and
   *                 <code>HYBRID_LINUX</code>), the only valid ARN is IAM roles.
   *
   *             You can't use the STS session principal type with access entries because this is a
   *             temporary principal for each session and not a permanent identity that can be assigned
   *             permissions.</p>
   *          <p>
   *             <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html#bp-users-federation-idp">IAM best
   *                 practices</a> recommend using IAM roles with temporary credentials, rather
   *             than IAM users with long-term credentials. </p>
   * @public
   */
  principalArn: string | undefined;

  /**
   * <p>The value for <code>name</code> that you've specified for <code>kind: Group</code> as
   *             a <code>subject</code> in a Kubernetes <code>RoleBinding</code> or
   *                 <code>ClusterRoleBinding</code> object. Amazon EKS doesn't confirm that the value for
   *                 <code>name</code> exists in any bindings on your cluster. You can specify one or
   *             more names.</p>
   *          <p>Kubernetes authorizes the <code>principalArn</code> of the access entry to access any
   *             cluster objects that you've specified in a Kubernetes <code>Role</code> or
   *                 <code>ClusterRole</code> object that is also specified in a binding's
   *                 <code>roleRef</code>. For more information about creating Kubernetes
   *                 <code>RoleBinding</code>, <code>ClusterRoleBinding</code>, <code>Role</code>, or
   *                 <code>ClusterRole</code> objects, see <a href="https://kubernetes.io/docs/reference/access-authn-authz/rbac/">Using RBAC
   *                 Authorization in the Kubernetes documentation</a>.</p>
   *          <p>If you want Amazon EKS to authorize the <code>principalArn</code> (instead of, or in
   *             addition to Kubernetes authorizing the <code>principalArn</code>), you can associate one or
   *             more access policies to the access entry using <code>AssociateAccessPolicy</code>. If
   *             you associate any access policies, the <code>principalARN</code> has all permissions
   *             assigned in the associated access policies and all permissions in any Kubernetes
   *                 <code>Role</code> or <code>ClusterRole</code> objects that the group names are bound
   *             to.</p>
   * @public
   */
  kubernetesGroups?: string[] | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>The username to authenticate to Kubernetes with. We recommend not specifying a username and
   *             letting Amazon EKS specify it for you. For more information about the value Amazon EKS specifies
   *             for you, or constraints before specifying your own username, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html#creating-access-entries">Creating
   *                 access entries</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  username?: string | undefined;

  /**
   * <p>The type of the new access entry. Valid values are <code>STANDARD</code>,
   *                 <code>FARGATE_LINUX</code>, <code>EC2_LINUX</code>, <code>EC2_WINDOWS</code>,
   *                 <code>EC2</code>, <code>HYBRID_LINUX</code>, and
   *                 <code>HYPERPOD_LINUX</code>. </p>
   *          <p>If the <code>principalArn</code> is for an IAM role that's used for self-managed
   *             Amazon EC2 nodes, specify <code>EC2_LINUX</code> or <code>EC2_WINDOWS</code>. Amazon EKS grants
   *             the necessary permissions to the node for you. If the <code>principalArn</code> is for
   *             any other purpose, specify <code>STANDARD</code>. If you don't specify a value, Amazon EKS
   *             sets the value to <code>STANDARD</code>. If you have the access mode of the cluster set
   *             to <code>API_AND_CONFIG_MAP</code>, it's unnecessary to create access entries for IAM
   *             roles used with Fargate profiles or managed Amazon EC2 nodes, because Amazon EKS creates entries
   *             in the <code>aws-auth</code>
   *             <code>ConfigMap</code> for the roles. You can't change this value once you've created
   *             the access entry.</p>
   *          <p>If you set the value to <code>EC2_LINUX</code> or <code>EC2_WINDOWS</code>, you can't
   *             specify values for <code>kubernetesGroups</code>, or associate an
   *                 <code>AccessPolicy</code> to the access entry.</p>
   * @public
   */
  type?: string | undefined;
}

/**
 * @public
 */
export interface CreateAccessEntryResponse {
  /**
   * <p>An access entry allows an IAM principal (user or role) to access your cluster.
   *             Access entries can replace the need to maintain the <code>aws-auth</code>
   *             <code>ConfigMap</code> for authentication. For more information about access entries,
   *             see <a href="https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html">Access
   *                 entries</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  accessEntry?: AccessEntry | undefined;
}

/**
 * @public
 */
export interface CreateAddonRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the add-on. The name must match one of the names returned by
   *                 <code>DescribeAddonVersions</code>.</p>
   * @public
   */
  addonName: string | undefined;

  /**
   * <p>The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html">
   *                <code>DescribeAddonVersions</code>
   *             </a>.</p>
   * @public
   */
  addonVersion?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on's service account. The role must be assigned the IAM permissions required by the add-on. If you don't specify an existing IAM role, then the add-on uses the
   *      permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p>
   *          <note>
   *             <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for
   *                 your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling
   *                     IAM roles for service accounts on your cluster</a> in the
   *                 <i>Amazon EKS User Guide</i>.</p>
   *          </note>
   * @public
   */
  serviceAccountRoleArn?: string | undefined;

  /**
   * <p>How to resolve field value conflicts for an Amazon EKS add-on. Conflicts are handled based
   *             on the value you choose:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>None</b> – If the self-managed version of
   *                     the add-on is installed on your cluster, Amazon EKS doesn't change the value.
   *                     Creation of the add-on might fail.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Overwrite</b> – If the self-managed
   *                     version of the add-on is installed on your cluster and the Amazon EKS default value
   *                     is different than the existing value, Amazon EKS changes the value to the Amazon EKS
   *                     default value.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Preserve</b> – This is similar to the NONE
   *                     option. If the self-managed version of the add-on is installed on your cluster
   *                     Amazon EKS doesn't change the add-on resource properties. Creation of the add-on
   *                     might fail if conflicts are detected. This option works differently during the
   *                     update operation. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateAddon.html">
   *                      <code>UpdateAddon</code>
   *                   </a>.</p>
   *             </li>
   *          </ul>
   *          <p>If you don't currently have the self-managed version of the add-on installed on your
   *             cluster, the Amazon EKS add-on is installed. Amazon EKS sets all values to default values,
   *             regardless of the option that you specify.</p>
   * @public
   */
  resolveConflicts?: ResolveConflicts | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The set of configuration values for the add-on that's created. The values that you
   *             provide are validated against the schema returned by
   *                 <code>DescribeAddonConfiguration</code>.</p>
   * @public
   */
  configurationValues?: string | undefined;

  /**
   * <p>An array of EKS Pod Identity associations to be created. Each association maps a Kubernetes service account to
   *             an IAM role.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/add-ons-iam.html">Attach an IAM Role to an Amazon EKS add-on
   *                 using EKS Pod Identity</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  podIdentityAssociations?: AddonPodIdentityAssociations[] | undefined;

  /**
   * <p>The namespace configuration for the addon. If specified, this will override the default namespace for the addon.</p>
   * @public
   */
  namespaceConfig?: AddonNamespaceConfigRequest | undefined;
}

/**
 * @public
 */
export interface CreateAddonResponse {
  /**
   * <p>An Amazon EKS add-on. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-add-ons.html">Amazon EKS add-ons</a> in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  addon?: Addon | undefined;
}

/**
 * <p>Configuration settings for a capability. The structure of this object varies depending on the capability type.</p>
 * @public
 */
export interface CapabilityConfigurationRequest {
  /**
   * <p>Configuration settings specific to Argo CD capabilities. This field is only used when creating or updating an Argo CD capability.</p>
   * @public
   */
  argoCd?: ArgoCdConfigRequest | undefined;

  /**
   * <p>Configuration settings specific to ACK (Amazon Web Services Controllers for Kubernetes) capabilities. This field is only used when creating or updating an ACK capability.</p>
   * @public
   */
  ack?: AckConfigRequest | undefined;
}

/**
 * @public
 */
export interface CreateCapabilityRequest {
  /**
   * <p>A unique name for the capability. The name must be unique within your cluster and can contain alphanumeric characters, hyphens, and underscores.</p>
   * @public
   */
  capabilityName: string | undefined;

  /**
   * <p>The name of the Amazon EKS cluster where you want to create the capability.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This token is valid for 24 hours after creation. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>The type of capability to create. Valid values are:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACK</code> – Amazon Web Services Controllers for Kubernetes (ACK), which lets you manage resources directly from Kubernetes.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ARGOCD</code> – Argo CD for GitOps-based continuous delivery.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>KRO</code> – Kube Resource Orchestrator (KRO) for composing and managing custom Kubernetes resources.</p>
   *             </li>
   *          </ul>
   * @public
   */
  type: CapabilityType | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that the capability uses to interact with Amazon Web Services services. This role must have a trust policy that allows the EKS service principal to assume it, and it must have the necessary permissions for the capability type you're creating.</p>
   *          <p>For ACK capabilities, the role needs permissions to manage the resources you want to control through Kubernetes. For Argo CD capabilities, the role needs permissions to access Git repositories and Secrets Manager. For KRO capabilities, the role needs permissions based on the resources you'll be orchestrating.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The configuration settings for the capability. The structure of this object varies depending on the capability type. For Argo CD capabilities, you can configure IAM Identity CenterIAM; Identity Center integration, RBAC role mappings, and network access settings.</p>
   * @public
   */
  configuration?: CapabilityConfigurationRequest | undefined;

  /**
   * <p>The metadata that you apply to a resource to help you categorize and organize them.
   *             Each tag consists of a key and an optional value. You define them.</p>
   *          <p>The following basic restrictions apply to tags:</p>
   *          <ul>
   *             <li>
   *                <p>Maximum number of tags per resource – 50</p>
   *             </li>
   *             <li>
   *                <p>For each resource, each tag key must be unique, and each tag key can have only
   *                     one value.</p>
   *             </li>
   *             <li>
   *                <p>Maximum key length – 128 Unicode characters in UTF-8</p>
   *             </li>
   *             <li>
   *                <p>Maximum value length – 256 Unicode characters in UTF-8</p>
   *             </li>
   *             <li>
   *                <p>If your tagging schema is used across multiple services and resources,
   *                     remember that other services may have restrictions on allowed characters.
   *                     Generally allowed characters are: letters, numbers, and spaces representable in
   *                     UTF-8, and the following characters: + - = . _ : / @.</p>
   *             </li>
   *             <li>
   *                <p>Tag keys and values are case-sensitive.</p>
   *             </li>
   *             <li>
   *                <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase
   *                     combination of such as a prefix for either keys or values as it is reserved for
   *                     Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with
   *                     this prefix do not count against your tags per resource limit.</p>
   *             </li>
   *          </ul>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Specifies how Kubernetes resources managed by the capability should be handled when the capability is deleted. Currently, the only supported value is <code>RETAIN</code> which retains all Kubernetes resources managed by the capability when the capability is deleted.</p>
   *          <p>Because resources are retained, all Kubernetes resources created by the capability should be deleted from the cluster before deleting the capability itself. After the capability is deleted, these resources become difficult to manage because the controller is no longer available.</p>
   * @public
   */
  deletePropagationPolicy: CapabilityDeletePropagationPolicy | undefined;
}

/**
 * <p>The response object containing capability configuration details.</p>
 * @public
 */
export interface CapabilityConfigurationResponse {
  /**
   * <p>Configuration settings for an Argo CD capability, including the server URL and other Argo CD-specific settings.</p>
   * @public
   */
  argoCd?: ArgoCdConfigResponse | undefined;

  /**
   * <p>Configuration settings for an ACK (Amazon Web Services Controllers for Kubernetes) capability, including the cross-namespace reference setting and the list of disabled services.</p>
   * @public
   */
  ack?: AckConfigResponse | undefined;
}

/**
 * <p>An issue affecting a capability's health or operation.</p>
 * @public
 */
export interface CapabilityIssue {
  /**
   * <p>A code identifying the type of issue. This can be used to programmatically handle specific issue types.</p>
   * @public
   */
  code?: CapabilityIssueCode | undefined;

  /**
   * <p>A human-readable message describing the issue and potential remediation steps.</p>
   * @public
   */
  message?: string | undefined;
}

/**
 * <p>Health information for a capability, including any issues that may be affecting its operation.</p>
 * @public
 */
export interface CapabilityHealth {
  /**
   * <p>A list of issues affecting the capability. If this list is empty, the capability is healthy.</p>
   * @public
   */
  issues?: CapabilityIssue[] | undefined;
}

/**
 * <p>An object representing a managed capability in an Amazon EKS cluster. This includes all configuration, status, and health information for the capability.</p>
 * @public
 */
export interface Capability {
  /**
   * <p>The unique name of the capability within the cluster.</p>
   * @public
   */
  capabilityName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the capability.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The name of the Amazon EKS cluster that contains this capability.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The type of capability. Valid values are <code>ACK</code>, <code>ARGOCD</code>, or <code>KRO</code>.</p>
   * @public
   */
  type?: CapabilityType | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that the capability uses to interact with Amazon Web Services services.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>The current status of the capability. Valid values include:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>CREATING</code> – The capability is being created.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ACTIVE</code> – The capability is running and available.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>UPDATING</code> – The capability is being updated.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DELETING</code> – The capability is being deleted.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>CREATE_FAILED</code> – The capability creation failed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>UPDATE_FAILED</code> – The capability update failed.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DELETE_FAILED</code> – The capability deletion failed.</p>
   *             </li>
   *          </ul>
   * @public
   */
  status?: CapabilityStatus | undefined;

  /**
   * <p>The version of the capability software that is currently running.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>The configuration settings for the capability. The structure varies depending on the capability type.</p>
   * @public
   */
  configuration?: CapabilityConfigurationResponse | undefined;

  /**
   * <p>The metadata that you apply to a resource to help you categorize and organize them.
   *             Each tag consists of a key and an optional value. You define them.</p>
   *          <p>The following basic restrictions apply to tags:</p>
   *          <ul>
   *             <li>
   *                <p>Maximum number of tags per resource – 50</p>
   *             </li>
   *             <li>
   *                <p>For each resource, each tag key must be unique, and each tag key can have only
   *                     one value.</p>
   *             </li>
   *             <li>
   *                <p>Maximum key length – 128 Unicode characters in UTF-8</p>
   *             </li>
   *             <li>
   *                <p>Maximum value length – 256 Unicode characters in UTF-8</p>
   *             </li>
   *             <li>
   *                <p>If your tagging schema is used across multiple services and resources,
   *                     remember that other services may have restrictions on allowed characters.
   *                     Generally allowed characters are: letters, numbers, and spaces representable in
   *                     UTF-8, and the following characters: + - = . _ : / @.</p>
   *             </li>
   *             <li>
   *                <p>Tag keys and values are case-sensitive.</p>
   *             </li>
   *             <li>
   *                <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase
   *                     combination of such as a prefix for either keys or values as it is reserved for
   *                     Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with
   *                     this prefix do not count against your tags per resource limit.</p>
   *             </li>
   *          </ul>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Health information for the capability, including any issues that may be affecting its operation.</p>
   * @public
   */
  health?: CapabilityHealth | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds for when the capability was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds for when the capability was last modified.</p>
   * @public
   */
  modifiedAt?: Date | undefined;

  /**
   * <p>The delete propagation policy for the capability. Currently, the only supported value is <code>RETAIN</code>, which keeps all resources managed by the capability when the capability is deleted.</p>
   * @public
   */
  deletePropagationPolicy?: CapabilityDeletePropagationPolicy | undefined;
}

/**
 * @public
 */
export interface CreateCapabilityResponse {
  /**
   * <p>An object containing information about the newly created capability, including its name, ARN, status, and configuration.</p>
   * @public
   */
  capability?: Capability | undefined;
}

/**
 * @public
 */
export interface CreateCertificateAuthorityRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateCertificateAuthorityResponse {
  /**
   * <p>An object representing the asynchronous update that adds the certificate authority to
   *             the cluster's trust bundle.</p>
   * @public
   */
  update?: Update | undefined;

  /**
   * <p>Summary information about the certificate authority that was created, including its ID
   *             and initial signing and distribution status.</p>
   * @public
   */
  certificateAuthority?: CertificateAuthoritySummary | undefined;
}

/**
 * <p>The access configuration information for the cluster.</p>
 * @public
 */
export interface CreateAccessConfigRequest {
  /**
   * <p>Specifies whether or not the cluster creator IAM principal was set as a cluster
   *             admin access entry during cluster creation time. The default value is
   *             <code>true</code>.</p>
   * @public
   */
  bootstrapClusterCreatorAdminPermissions?: boolean | undefined;

  /**
   * <p>The desired authentication mode for the cluster. If you create a cluster by using the
   *             EKS API, Amazon Web Services SDKs, or CloudFormation, the default is <code>CONFIG_MAP</code>. If you create
   *             the cluster by using the Amazon Web Services Management Console, the default value is
   *             <code>API_AND_CONFIG_MAP</code>.</p>
   * @public
   */
  authenticationMode?: AuthenticationMode | undefined;
}

/**
 * <p>Request to update the configuration of the compute capability of your EKS Auto Mode
 *             cluster. For example, enable the capability. For more information, see EKS Auto Mode
 *             compute capability in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface ComputeConfigRequest {
  /**
   * <p>Request to enable or disable the compute capability on your EKS Auto Mode cluster. If
   *             the compute capability is enabled, EKS Auto Mode will create and delete EC2 Managed
   *             Instances in your Amazon Web Services account.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>Configuration for node pools that defines the compute resources for your EKS Auto Mode
   *             cluster. For more information, see EKS Auto Mode Node Pools in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  nodePools?: string[] | undefined;

  /**
   * <p>The ARN of the IAM Role EKS will assign to EC2 Managed Instances in your EKS Auto
   *             Mode cluster. This value cannot be changed after the compute capability of EKS Auto Mode
   *             is enabled. For more information, see the IAM Reference in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  nodeRoleArn?: string | undefined;
}

/**
 * <p>The control plane scaling tier configuration. For more information, see EKS Provisioned Control Plane in the Amazon EKS User Guide.</p>
 * @public
 */
export interface ControlPlaneScalingConfig {
  /**
   * <p>The control plane scaling tier configuration. Available options are <code>standard</code>, <code>tier-xl</code>, <code>tier-2xl</code>, <code>tier-4xl, or tier-8xl</code>. For more information, see EKS Provisioned Control Plane in the Amazon EKS User Guide.</p>
   * @public
   */
  tier?: ProvisionedControlPlaneTier | undefined;
}

/**
 * <p>The port range for Kubernetes NodePort services.</p>
 * @public
 */
export interface ServiceNodePortRange {
  /**
   * <p>The minimum port number in the range.</p>
   * @public
   */
  minPort?: number | undefined;

  /**
   * <p>The maximum port number in the range.</p>
   * @public
   */
  maxPort?: number | undefined;
}

/**
 * <p>The configuration for the Kubernetes API server on an Amazon EKS cluster.</p>
 * @public
 */
export interface KubeApiServerConfigRequest {
  /**
   * <p>The duration that Kubernetes events are retained. Valid values are single-unit durations such as <code>30m</code> or <code>1h</code>.</p>
   * @public
   */
  eventTtl?: string | undefined;

  /**
   * <p>The port range for NodePort services.</p>
   * @public
   */
  serviceNodePortRange?: ServiceNodePortRange | undefined;
}

/**
 * <p>The horizontal pod autoscaler controller configuration for the Kubernetes controller manager.</p>
 * @public
 */
export interface HorizontalPodAutoscalerControllerConfigRequest {
  /**
   * <p>The interval between each sync of the horizontal pod autoscaler. Valid values are single-unit durations such as <code>15s</code> or <code>1m</code>.</p>
   * @public
   */
  horizontalPodAutoscalerSyncPeriod?: string | undefined;
}

/**
 * <p>The pod garbage collection controller configuration for the Kubernetes controller manager.</p>
 * @public
 */
export interface PodGcControllerConfigRequest {
  /**
   * <p>The number of terminated pods that can exist before the garbage collector starts deleting them.</p>
   * @public
   */
  terminatedPodGcThreshold?: number | undefined;
}

/**
 * <p>The configuration for the Kubernetes controller manager on an Amazon EKS cluster.</p>
 * @public
 */
export interface KubeControllerManagerConfigRequest {
  /**
   * <p>The pod garbage collection controller configuration.</p>
   * @public
   */
  podGcControllerConfig?: PodGcControllerConfigRequest | undefined;

  /**
   * <p>The horizontal pod autoscaler controller configuration.</p>
   * @public
   */
  horizontalPodAutoscalerControllerConfig?: HorizontalPodAutoscalerControllerConfigRequest | undefined;
}

/**
 * <p>Indicates the current configuration of Gateway API custom resource definition (CRD)
 *             management on your EKS Auto Mode cluster. For example, if CRD management is enabled or
 *             disabled. For more information, see EKS Auto Mode load balancing capability in the
 *             <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface CrdManagementConfiguration {
  /**
   * <p>Indicates if Gateway API CRD management is enabled on your EKS Auto Mode cluster. If
   *             CRD management is enabled, EKS Auto Mode will create and update the Gateway API CRDs in
   *             your EKS Auto Mode cluster.</p>
   * @public
   */
  managed?: boolean | undefined;
}

/**
 * <p>Indicates the current configuration of the Kubernetes Gateway API for the load
 *             balancing capability on your EKS Auto Mode cluster. For more information, see EKS Auto
 *             Mode load balancing capability in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface GatewayApiConfiguration {
  /**
   * <p>Indicates the current configuration of Gateway API custom resource definition (CRD)
   *             management on your EKS Auto Mode cluster. For example, if CRD management is enabled or
   *             disabled.</p>
   * @public
   */
  crds?: CrdManagementConfiguration | undefined;
}

/**
 * <p>Indicates the current configuration of the load balancing capability on your EKS Auto
 *             Mode cluster. For example, if the capability is enabled or disabled. For more
 *             information, see EKS Auto Mode load balancing capability in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface ElasticLoadBalancing {
  /**
   * <p>Indicates if the load balancing capability is enabled on your EKS Auto Mode cluster.
   *             If the load balancing capability is enabled, EKS Auto Mode will create and delete load
   *             balancers in your Amazon Web Services account.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>Indicates the current configuration of the Kubernetes Gateway API for the load
   *             balancing capability on your EKS Auto Mode cluster. For more information, see EKS Auto
   *             Mode load balancing capability in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  gatewayApi?: GatewayApiConfiguration | undefined;
}

/**
 * <p>The Kubernetes network configuration for the cluster.</p>
 * @public
 */
export interface KubernetesNetworkConfigRequest {
  /**
   * <p>Don't specify a value if you select <code>ipv6</code> for <b>ipFamily</b>. The CIDR block to assign Kubernetes service IP addresses from. If
   *             you don't specify a block, Kubernetes assigns addresses from either the
   *                 <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. We recommend
   *             that you specify a block that does not overlap with resources in other networks that are
   *             peered or connected to your VPC. The block must meet the following requirements:</p>
   *          <ul>
   *             <li>
   *                <p>Within one of the following private IP address blocks:
   *                     <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, or
   *                         <code>192.168.0.0/16</code>.</p>
   *             </li>
   *             <li>
   *                <p>Doesn't overlap with any CIDR block assigned to the VPC that you selected for
   *                     VPC.</p>
   *             </li>
   *             <li>
   *                <p>Between <code>/24</code> and <code>/12</code>.</p>
   *             </li>
   *          </ul>
   *          <important>
   *             <p>You can only specify a custom CIDR block when you create a cluster. You can't
   *                 change this value after the cluster is created.</p>
   *          </important>
   * @public
   */
  serviceIpv4Cidr?: string | undefined;

  /**
   * <p>Specify which IP family is used to assign Kubernetes pod and service IP addresses. If you
   *             don't specify a value, <code>ipv4</code> is used by default. You can only specify an IP
   *             family when you create a cluster and can't change this value once the cluster is
   *             created. If you specify <code>ipv6</code>, the VPC and subnets that you specify for
   *             cluster creation must have both <code>IPv4</code> and <code>IPv6</code> CIDR blocks
   *             assigned to them. You can't specify <code>ipv6</code> for clusters in China
   *             Regions.</p>
   *          <p>You can only specify <code>ipv6</code> for <code>1.21</code> and later clusters that
   *             use version <code>1.10.1</code> or later of the Amazon VPC CNI add-on. If you specify
   *                 <code>ipv6</code>, then ensure that your VPC meets the requirements listed in the
   *             considerations listed in <a href="https://docs.aws.amazon.com/eks/latest/userguide/cni-ipv6.html">Assigning IPv6 addresses to pods and
   *                 services</a> in the <i>Amazon EKS User Guide</i>. Kubernetes assigns services <code>IPv6</code>
   *             addresses from the unique local address range <code>(fc00::/7)</code>. You can't specify
   *             a custom <code>IPv6</code> CIDR block. Pod addresses are assigned from the subnet's
   *                 <code>IPv6</code> CIDR.</p>
   * @public
   */
  ipFamily?: IpFamily | undefined;

  /**
   * <p>Request to enable or disable the load balancing capability on your EKS Auto Mode
   *             cluster. For more information, see EKS Auto Mode load balancing capability in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  elasticLoadBalancing?: ElasticLoadBalancing | undefined;
}

/**
 * <p>A resource weight entry for the scheduler scoring strategy.</p>
 * @public
 */
export interface ResourceWeight {
  /**
   * <p>The name of the resource (for example, <code>cpu</code> or <code>memory</code>).</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The weight assigned to the resource for scoring. Must be between 1 and 100.</p>
   * @public
   */
  weight?: number | undefined;
}

/**
 * <p>The scoring strategy configuration for the NodeResourcesFit scheduler plugin.</p>
 * @public
 */
export interface ScoringStrategy {
  /**
   * <p>The scoring strategy type. Valid values are <code>LeastAllocated</code> or <code>MostAllocated</code>.</p>
   * @public
   */
  type?: ScoringStrategyType | undefined;

  /**
   * <p>The resource weights used for scoring nodes.</p>
   * @public
   */
  resources?: ResourceWeight[] | undefined;
}

/**
 * <p>The NodeResourcesFit plugin configuration for the Kubernetes scheduler.</p>
 * @public
 */
export interface NodeResourcesFitConfig {
  /**
   * <p>The scoring strategy used to rank nodes during scheduling.</p>
   * @public
   */
  scoringStrategy?: ScoringStrategy | undefined;
}

/**
 * <p>The configuration for the Kubernetes scheduler on an Amazon EKS cluster.</p>
 * @public
 */
export interface KubeSchedulerConfigRequest {
  /**
   * <p>The node resource fit scoring configuration for the scheduler.</p>
   * @public
   */
  nodeResourcesFit?: NodeResourcesFitConfig | undefined;
}

/**
 * <p>An object representing the enabled or disabled Kubernetes control plane logs for your
 *             cluster.</p>
 * @public
 */
export interface LogSetup {
  /**
   * <p>The available cluster control plane log types.</p>
   * @public
   */
  types?: LogType[] | undefined;

  /**
   * <p>If a log type is enabled, that log type exports its control plane logs to CloudWatch Logs . If a
   *             log type isn't enabled, that log type doesn't export its control plane logs. Each
   *             individual log type can be enabled or disabled independently.</p>
   * @public
   */
  enabled?: boolean | undefined;
}

/**
 * <p>An object representing the logging configuration for resources in your cluster.</p>
 * @public
 */
export interface Logging {
  /**
   * <p>The cluster control plane logging configuration for your cluster.</p>
   * @public
   */
  clusterLogging?: LogSetup[] | undefined;
}

/**
 * <p>The placement configuration for all the control plane instances of your local Amazon EKS
 *             cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity
 *                 considerations</a> in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface ControlPlanePlacementRequest {
  /**
   * <p>The name of the placement group for the Kubernetes control plane instances. This setting
   *             can't be changed after cluster creation. </p>
   * @public
   */
  groupName?: string | undefined;

  /**
   * <p>Optional parameter to specify the placement group spread level for control plane instances. If not provided, Amazon EKS will deploy control plane instances without a placement group.</p>
   * @public
   */
  spreadLevel?: SpreadLevel | undefined;
}

/**
 * <p>The placement configuration for the etcd instances of your local Amazon EKS
 *             cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity
 *                 considerations</a> in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface EtcdPlacementRequest {
  /**
   * <p>Optional parameter to specify the placement group spread level for etcd instances. If not provided, Amazon EKS will deploy etcd instances without a placement group.</p>
   * @public
   */
  spreadLevel?: SpreadLevel | undefined;
}

/**
 * <p>The configuration of your local Amazon EKS cluster on an Amazon Web Services Outpost. Before creating a
 *             cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-create.html">Creating a local
 *                 cluster on an Outpost</a> in the <i>Amazon EKS User Guide</i>. This API isn't available for
 *             Amazon EKS clusters on the Amazon Web Services cloud.</p>
 * @public
 */
export interface OutpostConfigRequest {
  /**
   * <p>The ARN of the Outpost that you want to use for your local Amazon EKS cluster on
   *             Outposts. Only a single Outpost ARN is supported.</p>
   * @public
   */
  outpostArns: string[] | undefined;

  /**
   * <p>The Amazon EC2 instance type for the Kubernetes control plane instances of your local Amazon EKS cluster on Amazon Web Services Outposts. This instance type applies to all control plane instances and cannot be changed after cluster creation.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity
   *                 considerations</a> in the <i>Amazon EKS User Guide</i>.</p>
   *          <p> </p>
   * @public
   */
  controlPlaneInstanceType: string | undefined;

  /**
   * <p>An object representing the placement configuration for all the control plane instances
   *             of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  controlPlanePlacement?: ControlPlanePlacementRequest | undefined;

  /**
   * <p>The Amazon EC2 instance type for etcd instances of your local Amazon EKS cluster on Amazon Web Services Outposts. This instance type applies to all etcd instances and cannot be changed after cluster creation.</p>
   * @public
   */
  etcdInstanceType?: string | undefined;

  /**
   * <p>An object representing the placement configuration for the etcd instances of your local
   *             Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  etcdPlacement?: EtcdPlacementRequest | undefined;
}

/**
 * <p>A network CIDR that can contain hybrid nodes.</p>
 *          <p>These CIDR blocks define the expected IP address range of the hybrid nodes that join
 *             the cluster. These blocks are typically determined by your network administrator. </p>
 *          <p>Enter one or more IPv4 CIDR blocks in decimal dotted-quad notation (for example,
 *                 <code> 10.2.0.0/16</code>).</p>
 *          <p>It must satisfy the following requirements:</p>
 *          <ul>
 *             <li>
 *                <p>Each block must be within an <code>IPv4</code> RFC-1918 network range. Minimum
 *                     allowed size is /32, maximum allowed size is /8. Publicly-routable addresses
 *                     aren't supported.</p>
 *             </li>
 *             <li>
 *                <p>Each block cannot overlap with the range of the VPC CIDR blocks for your EKS
 *                     resources, or the block of the Kubernetes service IP range.</p>
 *             </li>
 *             <li>
 *                <p>Each block must have a route to the VPC that uses the VPC CIDR blocks, not
 *                     public IPs or Elastic IPs. There are many options including Transit Gateway,
 *                     Site-to-Site VPN, or Direct Connect.</p>
 *             </li>
 *             <li>
 *                <p>Each host must allow outbound connection to the EKS cluster control plane on
 *                     TCP ports <code>443</code> and <code>10250</code>.</p>
 *             </li>
 *             <li>
 *                <p>Each host must allow inbound connection from the EKS cluster control plane on
 *                     TCP port 10250 for logs, exec and port-forward operations.</p>
 *             </li>
 *             <li>
 *                <p> Each host must allow TCP and UDP network connectivity to and from other hosts
 *                     that are running <code>CoreDNS</code> on UDP port <code>53</code> for service and pod DNS
 *                     names.</p>
 *             </li>
 *          </ul>
 * @public
 */
export interface RemoteNodeNetwork {
  /**
   * <p>A network CIDR that can contain hybrid nodes.</p>
   *          <p>These CIDR blocks define the expected IP address range of the hybrid nodes that join
   *             the cluster. These blocks are typically determined by your network administrator. </p>
   *          <p>Enter one or more IPv4 CIDR blocks in decimal dotted-quad notation (for example,
   *                 <code> 10.2.0.0/16</code>).</p>
   *          <p>It must satisfy the following requirements:</p>
   *          <ul>
   *             <li>
   *                <p>Each block must be within an <code>IPv4</code> RFC-1918 network range. Minimum
   *                     allowed size is /32, maximum allowed size is /8. Publicly-routable addresses
   *                     aren't supported.</p>
   *             </li>
   *             <li>
   *                <p>Each block cannot overlap with the range of the VPC CIDR blocks for your EKS
   *                     resources, or the block of the Kubernetes service IP range.</p>
   *             </li>
   *             <li>
   *                <p>Each block must have a route to the VPC that uses the VPC CIDR blocks, not
   *                     public IPs or Elastic IPs. There are many options including Transit Gateway,
   *                     Site-to-Site VPN, or Direct Connect.</p>
   *             </li>
   *             <li>
   *                <p>Each host must allow outbound connection to the EKS cluster control plane on
   *                     TCP ports <code>443</code> and <code>10250</code>.</p>
   *             </li>
   *             <li>
   *                <p>Each host must allow inbound connection from the EKS cluster control plane on
   *                     TCP port 10250 for logs, exec and port-forward operations.</p>
   *             </li>
   *             <li>
   *                <p> Each host must allow TCP and UDP network connectivity to and from other hosts
   *                     that are running <code>CoreDNS</code> on UDP port <code>53</code> for service and pod DNS
   *                     names.</p>
   *             </li>
   *          </ul>
   * @public
   */
  cidrs?: string[] | undefined;
}

/**
 * <p>A network CIDR that can contain pods that run Kubernetes webhooks on hybrid nodes.</p>
 *          <p>These CIDR blocks are determined by configuring your Container Network Interface (CNI)
 *             plugin. We recommend the Calico CNI or Cilium CNI. Note that the Amazon VPC CNI plugin for Kubernetes isn't
 *             available for on-premises and edge locations.</p>
 *          <p>Enter one or more IPv4 CIDR blocks in decimal dotted-quad notation (for example,
 *                 <code> 10.2.0.0/16</code>).</p>
 *          <p>It must satisfy the following requirements:</p>
 *          <ul>
 *             <li>
 *                <p>Each block must be within an <code>IPv4</code> RFC-1918 network range. Minimum
 *                     allowed size is /32, maximum allowed size is /8. Publicly-routable addresses
 *                     aren't supported.</p>
 *             </li>
 *             <li>
 *                <p>Each block cannot overlap with the range of the VPC CIDR blocks for your EKS
 *                     resources, or the block of the Kubernetes service IP range.</p>
 *             </li>
 *          </ul>
 * @public
 */
export interface RemotePodNetwork {
  /**
   * <p>A network CIDR that can contain pods that run Kubernetes webhooks on hybrid nodes.</p>
   *          <p>These CIDR blocks are determined by configuring your Container Network Interface (CNI)
   *             plugin. We recommend the Calico CNI or Cilium CNI. Note that the Amazon VPC CNI plugin for Kubernetes isn't
   *             available for on-premises and edge locations.</p>
   *          <p>Enter one or more IPv4 CIDR blocks in decimal dotted-quad notation (for example,
   *                 <code> 10.2.0.0/16</code>).</p>
   *          <p>It must satisfy the following requirements:</p>
   *          <ul>
   *             <li>
   *                <p>Each block must be within an <code>IPv4</code> RFC-1918 network range. Minimum
   *                     allowed size is /32, maximum allowed size is /8. Publicly-routable addresses
   *                     aren't supported.</p>
   *             </li>
   *             <li>
   *                <p>Each block cannot overlap with the range of the VPC CIDR blocks for your EKS
   *                     resources, or the block of the Kubernetes service IP range.</p>
   *             </li>
   *          </ul>
   * @public
   */
  cidrs?: string[] | undefined;
}

/**
 * <p>The configuration in the cluster for EKS Hybrid Nodes. You can add, change, or remove this
 *             configuration after the cluster is created.</p>
 * @public
 */
export interface RemoteNetworkConfigRequest {
  /**
   * <p>The list of network CIDRs that can contain hybrid nodes.</p>
   *          <p>These CIDR blocks define the expected IP address range of the hybrid nodes that join
   *             the cluster. These blocks are typically determined by your network administrator. </p>
   *          <p>Enter one or more IPv4 CIDR blocks in decimal dotted-quad notation (for example,
   *                 <code> 10.2.0.0/16</code>).</p>
   *          <p>It must satisfy the following requirements:</p>
   *          <ul>
   *             <li>
   *                <p>Each block must be within an <code>IPv4</code> RFC-1918 network range. Minimum
   *                     allowed size is /32, maximum allowed size is /8. Publicly-routable addresses
   *                     aren't supported.</p>
   *             </li>
   *             <li>
   *                <p>Each block cannot overlap with the range of the VPC CIDR blocks for your EKS
   *                     resources, or the block of the Kubernetes service IP range.</p>
   *             </li>
   *             <li>
   *                <p>Each block must have a route to the VPC that uses the VPC CIDR blocks, not
   *                     public IPs or Elastic IPs. There are many options including Transit Gateway,
   *                     Site-to-Site VPN, or Direct Connect.</p>
   *             </li>
   *             <li>
   *                <p>Each host must allow outbound connection to the EKS cluster control plane on
   *                     TCP ports <code>443</code> and <code>10250</code>.</p>
   *             </li>
   *             <li>
   *                <p>Each host must allow inbound connection from the EKS cluster control plane on
   *                     TCP port 10250 for logs, exec and port-forward operations.</p>
   *             </li>
   *             <li>
   *                <p> Each host must allow TCP and UDP network connectivity to and from other hosts
   *                     that are running <code>CoreDNS</code> on UDP port <code>53</code> for service and pod DNS
   *                     names.</p>
   *             </li>
   *          </ul>
   * @public
   */
  remoteNodeNetworks?: RemoteNodeNetwork[] | undefined;

  /**
   * <p>The list of network CIDRs that can contain pods that run Kubernetes webhooks on hybrid
   *             nodes.</p>
   *          <p>These CIDR blocks are determined by configuring your Container Network Interface (CNI)
   *             plugin. We recommend the Calico CNI or Cilium CNI. Note that the Amazon VPC CNI plugin for Kubernetes isn't
   *             available for on-premises and edge locations.</p>
   *          <p>Enter one or more IPv4 CIDR blocks in decimal dotted-quad notation (for example,
   *                 <code> 10.2.0.0/16</code>).</p>
   *          <p>It must satisfy the following requirements:</p>
   *          <ul>
   *             <li>
   *                <p>Each block must be within an <code>IPv4</code> RFC-1918 network range. Minimum
   *                     allowed size is /32, maximum allowed size is /8. Publicly-routable addresses
   *                     aren't supported.</p>
   *             </li>
   *             <li>
   *                <p>Each block cannot overlap with the range of the VPC CIDR blocks for your EKS
   *                     resources, or the block of the Kubernetes service IP range.</p>
   *             </li>
   *          </ul>
   * @public
   */
  remotePodNetworks?: RemotePodNetwork[] | undefined;
}

/**
 * <p>An object representing the VPC configuration to use for an Amazon EKS cluster.</p>
 * @public
 */
export interface VpcConfigRequest {
  /**
   * <p>Specify subnets for your Amazon EKS nodes. Amazon EKS creates cross-account elastic network
   *             interfaces in these subnets to allow communication between your nodes and the Kubernetes
   *             control plane.</p>
   * @public
   */
  subnetIds?: string[] | undefined;

  /**
   * <p>Specify one or more security groups for the cross-account elastic network interfaces
   *             that Amazon EKS creates to use that allow communication between your nodes and the Kubernetes
   *             control plane. If you don't specify any security groups, then familiarize yourself with
   *             the difference between Amazon EKS defaults for clusters deployed with Kubernetes. For more
   *             information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Amazon EKS security group
   *                 considerations</a> in the <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * <p>Set this value to <code>false</code> to disable public access to your cluster's Kubernetes
   *             API server endpoint. If you disable public access, your cluster's Kubernetes API server can
   *             only receive requests from within the cluster VPC. The default value for this parameter
   *             is <code>true</code>, which enables public access for your Kubernetes API server. The
   *             endpoint domain name and IP address family depends on the value of the
   *                 <code>ipFamily</code> for the cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Cluster API
   *                 server endpoint</a> in the <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   * @public
   */
  endpointPublicAccess?: boolean | undefined;

  /**
   * <p>Set this value to <code>true</code> to enable private access for your cluster's Kubernetes
   *             API server endpoint. If you enable private access, Kubernetes API requests from within your
   *             cluster's VPC use the private VPC endpoint. The default value for this parameter is
   *                 <code>false</code>, which disables private access for your Kubernetes API server. If you
   *             disable private access and you have nodes or Fargate pods in the cluster, then
   *             ensure that <code>publicAccessCidrs</code> includes the necessary CIDR blocks for
   *             communication with the nodes or Fargate pods. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Cluster
   *                 API server endpoint</a> in the <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   * @public
   */
  endpointPrivateAccess?: boolean | undefined;

  /**
   * <p>The CIDR blocks that are allowed access to your cluster's public Kubernetes API server
   *             endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that
   *             you specify is denied. The default value is <code>0.0.0.0/0</code> and additionally
   *                 <code>::/0</code> for dual-stack `IPv6` clusters. If you've disabled private
   *             endpoint access, make sure that you specify the necessary CIDR blocks for every node and
   *             Fargate <code>Pod</code> in the cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Cluster
   *                 API server endpoint</a> in the <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   *          <p>Note that the public endpoints are dual-stack for only <code>IPv6</code> clusters that
   *             are made after October 2024. You can't add <code>IPv6</code> CIDR blocks to
   *                 <code>IPv4</code> clusters or <code>IPv6</code> clusters that were made before
   *             October 2024.</p>
   * @public
   */
  publicAccessCidrs?: string[] | undefined;

  /**
   * <p>Specifies the control plane egress routing mode for the cluster. If the cluster is set
   *             to <code>AWS_MANAGED</code>, Amazon EKS manages the egress path from the control plane
   *             and you don't need to configure NAT gateways or other routing infrastructure for control
   *             plane traffic. If the cluster is set to <code>CUSTOMER_ROUTED</code>, you manage the
   *             egress path from the control plane in your VPC subnets. You are responsible for ensuring
   *             that the control plane can reach required endpoints such as webhook servers and OIDC
   *             providers. The default value is <code>AWS_MANAGED</code>. Once set to
   *             <code>CUSTOMER_ROUTED</code>, this setting cannot be changed back to
   *             <code>AWS_MANAGED</code> on the same cluster.</p>
   *          <p>
   *             <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-egress.html">Learn more about control plane
   *                 egress routing in the <i>Amazon EKS User Guide</i>.</a>
   *          </p>
   * @public
   */
  controlPlaneEgressMode?: ControlPlaneEgressModeType | undefined;
}

/**
 * <p>Indicates the current configuration of the block storage capability on your EKS Auto
 *             Mode cluster. For example, if the capability is enabled or disabled. If the block
 *             storage capability is enabled, EKS Auto Mode will create and delete EBS volumes in your
 *             Amazon Web Services account. For more information, see EKS Auto Mode block storage capability in the
 *             <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface BlockStorage {
  /**
   * <p>Indicates if the block storage capability is enabled on your EKS Auto Mode cluster. If
   *             the block storage capability is enabled, EKS Auto Mode will create and delete EBS
   *             volumes in your Amazon Web Services account.</p>
   * @public
   */
  enabled?: boolean | undefined;
}

/**
 * <p>Request to update the configuration of the storage capability of your EKS Auto Mode
 *             cluster. For example, enable the capability. For more information, see EKS Auto Mode
 *             block storage capability in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface StorageConfigRequest {
  /**
   * <p>Request to configure EBS Block Storage settings for your EKS Auto Mode cluster.</p>
   * @public
   */
  blockStorage?: BlockStorage | undefined;
}

/**
 * <p>The support policy to use for the cluster. Extended support allows you to remain on
 *             specific Kubernetes versions for longer. Clusters in extended support have higher costs. The
 *             default value is <code>EXTENDED</code>. Use <code>STANDARD</code> to disable extended
 *             support.</p>
 *          <p>
 *             <a href="https://docs.aws.amazon.com/eks/latest/userguide/extended-support-control.html">Learn more about EKS Extended Support in the <i>Amazon EKS User Guide</i>.</a>
 *          </p>
 * @public
 */
export interface UpgradePolicyRequest {
  /**
   * <p>If the cluster is set to <code>EXTENDED</code>, it will enter extended support at the
   *             end of standard support. If the cluster is set to <code>STANDARD</code>, it will be
   *             automatically upgraded at the end of standard support.</p>
   *          <p>
   *             <a href="https://docs.aws.amazon.com/eks/latest/userguide/extended-support-control.html">Learn more about EKS Extended Support in the <i>Amazon EKS User Guide</i>.</a>
   *          </p>
   * @public
   */
  supportType?: SupportType | undefined;
}

/**
 * <p>The configuration for zonal shift for the cluster.</p>
 * @public
 */
export interface ZonalShiftConfigRequest {
  /**
   * <p>If zonal shift is enabled, Amazon Web Services configures zonal autoshift for the cluster.</p>
   * @public
   */
  enabled?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateClusterRequest {
  /**
   * <p>The unique name to give to your cluster. The name can contain only alphanumeric characters (case-sensitive),
   * hyphens, and underscores. It must start with an alphanumeric character and can't be longer than
   * 100 characters. The name must be unique within the Amazon Web Services Region and Amazon Web Services account that you're
   * creating the cluster in.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The desired Kubernetes version for your cluster. If you don't specify a value here, the
   *             default version available in Amazon EKS is used.</p>
   *          <note>
   *             <p>The default version might not be the latest version available.</p>
   *          </note>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane
   *             to make calls to Amazon Web Services API operations on your behalf. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service_IAM_role.html">Amazon EKS Service
   *                 IAM Role</a> in the <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The VPC configuration that's used by the cluster control plane. Amazon EKS VPC resources
   *             have specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC
   *                 Considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster Security Group Considerations</a> in the
   *             <i>Amazon EKS User Guide</i>. You must specify at least two subnets. You can specify up to five
   *             security groups. However, we recommend that you use a dedicated security group for your
   *             cluster control plane.</p>
   * @public
   */
  resourcesVpcConfig: VpcConfigRequest | undefined;

  /**
   * <p>The Kubernetes network configuration for the cluster.</p>
   * @public
   */
  kubernetesNetworkConfig?: KubernetesNetworkConfigRequest | undefined;

  /**
   * <p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs .
   *             By default, cluster control plane logs aren't exported to CloudWatch Logs . For more information,
   *             see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS
   *                 Cluster control plane logs</a> in the
   *             <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   *          <note>
   *             <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported
   *                 control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p>
   *          </note>
   * @public
   */
  logging?: Logging | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The encryption configuration for the cluster.</p>
   * @public
   */
  encryptionConfig?: EncryptionConfig[] | undefined;

  /**
   * <p>An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services
   *             Outpost. Before creating a local cluster on an Outpost, review <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-local-cluster-overview.html">Local clusters
   *                 for Amazon EKS on Amazon Web Services Outposts</a> in the <i>Amazon EKS User Guide</i>. This object isn't
   *             available for creating Amazon EKS clusters on the Amazon Web Services cloud.</p>
   * @public
   */
  outpostConfig?: OutpostConfigRequest | undefined;

  /**
   * <p>The access configuration for the cluster.</p>
   * @public
   */
  accessConfig?: CreateAccessConfigRequest | undefined;

  /**
   * <p>If you set this value to <code>False</code> when creating a cluster, the default
   *             networking add-ons will not be installed.</p>
   *          <p>The default networking add-ons include <code>vpc-cni</code>, <code>coredns</code>, and
   *                 <code>kube-proxy</code>.</p>
   *          <p>Use this option when you plan to install third-party alternative add-ons or
   *             self-manage the default networking add-ons.</p>
   * @public
   */
  bootstrapSelfManagedAddons?: boolean | undefined;

  /**
   * <p>New clusters, by default, have extended support enabled. You can disable extended
   *             support when creating a cluster by setting this value to <code>STANDARD</code>.</p>
   * @public
   */
  upgradePolicy?: UpgradePolicyRequest | undefined;

  /**
   * <p>Enable or disable ARC zonal shift for the cluster. If zonal shift is enabled, Amazon Web Services
   *             configures zonal autoshift for the cluster.</p>
   *          <p>Zonal shift is a feature of Amazon Application Recovery Controller (ARC). ARC zonal shift is designed to be a
   *             temporary measure that allows you to move traffic for a resource away from an impaired
   *             AZ until the zonal shift expires or you cancel it. You can extend the zonal shift if
   *             necessary.</p>
   *          <p>You can start a zonal shift for an Amazon EKS cluster, or you can allow Amazon Web Services to do it for
   *             you by enabling <i>zonal autoshift</i>. This shift updates the flow of
   *             east-to-west network traffic in your cluster to only consider network endpoints for Pods
   *             running on worker nodes in healthy AZs. Additionally, any ALB or NLB handling ingress
   *             traffic for applications in your Amazon EKS cluster will automatically route traffic to
   *             targets in the healthy AZs. For more information about zonal shift in EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/zone-shift.html">Learn about
   *                 Amazon Application Recovery Controller (ARC) Zonal Shift in Amazon EKS</a> in the
   *                 <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   * @public
   */
  zonalShiftConfig?: ZonalShiftConfigRequest | undefined;

  /**
   * <p>The configuration in the cluster for EKS Hybrid Nodes. You can add, change, or remove this
   *             configuration after the cluster is created.</p>
   * @public
   */
  remoteNetworkConfig?: RemoteNetworkConfigRequest | undefined;

  /**
   * <p>Enable or disable the compute capability of EKS Auto Mode when creating your EKS Auto
   *             Mode cluster. If the compute capability is enabled, EKS Auto Mode will create and delete
   *             EC2 Managed Instances in your Amazon Web Services account</p>
   * @public
   */
  computeConfig?: ComputeConfigRequest | undefined;

  /**
   * <p>Enable or disable the block storage capability of EKS Auto Mode when creating your EKS
   *             Auto Mode cluster. If the block storage capability is enabled, EKS Auto Mode will create
   *             and delete EBS volumes in your Amazon Web Services account.</p>
   * @public
   */
  storageConfig?: StorageConfigRequest | undefined;

  /**
   * <p>Indicates whether to enable deletion protection for the cluster. When enabled, the cluster
   *             cannot be deleted unless deletion protection is first disabled. This helps prevent
   *             accidental cluster deletion. Default value is <code>false</code>.</p>
   * @public
   */
  deletionProtection?: boolean | undefined;

  /**
   * <p>The control plane scaling tier configuration. For more information, see EKS Provisioned Control Plane in the Amazon EKS User Guide.</p>
   * @public
   */
  controlPlaneScalingConfig?: ControlPlaneScalingConfig | undefined;

  /**
   * <p>The Kubernetes API server configuration for the new cluster.</p>
   * @public
   */
  kubeApiServerConfig?: KubeApiServerConfigRequest | undefined;

  /**
   * <p>The Kubernetes scheduler configuration for the new cluster.</p>
   * @public
   */
  kubeSchedulerConfig?: KubeSchedulerConfigRequest | undefined;

  /**
   * <p>The Kubernetes controller manager configuration for the new cluster.</p>
   * @public
   */
  kubeControllerManagerConfig?: KubeControllerManagerConfigRequest | undefined;
}

/**
 * <p>An object representing the <code>certificate-authority-data</code> for your
 *             cluster.</p>
 * @public
 */
export interface Certificate {
  /**
   * <p>The Base64-encoded certificate data required to communicate with your cluster. Add
   *             this to the <code>certificate-authority-data</code> section of the
   *                 <code>kubeconfig</code> file for your cluster.</p>
   * @public
   */
  data?: string | undefined;

  /**
   * <p>An object identifying the certificate authority that is currently signing certificates
   *             for the cluster.</p>
   * @public
   */
  active?: ActiveCertificateAuthority | undefined;
}

/**
 * <p>Indicates the status of the request to update the compute capability of your EKS Auto
 *             Mode cluster.</p>
 * @public
 */
export interface ComputeConfigResponse {
  /**
   * <p>Indicates if the compute capability is enabled on your EKS Auto Mode cluster. If the
   *             compute capability is enabled, EKS Auto Mode will create and delete EC2 Managed
   *             Instances in your Amazon Web Services account.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>Indicates the current configuration of node pools in your EKS Auto Mode cluster. For
   *             more information, see EKS Auto Mode Node Pools in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  nodePools?: string[] | undefined;

  /**
   * <p>The ARN of the IAM Role EKS will assign to EC2 Managed Instances in your EKS Auto
   *             Mode cluster.</p>
   * @public
   */
  nodeRoleArn?: string | undefined;
}

/**
 * <p>The full description of your connected cluster.</p>
 * @public
 */
export interface ConnectorConfigResponse {
  /**
   * <p>A unique ID associated with the cluster for registration purposes.</p>
   * @public
   */
  activationId?: string | undefined;

  /**
   * <p>A unique code associated with the cluster for registration purposes.</p>
   * @public
   */
  activationCode?: string | undefined;

  /**
   * <p>The expiration time of the connected cluster. The cluster's YAML file must be applied
   *             through the native provider.</p>
   * @public
   */
  activationExpiry?: Date | undefined;

  /**
   * <p>The cluster's cloud service provider.</p>
   * @public
   */
  provider?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the role to communicate with services from the connected Kubernetes
   *             cluster.</p>
   * @public
   */
  roleArn?: string | undefined;
}

/**
 * <p>An issue with your Amazon EKS cluster.</p>
 * @public
 */
export interface ClusterIssue {
  /**
   * <p>The error code of the issue.</p>
   * @public
   */
  code?: ClusterIssueCode | undefined;

  /**
   * <p>A description of the issue.</p>
   * @public
   */
  message?: string | undefined;

  /**
   * <p>The resource IDs that the issue relates to.</p>
   * @public
   */
  resourceIds?: string[] | undefined;
}

/**
 * <p>An object representing the health of your Amazon EKS cluster.</p>
 * @public
 */
export interface ClusterHealth {
  /**
   * <p>An object representing the health issues of your Amazon EKS cluster.</p>
   * @public
   */
  issues?: ClusterIssue[] | undefined;
}

/**
 * <p>An object representing the <a href="https://openid.net/connect/">OpenID Connect</a>
 *             (OIDC) identity provider information for the cluster.</p>
 * @public
 */
export interface OIDC {
  /**
   * <p>The issuer URL for the OIDC identity provider.</p>
   * @public
   */
  issuer?: string | undefined;
}

/**
 * <p>An object representing an identity provider.</p>
 * @public
 */
export interface Identity {
  /**
   * <p>An object representing the <a href="https://openid.net/connect/">OpenID Connect</a>
   *             identity provider information.</p>
   * @public
   */
  oidc?: OIDC | undefined;
}

/**
 * <p>The Kubernetes API server configuration for an Amazon EKS cluster.</p>
 * @public
 */
export interface KubeApiServerConfigResponse {
  /**
   * <p>The duration that Kubernetes events are retained.</p>
   * @public
   */
  eventTtl?: string | undefined;

  /**
   * <p>The port range for NodePort services.</p>
   * @public
   */
  serviceNodePortRange?: ServiceNodePortRange | undefined;
}

/**
 * <p>The horizontal pod autoscaler controller configuration for the Kubernetes controller manager.</p>
 * @public
 */
export interface HorizontalPodAutoscalerControllerConfigResponse {
  /**
   * <p>The interval between each sync of the horizontal pod autoscaler.</p>
   * @public
   */
  horizontalPodAutoscalerSyncPeriod?: string | undefined;
}

/**
 * <p>The pod garbage collection controller configuration for the Kubernetes controller manager.</p>
 * @public
 */
export interface PodGcControllerConfigResponse {
  /**
   * <p>The number of terminated pods that can exist before the garbage collector starts deleting them.</p>
   * @public
   */
  terminatedPodGcThreshold?: number | undefined;
}

/**
 * <p>The Kubernetes controller manager configuration for an Amazon EKS cluster.</p>
 * @public
 */
export interface KubeControllerManagerConfigResponse {
  /**
   * <p>The pod garbage collection controller configuration.</p>
   * @public
   */
  podGcControllerConfig?: PodGcControllerConfigResponse | undefined;

  /**
   * <p>The horizontal pod autoscaler controller configuration.</p>
   * @public
   */
  horizontalPodAutoscalerControllerConfig?: HorizontalPodAutoscalerControllerConfigResponse | undefined;
}

/**
 * <p>The Kubernetes network configuration for the cluster. The response contains a value for
 *                 <b>serviceIpv6Cidr</b> or <b>serviceIpv4Cidr</b>, but not both. </p>
 * @public
 */
export interface KubernetesNetworkConfigResponse {
  /**
   * <p>The CIDR block that Kubernetes <code>Pod</code> and <code>Service</code> object IP
   *             addresses are assigned from. Kubernetes assigns addresses from an <code>IPv4</code> CIDR
   *             block assigned to a subnet that the node is in. If you didn't specify a CIDR block when
   *             you created the cluster, then Kubernetes assigns addresses from either the
   *                 <code>10.100.0.0/16</code> or <code>172.20.0.0/16</code> CIDR blocks. If this was
   *             specified, then it was specified when the cluster was created and it can't be
   *             changed.</p>
   * @public
   */
  serviceIpv4Cidr?: string | undefined;

  /**
   * <p>The CIDR block that Kubernetes pod and service IP addresses are assigned from if you
   *             created a 1.21 or later cluster with version 1.10.1 or later of the Amazon VPC CNI add-on and
   *             specified <code>ipv6</code> for <b>ipFamily</b> when you
   *             created the cluster. Kubernetes assigns service addresses from the unique local address range
   *                 (<code>fc00::/7</code>) because you can't specify a custom IPv6 CIDR block when you
   *             create the cluster.</p>
   * @public
   */
  serviceIpv6Cidr?: string | undefined;

  /**
   * <p>The IP family used to assign Kubernetes <code>Pod</code> and <code>Service</code> objects
   *             IP addresses. The IP family is always <code>ipv4</code>, unless you have a
   *                 <code>1.21</code> or later cluster running version <code>1.10.1</code> or later of
   *             the Amazon VPC CNI plugin for Kubernetes and specified <code>ipv6</code> when you created the cluster.
   *         </p>
   * @public
   */
  ipFamily?: IpFamily | undefined;

  /**
   * <p>Indicates the current configuration of the load balancing capability on your EKS Auto
   *             Mode cluster. For example, if the capability is enabled or disabled.</p>
   * @public
   */
  elasticLoadBalancing?: ElasticLoadBalancing | undefined;
}

/**
 * <p>The Kubernetes scheduler configuration for an Amazon EKS cluster.</p>
 * @public
 */
export interface KubeSchedulerConfigResponse {
  /**
   * <p>The node resource fit scoring configuration for the scheduler.</p>
   * @public
   */
  nodeResourcesFit?: NodeResourcesFitConfig | undefined;
}

/**
 * <p>The placement configuration for all the control plane instances of your local Amazon EKS
 *             cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity considerations</a> in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface ControlPlanePlacementResponse {
  /**
   * <p>The name of the placement group for the Kubernetes control plane instances.</p>
   * @public
   */
  groupName?: string | undefined;

  /**
   * <p>The spread level used with the placement group for control plane instances on your local Amazon EKS cluster on Amazon Web Services Outposts.</p>
   * @public
   */
  spreadLevel?: SpreadLevel | undefined;
}

/**
 * <p>The placement configuration for the etcd instances of your local Amazon EKS
 *             cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity
 *                 considerations</a> in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface EtcdPlacementResponse {
  /**
   * <p>The spread level used with the placement group for etcd instances on your local Amazon EKS cluster on Amazon Web Services Outposts.</p>
   * @public
   */
  spreadLevel?: SpreadLevel | undefined;
}

/**
 * <p>An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services
 *             Outpost. This API isn't available for Amazon EKS clusters on the Amazon Web Services cloud.</p>
 * @public
 */
export interface OutpostConfigResponse {
  /**
   * <p>The ARN of the Outpost that you specified for use with your local Amazon EKS cluster on
   *             Outposts.</p>
   * @public
   */
  outpostArns: string[] | undefined;

  /**
   * <p>The Amazon EC2 instance type for the Kubernetes control plane instances of your local Amazon EKS cluster on Amazon Web Services Outposts. The instance type is the same for
   *             all control plane instances.</p>
   * @public
   */
  controlPlaneInstanceType: string | undefined;

  /**
   * <p>An object representing the placement configuration for all the control plane instances
   *             of your local Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity
   *                 considerations</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  controlPlanePlacement?: ControlPlanePlacementResponse | undefined;

  /**
   * <p>The Amazon EC2 instance type for etcd instances of your local Amazon EKS cluster on Amazon Web Services Outposts. The instance type is the same for
   *             all etcd instances.</p>
   * @public
   */
  etcdInstanceType?: string | undefined;

  /**
   * <p>An object representing the placement configuration for the etcd instances of your local
   *             Amazon EKS cluster on an Amazon Web Services Outpost. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-capacity-considerations.html">Capacity
   *                 considerations</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  etcdPlacement?: EtcdPlacementResponse | undefined;
}

/**
 * <p>The configuration in the cluster for EKS Hybrid Nodes. You can add, change, or remove this
 *             configuration after the cluster is created.</p>
 * @public
 */
export interface RemoteNetworkConfigResponse {
  /**
   * <p>The list of network CIDRs that can contain hybrid nodes.</p>
   * @public
   */
  remoteNodeNetworks?: RemoteNodeNetwork[] | undefined;

  /**
   * <p>The list of network CIDRs that can contain pods that run Kubernetes webhooks on hybrid
   *             nodes.</p>
   * @public
   */
  remotePodNetworks?: RemotePodNetwork[] | undefined;
}

/**
 * <p>An object representing an Amazon EKS cluster VPC configuration response.</p>
 * @public
 */
export interface VpcConfigResponse {
  /**
   * <p>The subnets associated with your cluster.</p>
   * @public
   */
  subnetIds?: string[] | undefined;

  /**
   * <p>The security groups associated with the cross-account elastic network interfaces that
   *             are used to allow communication between your nodes and the Kubernetes control plane.</p>
   * @public
   */
  securityGroupIds?: string[] | undefined;

  /**
   * <p>The cluster security group that was created by Amazon EKS for the cluster. Managed node
   *             groups use this security group for control-plane-to-data-plane communication.</p>
   * @public
   */
  clusterSecurityGroupId?: string | undefined;

  /**
   * <p>The VPC associated with your cluster.</p>
   * @public
   */
  vpcId?: string | undefined;

  /**
   * <p>Whether the public API server endpoint is enabled.</p>
   * @public
   */
  endpointPublicAccess?: boolean | undefined;

  /**
   * <p>This parameter indicates whether the Amazon EKS private API server endpoint is enabled. If
   *             the Amazon EKS private API server endpoint is enabled, Kubernetes API requests that originate from
   *             within your cluster's VPC use the private VPC endpoint instead of traversing the
   *             internet. If this value is disabled and you have nodes or Fargate pods in the
   *             cluster, then ensure that <code>publicAccessCidrs</code> includes the necessary CIDR
   *             blocks for communication with the nodes or Fargate pods. For more information, see
   *                 <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Cluster
   *                 API server endpoint</a> in the <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   * @public
   */
  endpointPrivateAccess?: boolean | undefined;

  /**
   * <p>The CIDR blocks that are allowed access to your cluster's public Kubernetes API server
   *             endpoint. Communication to the endpoint from addresses outside of the CIDR blocks that
   *             you specify is denied. The default value is <code>0.0.0.0/0</code> and additionally
   *             <code>::/0</code> for dual-stack `IPv6` clusters. If you've disabled private
   *             endpoint access, make sure that you specify the necessary CIDR blocks for every node and
   *             Fargate <code>Pod</code> in the cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/cluster-endpoint.html">Cluster
   *                 API server endpoint</a> in the <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   *          <p>Note that the public endpoints are dual-stack for only <code>IPv6</code> clusters that
   *             are made after October 2024. You can't add <code>IPv6</code> CIDR blocks to
   *             <code>IPv4</code> clusters or <code>IPv6</code> clusters that were made before
   *             October 2024.</p>
   * @public
   */
  publicAccessCidrs?: string[] | undefined;

  /**
   * <p>The current control plane egress routing mode for the cluster. If the cluster is set
   *             to <code>AWS_MANAGED</code>, Amazon EKS manages the egress path from the control plane.
   *             If the cluster is set to <code>CUSTOMER_ROUTED</code>, you manage the egress path from
   *             the control plane in your VPC subnets.</p>
   *          <p>
   *             <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-egress.html">Learn more about control plane
   *                 egress routing in the <i>Amazon EKS User Guide</i>.</a>
   *          </p>
   * @public
   */
  controlPlaneEgressMode?: ControlPlaneEgressModeType | undefined;
}

/**
 * <p>Indicates the status of the request to update the block storage capability of your EKS
 *             Auto Mode cluster.</p>
 * @public
 */
export interface StorageConfigResponse {
  /**
   * <p>Indicates the current configuration of the block storage capability on your EKS Auto
   *             Mode cluster. For example, if the capability is enabled or disabled.</p>
   * @public
   */
  blockStorage?: BlockStorage | undefined;
}

/**
 * <p>This value indicates if extended support is enabled or disabled for the
 *             cluster.</p>
 *          <p>
 *             <a href="https://docs.aws.amazon.com/eks/latest/userguide/extended-support-control.html">Learn more about EKS Extended Support in the <i>Amazon EKS User Guide</i>.</a>
 *          </p>
 * @public
 */
export interface UpgradePolicyResponse {
  /**
   * <p>If the cluster is set to <code>EXTENDED</code>, it will enter extended support at the
   *             end of standard support. If the cluster is set to <code>STANDARD</code>, it will be
   *             automatically upgraded at the end of standard support.</p>
   *          <p>
   *             <a href="https://docs.aws.amazon.com/eks/latest/userguide/extended-support-control.html">Learn more about EKS Extended Support in the <i>Amazon EKS User Guide</i>.</a>
   *          </p>
   * @public
   */
  supportType?: SupportType | undefined;
}

/**
 * <p>The status of zonal shift configuration for the cluster</p>
 * @public
 */
export interface ZonalShiftConfigResponse {
  /**
   * <p>Whether the zonal shift is enabled.</p>
   * @public
   */
  enabled?: boolean | undefined;
}

/**
 * <p>An object representing an Amazon EKS cluster.</p>
 * @public
 */
export interface Cluster {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the cluster.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The Unix epoch timestamp at object creation.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The Kubernetes server version for the cluster.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>The endpoint for your Kubernetes API server.</p>
   * @public
   */
  endpoint?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that provides permissions for the Kubernetes control plane
   *             to make calls to Amazon Web Services API operations on your behalf.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>The VPC configuration used by the cluster control plane. Amazon EKS VPC resources have
   *             specific requirements to work properly with Kubernetes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/network_reqs.html">Cluster VPC
   *                 considerations</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/sec-group-reqs.html">Cluster security group considerations</a> in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  resourcesVpcConfig?: VpcConfigResponse | undefined;

  /**
   * <p>The Kubernetes network configuration for the cluster.</p>
   * @public
   */
  kubernetesNetworkConfig?: KubernetesNetworkConfigResponse | undefined;

  /**
   * <p>The logging configuration for your cluster.</p>
   * @public
   */
  logging?: Logging | undefined;

  /**
   * <p>The identity provider information for the cluster.</p>
   * @public
   */
  identity?: Identity | undefined;

  /**
   * <p>The current status of the cluster.</p>
   * @public
   */
  status?: ClusterStatus | undefined;

  /**
   * <p>The <code>certificate-authority-data</code> for your cluster.</p>
   * @public
   */
  certificateAuthority?: Certificate | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>The platform version of your Amazon EKS cluster. For more information about clusters
   *             deployed on the Amazon Web Services Cloud, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/platform-versions.html">Platform
   *                 versions</a> in the <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>. For more information
   *             about local clusters deployed on an Outpost, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-outposts-platform-versions.html">Amazon EKS local cluster platform versions</a> in the
   *                 <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   * @public
   */
  platformVersion?: string | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The encryption configuration for the cluster.</p>
   * @public
   */
  encryptionConfig?: EncryptionConfig[] | undefined;

  /**
   * <p>The configuration used to connect to a cluster for registration.</p>
   * @public
   */
  connectorConfig?: ConnectorConfigResponse | undefined;

  /**
   * <p>The ID of your local Amazon EKS cluster on an Amazon Web Services Outpost. This property isn't available
   *             for an Amazon EKS cluster on the Amazon Web Services cloud.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>An object representing the health of your Amazon EKS cluster.</p>
   * @public
   */
  health?: ClusterHealth | undefined;

  /**
   * <p>An object representing the configuration of your local Amazon EKS cluster on an Amazon Web Services
   *             Outpost. This object isn't available for clusters on the Amazon Web Services cloud.</p>
   * @public
   */
  outpostConfig?: OutpostConfigResponse | undefined;

  /**
   * <p>The access configuration for the cluster.</p>
   * @public
   */
  accessConfig?: AccessConfigResponse | undefined;

  /**
   * <p>This value indicates if extended support is enabled or disabled for the
   *             cluster.</p>
   *          <p>
   *             <a href="https://docs.aws.amazon.com/eks/latest/userguide/extended-support-control.html">Learn more about EKS Extended Support in the <i>Amazon EKS User Guide</i>.</a>
   *          </p>
   * @public
   */
  upgradePolicy?: UpgradePolicyResponse | undefined;

  /**
   * <p>The configuration for zonal shift for the cluster.</p>
   * @public
   */
  zonalShiftConfig?: ZonalShiftConfigResponse | undefined;

  /**
   * <p>The configuration in the cluster for EKS Hybrid Nodes. You can add, change, or remove this
   *             configuration after the cluster is created.</p>
   * @public
   */
  remoteNetworkConfig?: RemoteNetworkConfigResponse | undefined;

  /**
   * <p>Indicates the current configuration of the compute capability on your EKS Auto Mode
   *             cluster. For example, if the capability is enabled or disabled. If the compute
   *             capability is enabled, EKS Auto Mode will create and delete EC2 Managed Instances in
   *             your Amazon Web Services account. For more information, see EKS Auto Mode compute capability in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  computeConfig?: ComputeConfigResponse | undefined;

  /**
   * <p>Indicates the current configuration of the block storage capability on your EKS Auto
   *             Mode cluster. For example, if the capability is enabled or disabled. If the block
   *             storage capability is enabled, EKS Auto Mode will create and delete EBS volumes in your
   *             Amazon Web Services account. For more information, see EKS Auto Mode block storage capability in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  storageConfig?: StorageConfigResponse | undefined;

  /**
   * <p>The current deletion protection setting for the cluster. When <code>true</code>,
   *             deletion protection is enabled and the cluster cannot be deleted until protection is
   *             disabled. When <code>false</code>, the cluster can be deleted normally. This setting
   *             only applies to clusters in an active state.</p>
   * @public
   */
  deletionProtection?: boolean | undefined;

  /**
   * <p>The control plane scaling tier configuration. For more information, see EKS Provisioned Control Plane in the Amazon EKS User Guide.</p>
   * @public
   */
  controlPlaneScalingConfig?: ControlPlaneScalingConfig | undefined;

  /**
   * <p>The Kubernetes API server configuration for the cluster.</p>
   * @public
   */
  kubeApiServerConfig?: KubeApiServerConfigResponse | undefined;

  /**
   * <p>The Kubernetes scheduler configuration for the cluster.</p>
   * @public
   */
  kubeSchedulerConfig?: KubeSchedulerConfigResponse | undefined;

  /**
   * <p>The Kubernetes controller manager configuration for the cluster.</p>
   * @public
   */
  kubeControllerManagerConfig?: KubeControllerManagerConfigResponse | undefined;
}

/**
 * @public
 */
export interface CreateClusterResponse {
  /**
   * <p>The full description of your new cluster.</p>
   * @public
   */
  cluster?: Cluster | undefined;
}

/**
 * <p>An object representing the term duration and term unit type of your subscription. This
 *             determines the term length of your subscription. Valid values are MONTHS for term unit
 *             and 12 or 36 for term duration, indicating a 12 month or 36 month subscription.</p>
 * @public
 */
export interface EksAnywhereSubscriptionTerm {
  /**
   * <p>The duration of the subscription term. Valid values are 12 and 36, indicating a 12
   *             month or 36 month subscription.</p>
   * @public
   */
  duration?: number | undefined;

  /**
   * <p>The term unit of the subscription. Valid value is <code>MONTHS</code>.</p>
   * @public
   */
  unit?: EksAnywhereSubscriptionTermUnit | undefined;
}

/**
 * @public
 */
export interface CreateEksAnywhereSubscriptionRequest {
  /**
   * <p>The unique name for your subscription. It must be unique in your Amazon Web Services account in the
   *             Amazon Web Services Region you're creating the subscription in. The name can contain only alphanumeric
   *             characters (case-sensitive), hyphens, and underscores. It must start with an alphabetic
   *             character and can't be longer than 100 characters.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>An object representing the term duration and term unit type of your subscription. This
   *             determines the term length of your subscription. Valid values are MONTHS for term unit
   *             and 12 or 36 for term duration, indicating a 12 month or 36 month subscription. This
   *             value cannot be changed after creating the subscription.</p>
   * @public
   */
  term: EksAnywhereSubscriptionTerm | undefined;

  /**
   * <p>The number of licenses to purchase with the subscription. Valid values are between 1
   *             and 100. This value can't be changed after creating the subscription.</p>
   * @public
   */
  licenseQuantity?: number | undefined;

  /**
   * <p>The license type for all licenses in the subscription. Valid value is CLUSTER. With
   *             the CLUSTER license type, each license covers support for a single EKS Anywhere
   *             cluster.</p>
   * @public
   */
  licenseType?: EksAnywhereSubscriptionLicenseType | undefined;

  /**
   * <p>A boolean indicating whether the subscription auto renews at the end of the
   *             term.</p>
   * @public
   */
  autoRenew?: boolean | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>The metadata for a subscription to assist with categorization and organization. Each
   *             tag consists of a key and an optional value. Subscription tags don't propagate to any
   *             other resources associated with the subscription.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>An EKS Anywhere license associated with a subscription.</p>
 * @public
 */
export interface License {
  /**
   * <p>An id associated with an EKS Anywhere subscription license.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>An optional license token that can be used for extended support verification.</p>
   * @public
   */
  token?: string | undefined;
}

/**
 * <p>An EKS Anywhere subscription authorizing the customer to support for licensed clusters
 *             and access to EKS Anywhere Curated Packages.</p>
 * @public
 */
export interface EksAnywhereSubscription {
  /**
   * <p>UUID identifying a subscription.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the subscription.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The Unix timestamp in seconds for when the subscription was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The Unix timestamp in seconds for when the subscription is effective.</p>
   * @public
   */
  effectiveDate?: Date | undefined;

  /**
   * <p>The Unix timestamp in seconds for when the subscription will expire or auto renew,
   *             depending on the auto renew configuration of the subscription object.</p>
   * @public
   */
  expirationDate?: Date | undefined;

  /**
   * <p>The number of licenses included in a subscription. Valid values are between 1 and
   *             100.</p>
   * @public
   */
  licenseQuantity?: number | undefined;

  /**
   * <p>The type of licenses included in the subscription. Valid value is CLUSTER. With the
   *             CLUSTER license type, each license covers support for a single EKS Anywhere
   *             cluster.</p>
   * @public
   */
  licenseType?: EksAnywhereSubscriptionLicenseType | undefined;

  /**
   * <p>An EksAnywhereSubscriptionTerm object. </p>
   * @public
   */
  term?: EksAnywhereSubscriptionTerm | undefined;

  /**
   * <p>The status of a subscription.</p>
   * @public
   */
  status?: string | undefined;

  /**
   * <p>A boolean indicating whether or not a subscription will auto renew when it
   *             expires.</p>
   * @public
   */
  autoRenew?: boolean | undefined;

  /**
   * <p>Amazon Web Services License Manager ARN associated with the subscription.</p>
   * @public
   */
  licenseArns?: string[] | undefined;

  /**
   * <p>Includes all of the claims in the license token necessary to validate the license for
   *             extended support.</p>
   * @public
   */
  licenses?: License[] | undefined;

  /**
   * <p>The metadata for a subscription to assist with categorization and organization. Each
   *             tag consists of a key and an optional value. Subscription tags do not propagate to any
   *             other resources associated with the subscription.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateEksAnywhereSubscriptionResponse {
  /**
   * <p>The full description of the subscription.</p>
   * @public
   */
  subscription?: EksAnywhereSubscription | undefined;
}

/**
 * <p>An object representing an Fargate profile selector.</p>
 * @public
 */
export interface FargateProfileSelector {
  /**
   * <p>The Kubernetes <code>namespace</code> that the selector should match.</p>
   * @public
   */
  namespace?: string | undefined;

  /**
   * <p>The Kubernetes labels that the selector should match. A pod must contain all of the labels
   *             that are specified in the selector for it to be considered a match.</p>
   * @public
   */
  labels?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateFargateProfileRequest {
  /**
   * <p>The name of the Fargate profile.</p>
   * @public
   */
  fargateProfileName: string | undefined;

  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the <code>Pod</code> execution role to use for a <code>Pod</code>
   *             that matches the selectors in the Fargate profile. The <code>Pod</code> execution role
   *             allows Fargate infrastructure to register with your cluster as a node, and it provides
   *             read access to Amazon ECR image repositories. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">
   *                <code>Pod</code> execution role</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  podExecutionRoleArn: string | undefined;

  /**
   * <p>The IDs of subnets to launch a <code>Pod</code> into. A <code>Pod</code> running on
   *             Fargate isn't assigned a public IP address, so only private subnets (with no direct
   *             route to an Internet Gateway) are accepted for this parameter.</p>
   * @public
   */
  subnets?: string[] | undefined;

  /**
   * <p>The selectors to match for a <code>Pod</code> to use this Fargate profile. Each
   *             selector must have an associated Kubernetes <code>namespace</code>. Optionally, you can also
   *             specify <code>labels</code> for a <code>namespace</code>. You may specify up to five
   *             selectors in a Fargate profile.</p>
   * @public
   */
  selectors?: FargateProfileSelector[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>An issue that is associated with the Fargate profile.</p>
 * @public
 */
export interface FargateProfileIssue {
  /**
   * <p>A brief description of the error.</p>
   * @public
   */
  code?: FargateProfileIssueCode | undefined;

  /**
   * <p>The error message associated with the issue.</p>
   * @public
   */
  message?: string | undefined;

  /**
   * <p>The Amazon Web Services resources that are affected by this issue.</p>
   * @public
   */
  resourceIds?: string[] | undefined;
}

/**
 * <p>The health status of the Fargate profile. If there are issues with your Fargate
 *             profile's health, they are listed here.</p>
 * @public
 */
export interface FargateProfileHealth {
  /**
   * <p>Any issues that are associated with the Fargate profile.</p>
   * @public
   */
  issues?: FargateProfileIssue[] | undefined;
}

/**
 * <p>An object representing an Fargate profile.</p>
 * @public
 */
export interface FargateProfile {
  /**
   * <p>The name of the Fargate profile.</p>
   * @public
   */
  fargateProfileName?: string | undefined;

  /**
   * <p>The full Amazon Resource Name (ARN) of the Fargate profile.</p>
   * @public
   */
  fargateProfileArn?: string | undefined;

  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The Unix epoch timestamp at object creation.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the <code>Pod</code> execution role to use for any <code>Pod</code>
   *             that matches the selectors in the Fargate profile. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-execution-role.html">
   *                <code>Pod</code> execution role</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  podExecutionRoleArn?: string | undefined;

  /**
   * <p>The IDs of subnets to launch a <code>Pod</code> into.</p>
   * @public
   */
  subnets?: string[] | undefined;

  /**
   * <p>The selectors to match for a <code>Pod</code> to use this Fargate profile.</p>
   * @public
   */
  selectors?: FargateProfileSelector[] | undefined;

  /**
   * <p>The current status of the Fargate profile.</p>
   * @public
   */
  status?: FargateProfileStatus | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The health status of the Fargate profile. If there are issues with your Fargate
   *             profile's health, they are listed here.</p>
   * @public
   */
  health?: FargateProfileHealth | undefined;
}

/**
 * @public
 */
export interface CreateFargateProfileResponse {
  /**
   * <p>The full description of your new Fargate profile.</p>
   * @public
   */
  fargateProfile?: FargateProfile | undefined;
}

/**
 * <p>An object representing a node group launch template specification. The launch template
 *             can't include <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html">
 *                <code>SubnetId</code>
 *             </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html">
 *                <code>IamInstanceProfile</code>
 *             </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_RequestSpotInstances.html">
 *                <code>RequestSpotInstances</code>
 *             </a>, <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_HibernationOptionsRequest.html">
 *                <code>HibernationOptions</code>
 *             </a>, or <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_TerminateInstances.html">
 *                <code>TerminateInstances</code>
 *             </a>, or the node group  deployment or
 *             update will fail. For more information about launch templates, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateLaunchTemplate.html">
 *                <code>CreateLaunchTemplate</code>
 *             </a> in the Amazon EC2 API Reference.
 *             For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
 *          <p>You must specify either the launch template ID or the launch template name in the
 *             request, but not both.</p>
 * @public
 */
export interface LaunchTemplateSpecification {
  /**
   * <p>The name of the launch template.</p>
   *          <p>You must specify either the launch template name or the launch template ID in the
   *             request, but not both. After node group creation, you cannot use a different
   *             name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The version number of the launch template to use. If no version is specified, then the
   *             template's default version is used. You can use a different version for node group
   *             updates.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>The ID of the launch template.</p>
   *          <p>You must specify either the launch template ID or the launch template name in the
   *             request, but not both. After node group creation, you cannot use a different ID.</p>
   * @public
   */
  id?: string | undefined;
}

/**
 * <p>Specify granular overrides for specific repair actions. These overrides control the
 *             repair action and the repair delay time before a node is considered eligible for repair.
 *             If you use this, you must specify all the values.</p>
 * @public
 */
export interface NodeRepairConfigOverrides {
  /**
   * <p>Specify an unhealthy condition reported by the node monitoring agent that this
   *             override would apply to.</p>
   * @public
   */
  nodeMonitoringCondition?: string | undefined;

  /**
   * <p>Specify a reason reported by the node monitoring agent that this
   *             override would apply to.</p>
   * @public
   */
  nodeUnhealthyReason?: string | undefined;

  /**
   * <p>Specify the minimum time in minutes to wait before attempting to repair a node
   *             with this specific <code>nodeMonitoringCondition</code> and
   *             <code>nodeUnhealthyReason</code>.</p>
   * @public
   */
  minRepairWaitTimeMins?: number | undefined;

  /**
   * <p>Specify the repair action to take for nodes when all of the specified conditions are
   *             met.</p>
   * @public
   */
  repairAction?: RepairAction | undefined;
}

/**
 * <p>The node auto repair configuration for the node group.</p>
 * @public
 */
export interface NodeRepairConfig {
  /**
   * <p>Specifies whether to enable node auto repair for the node group. Node auto repair is
   *             disabled by default.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>Specify a count threshold of unhealthy nodes, above which node auto
   *             repair actions will stop. When using this, you cannot also set
   *             <code>maxUnhealthyNodeThresholdPercentage</code> at the same time.</p>
   * @public
   */
  maxUnhealthyNodeThresholdCount?: number | undefined;

  /**
   * <p>Specify a percentage threshold of unhealthy nodes, above which node auto
   *             repair actions will stop. When using this, you cannot also set
   *             <code>maxUnhealthyNodeThresholdCount</code> at the same time.</p>
   * @public
   */
  maxUnhealthyNodeThresholdPercentage?: number | undefined;

  /**
   * <p>Specify the maximum number of nodes that can be repaired concurrently or in parallel,
   *             expressed as a count of unhealthy nodes. This gives you finer-grained control over the
   *             pace of node replacements. When using this, you cannot also set
   *             <code>maxParallelNodesRepairedPercentage</code> at the same time.</p>
   * @public
   */
  maxParallelNodesRepairedCount?: number | undefined;

  /**
   * <p>Specify the maximum number of nodes that can be repaired concurrently or in parallel,
   *             expressed as a percentage of unhealthy nodes. This gives you finer-grained control over the
   *             pace of node replacements. When using this, you cannot also set
   *             <code>maxParallelNodesRepairedCount</code> at the same time.</p>
   * @public
   */
  maxParallelNodesRepairedPercentage?: number | undefined;

  /**
   * <p>Specify granular overrides for specific repair actions. These overrides control the
   *             repair action and the repair delay time before a node is considered eligible for repair.
   *             If you use this, you must specify all the values.</p>
   * @public
   */
  nodeRepairConfigOverrides?: NodeRepairConfigOverrides[] | undefined;
}

/**
 * <p>An object representing the remote access configuration for the managed node
 *             group.</p>
 * @public
 */
export interface RemoteAccessConfig {
  /**
   * <p>The Amazon EC2 SSH key name that provides access for SSH communication with the nodes in
   *             the managed node group. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html">Amazon EC2 key
   *                 pairs and Linux instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Linux Instances</i>. For Windows, an Amazon EC2 SSH
   *             key is used to obtain the RDP password. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html">Amazon EC2 key
   *                 pairs and Windows instances</a> in the <i>Amazon Elastic Compute Cloud User Guide for Windows Instances</i>.</p>
   * @public
   */
  ec2SshKey?: string | undefined;

  /**
   * <p>The security group IDs that are allowed SSH access (port 22) to the nodes. For
   *             Windows, the port is 3389. If you specify an Amazon EC2 SSH key but don't specify a source
   *             security group when you create a managed node group, then the port on the nodes is
   *             opened to the internet (<code>0.0.0.0/0</code>). For more information, see <a href="https://docs.aws.amazon.com/vpc/latest/userguide/VPC_SecurityGroups.html">Security
   *                 Groups for Your VPC</a> in the <i>Amazon Virtual Private Cloud User Guide</i>.</p>
   * @public
   */
  sourceSecurityGroups?: string[] | undefined;
}

/**
 * <p>An object representing the scaling configuration details for the Auto Scaling group that is
 *             associated with your node group. When creating a node group, you must specify all or
 *             none of the properties. When updating a node group, you can specify any or none of the
 *             properties.</p>
 * @public
 */
export interface NodegroupScalingConfig {
  /**
   * <p>The minimum number of nodes that the managed node group can scale in to.</p>
   * @public
   */
  minSize?: number | undefined;

  /**
   * <p>The maximum number of nodes that the managed node group can scale out to. For
   *             information about the maximum number that you can specify, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/service-quotas.html">Amazon EKS service
   *                 quotas</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  maxSize?: number | undefined;

  /**
   * <p>The current number of nodes that the managed node group should maintain.</p>
   *          <important>
   *             <p>If you use the Kubernetes <a href="https://github.com/kubernetes/autoscaler#kubernetes-autoscaler">Cluster
   *                     Autoscaler</a>, you shouldn't change the <code>desiredSize</code> value
   *                 directly, as this can cause the Cluster Autoscaler to suddenly scale up or scale
   *                 down.</p>
   *          </important>
   *          <p>Whenever this parameter changes, the number of worker nodes in the node group is
   *             updated to the specified size. If this parameter is given a value that is smaller than
   *             the current number of running worker nodes, the necessary number of worker nodes are
   *             terminated to match the given value.
   *
   *             When using CloudFormation, no action occurs if you remove this parameter from your CFN
   *             template.</p>
   *          <p>This parameter can be different from <code>minSize</code> in some cases, such as when
   *             starting with extra hosts for testing. This parameter can also be different when you
   *             want to start with an estimated number of needed hosts, but let the Cluster Autoscaler
   *             reduce the number if there are too many. When the Cluster Autoscaler is used, the
   *                 <code>desiredSize</code> parameter is altered by the Cluster Autoscaler (but can be
   *             out-of-date for short periods of time). the Cluster Autoscaler doesn't scale a managed
   *             node group lower than <code>minSize</code> or higher than <code>maxSize</code>.</p>
   * @public
   */
  desiredSize?: number | undefined;
}

/**
 * <p>A property that allows a node to repel a <code>Pod</code>. For more information, see
 *                 <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on
 *                 managed node groups</a> in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface Taint {
  /**
   * <p>The key of the taint.</p>
   * @public
   */
  key?: string | undefined;

  /**
   * <p>The value of the taint.</p>
   * @public
   */
  value?: string | undefined;

  /**
   * <p>The effect of the taint.</p>
   * @public
   */
  effect?: TaintEffect | undefined;
}

/**
 * <p>The node group update configuration. An Amazon EKS managed node group updates by replacing
 *             nodes with new nodes of newer AMI versions in parallel. You choose the <i>maximum
 *                 unavailable</i> and the <i>update strategy</i>.</p>
 * @public
 */
export interface NodegroupUpdateConfig {
  /**
   * <p>The maximum number of nodes unavailable at once during a version update. Nodes are
   *             updated in parallel. This value or <code>maxUnavailablePercentage</code> is required to
   *             have a value.The maximum number is 100.</p>
   * @public
   */
  maxUnavailable?: number | undefined;

  /**
   * <p>The maximum percentage of nodes unavailable during a version update. This percentage
   *             of nodes are updated in parallel, up to 100 nodes at once. This value or
   *                 <code>maxUnavailable</code> is required to have a value.</p>
   * @public
   */
  maxUnavailablePercentage?: number | undefined;

  /**
   * <p>The configuration for the behavior to follow during a node group version update of
   *             this managed node group. You choose between two possible strategies for replacing nodes
   *             during an <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_UpdateNodegroupVersion.html">
   *                <code>UpdateNodegroupVersion</code>
   *             </a> action.</p>
   *          <p>An Amazon EKS managed node group updates by replacing nodes with new nodes of newer AMI
   *             versions in parallel. The <i>update strategy</i> changes the managed node
   *             update behavior of the managed node group for each quantity. The
   *                 <i>default</i> strategy has guardrails to protect you from
   *             misconfiguration and launches the new instances first, before terminating the old
   *             instances. The <i>minimal</i> strategy removes the guardrails and
   *             terminates the old instances before launching the new instances. This minimal strategy
   *             is useful in scenarios where you are constrained to resources or costs (for example,
   *             with hardware accelerators such as GPUs).</p>
   * @public
   */
  updateStrategy?: NodegroupUpdateStrategies | undefined;
}

/**
 * <p>The configuration for an Amazon EC2 Auto Scaling warm pool attached to an Amazon EKS managed node group. Warm pools maintain pre-initialized EC2 instances alongside your Auto Scaling group that have already completed the bootup initialization process and can be kept in a <code>Stopped</code>, <code>Running</code>, or <code>Hibernated</code> state.</p>
 * @public
 */
export interface WarmPoolConfig {
  /**
   * <p>Specifies whether to attach warm pools on the managed node group. Set to <code>true</code> to enable the warm pool, or <code>false</code> to disable and remove it. If not specified during an update, the current value is preserved.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>The minimum number of instances to maintain in the warm pool. Default: <code>0</code>. Size your warm pool based on scaling patterns to balance cost and availability. Start with 10-20% of expected peak capacity.</p>
   * @public
   */
  minSize?: number | undefined;

  /**
   * <p>The maximum total number of instances across the warm pool and Auto Scaling group combined. This value controls the total prepared capacity available for your node group.</p>
   * @public
   */
  maxGroupPreparedCapacity?: number | undefined;

  /**
   * <p>The desired state for warm pool instances. Default: <code>Stopped</code>. Valid values are <code>Stopped</code> (most cost-effective with EBS storage costs only), <code>Running</code> (fastest transition time with full EC2 costs), and <code>Hibernated</code> (balance between cost and speed, only supported on specific instance types). Warm pool instances in the <code>Hibernated</code> state are not supported with Bottlerocket AMIs.</p>
   * @public
   */
  poolState?: WarmPoolState | undefined;

  /**
   * <p>Indicates whether instances should return to the warm pool during scale-in events instead of being terminated. Default: <code>false</code>. Enable this to reduce costs by reusing instances. This feature is not supported for Bottlerocket AMIs.</p>
   * @public
   */
  reuseOnScaleIn?: boolean | undefined;
}

/**
 * @public
 */
export interface CreateNodegroupRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The unique name to give your node group.</p>
   * @public
   */
  nodegroupName: string | undefined;

  /**
   * <p>The scaling configuration details for the Auto Scaling group that is created for your
   *             node group.</p>
   * @public
   */
  scalingConfig?: NodegroupScalingConfig | undefined;

  /**
   * <p>The root device disk size (in GiB) for your node group instances. The default disk
   *             size is 20 GiB for Linux and Bottlerocket. The default disk size is 50 GiB for Windows.
   *             If you specify <code>launchTemplate</code>, then don't specify  <code>diskSize</code>, or the node group
   *             deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  diskSize?: number | undefined;

  /**
   * <p>The subnets to use for the Auto Scaling group that is created for your node group.
   *             If you specify <code>launchTemplate</code>, then don't specify  <code>
   *                <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_CreateNetworkInterface.html">SubnetId</a>
   *             </code> in your launch template, or the node group  deployment
   *             will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  subnets: string[] | undefined;

  /**
   * <p>Specify the instance types for a node group. If you specify a GPU instance type, make
   *             sure to also specify an applicable GPU AMI type with the <code>amiType</code> parameter.
   *             If you specify <code>launchTemplate</code>, then you can specify zero or one instance
   *             type in your launch template <i>or</i> you can specify 0-20 instance types
   *             for <code>instanceTypes</code>. If however, you specify an instance type in your launch
   *             template <i>and</i> specify any <code>instanceTypes</code>, the node group
   *             deployment will fail. If you don't specify an instance type in a launch template or for
   *                 <code>instanceTypes</code>, then <code>t3.medium</code> is used, by default. If you
   *             specify <code>Spot</code> for <code>capacityType</code>, then we recommend specifying
   *             multiple values for <code>instanceTypes</code>. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/managed-node-groups.html#managed-node-group-capacity-types">Managed node group capacity types</a> and <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with
   *                 launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  instanceTypes?: string[] | undefined;

  /**
   * <p>The AMI type for your node group. If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI,
   *                 then don't specify <code>amiType</code>, or the node group  deployment
   *             will fail. If your launch template uses a Windows custom AMI, then add
   *                 <code>eks:kube-proxy-windows</code> to your Windows nodes <code>rolearn</code> in
   *             the <code>aws-auth</code>
   *             <code>ConfigMap</code>. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  amiType?: AMITypes | undefined;

  /**
   * <p>The remote access configuration to use with your node group. For Linux, the protocol
   *             is SSH. For Windows, the protocol is RDP. If you specify <code>launchTemplate</code>, then don't specify
   *                 <code>remoteAccess</code>, or the node group  deployment will fail.
   *             For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  remoteAccess?: RemoteAccessConfig | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role to associate with your node group. The Amazon EKS worker
   *             node <code>kubelet</code> daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive
   *             permissions for these API calls through an IAM instance profile and associated
   *             policies. Before you can launch nodes and register them into a cluster, you must create
   *             an IAM role for those nodes to use when they are launched. For more information, see
   *                 <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS
   *                 node IAM role</a> in the <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.
   *             If you specify <code>launchTemplate</code>, then don't specify  <code>
   *                <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_IamInstanceProfile.html">IamInstanceProfile</a>
   *             </code> in your launch template, or the node group
   *             deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  nodeRole: string | undefined;

  /**
   * <p>The Kubernetes <code>labels</code> to apply to the nodes in the node group when they are
   *             created.</p>
   * @public
   */
  labels?: Record<string, string> | undefined;

  /**
   * <p>The Kubernetes taints to be applied to the nodes in the node group. For more information,
   *             see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on
   *                 managed node groups</a>.</p>
   * @public
   */
  taints?: Taint[] | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>An object representing a node group's launch template specification. When using this
   *             object, don't directly specify <code>instanceTypes</code>, <code>diskSize</code>, or
   *                 <code>remoteAccess</code>. You cannot later specify a different launch template ID
   *             or name than what was used to create the node group.</p>
   *          <p>Make sure that the launch template meets the requirements in
   *                 <code>launchTemplateSpecification</code>. Also refer to <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with
   *                 launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  launchTemplate?: LaunchTemplateSpecification | undefined;

  /**
   * <p>The node group update configuration.</p>
   * @public
   */
  updateConfig?: NodegroupUpdateConfig | undefined;

  /**
   * <p>The node auto repair configuration for the node group.</p>
   * @public
   */
  nodeRepairConfig?: NodeRepairConfig | undefined;

  /**
   * <p>The capacity type for your node group.</p>
   * @public
   */
  capacityType?: CapacityTypes | undefined;

  /**
   * <p>The Kubernetes version to use for your managed nodes. By default, the Kubernetes version of the
   *             cluster is used, and this is the only accepted specified value. If you specify <code>launchTemplate</code>,
   *             and your launch template uses a custom AMI, then don't specify  <code>version</code>, or the node group
   *             deployment will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>The AMI version of the Amazon EKS optimized AMI to use with your node group. By default,
   *             the latest available AMI version for the node group's current Kubernetes version is used. For
   *             information about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS
   *                 optimized Amazon Linux AMI versions</a> in the <i>Amazon EKS User Guide</i>. Amazon EKS managed node
   *             groups support the November 2022 and later releases of the Windows AMIs. For information
   *             about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS
   *                 optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p>
   *          <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don't specify
   *                 <code>releaseVersion</code>, or the node group  deployment will fail.
   *             For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  releaseVersion?: string | undefined;

  /**
   * <p>The warm pool configuration for the node group. Warm pools maintain pre-initialized EC2 instances that can quickly join your cluster during scale-out events, improving application scaling performance and reducing costs.</p>
   * @public
   */
  warmPoolConfig?: WarmPoolConfig | undefined;
}

/**
 * <p>An object representing an issue with an Amazon EKS resource.</p>
 * @public
 */
export interface Issue {
  /**
   * <p>A brief description of the error.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>AccessDenied</b>: Amazon EKS or one or more of your
   *                     managed nodes is failing to authenticate or authorize with your Kubernetes cluster
   *                     API server.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>AsgInstanceLaunchFailures</b>: Your Auto Scaling group is
   *                     experiencing failures while attempting to launch instances.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>AutoScalingGroupNotFound</b>: We couldn't find
   *                     the Auto Scaling group associated with the managed node group. You may be able to
   *                     recreate an Auto Scaling group with the same settings to recover.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>ClusterUnreachable</b>: Amazon EKS or one or more of
   *                     your managed nodes is unable to to communicate with your Kubernetes cluster API
   *                     server. This can happen if there are network disruptions or if API servers are
   *                     timing out processing requests. </p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Ec2InstanceTypeDoesNotExist</b>: One or more of
   *                     the supplied Amazon EC2 instance types do not exist. Amazon EKS checked for the
   *                     instance types that you provided in this Amazon Web Services Region, and one or more aren't
   *                     available.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Ec2LaunchTemplateNotFound</b>: We couldn't find
   *                     the Amazon EC2 launch template for your managed node group. You may be able to
   *                     recreate a launch template with the same settings to recover.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Ec2LaunchTemplateVersionMismatch</b>: The Amazon EC2
   *                     launch template version for your managed node group does not match the version
   *                     that Amazon EKS created. You may be able to revert to the version that Amazon EKS created
   *                     to recover.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Ec2SecurityGroupDeletionFailure</b>: We could not
   *                     delete the remote access security group for your managed node group. Remove any
   *                     dependencies from the security group.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Ec2SecurityGroupNotFound</b>: We couldn't find
   *                     the cluster security group for the cluster. You must recreate your
   *                     cluster.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Ec2SubnetInvalidConfiguration</b>: One or more
   *                     Amazon EC2 subnets specified for a node group do not automatically assign public IP
   *                     addresses to instances launched into it. If you want your instances to be
   *                     assigned a public IP address, then you need to enable the <code>auto-assign
   *                         public IP address</code> setting for the subnet. See <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-ip-addressing.html#subnet-public-ip">Modifying
   *                         the public <code>IPv4</code> addressing attribute for your subnet</a> in
   *                     the <i>Amazon VPC User Guide</i>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>IamInstanceProfileNotFound</b>: We couldn't find
   *                     the IAM instance profile for your managed node group. You may be able to
   *                     recreate an instance profile with the same settings to recover.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>IamNodeRoleNotFound</b>: We couldn't find the
   *                     IAM role for your managed node group. You may be able to recreate an IAM
   *                     role with the same settings to recover.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>InstanceLimitExceeded</b>: Your Amazon Web Services account is
   *                     unable to launch any more instances of the specified instance type. You may be
   *                     able to request an Amazon EC2 instance limit increase to recover.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>InsufficientFreeAddresses</b>: One or more of the
   *                     subnets associated with your managed node group does not have enough available
   *                     IP addresses for new nodes.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>InternalFailure</b>: These errors are usually
   *                     caused by an Amazon EKS server-side issue.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>NodeCreationFailure</b>: Your launched instances
   *                     are unable to register with your Amazon EKS cluster. Common causes of this failure
   *                     are insufficient <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">node IAM role</a>
   *                     permissions or lack of outbound internet access for the nodes. </p>
   *             </li>
   *          </ul>
   * @public
   */
  code?: NodegroupIssueCode | undefined;

  /**
   * <p>The error message associated with the issue.</p>
   * @public
   */
  message?: string | undefined;

  /**
   * <p>The Amazon Web Services resources that are afflicted by this issue.</p>
   * @public
   */
  resourceIds?: string[] | undefined;
}

/**
 * <p>An object representing the health status of the node group.</p>
 * @public
 */
export interface NodegroupHealth {
  /**
   * <p>Any issues that are associated with the node group. </p>
   * @public
   */
  issues?: Issue[] | undefined;
}

/**
 * <p>An object representing the resources associated with the node group, such as Auto
 *             Scaling groups and security groups for remote access.</p>
 * @public
 */
export interface NodegroupResources {
  /**
   * <p>The Auto Scaling groups associated with the node group.</p>
   * @public
   */
  autoScalingGroups?: AutoScalingGroup[] | undefined;

  /**
   * <p>The remote access security group associated with the node group. This security group
   *             controls SSH access to the nodes.</p>
   * @public
   */
  remoteAccessSecurityGroup?: string | undefined;
}

/**
 * <p>An object representing an Amazon EKS managed node group.</p>
 * @public
 */
export interface Nodegroup {
  /**
   * <p>The name associated with an Amazon EKS managed node group.</p>
   * @public
   */
  nodegroupName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) associated with the managed node group.</p>
   * @public
   */
  nodegroupArn?: string | undefined;

  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The Kubernetes version of the managed node group.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>If the node group was deployed using a launch template with a custom AMI, then this is
   *             the AMI ID that was specified in the launch template. For node groups that weren't
   *             deployed using a launch template, this is the version of the Amazon EKS optimized AMI that
   *             the node group was deployed with.</p>
   * @public
   */
  releaseVersion?: string | undefined;

  /**
   * <p>The Unix epoch timestamp at object creation.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The Unix epoch timestamp for the last modification to the object.</p>
   * @public
   */
  modifiedAt?: Date | undefined;

  /**
   * <p>The current status of the managed node group.</p>
   * @public
   */
  status?: NodegroupStatus | undefined;

  /**
   * <p>The capacity type of your managed node group.</p>
   * @public
   */
  capacityType?: CapacityTypes | undefined;

  /**
   * <p>The scaling configuration details for the Auto Scaling group that is associated with
   *             your node group.</p>
   * @public
   */
  scalingConfig?: NodegroupScalingConfig | undefined;

  /**
   * <p>If the node group wasn't deployed with a launch template, then this is the instance
   *             type that is associated with the node group. If the node group was deployed with a
   *             launch template, then this is <code>null</code>.</p>
   * @public
   */
  instanceTypes?: string[] | undefined;

  /**
   * <p>The subnets that were specified for the Auto Scaling group that is associated with
   *             your node group.</p>
   * @public
   */
  subnets?: string[] | undefined;

  /**
   * <p>If the node group wasn't deployed with a launch template, then this is the remote
   *             access configuration that is associated with the node group. If the node group was
   *             deployed with a launch template, then this is <code>null</code>.</p>
   * @public
   */
  remoteAccess?: RemoteAccessConfig | undefined;

  /**
   * <p>If the node group was deployed using a launch template with a custom AMI, then this is
   *                 <code>CUSTOM</code>. For node groups that weren't deployed using a launch template,
   *             this is the AMI type that was specified in the node group configuration.</p>
   * @public
   */
  amiType?: AMITypes | undefined;

  /**
   * <p>The IAM role associated with your node group. The Amazon EKS node <code>kubelet</code>
   *             daemon makes calls to Amazon Web Services APIs on your behalf. Nodes receive permissions for these API
   *             calls through an IAM instance profile and associated policies.</p>
   * @public
   */
  nodeRole?: string | undefined;

  /**
   * <p>The Kubernetes <code>labels</code> applied to the nodes in the node group.</p>
   *          <note>
   *             <p>Only <code>labels</code> that are applied with the Amazon EKS API are shown here. There
   *                 may be other Kubernetes <code>labels</code> applied to the nodes in this group.</p>
   *          </note>
   * @public
   */
  labels?: Record<string, string> | undefined;

  /**
   * <p>The Kubernetes taints to be applied to the nodes in the node group when they are created.
   *             Effect is one of <code>No_Schedule</code>, <code>Prefer_No_Schedule</code>, or
   *                 <code>No_Execute</code>. Kubernetes taints can be used together with tolerations to
   *             control how workloads are scheduled to your nodes. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on managed node groups</a>.</p>
   * @public
   */
  taints?: Taint[] | undefined;

  /**
   * <p>The resources associated with the node group, such as Auto Scaling groups and security
   *             groups for remote access.</p>
   * @public
   */
  resources?: NodegroupResources | undefined;

  /**
   * <p>If the node group wasn't deployed with a launch template, then this is the disk size
   *             in the node group configuration. If the node group was deployed with a launch template,
   *             then this is <code>null</code>.</p>
   * @public
   */
  diskSize?: number | undefined;

  /**
   * <p>The health status of the node group. If there are issues with your node group's
   *             health, they are listed here.</p>
   * @public
   */
  health?: NodegroupHealth | undefined;

  /**
   * <p>The node group update configuration.</p>
   * @public
   */
  updateConfig?: NodegroupUpdateConfig | undefined;

  /**
   * <p>The node auto repair configuration for the node group.</p>
   * @public
   */
  nodeRepairConfig?: NodeRepairConfig | undefined;

  /**
   * <p>If a launch template was used to create the node group, then this is the launch
   *             template that was used.</p>
   * @public
   */
  launchTemplate?: LaunchTemplateSpecification | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The warm pool configuration attached to the node group. Amazon EKS manages warm pools throughout the node group lifecycle using the <code>AWSServiceRoleForAmazonEKSNodegroup</code> service-linked role to create, update, and delete warm pool resources.</p>
   * @public
   */
  warmPoolConfig?: WarmPoolConfig | undefined;
}

/**
 * @public
 */
export interface CreateNodegroupResponse {
  /**
   * <p>The full description of your new node group.</p>
   * @public
   */
  nodegroup?: Nodegroup | undefined;
}

/**
 * <p>The workload identity configuration for an EKS Pod Identity association.</p>
 * @public
 */
export interface WorkloadIdentityConfigRequest {
  /**
   * <p>Whether workload identity is enabled for the association. This value is required when you
   *             include <code>workloadIdentityConfig</code> in a create request. When you update an
   *             association, omit this value to keep the current value.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM workload identity template to use for the association. The
   *             template defines how attested facts about the workload, such as its Kubernetes namespace,
   *             service account, and Pod, are rendered into the workload's SPIFFE ID. The template's
   *             policy defines the attestation that a Pod must satisfy to receive a workload
   *             identity.</p>
   *          <p>The template must be in the same Amazon Web Services account as the cluster. Provide
   *                 <code>templateArn</code> and <code>providerArn</code> together.</p>
   * @public
   */
  templateArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM Workload Identity Provider to use for the association. The
   *             provider is the authority that issues the workload's identity context. It can be in the
   *             same Amazon Web Services account as the cluster, or it can be an organization-level provider. Provide
   *                 <code>providerArn</code> and <code>templateArn</code> together.</p>
   * @public
   */
  providerArn?: string | undefined;
}

/**
 * @public
 */
export interface CreatePodIdentityAssociationRequest {
  /**
   * <p>The name of the cluster to create the EKS Pod Identity association in.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the Kubernetes namespace inside the cluster to create the EKS Pod Identity association in. The
   *             service account and the Pods that use the service account must be in this
   *             namespace.</p>
   * @public
   */
  namespace: string | undefined;

  /**
   * <p>The name of the Kubernetes service account inside the cluster to associate the IAM
   *             credentials with.</p>
   * @public
   */
  serviceAccount: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role to associate with the service account. The EKS Pod Identity
   *             agent manages credentials to assume this role for applications in the containers in the
   *             Pods that use this service account.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   *          <p>The following basic restrictions apply to tags:</p>
   *          <ul>
   *             <li>
   *                <p>Maximum number of tags per resource – 50</p>
   *             </li>
   *             <li>
   *                <p>For each resource, each tag key must be unique, and each tag key can have only
   *                     one value.</p>
   *             </li>
   *             <li>
   *                <p>Maximum key length – 128 Unicode characters in UTF-8</p>
   *             </li>
   *             <li>
   *                <p>Maximum value length – 256 Unicode characters in UTF-8</p>
   *             </li>
   *             <li>
   *                <p>If your tagging schema is used across multiple services and resources,
   *                     remember that other services may have restrictions on allowed characters.
   *                     Generally allowed characters are: letters, numbers, and spaces representable in
   *                     UTF-8, and the following characters: + - = . _ : / @.</p>
   *             </li>
   *             <li>
   *                <p>Tag keys and values are case-sensitive.</p>
   *             </li>
   *             <li>
   *                <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase
   *                     combination of such as a prefix for either keys or values as it is reserved for
   *                     Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with
   *                     this prefix do not count against your tags per resource limit.</p>
   *             </li>
   *          </ul>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Disable the automatic sessions tags that are appended by EKS Pod Identity.</p>
   *          <p>EKS Pod Identity adds a pre-defined set of session tags when it assumes the role. You
   *             can use these tags to author a single role that can work across resources by allowing
   *             access to Amazon Web Services resources based on matching tags. By default, EKS Pod Identity attaches
   *             six tags, including tags for cluster name, namespace, and service account name. For the
   *             list of tags added by EKS Pod Identity, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-id-abac.html#pod-id-abac-tags">List of session tags
   *                 added by EKS Pod Identity</a> in the <i>Amazon EKS User Guide</i>.</p>
   *          <p>Amazon Web Services compresses inline session policies, managed policy ARNs, and session tags into a
   *             packed binary format that has a separate limit. If you receive a
   *                 <code>PackedPolicyTooLarge</code> error indicating the packed binary format has
   *             exceeded the size limit, you can attempt to reduce the size by disabling the session
   *             tags added by EKS Pod Identity.</p>
   * @public
   */
  disableSessionTags?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the target IAM role to associate with the service account. This role
   *             is assumed by using the EKS Pod Identity association role, then the credentials for this
   *             role are injected into the Pod.</p>
   *          <p>When you run applications on Amazon EKS, your application might need to access Amazon Web Services
   *             resources from a different role that exists in the same or different Amazon Web Services account. For
   *             example, your application running in “Account A” might need to access resources, such as
   *             Amazon S3 buckets in “Account B” or within “Account A” itself. You can create a association
   *             to access Amazon Web Services resources in “Account B” by creating two IAM roles: a role in “Account
   *             A” and a role in “Account B” (which can be the same or different account), each with the
   *             necessary trust and permission policies. After you provide these roles in the
   *                 <i>IAM role</i> and <i>Target IAM role</i> fields, EKS
   *             will perform role chaining to ensure your application gets the required permissions.
   *             This means Role A will assume Role B, allowing your Pods to securely access resources
   *             like S3 buckets in the target account.</p>
   * @public
   */
  targetRoleArn?: string | undefined;

  /**
   * <p>An optional IAM policy in JSON format (as an escaped string) that applies additional
   *             restrictions to this pod identity association beyond the IAM policies attached to the
   *             IAM role. This policy is applied as the intersection of the role's policies and this
   *             policy, allowing you to reduce the permissions that applications in the pods can use.
   *             Use this policy to enforce least privilege access while still leveraging a shared IAM
   *             role across multiple applications.</p>
   *          <p>
   *             <b>Important considerations</b>
   *          </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>Session tags:</b> When using this policy,
   *                     <code>disableSessionTags</code> must be set to <code>true</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Target role permissions:</b> If you specify both
   *                     a <code>TargetRoleArn</code> and a policy, the policy restrictions apply only to
   *                     the target role's permissions, not to the initial role used for assuming the
   *                     target role.</p>
   *             </li>
   *          </ul>
   * @public
   */
  policy?: string | undefined;

  /**
   * <p>The workload identity configuration for the association. Workload identity gives each
   *             workload a SPIFFE ID in addition to the permissions that the IAM role grants. By
   *             default, the SPIFFE ID is carried in the workload's Amazon Web Services credentials, with no
   *             additional configuration. It can also be delivered as an X.509 certificate or a JWT.
   *             Workload identity applies only to Pods that are created after it's enabled.</p>
   *          <p>To enable workload identity, set <code>enabled</code> to <code>true</code> and provide
   *                 <code>templateArn</code> and <code>providerArn</code>. You can't enable workload
   *             identity on an association that also sets <code>targetRoleArn</code>.</p>
   *          <p>You create the workload identity template, its policy, and the IAM Workload Identity
   *             Provider before you create the association. EKS Pod Identity doesn't create them for you. The trust
   *             policy of the IAM role in <code>roleArn</code> must also allow the
   *                 <code>sts:SetContext</code> action in addition to <code>sts:AssumeRole</code>.
   *             EKS Pod Identity can't add this permission. If it's missing, credential requests from workloads
   *             that use this association fail.</p>
   * @public
   */
  workloadIdentityConfig?: WorkloadIdentityConfigRequest | undefined;
}

/**
 * <p>The workload identity configuration that's stored on an EKS Pod Identity association.</p>
 * @public
 */
export interface WorkloadIdentityConfigResponse {
  /**
   * <p>Whether workload identity is enabled for the association. When this value is
   *                 <code>false</code>, the <code>templateArn</code> and <code>providerArn</code>
   *             values, if present, aren't in effect.</p>
   * @public
   */
  enabled?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM workload identity template that's stored on the
   *             association.</p>
   * @public
   */
  templateArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM Workload Identity Provider that's stored on the
   *             association.</p>
   * @public
   */
  providerArn?: string | undefined;
}

/**
 * <p>Amazon EKS Pod Identity associations provide the ability to manage credentials for your applications, similar to the way that Amazon EC2 instance profiles provide credentials to Amazon EC2 instances.</p>
 * @public
 */
export interface PodIdentityAssociation {
  /**
   * <p>The name of the cluster that the association is in.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The name of the Kubernetes namespace inside the cluster to create the association in. The
   *             service account and the Pods that use the service account must be in this
   *             namespace.</p>
   * @public
   */
  namespace?: string | undefined;

  /**
   * <p>The name of the Kubernetes service account inside the cluster to associate the IAM
   *             credentials with.</p>
   * @public
   */
  serviceAccount?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role to associate with the service account. The EKS Pod Identity
   *             agent manages credentials to assume this role for applications in the containers in the
   *             Pods that use this service account.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the association.</p>
   * @public
   */
  associationArn?: string | undefined;

  /**
   * <p>The ID of the association.</p>
   * @public
   */
  associationId?: string | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   *          <p>The following basic restrictions apply to tags:</p>
   *          <ul>
   *             <li>
   *                <p>Maximum number of tags per resource – 50</p>
   *             </li>
   *             <li>
   *                <p>For each resource, each tag key must be unique, and each tag key can have only
   *                     one value.</p>
   *             </li>
   *             <li>
   *                <p>Maximum key length – 128 Unicode characters in UTF-8</p>
   *             </li>
   *             <li>
   *                <p>Maximum value length – 256 Unicode characters in UTF-8</p>
   *             </li>
   *             <li>
   *                <p>If your tagging schema is used across multiple services and resources,
   *                     remember that other services may have restrictions on allowed characters.
   *                     Generally allowed characters are: letters, numbers, and spaces representable in
   *                     UTF-8, and the following characters: + - = . _ : / @.</p>
   *             </li>
   *             <li>
   *                <p>Tag keys and values are case-sensitive.</p>
   *             </li>
   *             <li>
   *                <p>Do not use <code>aws:</code>, <code>AWS:</code>, or any upper or lowercase
   *                     combination of such as a prefix for either keys or values as it is reserved for
   *                     Amazon Web Services use. You cannot edit or delete tag keys or values with this prefix. Tags with
   *                     this prefix do not count against your tags per resource limit.</p>
   *             </li>
   *          </ul>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The timestamp that the association was created at.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The most recent timestamp that the association was modified at.</p>
   * @public
   */
  modifiedAt?: Date | undefined;

  /**
   * <p>If defined, the EKS Pod Identity association is owned by an Amazon EKS add-on.</p>
   * @public
   */
  ownerArn?: string | undefined;

  /**
   * <p>The state of the automatic sessions tags. The value of <i>true</i>
   *             disables these tags.</p>
   *          <p>EKS Pod Identity adds a pre-defined set of session tags when it assumes the role. You
   *             can use these tags to author a single role that can work across resources by allowing
   *             access to Amazon Web Services resources based on matching tags. By default, EKS Pod Identity attaches
   *             six tags, including tags for cluster name, namespace, and service account name. For the
   *             list of tags added by EKS Pod Identity, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-id-abac.html#pod-id-abac-tags">List of session tags
   *                 added by EKS Pod Identity</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  disableSessionTags?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the target IAM role to associate with the service account. This
   *             role is assumed by using the EKS Pod Identity association role, then the credentials for this
   *             role are injected into the Pod.</p>
   * @public
   */
  targetRoleArn?: string | undefined;

  /**
   * <p>The unique identifier for this EKS Pod Identity association for a target IAM role. You put this value
   *             in the trust policy of the target role, in a <code>Condition</code> to match the
   *                 <code>sts.ExternalId</code>. This ensures that the target role can only be assumed
   *             by this association. This prevents the <i>confused deputy problem</i>. For
   *             more information about the confused deputy problem, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html">The confused deputy
   *             problem</a> in the <i>IAM User Guide</i>.</p>
   *          <p>If you want to use the same target role with multiple associations or
   *             other roles, use independent statements in the trust policy to allow
   *             <code>sts:AssumeRole</code> access from each role.</p>
   * @public
   */
  externalId?: string | undefined;

  /**
   * <p>An optional IAM policy in JSON format (as an escaped string) that applies additional
   *             restrictions to this pod identity association beyond the IAM policies attached to the
   *             IAM role. This policy is applied as the intersection of the role's policies and this
   *             policy, allowing you to reduce the permissions that applications in the pods can use.
   *             Use this policy to enforce least privilege access while still leveraging a shared IAM
   *             role across multiple applications.</p>
   * @public
   */
  policy?: string | undefined;

  /**
   * <p>The workload identity configuration of the association. This object is absent if workload
   *             identity was never configured for the association. It shows the stored configuration. After
   *             a change, workloads that are already running might use the previous configuration until
   *             their current session expires.</p>
   * @public
   */
  workloadIdentityConfig?: WorkloadIdentityConfigResponse | undefined;
}

/**
 * @public
 */
export interface CreatePodIdentityAssociationResponse {
  /**
   * <p>The full description of your new association.</p>
   *          <p>The description includes an ID for the association. Use the ID of the association in further
   *             actions to manage the association.</p>
   * @public
   */
  association?: PodIdentityAssociation | undefined;
}

/**
 * @public
 */
export interface DeleteAccessEntryRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ARN of the IAM principal for the <code>AccessEntry</code>.</p>
   * @public
   */
  principalArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteAccessEntryResponse {}

/**
 * @public
 */
export interface DeleteAddonRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the add-on. The name must match one of the names returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_ListAddons.html">
   *                <code>ListAddons</code>
   *             </a>.</p>
   * @public
   */
  addonName: string | undefined;

  /**
   * <p>Specifying this option preserves the add-on software on your cluster but Amazon EKS stops
   *             managing any settings for the add-on. If an IAM account is associated with the add-on,
   *             it isn't removed.</p>
   * @public
   */
  preserve?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteAddonResponse {
  /**
   * <p>An Amazon EKS add-on. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-add-ons.html">Amazon EKS add-ons</a> in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  addon?: Addon | undefined;
}

/**
 * @public
 */
export interface DeleteCapabilityRequest {
  /**
   * <p>The name of the Amazon EKS cluster that contains the capability you want to delete.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the capability to delete.</p>
   * @public
   */
  capabilityName: string | undefined;
}

/**
 * @public
 */
export interface DeleteCapabilityResponse {
  /**
   * <p>An object containing information about the deleted capability, including its final status and configuration.</p>
   * @public
   */
  capability?: Capability | undefined;
}

/**
 * @public
 */
export interface DeleteCertificateAuthorityRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ID of the certificate authority to delete. You can't delete the certificate
   *             authority that's currently signing certificates for the cluster.</p>
   * @public
   */
  certificateAuthorityId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteCertificateAuthorityResponse {
  /**
   * <p>An object representing the asynchronous update that removes the certificate authority
   *             from the cluster's trust bundle.</p>
   * @public
   */
  update?: Update | undefined;

  /**
   * <p>Summary information about the certificate authority that is being deleted.</p>
   * @public
   */
  certificateAuthority?: CertificateAuthoritySummary | undefined;
}

/**
 * @public
 */
export interface DeleteClusterRequest {
  /**
   * <p>The name of the cluster to delete.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface DeleteClusterResponse {
  /**
   * <p>The full description of the cluster to delete.</p>
   * @public
   */
  cluster?: Cluster | undefined;
}

/**
 * @public
 */
export interface DeleteEksAnywhereSubscriptionRequest {
  /**
   * <p>The ID of the subscription.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DeleteEksAnywhereSubscriptionResponse {
  /**
   * <p>The full description of the subscription to be deleted.</p>
   * @public
   */
  subscription?: EksAnywhereSubscription | undefined;
}

/**
 * @public
 */
export interface DeleteFargateProfileRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the Fargate profile to delete.</p>
   * @public
   */
  fargateProfileName: string | undefined;
}

/**
 * @public
 */
export interface DeleteFargateProfileResponse {
  /**
   * <p>The deleted Fargate profile.</p>
   * @public
   */
  fargateProfile?: FargateProfile | undefined;
}

/**
 * @public
 */
export interface DeleteNodegroupRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the node group to delete.</p>
   * @public
   */
  nodegroupName: string | undefined;
}

/**
 * @public
 */
export interface DeleteNodegroupResponse {
  /**
   * <p>The full description of your deleted node group.</p>
   * @public
   */
  nodegroup?: Nodegroup | undefined;
}

/**
 * @public
 */
export interface DeletePodIdentityAssociationRequest {
  /**
   * <p>The cluster name that</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ID of the association to be deleted.</p>
   * @public
   */
  associationId: string | undefined;
}

/**
 * @public
 */
export interface DeletePodIdentityAssociationResponse {
  /**
   * <p>The full description of the EKS Pod Identity association that was deleted.</p>
   * @public
   */
  association?: PodIdentityAssociation | undefined;
}

/**
 * @public
 */
export interface DeregisterClusterRequest {
  /**
   * <p>The name of the connected cluster to deregister.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface DeregisterClusterResponse {
  /**
   * <p>An object representing an Amazon EKS cluster.</p>
   * @public
   */
  cluster?: Cluster | undefined;
}

/**
 * @public
 */
export interface DescribeAccessEntryRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ARN of the IAM principal for the <code>AccessEntry</code>.</p>
   * @public
   */
  principalArn: string | undefined;
}

/**
 * @public
 */
export interface DescribeAccessEntryResponse {
  /**
   * <p>Information about the access entry.</p>
   * @public
   */
  accessEntry?: AccessEntry | undefined;
}

/**
 * @public
 */
export interface DescribeAddonRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the add-on. The name must match one of the names returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_ListAddons.html">
   *                <code>ListAddons</code>
   *             </a>.</p>
   * @public
   */
  addonName: string | undefined;
}

/**
 * @public
 */
export interface DescribeAddonResponse {
  /**
   * <p>An Amazon EKS add-on. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-add-ons.html">Amazon EKS add-ons</a> in the
   *             <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  addon?: Addon | undefined;
}

/**
 * @public
 */
export interface DescribeAddonConfigurationRequest {
  /**
   * <p>The name of the add-on. The name must match one of the names returned by
   *                 <code>DescribeAddonVersions</code>.</p>
   * @public
   */
  addonName: string | undefined;

  /**
   * <p>The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html">
   *                <code>DescribeAddonVersions</code>
   *             </a>.</p>
   * @public
   */
  addonVersion: string | undefined;
}

/**
 * @public
 */
export interface DescribeAddonConfigurationResponse {
  /**
   * <p>The name of the add-on.</p>
   * @public
   */
  addonName?: string | undefined;

  /**
   * <p>The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html">
   *                <code>DescribeAddonVersions</code>
   *             </a>.</p>
   * @public
   */
  addonVersion?: string | undefined;

  /**
   * <p>A JSON schema that's used to validate the configuration values you provide when an
   *             add-on is created or updated.</p>
   * @public
   */
  configurationSchema?: string | undefined;

  /**
   * <p>The Kubernetes service account name used by the add-on, and any suggested IAM policies.
   *             Use this information to create an IAM Role for the add-on.</p>
   * @public
   */
  podIdentityConfiguration?: AddonPodIdentityConfiguration[] | undefined;
}

/**
 * @public
 */
export interface DescribeAddonVersionsRequest {
  /**
   * <p>The Kubernetes versions that you can use the add-on with.</p>
   * @public
   */
  kubernetesVersion?: string | undefined;

  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The name of the add-on. The name must match one of the names returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_ListAddons.html">
   *                <code>ListAddons</code>
   *             </a>.</p>
   * @public
   */
  addonName?: string | undefined;

  /**
   * <p>The type of the add-on. For valid <code>types</code>, don't specify a value for this
   *             property.</p>
   * @public
   */
  types?: string[] | undefined;

  /**
   * <p>The publisher of the add-on. For valid <code>publishers</code>, don't specify a value
   *             for this property.</p>
   * @public
   */
  publishers?: string[] | undefined;

  /**
   * <p>The owner of the add-on. For valid <code>owners</code>, don't specify a value for this
   *             property.</p>
   * @public
   */
  owners?: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeAddonVersionsResponse {
  /**
   * <p>The list of available versions with Kubernetes version compatibility and other
   *             properties.</p>
   * @public
   */
  addons?: AddonInfo[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *                 <code>DescribeAddonVersions</code> request. When the results of a
   *                 <code>DescribeAddonVersions</code> request exceed <code>maxResults</code>, you can
   *             use this value to retrieve the next page of results. This value is <code>null</code>
   *             when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeCapabilityRequest {
  /**
   * <p>The name of the Amazon EKS cluster that contains the capability you want to describe.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the capability to describe.</p>
   * @public
   */
  capabilityName: string | undefined;
}

/**
 * @public
 */
export interface DescribeCapabilityResponse {
  /**
   * <p>An object containing detailed information about the capability, including its name, ARN, type, status, version, configuration, health status, and timestamps for when it was created and last modified.</p>
   * @public
   */
  capability?: Capability | undefined;
}

/**
 * @public
 */
export interface DescribeCertificateAuthorityRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ID of the certificate authority to describe.</p>
   * @public
   */
  certificateAuthorityId: string | undefined;
}

/**
 * <p>The scheduled events during which Amazon EKS may automatically activate a certificate
 *             authority, computed from its validity period. These events help ensure that a cluster's
 *             signing certificate authority is rotated before its certificate expires.</p>
 * @public
 */
export interface CertificateAuthorityScheduledEvents {
  /**
   * <p>The earliest Unix epoch timestamp in seconds at which Amazon EKS may automatically activate
   *             this certificate authority.</p>
   * @public
   */
  firstAutoActivation?: Date | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds by which Amazon EKS will automatically activate this
   *             certificate authority if you haven't already activated it.</p>
   * @public
   */
  finalAutoActivation?: Date | undefined;
}

/**
 * <p>The validity period of a certificate authority's certificate.</p>
 * @public
 */
export interface CertificateAuthorityValidity {
  /**
   * <p>The Unix epoch timestamp in seconds for the start of the certificate authority's
   *             validity period.</p>
   * @public
   */
  notBefore?: Date | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds for the end of the certificate authority's validity
   *             period.</p>
   * @public
   */
  notAfter?: Date | undefined;
}

/**
 * <p>An object representing a certificate authority (CA) for an Amazon EKS cluster.</p>
 * @public
 */
export interface CertificateAuthority {
  /**
   * <p>The unique identifier of the certificate authority.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds for when the certificate authority was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The entity that created the certificate authority. Certificate authorities that you
   *             create are <code>CUSTOMER</code>; those that Amazon EKS provisions on your behalf, such as a
   *             cluster's initial certificate authority, are <code>EKS</code>.</p>
   * @public
   */
  createdBy?: CertificateAuthorityCreatedBy | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds for when the certificate authority was last
   *             activated as the cluster's signer. This value is absent if the certificate authority has
   *             never been activated.</p>
   * @public
   */
  activatedAt?: Date | undefined;

  /**
   * <p>The entity that most recently activated the certificate authority. A value of
   *                 <code>EKS</code> indicates that Amazon EKS activated it automatically; <code>CUSTOMER</code>
   *             indicates that you activated it.</p>
   * @public
   */
  activatedBy?: CertificateAuthorityActivatedBy | undefined;

  /**
   * <p>The signing status of the certificate authority. <code>IN_USE</code> means the
   *             certificate authority is currently signing certificates for the cluster,
   *                 <code>ACTIVATING</code> means it's being promoted to the signer, and
   *                 <code>NOT_USED</code> means it's trusted by the cluster (for example, a successor CA
   *             during a rotation, or a retired outgoing CA) but isn't the signer.</p>
   * @public
   */
  signingStatus?: CertificateAuthoritySigningStatus | undefined;

  /**
   * <p>The distribution status of the certificate authority, which tracks whether Amazon EKS has
   *             distributed its trust to the Amazon Web Services managed components in your cluster (the control plane,
   *             Amazon EKS Auto Mode instances, and Amazon Web Services Fargate nodes). Valid values are
   *                 <code>IN_PROGRESS</code>, <code>COMPLETE</code>, <code>FAILED</code>, and
   *                 <code>DELETING</code>. A successor CA can only be activated after its distribution
   *             status is <code>COMPLETE</code>.</p>
   * @public
   */
  distributionStatus?: CertificateAuthorityDistributionStatus | undefined;

  /**
   * <p>The validity period of the certificate authority's certificate.</p>
   * @public
   */
  validity?: CertificateAuthorityValidity | undefined;

  /**
   * <p>The scheduled auto-activation events for the certificate authority, computed from its
   *             validity period.</p>
   * @public
   */
  scheduledEvents?: CertificateAuthorityScheduledEvents | undefined;

  /**
   * <p>Indicates whether CA rollback is still available for this certificate authority. After
   *             you activate a successor CA, rollback lets you revert to the outgoing CA for a limited
   *             period while you finish updating any worker nodes or clients that were missed.</p>
   * @public
   */
  rollbackAvailable?: boolean | undefined;

  /**
   * <p>The Base64-encoded public certificate of the certificate authority.</p>
   * @public
   */
  data?: string | undefined;
}

/**
 * @public
 */
export interface DescribeCertificateAuthorityResponse {
  /**
   * <p>An object containing detailed information about the certificate authority.</p>
   * @public
   */
  certificateAuthority?: CertificateAuthority | undefined;
}

/**
 * @public
 */
export interface DescribeClusterRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface DescribeClusterResponse {
  /**
   * <p>The full description of your specified cluster.</p>
   * @public
   */
  cluster?: Cluster | undefined;
}

/**
 * @public
 */
export interface DescribeClusterVersionsRequest {
  /**
   * <p>The type of cluster to filter versions by.</p>
   * @public
   */
  clusterType?: string | undefined;

  /**
   * <p>Maximum number of results to return.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Pagination token for the next set of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Filter to show only default versions.</p>
   * @public
   */
  defaultOnly?: boolean | undefined;

  /**
   * <p>Include all available versions in the response.</p>
   * @public
   */
  includeAll?: boolean | undefined;

  /**
   * <p>List of specific cluster versions to describe.</p>
   * @public
   */
  clusterVersions?: string[] | undefined;

  /**
   * <important>
   *             <p>This field is deprecated. Use <code>versionStatus</code> instead, as that field
   *                 matches for input and output of this action.</p>
   *          </important>
   *          <p>Filter versions by their current status.</p>
   *
   * @deprecated (since 2025-02-15) status has been replaced by versionStatus.
   * @public
   */
  status?: ClusterVersionStatus | undefined;

  /**
   * <p>Filter versions by their current status.</p>
   * @public
   */
  versionStatus?: VersionStatus | undefined;
}

/**
 * <p>Constraints for a duration parameter.</p>
 * @public
 */
export interface DurationConstraints {
  /**
   * <p>The minimum allowed duration value.</p>
   * @public
   */
  min?: string | undefined;

  /**
   * <p>The maximum allowed duration value.</p>
   * @public
   */
  max?: string | undefined;
}

/**
 * <p>A duration parameter configuration with default value and constraints.</p>
 * @public
 */
export interface DurationParameterConfig {
  /**
   * <p>The default value for the duration parameter.</p>
   * @public
   */
  defaultValue?: string | undefined;

  /**
   * <p>The constraints for the duration parameter.</p>
   * @public
   */
  constraints?: DurationConstraints | undefined;
}

/**
 * <p>An integer range constraint specifying minimum and maximum allowed values.</p>
 * @public
 */
export interface IntegerRangeConstraint {
  /**
   * <p>The minimum allowed value.</p>
   * @public
   */
  min?: number | undefined;

  /**
   * <p>The maximum allowed value.</p>
   * @public
   */
  max?: number | undefined;
}

/**
 * <p>Constraints for a port range parameter.</p>
 * @public
 */
export interface PortRangeConstraints {
  /**
   * <p>The constraints for the minimum port value.</p>
   * @public
   */
  minPort?: IntegerRangeConstraint | undefined;

  /**
   * <p>The constraints for the maximum port value.</p>
   * @public
   */
  maxPort?: IntegerRangeConstraint | undefined;
}

/**
 * <p>A port range parameter configuration with default value and constraints.</p>
 * @public
 */
export interface PortRangeParameterConfig {
  /**
   * <p>The default port range value.</p>
   * @public
   */
  defaultValue?: ServiceNodePortRange | undefined;

  /**
   * <p>The constraints for the port range parameter.</p>
   * @public
   */
  constraints?: PortRangeConstraints | undefined;
}

/**
 * <p>The Kubernetes API server version-specific configuration defaults and constraints.</p>
 * @public
 */
export interface KubeApiServerVersionConfig {
  /**
   * <p>The event TTL configuration with default value and constraints.</p>
   * @public
   */
  eventTtl?: DurationParameterConfig | undefined;

  /**
   * <p>The service node port range configuration with default value and constraints.</p>
   * @public
   */
  serviceNodePortRange?: PortRangeParameterConfig | undefined;
}

/**
 * <p>The horizontal pod autoscaler controller version configuration.</p>
 * @public
 */
export interface HorizontalPodAutoscalerControllerVersionConfig {
  /**
   * <p>The HPA sync period configuration with default value and constraints.</p>
   * @public
   */
  horizontalPodAutoscalerSyncPeriod?: DurationParameterConfig | undefined;
}

/**
 * <p>Constraints for an integer parameter specifying allowed range.</p>
 * @public
 */
export interface IntegerConstraints {
  /**
   * <p>The minimum allowed value.</p>
   * @public
   */
  min?: number | undefined;

  /**
   * <p>The maximum allowed value.</p>
   * @public
   */
  max?: number | undefined;
}

/**
 * <p>An integer parameter configuration with default value and constraints.</p>
 * @public
 */
export interface IntegerParameterConfig {
  /**
   * <p>The default value for the integer parameter.</p>
   * @public
   */
  defaultValue?: number | undefined;

  /**
   * <p>The constraints for the integer parameter.</p>
   * @public
   */
  constraints?: IntegerConstraints | undefined;
}

/**
 * <p>The pod garbage collection controller version configuration.</p>
 * @public
 */
export interface PodGcControllerVersionConfig {
  /**
   * <p>The terminated pod garbage collection threshold configuration with default value and constraints.</p>
   * @public
   */
  terminatedPodGcThreshold?: IntegerParameterConfig | undefined;
}

/**
 * <p>The Kubernetes controller manager version-specific configuration defaults and constraints.</p>
 * @public
 */
export interface KubeControllerManagerVersionConfig {
  /**
   * <p>The pod garbage collection controller configuration with default value and constraints.</p>
   * @public
   */
  podGcControllerConfig?: PodGcControllerVersionConfig | undefined;

  /**
   * <p>The horizontal pod autoscaler controller configuration with default value and constraints.</p>
   * @public
   */
  horizontalPodAutoscalerControllerConfig?: HorizontalPodAutoscalerControllerVersionConfig | undefined;
}

/**
 * <p>Constraints for resource weight entries.</p>
 * @public
 */
export interface ResourceConstraints {
  /**
   * <p>The allowed values for resource names.</p>
   * @public
   */
  name?: AllowedValuesConstraint | undefined;

  /**
   * <p>The allowed range for resource weight values.</p>
   * @public
   */
  weight?: IntegerRangeConstraint | undefined;
}

/**
 * <p>Constraints for the scoring strategy configuration.</p>
 * @public
 */
export interface ScoringStrategyConstraints {
  /**
   * <p>The allowed values for the scoring strategy type.</p>
   * @public
   */
  scoringStrategy?: AllowedValuesConstraint | undefined;

  /**
   * <p>The constraints for resource weights.</p>
   * @public
   */
  resources?: ResourceConstraints | undefined;
}

/**
 * <p>The scoring strategy configuration with default value and constraints.</p>
 * @public
 */
export interface ScoringStrategyConfig {
  /**
   * <p>The default scoring strategy.</p>
   * @public
   */
  defaultValue?: ScoringStrategy | undefined;

  /**
   * <p>The constraints for the scoring strategy.</p>
   * @public
   */
  constraints?: ScoringStrategyConstraints | undefined;
}

/**
 * <p>The NodeResourcesFit version configuration with default value and constraints.</p>
 * @public
 */
export interface NodeResourcesFitVersionConfig {
  /**
   * <p>The scoring strategy configuration with default value and constraints.</p>
   * @public
   */
  scoringStrategy?: ScoringStrategyConfig | undefined;
}

/**
 * <p>The Kubernetes scheduler version-specific configuration defaults and constraints.</p>
 * @public
 */
export interface KubeSchedulerVersionConfig {
  /**
   * <p>The NodeResourcesFit configuration with default value and constraints.</p>
   * @public
   */
  nodeResourcesFit?: NodeResourcesFitVersionConfig | undefined;
}

/**
 * <p>The control plane component configuration defaults and constraints.</p>
 * @public
 */
export interface ControlPlaneConfigInfo {
  /**
   * <p>The Kubernetes API server configuration defaults and constraints.</p>
   * @public
   */
  kubeApiServerConfig?: KubeApiServerVersionConfig | undefined;

  /**
   * <p>The Kubernetes scheduler configuration defaults and constraints.</p>
   * @public
   */
  kubeSchedulerConfig?: KubeSchedulerVersionConfig | undefined;

  /**
   * <p>The Kubernetes controller manager configuration defaults and constraints.</p>
   * @public
   */
  kubeControllerManagerConfig?: KubeControllerManagerVersionConfig | undefined;
}

/**
 * <p>Information about a provisioned control plane scaling tier.</p>
 * @public
 */
export interface ControlPlaneScalingTierInfo {
  /**
   * <p>The name of the scaling tier.</p>
   * @public
   */
  tierName?: string | undefined;

  /**
   * <p>The maximum API request concurrency supported by this tier.</p>
   * @public
   */
  apiRequestConcurrency?: number | undefined;

  /**
   * <p>The maximum pod scheduling rate per second supported by this tier.</p>
   * @public
   */
  podSchedulingRatePerSecond?: number | undefined;

  /**
   * <p>The maximum cluster database size in GB supported by this tier.</p>
   * @public
   */
  clusterDatabaseSizeGb?: number | undefined;

  /**
   * <p>The control plane component configuration overrides specific to this scaling tier.</p>
   * @public
   */
  controlPlaneComponentConfigOverrides?: ControlPlaneConfigInfo | undefined;
}

/**
 * <p>Contains details about a specific EKS cluster version.</p>
 * @public
 */
export interface ClusterVersionInformation {
  /**
   * <p>The Kubernetes version for the cluster.</p>
   * @public
   */
  clusterVersion?: string | undefined;

  /**
   * <p>The type of cluster this version is for.</p>
   * @public
   */
  clusterType?: string | undefined;

  /**
   * <p>Default platform version for this Kubernetes version.</p>
   * @public
   */
  defaultPlatformVersion?: string | undefined;

  /**
   * <p>Indicates if this is a default version.</p>
   * @public
   */
  defaultVersion?: boolean | undefined;

  /**
   * <p>The release date of this cluster version.</p>
   * @public
   */
  releaseDate?: Date | undefined;

  /**
   * <p>Date when standard support ends for this version.</p>
   * @public
   */
  endOfStandardSupportDate?: Date | undefined;

  /**
   * <p>Date when extended support ends for this version.</p>
   * @public
   */
  endOfExtendedSupportDate?: Date | undefined;

  /**
   * <important>
   *             <p>This field is deprecated. Use <code>versionStatus</code> instead, as that field
   *                 matches for input and output of this action.</p>
   *          </important>
   *          <p>Current status of this cluster version.</p>
   * @public
   */
  status?: ClusterVersionStatus | undefined;

  /**
   * <p>Current status of this cluster version.</p>
   * @public
   */
  versionStatus?: VersionStatus | undefined;

  /**
   * <p>The patch version of Kubernetes for this cluster version.</p>
   * @public
   */
  kubernetesPatchVersion?: string | undefined;

  /**
   * <p>The available provisioned control plane scaling tiers and their capabilities for this Kubernetes version.</p>
   * @public
   */
  controlPlaneScalingTiers?: ControlPlaneScalingTierInfo[] | undefined;

  /**
   * <p>The default control plane component configuration and constraints for this Kubernetes version.</p>
   * @public
   */
  controlPlaneComponentConfig?: ControlPlaneConfigInfo | undefined;
}

/**
 * @public
 */
export interface DescribeClusterVersionsResponse {
  /**
   * <p>Pagination token for the next set of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>List of cluster version information objects.</p>
   * @public
   */
  clusterVersions?: ClusterVersionInformation[] | undefined;
}

/**
 * @public
 */
export interface DescribeEksAnywhereSubscriptionRequest {
  /**
   * <p>The ID of the subscription.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface DescribeEksAnywhereSubscriptionResponse {
  /**
   * <p>The full description of the subscription.</p>
   * @public
   */
  subscription?: EksAnywhereSubscription | undefined;
}

/**
 * @public
 */
export interface DescribeFargateProfileRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the Fargate profile to describe.</p>
   * @public
   */
  fargateProfileName: string | undefined;
}

/**
 * @public
 */
export interface DescribeFargateProfileResponse {
  /**
   * <p>The full description of your Fargate profile.</p>
   * @public
   */
  fargateProfile?: FargateProfile | undefined;
}

/**
 * <p>An object representing an identity provider configuration.</p>
 * @public
 */
export interface IdentityProviderConfig {
  /**
   * <p>The type of the identity provider configuration. The only type available is
   *                 <code>oidc</code>.</p>
   * @public
   */
  type: string | undefined;

  /**
   * <p>The name of the identity provider configuration.</p>
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface DescribeIdentityProviderConfigRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>An object representing an identity provider configuration.</p>
   * @public
   */
  identityProviderConfig: IdentityProviderConfig | undefined;
}

/**
 * <p>An object representing the configuration for an OpenID Connect (OIDC) identity provider.
 *         </p>
 * @public
 */
export interface OidcIdentityProviderConfig {
  /**
   * <p>The name of the configuration.</p>
   * @public
   */
  identityProviderConfigName?: string | undefined;

  /**
   * <p>The ARN of the configuration.</p>
   * @public
   */
  identityProviderConfigArn?: string | undefined;

  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The URL of the OIDC identity provider that allows the API server to discover public
   *             signing keys for verifying tokens.</p>
   * @public
   */
  issuerUrl?: string | undefined;

  /**
   * <p>This is also known as <i>audience</i>. The ID of the client application
   *             that makes authentication requests to the OIDC identity provider.</p>
   * @public
   */
  clientId?: string | undefined;

  /**
   * <p>The JSON Web token (JWT) claim that is used as the username.</p>
   * @public
   */
  usernameClaim?: string | undefined;

  /**
   * <p>The prefix that is prepended to username claims to prevent clashes with existing
   *             names. The prefix can't contain <code>system:</code>
   *          </p>
   * @public
   */
  usernamePrefix?: string | undefined;

  /**
   * <p>The JSON web token (JWT) claim that the provider uses to return your groups.</p>
   * @public
   */
  groupsClaim?: string | undefined;

  /**
   * <p>The prefix that is prepended to group claims to prevent clashes with existing names
   *             (such as <code>system:</code> groups). For example, the value<code> oidc:</code> creates
   *             group names like <code>oidc:engineering</code> and <code>oidc:infra</code>. The prefix
   *             can't contain <code>system:</code>
   *          </p>
   * @public
   */
  groupsPrefix?: string | undefined;

  /**
   * <p>The key-value pairs that describe required claims in the identity token. If set, each
   *             claim is verified to be present in the token with a matching value.</p>
   * @public
   */
  requiredClaims?: Record<string, string> | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>The status of the OIDC identity provider.</p>
   * @public
   */
  status?: ConfigStatus | undefined;
}

/**
 * <p>The full description of your identity configuration.</p>
 * @public
 */
export interface IdentityProviderConfigResponse {
  /**
   * <p>An object representing an OpenID Connect (OIDC) identity provider configuration.</p>
   * @public
   */
  oidc?: OidcIdentityProviderConfig | undefined;
}

/**
 * @public
 */
export interface DescribeIdentityProviderConfigResponse {
  /**
   * <p>The object that represents an OpenID Connect (OIDC) identity provider
   *             configuration.</p>
   * @public
   */
  identityProviderConfig?: IdentityProviderConfigResponse | undefined;
}

/**
 * @public
 */
export interface DescribeInsightRequest {
  /**
   * <p>The name of the cluster to describe the insight for.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The identity of the insight to describe.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>Details about clients using the deprecated resources.</p>
 * @public
 */
export interface ClientStat {
  /**
   * <p>The user agent of the Kubernetes client using the deprecated resource.</p>
   * @public
   */
  userAgent?: string | undefined;

  /**
   * <p>The number of requests from the Kubernetes client seen over the last 30 days.</p>
   * @public
   */
  numberOfRequestsLast30Days?: number | undefined;

  /**
   * <p>The timestamp of the last request seen from the Kubernetes client.</p>
   * @public
   */
  lastRequestTime?: Date | undefined;
}

/**
 * <p>The summary information about deprecated resource usage for an insight check in the
 *                 <code>UPGRADE_READINESS</code> category.</p>
 * @public
 */
export interface DeprecationDetail {
  /**
   * <p>The deprecated version of the resource.</p>
   * @public
   */
  usage?: string | undefined;

  /**
   * <p>The newer version of the resource to migrate to if applicable. </p>
   * @public
   */
  replacedWith?: string | undefined;

  /**
   * <p>The version of the software where the deprecated resource version will stop being
   *             served.</p>
   * @public
   */
  stopServingVersion?: string | undefined;

  /**
   * <p>The version of the software where the newer resource version became available to
   *             migrate to if applicable.</p>
   * @public
   */
  startServingReplacementVersion?: string | undefined;

  /**
   * <p>Details about Kubernetes clients using the deprecated resources.</p>
   * @public
   */
  clientStats?: ClientStat[] | undefined;
}

/**
 * <p>Summary information that relates to the category of the insight. Currently only
 *             returned with certain insights having category <code>UPGRADE_READINESS</code>.</p>
 * @public
 */
export interface InsightCategorySpecificSummary {
  /**
   * <p>The summary information about deprecated resource usage for an insight check in the
   *                 <code>UPGRADE_READINESS</code> category.</p>
   * @public
   */
  deprecationDetails?: DeprecationDetail[] | undefined;

  /**
   * <p>A list of <code>AddonCompatibilityDetail</code> objects for Amazon EKS add-ons.</p>
   * @public
   */
  addonCompatibilityDetails?: AddonCompatibilityDetail[] | undefined;
}

/**
 * <p>The status of the insight.</p>
 * @public
 */
export interface InsightStatus {
  /**
   * <p>The status of the resource.</p>
   * @public
   */
  status?: InsightStatusValue | undefined;

  /**
   * <p>Explanation on the reasoning for the status of the resource. </p>
   * @public
   */
  reason?: string | undefined;
}

/**
 * <p>Returns information about the resource being evaluated.</p>
 * @public
 */
export interface InsightResourceDetail {
  /**
   * <p>An object containing more detail on the status of the insight resource.</p>
   * @public
   */
  insightStatus?: InsightStatus | undefined;

  /**
   * <p>The Kubernetes resource URI if applicable.</p>
   * @public
   */
  kubernetesResourceUri?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) if applicable.</p>
   * @public
   */
  arn?: string | undefined;
}

/**
 * <p>A check that provides recommendations to remedy potential upgrade-impacting
 *             issues.</p>
 * @public
 */
export interface Insight {
  /**
   * <p>The ID of the insight.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The name of the insight.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The category of the insight.</p>
   * @public
   */
  category?: Category | undefined;

  /**
   * <p>The Kubernetes minor version associated with an insight if applicable.</p>
   * @public
   */
  kubernetesVersion?: string | undefined;

  /**
   * <p>The time Amazon EKS last successfully completed a refresh of this insight check on the
   *             cluster.</p>
   * @public
   */
  lastRefreshTime?: Date | undefined;

  /**
   * <p>The time the status of the insight last changed.</p>
   * @public
   */
  lastTransitionTime?: Date | undefined;

  /**
   * <p>The description of the insight which includes alert criteria, remediation
   *             recommendation, and additional resources (contains Markdown).</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>An object containing more detail on the status of the insight resource.</p>
   * @public
   */
  insightStatus?: InsightStatus | undefined;

  /**
   * <p>A summary of how to remediate the finding of this insight if applicable. </p>
   * @public
   */
  recommendation?: string | undefined;

  /**
   * <p>Links to sources that provide additional context on the insight.</p>
   * @public
   */
  additionalInfo?: Record<string, string> | undefined;

  /**
   * <p>The details about each resource listed in the insight check result.</p>
   * @public
   */
  resources?: InsightResourceDetail[] | undefined;

  /**
   * <p>Summary information that relates to the category of the insight. Currently only
   *             returned with certain insights having category <code>UPGRADE_READINESS</code>.</p>
   * @public
   */
  categorySpecificSummary?: InsightCategorySpecificSummary | undefined;
}

/**
 * @public
 */
export interface DescribeInsightResponse {
  /**
   * <p>The full description of the insight.</p>
   * @public
   */
  insight?: Insight | undefined;
}

/**
 * @public
 */
export interface DescribeInsightsRefreshRequest {
  /**
   * <p>The name of the cluster associated with the insights refresh operation.</p>
   * @public
   */
  clusterName: string | undefined;
}

/**
 * @public
 */
export interface DescribeInsightsRefreshResponse {
  /**
   * <p>The message associated with the insights refresh operation.</p>
   * @public
   */
  message?: string | undefined;

  /**
   * <p>The current status of the insights refresh operation.</p>
   * @public
   */
  status?: InsightsRefreshStatus | undefined;

  /**
   * <p>The date and time when the insights refresh operation started.</p>
   * @public
   */
  startedAt?: Date | undefined;

  /**
   * <p>The date and time when the insights refresh operation ended.</p>
   * @public
   */
  endedAt?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeNodegroupRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the node group to describe.</p>
   * @public
   */
  nodegroupName: string | undefined;
}

/**
 * @public
 */
export interface DescribeNodegroupResponse {
  /**
   * <p>The full description of your node group.</p>
   * @public
   */
  nodegroup?: Nodegroup | undefined;
}

/**
 * @public
 */
export interface DescribePodIdentityAssociationRequest {
  /**
   * <p>The name of the cluster that the association is in.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ID of the association that you want the description of.</p>
   * @public
   */
  associationId: string | undefined;
}

/**
 * @public
 */
export interface DescribePodIdentityAssociationResponse {
  /**
   * <p>The full description of the EKS Pod Identity association.</p>
   * @public
   */
  association?: PodIdentityAssociation | undefined;
}

/**
 * <p>Describes an update request.</p>
 * @public
 */
export interface DescribeUpdateRequest {
  /**
   * <p>The name of the Amazon EKS cluster associated with the update.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The ID of the update to describe.</p>
   * @public
   */
  updateId: string | undefined;

  /**
   * <p>The name of the Amazon EKS node group associated with the update. This parameter is
   *             required if the update is a node group update.</p>
   * @public
   */
  nodegroupName?: string | undefined;

  /**
   * <p>The name of the add-on. The name must match one of the names returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_ListAddons.html">
   *                <code>ListAddons</code>
   *             </a>. This parameter is required if the update is an add-on update.</p>
   * @public
   */
  addonName?: string | undefined;

  /**
   * <p>The name of the capability for which you want to describe updates.</p>
   * @public
   */
  capabilityName?: string | undefined;
}

/**
 * @public
 */
export interface DescribeUpdateResponse {
  /**
   * <p>The full description of the specified update.</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * @public
 */
export interface DisassociateAccessPolicyRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ARN of the IAM principal for the <code>AccessEntry</code>.</p>
   * @public
   */
  principalArn: string | undefined;

  /**
   * <p>The ARN of the policy to disassociate from the access entry. For a list of
   *             associated policies ARNs, use <code>ListAssociatedAccessPolicies</code>.</p>
   * @public
   */
  policyArn: string | undefined;
}

/**
 * @public
 */
export interface DisassociateAccessPolicyResponse {}

/**
 * @public
 */
export interface DisassociateIdentityProviderConfigRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>An object representing an identity provider configuration.</p>
   * @public
   */
  identityProviderConfig: IdentityProviderConfig | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateIdentityProviderConfigResponse {
  /**
   * <p>An object representing an asynchronous update.</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * @public
 */
export interface ListAccessEntriesRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ARN of an <code>AccessPolicy</code>. When you specify an access policy ARN,
   *             only the access entries associated to that access policy are returned. For a list of
   *             available policy ARNs, use <code>ListAccessPolicies</code>.</p>
   * @public
   */
  associatedPolicyArn?: string | undefined;

  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessEntriesResponse {
  /**
   * <p>The list of access entries that exist for the cluster.</p>
   * @public
   */
  accessEntries?: string[] | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessPoliciesRequest {
  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessPoliciesResponse {
  /**
   * <p>The list of available access policies. You can't view the contents of an access policy
   *             using the API. To view the contents, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/access-policies.html#access-policy-permissions">Access
   *                 policy permissions</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  accessPolicies?: AccessPolicy[] | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAddonsRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAddonsResponse {
  /**
   * <p>A list of installed add-ons.</p>
   * @public
   */
  addons?: string[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future <code>ListAddons</code>
   *             request. When the results of a <code>ListAddons</code> request exceed
   *                 <code>maxResults</code>, you can use this value to retrieve the next page of
   *             results. This value is <code>null</code> when there are no more results to
   *             return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssociatedAccessPoliciesRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ARN of the IAM principal for the <code>AccessEntry</code>.</p>
   * @public
   */
  principalArn: string | undefined;

  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssociatedAccessPoliciesResponse {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The ARN of the IAM principal for the <code>AccessEntry</code>.</p>
   * @public
   */
  principalArn?: string | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The list of access policies associated with the access entry.</p>
   * @public
   */
  associatedAccessPolicies?: AssociatedAccessPolicy[] | undefined;
}

/**
 * @public
 */
export interface ListCapabilitiesRequest {
  /**
   * <p>The name of the Amazon EKS cluster for which you want to list capabilities.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return in a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value. If you don't specify a value, the default is 100 results.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>A summary of a capability, containing basic information without the full configuration details. This is returned by the <code>ListCapabilities</code> operation.</p>
 * @public
 */
export interface CapabilitySummary {
  /**
   * <p>The unique name of the capability within the cluster.</p>
   * @public
   */
  capabilityName?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the capability.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The type of capability. Valid values are <code>ACK</code>, <code>ARGOCD</code>, or <code>KRO</code>.</p>
   * @public
   */
  type?: CapabilityType | undefined;

  /**
   * <p>The current status of the capability.</p>
   * @public
   */
  status?: CapabilityStatus | undefined;

  /**
   * <p>The version of the capability software that is currently running.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds for when the capability was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The Unix epoch timestamp in seconds for when the capability was last modified.</p>
   * @public
   */
  modifiedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListCapabilitiesResponse {
  /**
   * <p>A list of capability summary objects, each containing basic information about a capability including its name, ARN, type, status, version, and timestamps.</p>
   * @public
   */
  capabilities?: CapabilitySummary[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future <code>ListCapabilities</code> request. When the results of a <code>ListCapabilities</code> request exceed <code>maxResults</code>, you can use this value to retrieve the next page of results. This value is null when there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCertificateAuthoritiesRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The maximum number of results to return in a single call. To retrieve the remaining
   *             results, make another call with the returned <code>nextToken</code> value. If you don't
   *             specify a value, the default is 100 results.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where
   *                 <code>maxResults</code> was used and the results exceeded the value of that
   *             parameter. Pagination continues from the end of the previous results that returned the
   *                 <code>nextToken</code> value. This value is null when there are no more results to
   *             return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCertificateAuthoritiesResponse {
  /**
   * <p>A list of certificate authority summary objects, each containing basic information
   *             about a certificate authority, including its ID, signing status, and distribution
   *             status.</p>
   * @public
   */
  certificateAuthorities?: CertificateAuthoritySummary[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *                 <code>ListCertificateAuthorities</code> request. When the results of a
   *                 <code>ListCertificateAuthorities</code> request exceed <code>maxResults</code>, you
   *             can use this value to retrieve the next page of results. This value is null when there
   *             are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListClustersRequest {
  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>Indicates whether external clusters are included in the returned list. Use
   *                 '<code>all</code>' to return <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-connector.html">https://docs.aws.amazon.com/eks/latest/userguide/eks-connector.html</a>connected clusters, or blank to
   *             return only Amazon EKS clusters. '<code>all</code>' must be in lowercase otherwise an error
   *             occurs.</p>
   * @public
   */
  include?: string[] | undefined;
}

/**
 * @public
 */
export interface ListClustersResponse {
  /**
   * <p>A list of all of the clusters for your account in the specified Amazon Web Services Region .</p>
   * @public
   */
  clusters?: string[] | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEksAnywhereSubscriptionsRequest {
  /**
   * <p>The maximum number of cluster results returned by ListEksAnywhereSubscriptions in
   *             paginated output. When you use this parameter, ListEksAnywhereSubscriptions returns only
   *             maxResults results in a single page along with a nextToken response element. You can see
   *             the remaining results of the initial request by sending another
   *             ListEksAnywhereSubscriptions request with the returned nextToken value. This value can
   *             be between 1 and 100. If you don't use this parameter, ListEksAnywhereSubscriptions
   *             returns up to 10 results and a nextToken value if applicable.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated
   *                 <code>ListEksAnywhereSubscriptions</code> request where <code>maxResults</code> was
   *             used and the results exceeded the value of that parameter. Pagination continues from the
   *             end of the previous results that returned the <code>nextToken</code> value.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>An array of subscription statuses to filter on.</p>
   * @public
   */
  includeStatus?: EksAnywhereSubscriptionStatus[] | undefined;
}

/**
 * @public
 */
export interface ListEksAnywhereSubscriptionsResponse {
  /**
   * <p>A list of all subscription objects in the region, filtered by includeStatus and
   *             paginated by nextToken and maxResults.</p>
   * @public
   */
  subscriptions?: EksAnywhereSubscription[] | undefined;

  /**
   * <p>The nextToken value to include in a future ListEksAnywhereSubscriptions request. When
   *             the results of a ListEksAnywhereSubscriptions request exceed maxResults, you can use
   *             this value to retrieve the next page of results. This value is null when there are no
   *             more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFargateProfilesRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFargateProfilesResponse {
  /**
   * <p>A list of all of the Fargate profiles associated with the specified cluster.</p>
   * @public
   */
  fargateProfileNames?: string[] | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIdentityProviderConfigsRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListIdentityProviderConfigsResponse {
  /**
   * <p>The identity provider configurations for the cluster.</p>
   * @public
   */
  identityProviderConfigs?: IdentityProviderConfig[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *                 <code>ListIdentityProviderConfigsResponse</code> request. When the results of a
   *                 <code>ListIdentityProviderConfigsResponse</code> request exceed
   *                 <code>maxResults</code>, you can use this value to retrieve the next page of
   *             results. This value is <code>null</code> when there are no more results to
   *             return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>The criteria to use for the insights.</p>
 * @public
 */
export interface InsightsFilter {
  /**
   * <p>The categories to use to filter insights. The following lists the available categories:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>UPGRADE_READINESS</code>: Amazon EKS identifies issues that could impact your
   *                     ability to upgrade to new versions of Kubernetes. These are called upgrade insights.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>MISCONFIGURATION</code>: Amazon EKS identifies misconfiguration in your EKS
   *                     Hybrid Nodes setup that could impair functionality of your cluster or
   *                     workloads. These are called configuration insights.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>CA_ROTATION</code>: Amazon EKS identifies issues that could impact your
   *                     ability to complete a cluster certificate authority (CA) rotation. These are
   *                     called CA rotation insights.</p>
   *             </li>
   *          </ul>
   * @public
   */
  categories?: Category[] | undefined;

  /**
   * <p>The Kubernetes versions to use to filter the insights.</p>
   * @public
   */
  kubernetesVersions?: string[] | undefined;

  /**
   * <p>The statuses to use to filter the insights. </p>
   * @public
   */
  statuses?: InsightStatusValue[] | undefined;
}

/**
 * @public
 */
export interface ListInsightsRequest {
  /**
   * <p>The name of the Amazon EKS cluster associated with the insights.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The criteria to filter your list of insights for your cluster. You can filter which
   *             insights are returned by category, associated Kubernetes version, and status.</p>
   * @public
   */
  filter?: InsightsFilter | undefined;

  /**
   * <p>The maximum number of identity provider configurations returned by
   *                 <code>ListInsights</code> in paginated output. When you use this parameter,
   *                 <code>ListInsights</code> returns only <code>maxResults</code> results in a single
   *             page along with a <code>nextToken</code> response element. You can see the remaining
   *             results of the initial request by sending another <code>ListInsights</code> request with
   *             the returned <code>nextToken</code> value. This value can be between 1
   *             and 100. If you don't use this parameter, <code>ListInsights</code>
   *             returns up to 100 results and a <code>nextToken</code> value, if
   *             applicable.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated
   *                 <code>ListInsights</code> request. When the results of a <code>ListInsights</code>
   *             request exceed <code>maxResults</code>, you can use this value to retrieve the next page
   *             of results. This value is <code>null</code> when there are no more results to
   *             return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>The summarized description of the insight.</p>
 * @public
 */
export interface InsightSummary {
  /**
   * <p>The ID of the insight.</p>
   * @public
   */
  id?: string | undefined;

  /**
   * <p>The name of the insight.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The category of the insight.</p>
   * @public
   */
  category?: Category | undefined;

  /**
   * <p>The Kubernetes minor version associated with an insight if applicable. </p>
   * @public
   */
  kubernetesVersion?: string | undefined;

  /**
   * <p>The time Amazon EKS last successfully completed a refresh of this insight check on the
   *             cluster.</p>
   * @public
   */
  lastRefreshTime?: Date | undefined;

  /**
   * <p>The time the status of the insight last changed.</p>
   * @public
   */
  lastTransitionTime?: Date | undefined;

  /**
   * <p>The description of the insight which includes alert criteria, remediation
   *             recommendation, and additional resources (contains Markdown).</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>An object containing more detail on the status of the insight.</p>
   * @public
   */
  insightStatus?: InsightStatus | undefined;
}

/**
 * @public
 */
export interface ListInsightsResponse {
  /**
   * <p>The returned list of insights.</p>
   * @public
   */
  insights?: InsightSummary[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future <code>ListInsights</code>
   *             request. When the results of a <code>ListInsights</code> request exceed
   *                 <code>maxResults</code>, you can use this value to retrieve the next page of
   *             results. This value is <code>null</code> when there are no more results to
   *             return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListNodegroupsRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListNodegroupsResponse {
  /**
   * <p>A list of all of the node groups associated with the specified cluster.</p>
   * @public
   */
  nodegroups?: string[] | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPodIdentityAssociationsRequest {
  /**
   * <p>The name of the cluster that the associations are in.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the Kubernetes namespace inside the cluster that the associations are in.</p>
   * @public
   */
  namespace?: string | undefined;

  /**
   * <p>The name of the Kubernetes service account that the associations use.</p>
   * @public
   */
  serviceAccount?: string | undefined;

  /**
   * <p>The maximum number of EKS Pod Identity association results returned by
   *                 <code>ListPodIdentityAssociations</code> in paginated output. When you use this
   *             parameter, <code>ListPodIdentityAssociations</code> returns only <code>maxResults</code>
   *             results in a single page along with a <code>nextToken</code> response element. You can
   *             see the remaining results of the initial request by sending another
   *                 <code>ListPodIdentityAssociations</code> request with the returned
   *                 <code>nextToken</code> value. This value can be between 1 and
   *             100. If you don't use this parameter,
   *                 <code>ListPodIdentityAssociations</code> returns up to 100 results
   *             and a <code>nextToken</code> value if applicable.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated
   *                 <code>ListUpdates</code> request where <code>maxResults</code> was used and the
   *             results exceeded the value of that parameter. Pagination continues from the end of the
   *             previous results that returned the <code>nextToken</code> value.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>The summarized description of the association.</p>
 *          <p>Each summary is simplified by removing these fields compared to the full <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_PodIdentityAssociation.html">
 *                <code>PodIdentityAssociation</code>
 *             </a>:</p>
 *          <ul>
 *             <li>
 *                <p>The IAM role: <code>roleArn</code>
 *                </p>
 *             </li>
 *             <li>
 *                <p>The timestamp that the association was created at: <code>createdAt</code>
 *                </p>
 *             </li>
 *             <li>
 *                <p>The most recent timestamp that the association was modified at:. <code>modifiedAt</code>
 *                </p>
 *             </li>
 *             <li>
 *                <p>The tags on the association: <code>tags</code>
 *                </p>
 *             </li>
 *          </ul>
 * @public
 */
export interface PodIdentityAssociationSummary {
  /**
   * <p>The name of the cluster that the association is in.</p>
   * @public
   */
  clusterName?: string | undefined;

  /**
   * <p>The name of the Kubernetes namespace inside the cluster to create the association in. The
   *             service account and the Pods that use the service account must be in this
   *             namespace.</p>
   * @public
   */
  namespace?: string | undefined;

  /**
   * <p>The name of the Kubernetes service account inside the cluster to associate the IAM
   *             credentials with.</p>
   * @public
   */
  serviceAccount?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the association.</p>
   * @public
   */
  associationArn?: string | undefined;

  /**
   * <p>The ID of the association.</p>
   * @public
   */
  associationId?: string | undefined;

  /**
   * <p>If defined, the association is owned by an Amazon EKS add-on.</p>
   * @public
   */
  ownerArn?: string | undefined;
}

/**
 * @public
 */
export interface ListPodIdentityAssociationsResponse {
  /**
   * <p>The list of summarized descriptions of the associations that are in the cluster and match
   *             any filters that you provided.</p>
   *          <p>Each summary is simplified by removing these fields compared to the full <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_PodIdentityAssociation.html">
   *                <code>PodIdentityAssociation</code>
   *             </a>:</p>
   *          <ul>
   *             <li>
   *                <p>The IAM role: <code>roleArn</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>The timestamp that the association was created at: <code>createdAt</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>The most recent timestamp that the association was modified at:. <code>modifiedAt</code>
   *                </p>
   *             </li>
   *             <li>
   *                <p>The tags on the association: <code>tags</code>
   *                </p>
   *             </li>
   *          </ul>
   * @public
   */
  associations?: PodIdentityAssociationSummary[] | undefined;

  /**
   * <p>The <code>nextToken</code> value to include in a future
   *                 <code>ListPodIdentityAssociations</code> request. When the results of a
   *                 <code>ListPodIdentityAssociations</code> request exceed <code>maxResults</code>, you
   *             can use this value to retrieve the next page of results. This value is <code>null</code>
   *             when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) that identifies the resource to list tags for.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The tags for the resource.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListUpdatesRequest {
  /**
   * <p>The name of the Amazon EKS cluster to list updates for.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The name of the Amazon EKS managed node group to list updates for.</p>
   * @public
   */
  nodegroupName?: string | undefined;

  /**
   * <p>The names of the installed add-ons that have available updates.</p>
   * @public
   */
  addonName?: string | undefined;

  /**
   * <p>The name of the capability for which you want to list updates.</p>
   * @public
   */
  capabilityName?: string | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results, returned in paginated output. You receive
   *                 <code>maxResults</code> in a single page, along with a <code>nextToken</code>
   *             response element. You can see the remaining results of the initial request by sending
   *             another request with the returned <code>nextToken</code> value. This value can be
   *             between 1 and 100. If you don't use this parameter,
   *             100 results and a <code>nextToken</code> value, if applicable, are
   *             returned.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListUpdatesResponse {
  /**
   * <p>A list of all the updates for the specified cluster and Region.</p>
   * @public
   */
  updateIds?: string[] | undefined;

  /**
   * <p>The <code>nextToken</code> value returned from a previous paginated request, where <code>maxResults</code> was used and
   *             the results exceeded the value of that parameter. Pagination continues from the end of
   *             the previous results that returned the <code>nextToken</code> value. This value is null when there are no more results to return.</p>
   *          <note>
   *             <p>This token should be treated as an opaque identifier that is used only to
   *                 retrieve the next items in a list and not for other programmatic purposes.</p>
   *          </note>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>The configuration sent to a cluster for configuration.</p>
 * @public
 */
export interface ConnectorConfigRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the role that is authorized to request the connector
   *             configuration.</p>
   * @public
   */
  roleArn: string | undefined;

  /**
   * <p>The cloud provider for the target cluster to connect.</p>
   * @public
   */
  provider: ConnectorConfigProvider | undefined;
}

/**
 * @public
 */
export interface RegisterClusterRequest {
  /**
   * <p>A unique name for this cluster in your Amazon Web Services Region.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The configuration settings required to connect the Kubernetes cluster to the Amazon EKS control
   *             plane.</p>
   * @public
   */
  connectorConfig: ConnectorConfigRequest | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface RegisterClusterResponse {
  /**
   * <p>An object representing an Amazon EKS cluster.</p>
   * @public
   */
  cluster?: Cluster | undefined;
}

/**
 * @public
 */
export interface StartInsightsRefreshRequest {
  /**
   * <p>The name of the cluster for the refresh insights operation.</p>
   * @public
   */
  clusterName: string | undefined;
}

/**
 * @public
 */
export interface StartInsightsRefreshResponse {
  /**
   * <p>The message associated with the insights refresh operation.</p>
   * @public
   */
  message?: string | undefined;

  /**
   * <p>The current status of the insights refresh operation.</p>
   * @public
   */
  status?: InsightsRefreshStatus | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to add tags to.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>Metadata that assists with categorization and organization.
   *             Each tag consists of a key and an optional value. You define both. Tags don't
   *             propagate to any other cluster or Amazon Web Services resources.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource to delete tags from.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The keys of the tags to remove.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface UpdateAccessEntryRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ARN of the IAM principal for the <code>AccessEntry</code>.</p>
   * @public
   */
  principalArn: string | undefined;

  /**
   * <p>The value for <code>name</code> that you've specified for <code>kind: Group</code> as
   *             a <code>subject</code> in a Kubernetes <code>RoleBinding</code> or
   *                 <code>ClusterRoleBinding</code> object. Amazon EKS doesn't confirm that the value for
   *                 <code>name</code> exists in any bindings on your cluster. You can specify one or
   *             more names.</p>
   *          <p>Kubernetes authorizes the <code>principalArn</code> of the access entry to access any
   *             cluster objects that you've specified in a Kubernetes <code>Role</code> or
   *                 <code>ClusterRole</code> object that is also specified in a binding's
   *                 <code>roleRef</code>. For more information about creating Kubernetes
   *                 <code>RoleBinding</code>, <code>ClusterRoleBinding</code>, <code>Role</code>, or
   *                 <code>ClusterRole</code> objects, see <a href="https://kubernetes.io/docs/reference/access-authn-authz/rbac/">Using RBAC
   *                 Authorization in the Kubernetes documentation</a>.</p>
   *          <p>If you want Amazon EKS to authorize the <code>principalArn</code> (instead of, or in
   *             addition to Kubernetes authorizing the <code>principalArn</code>), you can associate one or
   *             more access policies to the access entry using <code>AssociateAccessPolicy</code>. If
   *             you associate any access policies, the <code>principalARN</code> has all permissions
   *             assigned in the associated access policies and all permissions in any Kubernetes
   *                 <code>Role</code> or <code>ClusterRole</code> objects that the group names are bound
   *             to.</p>
   * @public
   */
  kubernetesGroups?: string[] | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>The username to authenticate to Kubernetes with. We recommend not specifying a username and
   *             letting Amazon EKS specify it for you. For more information about the value Amazon EKS specifies
   *             for you, or constraints before specifying your own username, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html#creating-access-entries">Creating
   *                 access entries</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  username?: string | undefined;
}

/**
 * @public
 */
export interface UpdateAccessEntryResponse {
  /**
   * <p>The ARN of the IAM principal for the <code>AccessEntry</code>.</p>
   * @public
   */
  accessEntry?: AccessEntry | undefined;
}

/**
 * @public
 */
export interface UpdateAddonRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the add-on. The name must match one of the names returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_ListAddons.html">
   *                <code>ListAddons</code>
   *             </a>.</p>
   * @public
   */
  addonName: string | undefined;

  /**
   * <p>The version of the add-on. The version must match one of the versions returned by <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_DescribeAddonVersions.html">
   *                <code>DescribeAddonVersions</code>
   *             </a>.</p>
   * @public
   */
  addonVersion?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of an existing IAM role to bind to the add-on's service account. The role must be assigned the IAM permissions required by the add-on. If you don't specify an existing IAM role, then the add-on uses the
   *      permissions assigned to the node IAM role. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/create-node-role.html">Amazon EKS node IAM role</a> in the <i>Amazon EKS User Guide</i>.</p>
   *          <note>
   *             <p>To specify an existing IAM role, you must have an IAM OpenID Connect (OIDC) provider created for
   *                 your cluster. For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/enable-iam-roles-for-service-accounts.html">Enabling
   *                     IAM roles for service accounts on your cluster</a> in the
   *                 <i>Amazon EKS User Guide</i>.</p>
   *          </note>
   * @public
   */
  serviceAccountRoleArn?: string | undefined;

  /**
   * <p>How to resolve field value conflicts for an Amazon EKS add-on if you've changed a value
   *             from the Amazon EKS default value. Conflicts are handled based on the option you
   *             choose:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>None</b> – Amazon EKS doesn't change the value.
   *                     The update might fail.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Overwrite</b> – Amazon EKS overwrites the
   *                     changed value back to the Amazon EKS default value.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Preserve</b> – Amazon EKS preserves the value.
   *                     If you choose this option, we recommend that you test any field and value
   *                     changes on a non-production cluster before updating the add-on on your
   *                     production cluster.</p>
   *             </li>
   *          </ul>
   * @public
   */
  resolveConflicts?: ResolveConflicts | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>The set of configuration values for the add-on that's created. The values that you
   *             provide are validated against the schema returned by
   *                 <code>DescribeAddonConfiguration</code>.</p>
   * @public
   */
  configurationValues?: string | undefined;

  /**
   * <p>An array of EKS Pod Identity associations to be updated. Each association
   *             maps a Kubernetes service account to an IAM role. If this value is left blank, no change.
   *             If an empty array is provided, existing associations owned by the add-on are
   *             deleted.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/add-ons-iam.html">Attach an IAM Role to an Amazon EKS add-on
   *                 using EKS Pod Identity</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  podIdentityAssociations?: AddonPodIdentityAssociations[] | undefined;
}

/**
 * @public
 */
export interface UpdateAddonResponse {
  /**
   * <p>An object representing an asynchronous update.</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * <p>Configuration updates for an ACK (Amazon Web Services Controllers for Kubernetes) capability. You only need to specify the fields that you want to update.</p>
 * @public
 */
export interface UpdateAckConfig {
  /**
   * <p>Specifies whether ACK controllers resolve resource references to resources in a different Kubernetes namespace. Set this value to <code>false</code> to require references to remain within the same namespace, or <code>true</code> to allow cross-namespace references. If you omit this field, the current value is unchanged.</p>
   * @public
   */
  enableCrossNamespace?: boolean | undefined;

  /**
   * <p>An updated list of ACK service names whose controllers are turned off for this capability. This list replaces the previous list instead of merging with it, so specify the complete set of services that you want turned off. If you omit this field, the previous list is unchanged. To turn all services back on, specify an empty list.</p>
   * @public
   */
  disabledServices?: string[] | undefined;
}

/**
 * <p>Updates to RBAC role mappings for an Argo CD capability. You can add, update, or remove role mappings in a single operation.</p>
 * @public
 */
export interface UpdateRoleMappings {
  /**
   * <p>A list of role mappings to add or update. If a mapping for the specified role already exists, it will be updated with the new identities. If it doesn't exist, a new mapping will be created.</p>
   * @public
   */
  addOrUpdateRoleMappings?: ArgoCdRoleMapping[] | undefined;

  /**
   * <p>A list of role mappings to remove from the RBAC configuration. Each mapping specifies an Argo CD role (<code>ADMIN</code>, <code>EDITOR</code>, or <code>VIEWER</code>) and the identities to remove from that role.</p>
   * @public
   */
  removeRoleMappings?: ArgoCdRoleMapping[] | undefined;
}

/**
 * <p>Configuration updates for an Argo CD capability. You only need to specify the fields you want to update.</p>
 * @public
 */
export interface UpdateArgoCdConfig {
  /**
   * <p>Updated RBAC role mappings for the Argo CD capability. You can add, update, or remove role mappings.</p>
   * @public
   */
  rbacRoleMappings?: UpdateRoleMappings | undefined;

  /**
   * <p>Updated network access configuration for the Argo CD capability's managed API server endpoint. You can add or remove VPC endpoint associations to control which VPCs have private access to the Argo CD server.</p>
   * @public
   */
  networkAccess?: ArgoCdNetworkAccessConfigRequest | undefined;
}

/**
 * <p>Configuration updates for a capability. The structure varies depending on the capability type.</p>
 * @public
 */
export interface UpdateCapabilityConfiguration {
  /**
   * <p>Configuration updates specific to Argo CD capabilities.</p>
   * @public
   */
  argoCd?: UpdateArgoCdConfig | undefined;

  /**
   * <p>Configuration updates specific to ACK (Amazon Web Services Controllers for Kubernetes) capabilities.</p>
   * @public
   */
  ack?: UpdateAckConfig | undefined;
}

/**
 * @public
 */
export interface UpdateCapabilityRequest {
  /**
   * <p>The name of the Amazon EKS cluster that contains the capability you want to update configuration for.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the capability to update configuration for.</p>
   * @public
   */
  capabilityName: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the IAM role that the capability uses to interact with Amazon Web Services services. If you specify a new role ARN, the capability will start using the new role for all subsequent operations.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>The updated configuration settings for the capability. You only need to specify the configuration parameters you want to change. For Argo CD capabilities, you can update RBAC role mappings and network access settings.</p>
   * @public
   */
  configuration?: UpdateCapabilityConfiguration | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. This token is valid for 24 hours after creation.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>The updated delete propagation policy for the capability. Currently, the only supported value is <code>RETAIN</code>.</p>
   * @public
   */
  deletePropagationPolicy?: CapabilityDeletePropagationPolicy | undefined;
}

/**
 * @public
 */
export interface UpdateCapabilityResponse {
  /**
   * <p>An object representing an asynchronous update.</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * <p>The access configuration information for the cluster.</p>
 * @public
 */
export interface UpdateAccessConfigRequest {
  /**
   * <p>The desired authentication mode for the cluster.</p>
   * @public
   */
  authenticationMode?: AuthenticationMode | undefined;
}

/**
 * @public
 */
export interface UpdateClusterConfigRequest {
  /**
   * <p>The name of the Amazon EKS cluster to update.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>An object representing the VPC configuration to use for the cluster update. You can
   *             use this parameter to update the control plane egress mode, the subnets used by the
   *             cluster, the security groups, and the endpoint access settings.</p>
   * @public
   */
  resourcesVpcConfig?: VpcConfigRequest | undefined;

  /**
   * <p>Enable or disable exporting the Kubernetes control plane logs for your cluster to CloudWatch Logs .
   *             By default, cluster control plane logs aren't exported to CloudWatch Logs . For more information,
   *             see <a href="https://docs.aws.amazon.com/eks/latest/userguide/control-plane-logs.html">Amazon EKS
   *                 cluster control plane logs</a> in the
   *             <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   *          <note>
   *             <p>CloudWatch Logs ingestion, archive storage, and data scanning rates apply to exported
   *                 control plane logs. For more information, see <a href="http://aws.amazon.com/cloudwatch/pricing/">CloudWatch Pricing</a>.</p>
   *          </note>
   * @public
   */
  logging?: Logging | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>The access configuration for the cluster.</p>
   * @public
   */
  accessConfig?: UpdateAccessConfigRequest | undefined;

  /**
   * <p>You can enable or disable extended support for clusters currently on standard support.
   *             You cannot disable extended support once it starts. You must enable extended support
   *             before your cluster exits standard support.</p>
   * @public
   */
  upgradePolicy?: UpgradePolicyRequest | undefined;

  /**
   * <p>Enable or disable ARC zonal shift for the cluster. If zonal shift is enabled, Amazon Web Services
   *             configures zonal autoshift for the cluster.</p>
   *          <p>Zonal shift is a feature of Amazon Application Recovery Controller (ARC). ARC zonal shift is designed to be a
   *             temporary measure that allows you to move traffic for a resource away from an impaired
   *             AZ until the zonal shift expires or you cancel it. You can extend the zonal shift if
   *             necessary.</p>
   *          <p>You can start a zonal shift for an EKS cluster, or you can allow Amazon Web Services to do it for
   *             you by enabling <i>zonal autoshift</i>. This shift updates the flow of
   *             east-to-west network traffic in your cluster to only consider network endpoints for Pods
   *             running on worker nodes in healthy AZs. Additionally, any ALB or NLB handling ingress
   *             traffic for applications in your EKS cluster will automatically route traffic to targets
   *             in the healthy AZs. For more information about zonal shift in EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/zone-shift.html">Learn about
   *                 Amazon Application Recovery Controller (ARC) Zonal Shift in Amazon EKS</a> in the
   *                 <i>
   *                <i>Amazon EKS User Guide</i>
   *             </i>.</p>
   * @public
   */
  zonalShiftConfig?: ZonalShiftConfigRequest | undefined;

  /**
   * <p>Update the configuration of the compute capability of your EKS Auto Mode cluster. For
   *             example, enable the capability.</p>
   * @public
   */
  computeConfig?: ComputeConfigRequest | undefined;

  /**
   * <p>The Kubernetes network configuration for the cluster.</p>
   * @public
   */
  kubernetesNetworkConfig?: KubernetesNetworkConfigRequest | undefined;

  /**
   * <p>Update the configuration of the block storage capability of your EKS Auto Mode
   *             cluster. For example, enable the capability.</p>
   * @public
   */
  storageConfig?: StorageConfigRequest | undefined;

  /**
   * <p>The configuration in the cluster for EKS Hybrid Nodes. You can add, change, or remove this
   *             configuration after the cluster is created.</p>
   * @public
   */
  remoteNetworkConfig?: RemoteNetworkConfigRequest | undefined;

  /**
   * <p>Specifies whether to enable or disable deletion protection for the cluster. When
   *             enabled (<code>true</code>), the cluster cannot be deleted until deletion protection is
   *             explicitly disabled. When disabled (<code>false</code>), the cluster can be deleted
   *             normally.</p>
   * @public
   */
  deletionProtection?: boolean | undefined;

  /**
   * <p>The control plane scaling tier configuration. For more information, see EKS Provisioned Control Plane in the Amazon EKS User Guide.</p>
   * @public
   */
  controlPlaneScalingConfig?: ControlPlaneScalingConfig | undefined;

  /**
   * <p>The Kubernetes API server configuration for the updated cluster.</p>
   * @public
   */
  kubeApiServerConfig?: KubeApiServerConfigRequest | undefined;

  /**
   * <p>The Kubernetes scheduler configuration for the updated cluster.</p>
   * @public
   */
  kubeSchedulerConfig?: KubeSchedulerConfigRequest | undefined;

  /**
   * <p>The Kubernetes controller manager configuration for the updated cluster.</p>
   * @public
   */
  kubeControllerManagerConfig?: KubeControllerManagerConfigRequest | undefined;
}

/**
 * @public
 */
export interface UpdateClusterConfigResponse {
  /**
   * <p>An object representing an asynchronous update.</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * <p>The rollback configuration for the cluster version rollback.</p>
 * @public
 */
export interface RollbackConfig {
  /**
   * <p>The length of time in minutes to wait before cancelling the update. Timeout is a
   *             minimum-bound property, meaning the timeout occurs no sooner than the time you specify,
   *             but can occur shortly thereafter. This value can be between 120 (2 hours) and 10080
   *             (7 days). Default: <code>720</code> (12 hours) if not specified.</p>
   * @public
   */
  timeoutMinutes?: number | undefined;
}

/**
 * @public
 */
export interface UpdateClusterVersionRequest {
  /**
   * <p>The name of the Amazon EKS cluster to update.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The desired Kubernetes version following a successful update.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>Set this value to <code>true</code> to override upgrade-blocking or rollback-blocking readiness checks when
   *             updating a cluster.</p>
   * @public
   */
  force?: boolean | undefined;

  /**
   * <p>The rollback configuration for the cluster version rollback.</p>
   * @public
   */
  rollbackConfig?: RollbackConfig | undefined;
}

/**
 * @public
 */
export interface UpdateClusterVersionResponse {
  /**
   * <p>The full description of the specified update</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * @public
 */
export interface UpdateEksAnywhereSubscriptionRequest {
  /**
   * <p>The ID of the subscription.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>A boolean indicating whether or not to automatically renew the subscription.</p>
   * @public
   */
  autoRenew: boolean | undefined;

  /**
   * <p>Unique, case-sensitive identifier to ensure the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateEksAnywhereSubscriptionResponse {
  /**
   * <p>The full description of the updated subscription.</p>
   * @public
   */
  subscription?: EksAnywhereSubscription | undefined;
}

/**
 * <p>An object representing a Kubernetes <code>label</code> change for a managed node
 *             group.</p>
 * @public
 */
export interface UpdateLabelsPayload {
  /**
   * <p>The Kubernetes <code>labels</code> to add or update.</p>
   * @public
   */
  addOrUpdateLabels?: Record<string, string> | undefined;

  /**
   * <p>The Kubernetes <code>labels</code> to remove.</p>
   * @public
   */
  removeLabels?: string[] | undefined;
}

/**
 * <p>An object representing the details of an update to a taints payload. For more
 *             information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on
 *                 managed node groups</a> in the <i>Amazon EKS User Guide</i>.</p>
 * @public
 */
export interface UpdateTaintsPayload {
  /**
   * <p>Kubernetes taints to be added or updated.</p>
   * @public
   */
  addOrUpdateTaints?: Taint[] | undefined;

  /**
   * <p>Kubernetes taints to remove.</p>
   * @public
   */
  removeTaints?: Taint[] | undefined;
}

/**
 * @public
 */
export interface UpdateNodegroupConfigRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the managed node group to update.</p>
   * @public
   */
  nodegroupName: string | undefined;

  /**
   * <p>The Kubernetes <code>labels</code> to apply to the nodes in the node group after the
   *             update.</p>
   * @public
   */
  labels?: UpdateLabelsPayload | undefined;

  /**
   * <p>The Kubernetes taints to be applied to the nodes in the node group after the update. For
   *             more information, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/node-taints-managed-node-groups.html">Node taints on
   *                 managed node groups</a>.</p>
   * @public
   */
  taints?: UpdateTaintsPayload | undefined;

  /**
   * <p>The scaling configuration details for the Auto Scaling group after the update.</p>
   * @public
   */
  scalingConfig?: NodegroupScalingConfig | undefined;

  /**
   * <p>The node group update configuration.</p>
   * @public
   */
  updateConfig?: NodegroupUpdateConfig | undefined;

  /**
   * <p>The node auto repair configuration for the node group.</p>
   * @public
   */
  nodeRepairConfig?: NodeRepairConfig | undefined;

  /**
   * <p>The warm pool configuration to apply to the node group. You can use this to add a warm pool to an existing node group or modify the settings of an existing warm pool.</p>
   * @public
   */
  warmPoolConfig?: WarmPoolConfig | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateNodegroupConfigResponse {
  /**
   * <p>An object representing an asynchronous update.</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * @public
 */
export interface UpdateNodegroupVersionRequest {
  /**
   * <p>The name of your cluster.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The name of the managed node group to update.</p>
   * @public
   */
  nodegroupName: string | undefined;

  /**
   * <p>The Kubernetes version to update to. If no version is specified, then the node group
   *             will be updated to match the cluster's current Kubernetes version, and the latest available
   *             AMI for that version will be used. You can also specify the Kubernetes version of the cluster
   *             to update the node group to the latest AMI version of the cluster's Kubernetes version.
   *             If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don't specify  <code>version</code>,
   *             or the node group  update will fail. For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>The AMI version of the Amazon EKS optimized AMI to use for the update. By default, the
   *             latest available AMI version for the node group's Kubernetes version is used. For information
   *             about Linux versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-linux-ami-versions.html">Amazon EKS optimized Amazon Linux AMI versions</a> in the
   *             <i>Amazon EKS User Guide</i>. Amazon EKS managed node groups support the November 2022 and later releases
   *             of the Windows AMIs. For information about Windows versions, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/eks-ami-versions-windows.html">Amazon EKS
   *                 optimized Windows AMI versions</a> in the <i>Amazon EKS User Guide</i>.</p>
   *          <p>If you specify <code>launchTemplate</code>, and your launch template uses a custom AMI, then don't specify
   *                 <code>releaseVersion</code>, or the node group  update will fail.
   *             For more information about using launch templates with Amazon EKS, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/launch-templates.html">Customizing managed nodes with launch templates</a> in the <i>Amazon EKS User Guide</i>.</p>
   * @public
   */
  releaseVersion?: string | undefined;

  /**
   * <p>An object representing a node group's launch template specification. You can only
   *             update a node group using a launch template if the node group was originally deployed
   *             with a launch template. When updating, you must specify the same launch template ID or
   *             name that was used to create the node group.</p>
   * @public
   */
  launchTemplate?: LaunchTemplateSpecification | undefined;

  /**
   * <p>Force the update if any <code>Pod</code> on the existing node group can't be drained
   *             due to a <code>Pod</code> disruption budget issue. If an update fails because all Pods
   *             can't be drained, you can force the update after it fails to terminate the old node
   *             whether or not any <code>Pod</code> is running on the node.</p>
   * @public
   */
  force?: boolean | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;
}

/**
 * @public
 */
export interface UpdateNodegroupVersionResponse {
  /**
   * <p>An object representing an asynchronous update.</p>
   * @public
   */
  update?: Update | undefined;
}

/**
 * @public
 */
export interface UpdatePodIdentityAssociationRequest {
  /**
   * <p>The name of the cluster that you want to update the association in.</p>
   * @public
   */
  clusterName: string | undefined;

  /**
   * <p>The ID of the association to be updated.</p>
   * @public
   */
  associationId: string | undefined;

  /**
   * <p>The new IAM role to change in the association.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure
   * the idempotency of the request.</p>
   * @public
   */
  clientRequestToken?: string | undefined;

  /**
   * <p>Disable the automatic sessions tags that are appended by EKS Pod Identity.</p>
   *          <p>EKS Pod Identity adds a pre-defined set of session tags when it assumes the role. You
   *             can use these tags to author a single role that can work across resources by allowing
   *             access to Amazon Web Services resources based on matching tags. By default, EKS Pod Identity attaches
   *             six tags, including tags for cluster name, namespace, and service account name. For the
   *             list of tags added by EKS Pod Identity, see <a href="https://docs.aws.amazon.com/eks/latest/userguide/pod-id-abac.html#pod-id-abac-tags">List of session tags
   *                 added by EKS Pod Identity</a> in the <i>Amazon EKS User Guide</i>.</p>
   *          <p>Amazon Web Services compresses inline session policies, managed policy ARNs, and session tags into a
   *             packed binary format that has a separate limit. If you receive a <code>PackedPolicyTooLarge</code> error
   *             indicating the packed binary format has exceeded the size limit, you can attempt to reduce
   *             the size by disabling the session tags added by EKS Pod Identity.</p>
   * @public
   */
  disableSessionTags?: boolean | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the target IAM role to associate with the service account. This
   *             role is assumed by using the EKS Pod Identity association role, then the credentials for this
   *             role are injected into the Pod.</p>
   *          <p>When you run applications on Amazon EKS, your application might need to access Amazon Web Services
   *             resources from a different role that exists in the same or different Amazon Web Services account. For
   *             example, your application running in “Account A” might need to access resources, such as
   *             buckets in “Account B” or within “Account A” itself. You can create a association to
   *             access Amazon Web Services resources in “Account B” by creating two IAM roles: a role in “Account A”
   *             and a role in “Account B” (which can be the same or different account), each with the
   *             necessary trust and permission policies. After you provide these roles in the <i>IAM role</i>
   *             and <i>Target IAM role</i> fields, EKS will perform role chaining to ensure your application
   *             gets the required permissions. This means Role A will assume Role B, allowing your Pods
   *             to securely access resources like S3 buckets in the target account.</p>
   * @public
   */
  targetRoleArn?: string | undefined;

  /**
   * <p>An optional IAM policy in JSON format (as an escaped string) that applies additional
   *             restrictions to this pod identity association beyond the IAM policies attached to the
   *             IAM role. This policy is applied as the intersection of the role's policies and this
   *             policy, allowing you to reduce the permissions that applications in the pods can use.
   *             Use this policy to enforce least privilege access while still leveraging a shared IAM
   *             role across multiple applications.</p>
   *          <p>
   *             <b>Important considerations</b>
   *          </p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>Session tags:</b> When using this policy,
   *                     <code>disableSessionTags</code> must be set to <code>true</code>.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Target role permissions:</b> If you specify both
   *                     a <code>TargetRoleArn</code> and a policy, the policy restrictions apply only to
   *                     the target role's permissions, not to the initial role used for assuming the
   *                     target role.</p>
   *             </li>
   *          </ul>
   * @public
   */
  policy?: string | undefined;

  /**
   * <p>The workload identity configuration to change on the association. Omit a member to keep its
   *             current value. To change the template or provider, provide both ARNs, even if only one
   *             changes. Changing the ARNs doesn't change <code>enabled</code>.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <b>Enable:</b> Set <code>enabled</code> to
   *                         <code>true</code>. Provide <code>templateArn</code> and
   *                         <code>providerArn</code> unless the association already has them. The trust
   *                     policy of the IAM role must allow <code>sts:SetContext</code>. Workload
   *                     identity applies only to Pods that are created after it's enabled. Recreate
   *                     existing Pods to have them receive the identity.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Disable:</b> Set <code>enabled</code> to
   *                         <code>false</code>. The association keeps its ARNs, so you can enable workload
   *                     identity again without providing them.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <b>Clear the ARNs:</b> Set <code>templateArn</code>
   *                     and <code>providerArn</code> to an empty string. You can do this only while
   *                     workload identity is disabled, or in the same request that disables it.</p>
   *             </li>
   *          </ul>
   *          <p>You can't use <code>targetRoleArn</code> while workload identity is enabled. To switch
   *             to workload identity, set <code>enabled</code> to <code>true</code> and clear
   *                 <code>targetRoleArn</code> in the same request. To switch back, set
   *                 <code>enabled</code> to <code>false</code> and set <code>targetRoleArn</code> in the
   *             same request.</p>
   *          <p>Changes to workload identity can take several hours to take effect. Workloads that are
   *             already running might continue to receive new workload identities until their current
   *             session expires, and identities that were already issued remain valid until they
   *             expire.</p>
   * @public
   */
  workloadIdentityConfig?: WorkloadIdentityConfigRequest | undefined;
}

/**
 * @public
 */
export interface UpdatePodIdentityAssociationResponse {
  /**
   * <p>The full description of the association that was updated.</p>
   * @public
   */
  association?: PodIdentityAssociation | undefined;
}
