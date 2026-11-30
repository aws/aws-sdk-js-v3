// smithy-typescript generated code
import type {
  AgenticConnectorTargetActivationStatus,
  DataReplication,
  DedicatedTenancySupportEnum,
  DeletableCertificateBasedAuthProperty,
  DeletableSamlProperty,
  EndpointEncryptionMode,
  PoolsRunningMode,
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
export interface ModifyAccountRequest {
  /**
   * <p>The status of BYOL.</p>
   * @public
   */
  DedicatedTenancySupport?: DedicatedTenancySupportEnum | undefined;

  /**
   * <p>The IP address range, specified as an IPv4 CIDR block, for the management network
   *          interface. Specify an IP address range that is compatible with your network and in CIDR
   *          notation (that is, specify the range as an IPv4 CIDR block). The CIDR block size must be
   *          /16 (for example, 203.0.113.25/16). It must also be specified as available by the
   *             <code>ListAvailableManagementCidrRanges</code> operation.</p>
   * @public
   */
  DedicatedTenancyManagementCidrRange?: string | undefined;
}

/**
 * @public
 */
export interface ModifyAccountResult {
  /**
   * <p>The text message to describe the status of BYOL modification.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface ModifyCertificateBasedAuthPropertiesRequest {
  /**
   * <p>The resource identifiers, in the form of directory IDs.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The properties of the certificate-based authentication.</p>
   * @public
   */
  CertificateBasedAuthProperties?: CertificateBasedAuthProperties | undefined;

  /**
   * <p>The properties of the certificate-based authentication you want to delete.</p>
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
   * <p>The resource identifiers, in the form of directory IDs.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>Information about the Amazon WorkSpaces client.</p>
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
   * <p> The identifier of the directory.</p>
   * @public
   */
  DirectoryId: string | undefined;

  /**
   * <p>The encryption mode used for endpoint connections when streaming to WorkSpaces Personal
   *          or WorkSpace Pools.</p>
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
   * <p>The directory identifier for which you want to configure SAML properties.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The properties for configuring SAML 2.0 authentication.</p>
   * @public
   */
  SamlProperties?: SamlProperties | undefined;

  /**
   * <p>The SAML properties to delete as part of your request.</p>
   *          <p>Specify one of the following options:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>SAML_PROPERTIES_USER_ACCESS_URL</code> to delete the user access URL.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SAML_PROPERTIES_RELAY_STATE_PARAMETER_NAME</code> to delete the
   *                relay state parameter name.</p>
   *             </li>
   *          </ul>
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
   * <p>The identifier of the directory.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The permissions to enable or disable self-service capabilities.</p>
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
   * <p>The identifier of the resource.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The streaming properties to configure.</p>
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
   * <p>The identifier of the directory.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The device types and operating systems to enable or disable for access.</p>
   * @public
   */
  WorkspaceAccessProperties: WorkspaceAccessProperties | undefined;
}

/**
 * @public
 */
export interface ModifyWorkspaceAccessPropertiesResult {}

/**
 * <p>Describes the default properties that are used for creating WorkSpaces. For more
 *          information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory
 *             Details for Your WorkSpaces</a>. </p>
 * @public
 */
export interface WorkspaceCreationProperties {
  /**
   * <p>Indicates whether internet access is enabled for your WorkSpaces.</p>
   * @public
   */
  EnableInternetAccess?: boolean | undefined;

  /**
   * <p>The default organizational unit (OU) for your WorkSpaces directories. This string must
   *          be the full Lightweight Directory Access Protocol (LDAP) distinguished name for the target
   *          domain and OU. It must be in the form
   *                <code>"OU=<i>value</i>,DC=<i>value</i>,DC=<i>value</i>"</code>,
   *          where <i>value</i> is any string of characters, and the number of domain
   *          components (DCs) is two or more. For example,
   *             <code>OU=WorkSpaces_machines,DC=machines,DC=example,DC=com</code>. </p>
   *          <important>
   *             <ul>
   *                <li>
   *                   <p>To avoid errors, certain characters in the distinguished name must be escaped.
   *                   For more information, see <a href="https://docs.microsoft.com/previous-versions/windows/desktop/ldap/distinguished-names"> Distinguished Names</a> in the Microsoft documentation.</p>
   *                </li>
   *                <li>
   *                   <p>The API doesn't validate whether the OU exists.</p>
   *                </li>
   *             </ul>
   *          </important>
   * @public
   */
  DefaultOu?: string | undefined;

  /**
   * <p>The identifier of your custom security group.</p>
   * @public
   */
  CustomSecurityGroupId?: string | undefined;

  /**
   * <p>Indicates whether users are local administrators of their WorkSpaces.</p>
   * @public
   */
  UserEnabledAsLocalAdministrator?: boolean | undefined;

  /**
   * <p>Indicates whether maintenance mode is enabled for your WorkSpaces. For more information,
   *          see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace
   *             Maintenance</a>. </p>
   * @public
   */
  EnableMaintenanceMode?: boolean | undefined;

  /**
   * <p>Indicates the IAM role ARN of the instance.</p>
   * @public
   */
  InstanceIamRoleArn?: string | undefined;
}

/**
 * @public
 */
export interface ModifyWorkspaceCreationPropertiesRequest {
  /**
   * <p>The identifier of the directory.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The default properties for creating WorkSpaces.</p>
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
export interface ModifyWorkspacePropertiesRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The properties of the WorkSpace.</p>
   * @public
   */
  WorkspaceProperties?: WorkspaceProperties | undefined;

  /**
   * <p>Indicates the data replication status.</p>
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
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The WorkSpace state.</p>
   * @public
   */
  WorkspaceState: TargetWorkspaceState | undefined;
}

/**
 * @public
 */
export interface ModifyWorkspaceStateResult {}

/**
 * <p>Describes the information used to reboot a WorkSpace.</p>
 * @public
 */
export interface RebootRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;
}

/**
 * @public
 */
export interface RebootWorkspacesRequest {
  /**
   * <p>The WorkSpaces to reboot. You can specify up to 25 WorkSpaces.</p>
   * @public
   */
  RebootWorkspaceRequests: RebootRequest[] | undefined;
}

/**
 * @public
 */
export interface RebootWorkspacesResult {
  /**
   * <p>Information about the WorkSpaces that could not be rebooted.</p>
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * <p>Describes the information used to rebuild a WorkSpace.</p>
 * @public
 */
export interface RebuildRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;
}

/**
 * @public
 */
export interface RebuildWorkspacesRequest {
  /**
   * <p>The WorkSpace to rebuild. You can specify a single WorkSpace.</p>
   * @public
   */
  RebuildWorkspaceRequests: RebuildRequest[] | undefined;
}

/**
 * @public
 */
export interface RebuildWorkspacesResult {
  /**
   * <p>Information about the WorkSpace that could not be rebuilt.</p>
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * @public
 */
export interface RegisterWorkspaceDirectoryRequest {
  /**
   * <p>The identifier of the directory. You cannot register a directory if it does not have a
   *          status of Active. If the directory does not have a status of Active, you will receive an
   *          InvalidResourceStateException error. If you have already registered the maximum number of
   *          directories that you can register with Amazon WorkSpaces, you will receive a
   *          ResourceLimitExceededException error. Deregister directories that you are not using for
   *          WorkSpaces, and try again.</p>
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * <p>The identifiers of the subnets for your virtual private cloud (VPC). Make sure that the
   *          subnets are in supported Availability Zones. The subnets must also be in separate
   *          Availability Zones. If these conditions are not met, you will receive an
   *          OperationNotSupportedException error.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>Indicates whether self-service capabilities are enabled or disabled.</p>
   * @public
   */
  EnableSelfService?: boolean | undefined;

  /**
   * <p>Indicates whether your WorkSpace directory is dedicated or shared. To use Bring Your Own
   *          License (BYOL) images, this value must be set to <code>DEDICATED</code> and your Amazon Web Services account must be enabled for BYOL. If your account has not been enabled for
   *          BYOL, you will receive an InvalidParameterValuesException error. For more information about
   *          BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows
   *             Desktop Images</a>.</p>
   * @public
   */
  Tenancy?: Tenancy | undefined;

  /**
   * <p>The tags associated with the directory.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The name of the directory to register.</p>
   * @public
   */
  WorkspaceDirectoryName?: string | undefined;

  /**
   * <p>Description of the directory to register.</p>
   * @public
   */
  WorkspaceDirectoryDescription?: string | undefined;

  /**
   * <p>The type of identity management the user is using.</p>
   * @public
   */
  UserIdentityType?: UserIdentityType | undefined;

  /**
   * <p>Indicates how users are set up on the WorkSpace operating system. To use local users with an AWS IAM Identity Center directory, specify <code>LOCAL_USER</code>.</p>
   * @public
   */
  WorkspaceOsUserMode?: WorkspaceOSUserMode | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the identity center instance.</p>
   * @public
   */
  IdcInstanceArn?: string | undefined;

  /**
   * <p>The details about Microsoft Entra config.</p>
   * @public
   */
  MicrosoftEntraConfig?: MicrosoftEntraConfig | undefined;

  /**
   * <p>Indicates whether the directory's WorkSpace type is personal or pools.</p>
   * @public
   */
  WorkspaceType?: WorkspaceType | undefined;

  /**
   * <p>The active directory config of the directory.</p>
   * @public
   */
  ActiveDirectoryConfig?: ActiveDirectoryConfig | undefined;
}

/**
 * @public
 */
export interface RegisterWorkspaceDirectoryResult {
  /**
   * <p>The identifier of the directory.</p>
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * <p>The registration status of the WorkSpace directory.</p>
   * @public
   */
  State?: WorkspaceDirectoryState | undefined;
}

/**
 * @public
 */
export interface RejectAccountLinkInvitationRequest {
  /**
   * <p>The identifier of the account link</p>
   * @public
   */
  LinkId: string | undefined;

  /**
   * <p>The client token of the account link invitation to reject.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface RejectAccountLinkInvitationResult {
  /**
   * <p>Information about the account link.</p>
   * @public
   */
  AccountLink?: AccountLink | undefined;
}

/**
 * @public
 */
export interface RestoreWorkspaceRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;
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
   * <p>The identifier of the group.</p>
   * @public
   */
  GroupId: string | undefined;

  /**
   * <p>The rules to remove from the group.</p>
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
   * <p>A unique, case-sensitive identifier that you provide to make the request idempotent. A new token starts setup only when the status is <code>NOT_SET_UP</code> or <code>SETUP_FAILED</code>; otherwise the current setup is returned.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface StartAgenticAccountSetupResult {
  /**
   * <p>The agentic account setup.</p>
   * @public
   */
  AgenticAccountSetup: AgenticAccountSetup | undefined;
}

/**
 * <p>Information used to start a WorkSpace.</p>
 * @public
 */
export interface StartRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId?: string | undefined;
}

/**
 * @public
 */
export interface StartWorkspacesRequest {
  /**
   * <p>The WorkSpaces to start. You can specify up to 25 WorkSpaces.</p>
   * @public
   */
  StartWorkspaceRequests: StartRequest[] | undefined;
}

/**
 * @public
 */
export interface StartWorkspacesResult {
  /**
   * <p>Information about the WorkSpaces that could not be started.</p>
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * @public
 */
export interface StartWorkspacesPoolRequest {
  /**
   * <p>The identifier of the pool.</p>
   * @public
   */
  PoolId: string | undefined;
}

/**
 * @public
 */
export interface StartWorkspacesPoolResult {}

/**
 * <p>Describes the information used to stop a WorkSpace.</p>
 * @public
 */
export interface StopRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId?: string | undefined;
}

/**
 * @public
 */
export interface StopWorkspacesRequest {
  /**
   * <p>The WorkSpaces to stop. You can specify up to 25 WorkSpaces.</p>
   * @public
   */
  StopWorkspaceRequests: StopRequest[] | undefined;
}

/**
 * @public
 */
export interface StopWorkspacesResult {
  /**
   * <p>Information about the WorkSpaces that could not be stopped.</p>
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * @public
 */
export interface StopWorkspacesPoolRequest {
  /**
   * <p>The identifier of the pool.</p>
   * @public
   */
  PoolId: string | undefined;
}

/**
 * @public
 */
export interface StopWorkspacesPoolResult {}

/**
 * <p>Describes the information used to terminate a WorkSpace.</p>
 * @public
 */
export interface TerminateRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;
}

/**
 * @public
 */
export interface TerminateWorkspacesRequest {
  /**
   * <p>The WorkSpaces to terminate. You can specify up to 25 WorkSpaces.</p>
   * @public
   */
  TerminateWorkspaceRequests: TerminateRequest[] | undefined;
}

/**
 * @public
 */
export interface TerminateWorkspacesResult {
  /**
   * <p>Information about the WorkSpaces that could not be terminated.</p>
   * @public
   */
  FailedRequests?: FailedWorkspaceChangeRequest[] | undefined;
}

/**
 * @public
 */
export interface TerminateWorkspacesPoolRequest {
  /**
   * <p>The identifier of the pool.</p>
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
   * <p>The identifier of the pool session.</p>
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
   * <p>The identifier of the connector.</p>
   * @public
   */
  AgenticConnectorId: string | undefined;

  /**
   * <p>The activation status to set:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVATED</code> – You activated the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEACTIVATED</code> – You deactivated the connector.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ActivationStatus: AgenticConnectorTargetActivationStatus | undefined;
}

/**
 * @public
 */
export interface UpdateAgenticConnectorActivationStatusResult {
  /**
   * <p>The agentic connector.</p>
   * @public
   */
  AgenticConnector: AgenticConnector | undefined;
}

/**
 * @public
 */
export interface UpdateConnectClientAddInRequest {
  /**
   * <p>The identifier of the client add-in to update.</p>
   * @public
   */
  AddInId: string | undefined;

  /**
   * <p>The directory identifier for which the client add-in is configured.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The name of the client add-in.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The endpoint URL of the Connect Customer client add-in.</p>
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
   * <p>The identifier of the connection alias that you want to update permissions for.</p>
   * @public
   */
  AliasId: string | undefined;

  /**
   * <p>Indicates whether to share or unshare the connection alias with the specified Amazon Web Services account.</p>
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
   * <p>The identifier of the group.</p>
   * @public
   */
  GroupId: string | undefined;

  /**
   * <p>One or more rules.</p>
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
   * <p>The identifier of the bundle.</p>
   * @public
   */
  BundleId?: string | undefined;

  /**
   * <p>The identifier of the image.</p>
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
   * <p>The identifier of the image.</p>
   * @public
   */
  ImageId: string | undefined;

  /**
   * <p>The permission to copy the image. This permission can be revoked only after an image has
   *          been shared.</p>
   * @public
   */
  AllowCopyImage: boolean | undefined;

  /**
   * <p>The identifier of the Amazon Web Services account to share or unshare the image
   *          with.</p>
   *          <important>
   *             <p>Before sharing the image, confirm that you are sharing to the correct Amazon Web Services account ID.</p>
   *          </important>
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
   * <p>The identifier of the specified pool to update.</p>
   * @public
   */
  PoolId: string | undefined;

  /**
   * <p>Describes the specified pool to update.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The identifier of the bundle.</p>
   * @public
   */
  BundleId?: string | undefined;

  /**
   * <p>The identifier of the directory.</p>
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * <p>The desired capacity for the pool.</p>
   * @public
   */
  Capacity?: Capacity | undefined;

  /**
   * <p>The persistent application settings for users in the pool.</p>
   * @public
   */
  ApplicationSettings?: ApplicationSettingsRequest | undefined;

  /**
   * <p>Indicates the timeout settings of the specified pool.</p>
   * @public
   */
  TimeoutSettings?: TimeoutSettings | undefined;

  /**
   * <p>The desired running mode for the pool. The running mode can only be updated when the pool is in a stopped state.</p>
   * @public
   */
  RunningMode?: PoolsRunningMode | undefined;
}

/**
 * @public
 */
export interface UpdateWorkspacesPoolResult {
  /**
   * <p>Describes the specified pool.</p>
   * @public
   */
  WorkspacesPool?: WorkspacesPool | undefined;
}
