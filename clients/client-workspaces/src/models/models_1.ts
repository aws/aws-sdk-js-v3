// smithy-typescript generated code
import type {
  AgenticConnectorTargetActivationStatus,
  DataReplication,
  DedicatedTenancySupportEnum,
  DeletableCertificateBasedAuthProperty,
  DeletableIamProperty,
  DeletableSamlProperty,
  EndpointEncryptionMode,
  PoolsRunningMode,
  ResourceOwnerType,
  TargetWorkspaceState,
  Tenancy,
  UserIdentityType,
  WorkspaceDirectoryState,
  WorkspaceOSUserMode,
  WorkspaceType,
} from "./enums";
import type {
  AccountLink,
  ActiveDirectoryConfig,
  AgenticAccountSetup,
  AgenticConnector,
  ApplicationSettingsRequest,
  Capacity,
  CertificateBasedAuthProperties,
  ClientProperties,
  ConnectionAliasPermission,
  FailedWorkspaceChangeRequest,
  IpRuleItem,
  MicrosoftEntraConfig,
  ModelSummary,
  SamlProperties,
  SelfservicePermissions,
  StreamingProperties,
  Tag,
  TimeoutSettings,
  WorkspaceAccessProperties,
  WorkspaceProperties,
  WorkspacesPool,
} from "./models_0";

/**
 * @public
 */
export interface ListSupportedModelsResult {
  /**
   * The model summaries.
   *
   * @public
   */
  ModelSummaries: ModelSummary[] | undefined;

  /**
   * The token to use to retrieve the next page of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkspaceEnforcedPoliciesRequest {
  /**
   * If you specify this field, the operation returns only policies with this owner: `SELF` or `AMAZON`. Omit it to return both.
   *
   * @public
   */
  Owner?: ResourceOwnerType | undefined;

  /**
   * The maximum number of items to return. Valid range: 1–100.
   *
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * If you received a `NextToken` from a previous call that was paginated, provide this token to receive the next set of results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * Summary information about a WorkSpace-enforced policy in a list.
 *
 * @public
 */
export interface WorkspaceEnforcedPolicyListSummary {
  /**
   * The identifier of the WorkSpace-enforced policy.
   *
   * @public
   */
  Id: string | undefined;

  /**
   * The name of the WorkSpace-enforced policy.
   *
   * @public
   */
  Name: string | undefined;

  /**
   * The owner of the WorkSpace-enforced policy:
   *
   * - `SELF` – Your account owns the policy.
   * - `AMAZON` – Amazon owns the policy. You can use it, but you can't change or delete it.
   *
   * @public
   */
  Owner: ResourceOwnerType | undefined;
}

/**
 * @public
 */
export interface ListWorkspaceEnforcedPoliciesResult {
  /**
   * The policy summaries.
   *
   * @public
   */
  PolicySummaries: WorkspaceEnforcedPolicyListSummary[] | undefined;

  /**
   * The token to use to retrieve the next page of results, or null if there are no more results.
   *
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface MigrateWorkspaceRequest {
  /**
   * The identifier of the WorkSpace to migrate from.
   *
   * @public
   */
  SourceWorkspaceId: string | undefined;

  /**
   * The identifier of the target bundle type to migrate the WorkSpace to.
   *
   * @public
   */
  BundleId: string | undefined;
}

/**
 * @public
 */
export interface MigrateWorkspaceResult {
  /**
   * The original identifier of the WorkSpace that is being migrated.
   *
   * @public
   */
  SourceWorkspaceId?: string | undefined;

  /**
   * The new identifier of the WorkSpace that is being migrated. If the migration does not succeed, the target WorkSpace ID will not be
   * used, and the WorkSpace will still have the original WorkSpace ID.
   *
   * @public
   */
  TargetWorkspaceId?: string | undefined;
}

/**
 * @public
 */
export interface ModifyAccountRequest {
  /**
   * The status of BYOL.
   *
   * @public
   */
  DedicatedTenancySupport?: DedicatedTenancySupportEnum | undefined;

  /**
   * The IP address range, specified as an IPv4 CIDR block, for the management network interface. Specify an IP address range that is
   * compatible with your network and in CIDR notation (that is, specify the range as an IPv4 CIDR block). The CIDR block size must be /16
   * (for example, 203.0.113.25/16). It must also be specified as available by the `ListAvailableManagementCidrRanges` operation.
   *
   * @public
   */
  DedicatedTenancyManagementCidrRange?: string | undefined;
}

/**
 * @public
 */
export interface ModifyAccountResult {
  /**
   * The text message to describe the status of BYOL modification.
   *
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface ModifyCertificateBasedAuthPropertiesRequest {
  /**
   * The resource identifiers, in the form of directory IDs.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The properties of the certificate-based authentication.
   *
   * @public
   */
  CertificateBasedAuthProperties?: CertificateBasedAuthProperties | undefined;

  /**
   * The properties of the certificate-based authentication you want to delete.
   *
   * @public
   */
  PropertiesToDelete?: DeletableCertificateBasedAuthProperty[] | undefined;
}

/**
 * @public
 */
export interface ModifyCertificateBasedAuthPropertiesResult {}

/**
 * @public
 */
export interface ModifyClientPropertiesRequest {
  /**
   * The resource identifiers, in the form of directory IDs.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * Information about the Amazon WorkSpaces client.
   *
   * @public
   */
  ClientProperties: ClientProperties | undefined;
}

/**
 * @public
 */
export interface ModifyClientPropertiesResult {}

/**
 * @public
 */
export interface ModifyEndpointEncryptionModeRequest {
  /**
   * The identifier of the directory.
   *
   * @public
   */
  DirectoryId: string | undefined;

  /**
   * The encryption mode used for endpoint connections when streaming to WorkSpaces Personal or WorkSpace Pools.
   *
   * @public
   */
  EndpointEncryptionMode: EndpointEncryptionMode | undefined;
}

/**
 * @public
 */
export interface ModifyEndpointEncryptionModeResponse {}

/**
 * @public
 */
export interface ModifySamlPropertiesRequest {
  /**
   * The directory identifier for which you want to configure SAML properties.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The properties for configuring SAML 2.0 authentication.
   *
   * @public
   */
  SamlProperties?: SamlProperties | undefined;

  /**
   * The SAML properties to delete as part of your request.
   *
   * Specify one of the following options:
   *
   * - `SAML_PROPERTIES_USER_ACCESS_URL` to delete the user access URL.
   * - `SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME` to delete the relay state parameter name.
   *
   * @public
   */
  PropertiesToDelete?: DeletableSamlProperty[] | undefined;
}

/**
 * @public
 */
export interface ModifySamlPropertiesResult {}

/**
 * @public
 */
export interface ModifySelfservicePermissionsRequest {
  /**
   * The identifier of the directory.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The permissions to enable or disable self-service capabilities.
   *
   * @public
   */
  SelfservicePermissions: SelfservicePermissions | undefined;
}

/**
 * @public
 */
export interface ModifySelfservicePermissionsResult {}

/**
 * @public
 */
export interface ModifyStreamingPropertiesRequest {
  /**
   * The identifier of the resource.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The streaming properties to configure.
   *
   * @public
   */
  StreamingProperties?: StreamingProperties | undefined;
}

/**
 * @public
 */
export interface ModifyStreamingPropertiesResult {}

/**
 * @public
 */
export interface ModifyWorkspaceAccessPropertiesRequest {
  /**
   * The identifier of the directory.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The device types and operating systems to enable or disable for access.
   *
   * @public
   */
  WorkspaceAccessProperties: WorkspaceAccessProperties | undefined;
}

/**
 * @public
 */
export interface ModifyWorkspaceAccessPropertiesResult {}

/**
 * Describes the default properties that are used for creating WorkSpaces. For more information, see [Update Directory Details for Your
 * WorkSpaces](https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html).
 *
 * @public
 */
export interface WorkspaceCreationProperties {
  /**
   * Indicates whether internet access is enabled for your WorkSpaces.
   *
   * @public
   */
  EnableInternetAccess?: boolean | undefined;

  /**
   * The default organizational unit (OU) for your WorkSpaces directories. This string must be the full Lightweight Directory Access
   * Protocol (LDAP) distinguished name for the target domain and OU. It must be in the form `"OU=value,DC=value,DC=value"`, where *value*
   * is any string of characters, and the number of domain components (DCs) is two or more. For example,
   * `OU=WorkSpaces_machines,DC=machines,DC=example,DC=com`.
   *
   * > **Important:**
   * >
   * > - To avoid errors, certain characters in the distinguished name must be escaped. For more information, see [Distinguished
   * >   Names](https://docs.microsoft.com/previous-versions/windows/desktop/ldap/distinguished-names) in the Microsoft documentation.
   * > - The API doesn't validate whether the OU exists.
   *
   * @public
   */
  DefaultOu?: string | undefined;

  /**
   * The identifier of your custom security group.
   *
   * @public
   */
  CustomSecurityGroupId?: string | undefined;

  /**
   * Indicates whether users are local administrators of their WorkSpaces.
   *
   * @public
   */
  UserEnabledAsLocalAdministrator?: boolean | undefined;

  /**
   * Indicates whether maintenance mode is enabled for your WorkSpaces. For more information, see [WorkSpace
   * Maintenance](https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html).
   *
   * @public
   */
  EnableMaintenanceMode?: boolean | undefined;

  /**
   * Indicates the IAM role ARN of the instance.
   *
   * @public
   */
  InstanceIamRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface ModifyWorkspaceCreationPropertiesRequest {
  /**
   * The identifier of the directory.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The default properties for creating WorkSpaces.
   *
   * @public
   */
  WorkspaceCreationProperties: WorkspaceCreationProperties | undefined;
}

/**
 * @public
 */
export interface ModifyWorkspaceCreationPropertiesResult {}

/**
 * @public
 */
export interface ModifyWorkspaceIamPropertiesRequest {
  /**
   * The identifier of the WorkSpace or of the WorkSpace directory.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The ARN of the IAM role to associate. Omit this member when you are removing the role with `PropertiesToDelete`.
   *
   * @public
   */
  WorkspaceIamRoleArn?: string | undefined;

  /**
   * The IAM properties to remove.
   *
   * @public
   */
  PropertiesToDelete?: DeletableIamProperty[] | undefined;
}

/**
 * @public
 */
export interface ModifyWorkspaceIamPropertiesResult {}

/**
 * @public
 */
export interface ModifyWorkspacePropertiesRequest {
  /**
   * The identifier of the WorkSpace.
   *
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * The properties of the WorkSpace.
   *
   * @public
   */
  WorkspaceProperties?: WorkspaceProperties | undefined;

  /**
   * Indicates the data replication status.
   *
   * @public
   */
  DataReplication?: DataReplication | undefined;
}

/**
 * @public
 */
export interface ModifyWorkspacePropertiesResult {}

/**
 * @public
 */
export interface ModifyWorkspaceStateRequest {
  /**
   * The identifier of the WorkSpace.
   *
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * The WorkSpace state.
   *
   * @public
   */
  WorkspaceState: TargetWorkspaceState | undefined;
}

/**
 * @public
 */
export interface ModifyWorkspaceStateResult {}

/**
 * Describes the information used to reboot a WorkSpace.
 *
 * @public
 */
export interface RebootRequest {
  /**
   * The identifier of the WorkSpace.
   *
   * @public
   */
  WorkspaceId: string | undefined;
}

/**
 * @public
 */
export interface RebootWorkspacesRequest {
  /**
   * The WorkSpaces to reboot. You can specify up to 25 WorkSpaces.
   *
   * @public
   */
  RebootWorkspaceRequests: RebootRequest[] | undefined;
}

/**
 * @public
 */
export interface RebootWorkspacesResult {
  /**
   * Information about the WorkSpaces that could not be rebooted.
   *
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * Describes the information used to rebuild a WorkSpace.
 *
 * @public
 */
export interface RebuildRequest {
  /**
   * The identifier of the WorkSpace.
   *
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * The time of the snapshot to rebuild the WorkSpace from. Use a `SnapshotTime` value from `RebuildSnapshots` in the
   * `DescribeWorkspaceSnapshots` response. If you don't specify a time, WorkSpaces rebuilds the WorkSpace from its most recent snapshot.
   *
   * @public
   */
  SelectedSnapshotTimestamp?: Date | undefined;
}

/**
 * @public
 */
export interface RebuildWorkspacesRequest {
  /**
   * The WorkSpace to rebuild. You can specify a single WorkSpace.
   *
   * @public
   */
  RebuildWorkspaceRequests: RebuildRequest[] | undefined;
}

/**
 * @public
 */
export interface RebuildWorkspacesResult {
  /**
   * Information about the WorkSpace that could not be rebuilt.
   *
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * @public
 */
export interface RegisterWorkspaceDirectoryRequest {
  /**
   * The identifier of the directory. You cannot register a directory if it does not have a status of Active. If the directory does not have
   * a status of Active, you will receive an InvalidResourceStateException error. If you have already registered the maximum number of
   * directories that you can register with Amazon WorkSpaces, you will receive a ResourceLimitExceededException error. Deregister
   * directories that you are not using for WorkSpaces, and try again.
   *
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * The identifiers of the subnets for your virtual private cloud (VPC). Make sure that the subnets are in supported Availability Zones.
   * The subnets must also be in separate Availability Zones. If these conditions are not met, you will receive an
   * OperationNotSupportedException error.
   *
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * Indicates whether self-service capabilities are enabled or disabled.
   *
   * @public
   */
  EnableSelfService?: boolean | undefined;

  /**
   * Indicates whether your WorkSpace directory is dedicated or shared. To use Bring Your Own License (BYOL) images, this value must be set
   * to `DEDICATED` and your Amazon Web Services account must be enabled for BYOL. If your account has not been enabled for BYOL, you will
   * receive an InvalidParameterValuesException error. For more information about BYOL images, see [Bring Your Own Windows Desktop
   * Images](https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html).
   *
   * @public
   */
  Tenancy?: Tenancy | undefined;

  /**
   * The tags associated with the directory.
   *
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * The name of the directory to register.
   *
   * @public
   */
  WorkspaceDirectoryName?: string | undefined;

  /**
   * Description of the directory to register.
   *
   * @public
   */
  WorkspaceDirectoryDescription?: string | undefined;

  /**
   * The type of identity management the user is using.
   *
   * @public
   */
  UserIdentityType?: UserIdentityType | undefined;

  /**
   * Indicates how users are set up on the WorkSpace operating system. To use local users with an AWS IAM Identity Center directory, specify
   * `LOCAL_USER`.
   *
   * @public
   */
  WorkspaceOsUserMode?: WorkspaceOSUserMode | undefined;

  /**
   * The Amazon Resource Name (ARN) of the identity center instance.
   *
   * @public
   */
  IdcInstanceArn?: string | undefined;

  /**
   * The details about Microsoft Entra config.
   *
   * @public
   */
  MicrosoftEntraConfig?: MicrosoftEntraConfig | undefined;

  /**
   * Indicates whether the directory's WorkSpace type is personal or pools.
   *
   * @public
   */
  WorkspaceType?: WorkspaceType | undefined;

  /**
   * The active directory config of the directory.
   *
   * @public
   */
  ActiveDirectoryConfig?: ActiveDirectoryConfig | undefined;
}

/**
 * @public
 */
export interface RegisterWorkspaceDirectoryResult {
  /**
   * The identifier of the directory.
   *
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * The registration status of the WorkSpace directory.
   *
   * @public
   */
  State?: WorkspaceDirectoryState | undefined;
}

/**
 * @public
 */
export interface RejectAccountLinkInvitationRequest {
  /**
   * The identifier of the account link
   *
   * @public
   */
  LinkId: string | undefined;

  /**
   * The client token of the account link invitation to reject.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface RejectAccountLinkInvitationResult {
  /**
   * Information about the account link.
   *
   * @public
   */
  AccountLink?: AccountLink | undefined;
}

/**
 * @public
 */
export interface RestoreWorkspaceRequest {
  /**
   * The identifier of the WorkSpace.
   *
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * The time of the snapshot to restore the WorkSpace from. Use a `SnapshotTime` value from `RestoreSnapshots` in the
   * `DescribeWorkspaceSnapshots` response. If you don't specify a time, WorkSpaces restores the WorkSpace to its last known healthy state.
   *
   * @public
   */
  SelectedSnapshotTimestamp?: Date | undefined;
}

/**
 * @public
 */
export interface RestoreWorkspaceResult {}

/**
 * @public
 */
export interface RevokeIpRulesRequest {
  /**
   * The identifier of the group.
   *
   * @public
   */
  GroupId: string | undefined;

  /**
   * The rules to remove from the group.
   *
   * @public
   */
  UserRules: string[] | undefined;
}

/**
 * @public
 */
export interface RevokeIpRulesResult {}

/**
 * @public
 */
export interface StartAgenticAccountSetupRequest {
  /**
   * A unique, case-sensitive identifier that you provide to make the request idempotent. A new token starts setup only when the status is
   * `NOT_SET_UP` or `SETUP_FAILED`; otherwise the current setup is returned.
   *
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartAgenticAccountSetupResult {
  /**
   * The agentic account setup.
   *
   * @public
   */
  AgenticAccountSetup: AgenticAccountSetup | undefined;
}

/**
 * Information used to start a WorkSpace.
 *
 * @public
 */
export interface StartRequest {
  /**
   * The identifier of the WorkSpace.
   *
   * @public
   */
  WorkspaceId?: string | undefined;
}

/**
 * @public
 */
export interface StartWorkspacesRequest {
  /**
   * The WorkSpaces to start. You can specify up to 25 WorkSpaces.
   *
   * @public
   */
  StartWorkspaceRequests: StartRequest[] | undefined;
}

/**
 * @public
 */
export interface StartWorkspacesResult {
  /**
   * Information about the WorkSpaces that could not be started.
   *
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * @public
 */
export interface StartWorkspacesPoolRequest {
  /**
   * The identifier of the pool.
   *
   * @public
   */
  PoolId: string | undefined;
}

/**
 * @public
 */
export interface StartWorkspacesPoolResult {}

/**
 * Describes the information used to stop a WorkSpace.
 *
 * @public
 */
export interface StopRequest {
  /**
   * The identifier of the WorkSpace.
   *
   * @public
   */
  WorkspaceId?: string | undefined;
}

/**
 * @public
 */
export interface StopWorkspacesRequest {
  /**
   * The WorkSpaces to stop. You can specify up to 25 WorkSpaces.
   *
   * @public
   */
  StopWorkspaceRequests: StopRequest[] | undefined;
}

/**
 * @public
 */
export interface StopWorkspacesResult {
  /**
   * Information about the WorkSpaces that could not be stopped.
   *
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * @public
 */
export interface StopWorkspacesPoolRequest {
  /**
   * The identifier of the pool.
   *
   * @public
   */
  PoolId: string | undefined;
}

/**
 * @public
 */
export interface StopWorkspacesPoolResult {}

/**
 * Describes the information used to terminate a WorkSpace.
 *
 * @public
 */
export interface TerminateRequest {
  /**
   * The identifier of the WorkSpace.
   *
   * @public
   */
  WorkspaceId: string | undefined;
}

/**
 * @public
 */
export interface TerminateWorkspacesRequest {
  /**
   * The WorkSpaces to terminate. You can specify up to 25 WorkSpaces.
   *
   * @public
   */
  TerminateWorkspaceRequests: TerminateRequest[] | undefined;
}

/**
 * @public
 */
export interface TerminateWorkspacesResult {
  /**
   * Information about the WorkSpaces that could not be terminated.
   *
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * @public
 */
export interface TerminateWorkspacesPoolRequest {
  /**
   * The identifier of the pool.
   *
   * @public
   */
  PoolId: string | undefined;
}

/**
 * @public
 */
export interface TerminateWorkspacesPoolResult {}

/**
 * @public
 */
export interface TerminateWorkspacesPoolSessionRequest {
  /**
   * The identifier of the pool session.
   *
   * @public
   */
  SessionId: string | undefined;
}

/**
 * @public
 */
export interface TerminateWorkspacesPoolSessionResult {}

/**
 * @public
 */
export interface UpdateAgenticConnectorActivationStatusRequest {
  /**
   * The identifier of the connector.
   *
   * @public
   */
  AgenticConnectorId: string | undefined;

  /**
   * The activation status to set:
   *
   * - `ACTIVATED` – You activated the connector.
   * - `DEACTIVATED` – You deactivated the connector.
   *
   * @public
   */
  ActivationStatus: AgenticConnectorTargetActivationStatus | undefined;
}

/**
 * @public
 */
export interface UpdateAgenticConnectorActivationStatusResult {
  /**
   * The agentic connector.
   *
   * @public
   */
  AgenticConnector: AgenticConnector | undefined;
}

/**
 * @public
 */
export interface UpdateConnectClientAddInRequest {
  /**
   * The identifier of the client add-in to update.
   *
   * @public
   */
  AddInId: string | undefined;

  /**
   * The directory identifier for which the client add-in is configured.
   *
   * @public
   */
  ResourceId: string | undefined;

  /**
   * The name of the client add-in.
   *
   * @public
   */
  Name?: string | undefined;

  /**
   * The endpoint URL of the Connect Customer client add-in.
   *
   * @public
   */
  URL?: string | undefined;
}

/**
 * @public
 */
export interface UpdateConnectClientAddInResult {}

/**
 * @public
 */
export interface UpdateConnectionAliasPermissionRequest {
  /**
   * The identifier of the connection alias that you want to update permissions for.
   *
   * @public
   */
  AliasId: string | undefined;

  /**
   * Indicates whether to share or unshare the connection alias with the specified Amazon Web Services account.
   *
   * @public
   */
  ConnectionAliasPermission: ConnectionAliasPermission | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionAliasPermissionResult {}

/**
 * @public
 */
export interface UpdateRulesOfIpGroupRequest {
  /**
   * The identifier of the group.
   *
   * @public
   */
  GroupId: string | undefined;

  /**
   * One or more rules.
   *
   * @public
   */
  UserRules: IpRuleItem[] | undefined;
}

/**
 * @public
 */
export interface UpdateRulesOfIpGroupResult {}

/**
 * @public
 */
export interface UpdateWorkspaceBundleRequest {
  /**
   * The identifier of the bundle.
   *
   * @public
   */
  BundleId?: string | undefined;

  /**
   * The identifier of the image.
   *
   * @public
   */
  ImageId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateWorkspaceBundleResult {}

/**
 * @public
 */
export interface UpdateWorkspaceImagePermissionRequest {
  /**
   * The identifier of the image.
   *
   * @public
   */
  ImageId: string | undefined;

  /**
   * The permission to copy the image. This permission can be revoked only after an image has been shared.
   *
   * @public
   */
  AllowCopyImage: boolean | undefined;

  /**
   * The identifier of the Amazon Web Services account to share or unshare the image with.
   *
   * > **Important:** Before sharing the image, confirm that you are sharing to the correct Amazon Web Services account ID.
   *
   * @public
   */
  SharedAccountId: string | undefined;
}

/**
 * @public
 */
export interface UpdateWorkspaceImagePermissionResult {}

/**
 * @public
 */
export interface UpdateWorkspacesPoolRequest {
  /**
   * The identifier of the specified pool to update.
   *
   * @public
   */
  PoolId: string | undefined;

  /**
   * Describes the specified pool to update.
   *
   * @public
   */
  Description?: string | undefined;

  /**
   * The identifier of the bundle.
   *
   * @public
   */
  BundleId?: string | undefined;

  /**
   * The identifier of the directory.
   *
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * The desired capacity for the pool.
   *
   * @public
   */
  Capacity?: Capacity | undefined;

  /**
   * The persistent application settings for users in the pool.
   *
   * @public
   */
  ApplicationSettings?: ApplicationSettingsRequest | undefined;

  /**
   * Indicates the timeout settings of the specified pool.
   *
   * @public
   */
  TimeoutSettings?: TimeoutSettings | undefined;

  /**
   * The desired running mode for the pool. The running mode can only be updated when the pool is in a stopped state.
   *
   * @public
   */
  RunningMode?: PoolsRunningMode | undefined;
}

/**
 * @public
 */
export interface UpdateWorkspacesPoolResult {
  /**
   * Describes the specified pool.
   *
   * @public
   */
  WorkspacesPool?: WorkspacesPool | undefined;
}
