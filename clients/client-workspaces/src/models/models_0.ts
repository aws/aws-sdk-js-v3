// smithy-typescript generated code
import type {
  AccessEndpointType,
  AccessPropertyValue,
  AccountLinkStatusEnum,
  AccountModelStatus,
  AGAModeForDirectoryEnum,
  AGAModeForWorkSpaceEnum,
  AGAPreferredProtocolForDirectory,
  AGAPreferredProtocolForWorkSpace,
  AgentEnforcedPolicyErrorCode,
  AgenticAccountSetupErrorCode,
  AgenticAccountSetupStatus,
  AgenticConnectorActivationStatus,
  AgenticConnectorAuthType,
  AgenticConnectorErrorCode,
  AgenticConnectorServerType,
  AgenticContextErrorCode,
  AgenticContextType,
  AgenticManagementMode,
  AgenticPersonaConfigurationErrorCode,
  AgenticRuntimeErrorCode,
  AgenticRuntimeStatus,
  AgentRuntimeErrorCode,
  Application,
  ApplicationAssociatedResourceType,
  ApplicationSettingsStatusEnum,
  AssociationErrorCode,
  AssociationState,
  AssociationStatus,
  AuthenticationType,
  BundleAssociatedResourceType,
  BundleType,
  CertificateBasedAuthStatusEnum,
  ClientDeviceType,
  Compute,
  ConnectionAliasState,
  ConnectionState,
  CustomImageProtocol,
  CustomWorkspaceImageImportState,
  DataReplication,
  DedicatedTenancyAccountType,
  DedicatedTenancyModificationStateEnum,
  DedicatedTenancySupportResultEnum,
  DescribeWorkspaceDirectoriesFilterName,
  DescribeWorkspacesPoolsFilterName,
  DescribeWorkspacesPoolsFilterOperator,
  EndpointEncryptionMode,
  EnforcedPolicyErrorCode,
  EnforcedPolicySyncStatus,
  ImageAssociatedResourceType,
  ImageComputeType,
  ImageType,
  ImageValidationMode,
  InternetFallbackProtocol,
  LogUploadEnum,
  ModelErrorCode,
  ModificationResourceEnum,
  ModificationStateEnum,
  OperatingSystemName,
  OperatingSystemType,
  OSVersion,
  Platform,
  PoolsRunningMode,
  Protocol,
  ReconnectEnum,
  ResourceOwnerType,
  RunningMode,
  SamlStatusEnum,
  SessionConnectionState,
  StandbyWorkspaceRelationshipType,
  StorageConnectorStatusEnum,
  StorageConnectorTypeEnum,
  StreamingExperiencePreferredProtocolEnum,
  Tenancy,
  UserIdentityType,
  UserSettingActionEnum,
  UserSettingPermissionEnum,
  WorkSpaceApplicationLicenseType,
  WorkSpaceApplicationState,
  WorkSpaceAssociatedResourceType,
  WorkspaceBundleState,
  WorkspaceCategory,
  WorkspaceDirectoryState,
  WorkspaceDirectoryType,
  WorkspaceEnforcedPolicyErrorCode,
  WorkspaceImageErrorDetailCode,
  WorkspaceImageIngestionProcess,
  WorkspaceImageRequiredTenancy,
  WorkspaceImageState,
  WorkspaceOSUserMode,
  WorkspacesPoolErrorCode,
  WorkspacesPoolState,
  WorkspaceState,
  WorkspaceType,
} from "./enums";

/**
 * @public
 */
export interface AcceptAccountLinkInvitationRequest {
  /**
   * <p>The identifier of the account link.</p>
   * @public
   */
  LinkId: string | undefined;

  /**
   * <p>A string of up to 64 ASCII characters that Amazon WorkSpaces uses to ensure idempotent creation.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * <p>Information about about the account link.</p>
 * @public
 */
export interface AccountLink {
  /**
   * <p>The identifier of the account link.</p>
   * @public
   */
  AccountLinkId?: string | undefined;

  /**
   * <p>The status of the account link.</p>
   * @public
   */
  AccountLinkStatus?: AccountLinkStatusEnum | undefined;

  /**
   * <p>The identifier of the source account.</p>
   * @public
   */
  SourceAccountId?: string | undefined;

  /**
   * <p>The identifier of the target account.</p>
   * @public
   */
  TargetAccountId?: string | undefined;
}

/**
 * @public
 */
export interface AcceptAccountLinkInvitationResult {
  /**
   * <p>Information about the account link.</p>
   * @public
   */
  AccountLink?: AccountLink | undefined;
}

/**
 * <p>Describes the access type and endpoint for a WorkSpace.</p>
 * @public
 */
export interface AccessEndpoint {
  /**
   * <p>Indicates the type of access endpoint.</p>
   * @public
   */
  AccessEndpointType?: AccessEndpointType | undefined;

  /**
   * <p>Indicates the VPC endpoint to use for access.</p>
   * @public
   */
  VpcEndpointId?: string | undefined;
}

/**
 * <p>Describes the access endpoint configuration for a WorkSpace.</p>
 * @public
 */
export interface AccessEndpointConfig {
  /**
   * <p>Indicates a list of access endpoints associated with this directory.</p>
   * @public
   */
  AccessEndpoints: AccessEndpoint[] | undefined;

  /**
   * <p>Indicates a list of protocols that fallback to using the public Internet when streaming over a VPC endpoint is not available.</p>
   * @public
   */
  InternetFallbackProtocols?: InternetFallbackProtocol[] | undefined;
}

/**
 * <p>Describes a model on your account's model list.</p>
 * @public
 */
export interface AccountModel {
  /**
   * <p>The identifier of the model.</p>
   * @public
   */
  ModelId: string | undefined;

  /**
   * <p>The name of the model. This field is absent when the model is no longer in the supported model catalog.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The status of the model on your account's model list.</p>
   * @public
   */
  Status: AccountModelStatus | undefined;
}

/**
 * <p>Describes a modification to the configuration of Bring Your Own License (BYOL) for the
 *          specified account. </p>
 * @public
 */
export interface AccountModification {
  /**
   * <p>The state of the modification to the configuration of BYOL.</p>
   * @public
   */
  ModificationState?: DedicatedTenancyModificationStateEnum | undefined;

  /**
   * <p>The status of BYOL (whether BYOL is being enabled or disabled).</p>
   * @public
   */
  DedicatedTenancySupport?: DedicatedTenancySupportResultEnum | undefined;

  /**
   * <p>The IP address range, specified as an IPv4 CIDR block, for the management network
   *          interface used for the account.</p>
   * @public
   */
  DedicatedTenancyManagementCidrRange?: string | undefined;

  /**
   * <p>The timestamp when the modification of the BYOL configuration was started.</p>
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * <p>The error code that is returned if the configuration of BYOL cannot be modified.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The text of the error message that is returned if the configuration of BYOL cannot be
   *          modified.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Information about the Active Directory config.</p>
 * @public
 */
export interface ActiveDirectoryConfig {
  /**
   * <p>The name of the domain.</p>
   * @public
   */
  DomainName: string | undefined;

  /**
   * <p>Indicates the secret ARN on the service account.</p>
   * @public
   */
  ServiceAccountSecretArn: string | undefined;
}

/**
 * <p>Describes an agent-enforced policy.</p>
 * @public
 */
export interface AgentEnforcedPolicy {
  /**
   * <p>The identifier of the agent-enforced policy.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the agent-enforced policy.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Specifies the policy document, in JSON format, that defines the enforced policy. It can be up to 65,536 characters long.</p>
   * @public
   */
  PolicyBody: string | undefined;

  /**
   * <p>The time when the agent-enforced policy was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The owner of the agent-enforced policy:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>SELF</code> – Your account owns the policy.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AMAZON</code> – Amazon owns the policy. You can use it, but you can't change or delete it.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Owner: ResourceOwnerType | undefined;
}

/**
 * <p>Describes the agent-enforced policy associated with a WorkSpace, and whether the agent has applied it.</p>
 * @public
 */
export interface AgentEnforcedPolicyAssociation {
  /**
   * <p>The identifier of the policy.</p>
   * @public
   */
  PolicyId: string | undefined;

  /**
   * <p>Whether the policy is applied:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>PENDING_UPDATE</code> – The WorkSpace hasn't confirmed the policy yet.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>IN_SYNC</code> – The policy is applied.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED</code> – The policy isn't applied.</p>
   *             </li>
   *          </ul>
   *          <p>This field isn't returned if the service can't determine the status. Don't treat a missing value as <code>IN_SYNC</code>.</p>
   * @public
   */
  SyncStatus?: EnforcedPolicySyncStatus | undefined;

  /**
   * <p>The reason that the policy wasn't applied. This field is returned only when <code>SyncStatus</code> is <code>FAILED</code> because of this policy. If <code>SyncStatus</code> is <code>FAILED</code> and this field isn't returned, the failure has another cause.</p>
   * @public
   */
  ErrorCode?: EnforcedPolicyErrorCode | undefined;

  /**
   * <p>A description of why the policy wasn't applied to the agent. This field is usually returned when <code>ErrorCode</code> is returned.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Describes an agent-enforced policy that the service couldn't return.</p>
 * @public
 */
export interface AgentEnforcedPolicyError {
  /**
   * <p>The identifier of the policy.</p>
   * @public
   */
  PolicyId: string | undefined;

  /**
   * <p>The reason that the service couldn't return the item. <code>NOT_FOUND</code> indicates that the item doesn't exist or isn't available to your account.</p>
   * @public
   */
  ErrorCode: AgentEnforcedPolicyErrorCode | undefined;

  /**
   * <p>A description of the error.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * <p>Summary information about an agent-enforced policy in a list.</p>
 * @public
 */
export interface AgentEnforcedPolicyListSummary {
  /**
   * <p>The identifier of the agent-enforced policy.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the agent-enforced policy.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The owner of the agent-enforced policy:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>SELF</code> – Your account owns the policy.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AMAZON</code> – Amazon owns the policy. You can use it, but you can't change or delete it.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Owner: ResourceOwnerType | undefined;
}

/**
 * <p>Summary information about an agent-enforced policy.</p>
 * @public
 */
export interface AgentEnforcedPolicySummary {
  /**
   * <p>The identifier of the agent-enforced policy.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the agent-enforced policy.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The time when the agent-enforced policy was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The owner of the agent-enforced policy:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>SELF</code> – Your account owns the policy.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AMAZON</code> – Amazon owns the policy. You can use it, but you can't change or delete it.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Owner: ResourceOwnerType | undefined;
}

/**
 * <p>Describes the agentic setup of your account in a Region.</p>
 * @public
 */
export interface AgenticAccountSetup {
  /**
   * <p>The status of the account setup. The service doesn't currently return <code>FAILED</code>, <code>UPDATING</code>, or <code>UPDATE_FAILED</code>.</p>
   * @public
   */
  Status: AgenticAccountSetupStatus | undefined;

  /**
   * <p>The reason that the setup failed. This field is returned only when the status is <code>SETUP_FAILED</code>. The service can add values, so make sure that your code handles values that aren't in the list of valid values.</p>
   * @public
   */
  ErrorCode?: AgenticAccountSetupErrorCode | undefined;

  /**
   * <p>A description of why the setup failed. This field is returned whenever <code>ErrorCode</code> is returned.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Describes the OAuth settings of an agentic connector.</p>
 * @public
 */
export interface AgenticConnectorOAuthConfig {
  /**
   * <p>The OAuth client ID.</p>
   * @public
   */
  ClientId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that holds the OAuth client secret.</p>
   * @public
   */
  ClientSecretArn?: string | undefined;

  /**
   * <p>The OAuth scopes to request.</p>
   * @public
   */
  Scopes?: string[] | undefined;

  /**
   * <p>The OAuth authorization URL.</p>
   * @public
   */
  AuthorizationUrl?: string | undefined;

  /**
   * <p>The OAuth token URL.</p>
   * @public
   */
  TokenUrl?: string | undefined;
}

/**
 * <p>Describes an agentic connector: a Model Context Protocol (MCP) server whose tools the agent on a WorkSpace can use.</p>
 * @public
 */
export interface AgenticConnector {
  /**
   * <p>The identifier of the connector.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the connector.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the connector.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Where the connector's server runs:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>HOSTED</code> – The server is accessed through a URL.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>LOCAL</code> – The server runs on the WorkSpace.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ServerType: AgenticConnectorServerType | undefined;

  /**
   * <p>The URL of a hosted connector's server.</p>
   * @public
   */
  Url?: string | undefined;

  /**
   * <p>The command that starts a local connector's server.</p>
   * @public
   */
  Command?: string | undefined;

  /**
   * <p>The arguments passed to a local connector's command.</p>
   * @public
   */
  Args?: string[] | undefined;

  /**
   * <p>How the connector authenticates:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>OAUTH</code> – The connector uses OAuth.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>API_KEY</code> – The connector uses an API key.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>NONE</code> – The connector doesn't require authentication.</p>
   *             </li>
   *          </ul>
   * @public
   */
  AuthType: AgenticConnectorAuthType | undefined;

  /**
   * <p>The OAuth settings, when <code>AuthType</code> is <code>OAUTH</code>.</p>
   * @public
   */
  OAuthConfig?: AgenticConnectorOAuthConfig | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon Web Services Secrets Manager secret that holds the API key, when <code>AuthType</code> is <code>API_KEY</code>. This field is absent when <code>AuthType</code> isn't <code>API_KEY</code>.</p>
   * @public
   */
  ApiKeySecretArn?: string | undefined;

  /**
   * <p>The connector tools the agent can use. If absent, all tools not in <code>BlockedTools</code> are allowed.</p>
   * @public
   */
  AllowedTools?: string[] | undefined;

  /**
   * <p>The connector tools the agent can't use.</p>
   * @public
   */
  BlockedTools?: string[] | undefined;

  /**
   * <p>The creation time of the connector. You might not see this field for every connector.</p>
   * @public
   */
  CreatedAt?: Date | undefined;

  /**
   * <p>The time when the connector's activation status last changed for your account. Your account doesn't see this field for a connector it has never activated.</p>
   * @public
   */
  UpdatedAt?: Date | undefined;

  /**
   * <p>The activation status of the connector for your account:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVATED</code> – You activated the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEACTIVATED</code> – You deactivated the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PENDING</code> – The service is activating the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PENDING_DELETE</code> – The service is deactivating the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ACTIVATION_ERROR</code> – The service couldn't activate the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEACTIVATION_ERROR</code> – The service couldn't deactivate the connector.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ActivationStatus: AgenticConnectorActivationStatus | undefined;
}

/**
 * <p>Describes an agentic connector that the service couldn't return.</p>
 * @public
 */
export interface AgenticConnectorError {
  /**
   * <p>The identifier of the connector.</p>
   * @public
   */
  AgenticConnectorId: string | undefined;

  /**
   * <p>The reason that the service couldn't return the item. <code>NOT_FOUND</code> indicates that the item doesn't exist or isn't available to your account.</p>
   * @public
   */
  ErrorCode: AgenticConnectorErrorCode | undefined;

  /**
   * <p>A description of the error.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * <p>Summary information about an agentic connector.</p>
 * @public
 */
export interface AgenticConnectorSummary {
  /**
   * <p>The identifier of the connector.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the connector.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the connector.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>Where the connector's server runs:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>HOSTED</code> – The server is accessed through a URL.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>LOCAL</code> – The server runs on the WorkSpace.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ServerType: AgenticConnectorServerType | undefined;

  /**
   * <p>How the connector authenticates:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>OAUTH</code> – The connector uses OAuth.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>API_KEY</code> – The connector uses an API key.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>NONE</code> – The connector doesn't require authentication.</p>
   *             </li>
   *          </ul>
   * @public
   */
  AuthType: AgenticConnectorAuthType | undefined;

  /**
   * <p>The activation status of the connector for your account:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>ACTIVATED</code> – You activated the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEACTIVATED</code> – You deactivated the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PENDING</code> – The service is activating the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>PENDING_DELETE</code> – The service is deactivating the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ACTIVATION_ERROR</code> – The service couldn't activate the connector.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>DEACTIVATION_ERROR</code> – The service couldn't deactivate the connector.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ActivationStatus: AgenticConnectorActivationStatus | undefined;
}

/**
 * <p>Describes an agentic context, including its body.</p>
 * @public
 */
export interface AgenticContext {
  /**
   * <p>The identifier of the context.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the context.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the context.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of the context. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>STEERING</code> – Guidance that shapes how the agent behaves.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SKILL</code> – A reusable capability that the agent can use.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>WORKFLOW</code> – A multi-step procedure that the agent follows.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ContextType: AgenticContextType | undefined;

  /**
   * <p>The name of the Markdown file that the context is written to on the WorkSpace, for example <code>code-review.md</code>.</p>
   * @public
   */
  TargetFilePath: string | undefined;

  /**
   * <p>The Markdown content of the context.</p>
   * @public
   */
  ContextBody?: string | undefined;

  /**
   * <p>The size of the context body, in UTF-8 bytes.</p>
   * @public
   */
  ContextBodySizeBytes?: number | undefined;

  /**
   * <p>The time when the context was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time when the context was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * <p>Describes an agentic context that the service couldn't return.</p>
 * @public
 */
export interface AgenticContextError {
  /**
   * <p>The identifier of the context.</p>
   * @public
   */
  AgenticContextId: string | undefined;

  /**
   * <p>The reason that the service couldn't return the item. <code>NOT_FOUND</code> indicates that the item doesn't exist or isn't available to your account.</p>
   * @public
   */
  ErrorCode: AgenticContextErrorCode | undefined;

  /**
   * <p>A description of the error.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * <p>Describes an agentic context, without its body.</p>
 * @public
 */
export interface AgenticContextMetadata {
  /**
   * <p>The identifier of the context.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the context.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the context.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of the context. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>STEERING</code> – Guidance that shapes how the agent behaves.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SKILL</code> – A reusable capability that the agent can use.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>WORKFLOW</code> – A multi-step procedure that the agent follows.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ContextType: AgenticContextType | undefined;

  /**
   * <p>The name of the Markdown file that the context is written to on the WorkSpace, for example <code>code-review.md</code>.</p>
   * @public
   */
  TargetFilePath: string | undefined;

  /**
   * <p>The size of the context body, in UTF-8 bytes.</p>
   * @public
   */
  ContextBodySizeBytes?: number | undefined;

  /**
   * <p>The time when the context was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The time when the context was last updated.</p>
   * @public
   */
  UpdatedAt: Date | undefined;
}

/**
 * <p>Summary information about an agentic context.</p>
 * @public
 */
export interface AgenticContextSummary {
  /**
   * <p>The identifier of the context.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the context.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the context.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of the context. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>STEERING</code> – Guidance that shapes how the agent behaves.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SKILL</code> – A reusable capability that the agent can use.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>WORKFLOW</code> – A multi-step procedure that the agent follows.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ContextType: AgenticContextType | undefined;
}

/**
 * <p>Describes an agentic persona configuration, which is a template of models, connectors, contexts, and enforced policies. When you create a WorkSpace with a persona configuration, the WorkSpace receives a copy of its settings.</p>
 * @public
 */
export interface AgenticPersonaConfiguration {
  /**
   * <p>The identifier of the persona configuration.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the persona configuration.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the persona configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The identifier of the agent runtime.</p>
   * @public
   */
  AgentRuntimeId: string | undefined;

  /**
   * <p>The identifiers of the models.</p>
   * @public
   */
  ModelIds: string[] | undefined;

  /**
   * <p>The identifiers of the connectors.</p>
   * @public
   */
  AgenticConnectorIds?: string[] | undefined;

  /**
   * <p>The identifiers of the contexts.</p>
   * @public
   */
  AgenticContextIds?: string[] | undefined;

  /**
   * <p>The time when the persona configuration was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The identifier of the WorkSpace-enforced policy.</p>
   * @public
   */
  WorkspaceEnforcedPolicyId?: string | undefined;

  /**
   * <p>The identifier of the agent-enforced policy.</p>
   * @public
   */
  AgentEnforcedPolicyId?: string | undefined;

  /**
   * <p>The management mode of the persona configuration: <code>AMAZON_MANAGED</code> or <code>SELF_MANAGED</code>. For what each value means, see <code>CreateAgenticPersonaConfiguration</code>.</p>
   * @public
   */
  AgenticManagementMode?: AgenticManagementMode | undefined;
}

/**
 * <p>Describes an agentic persona configuration that the service couldn't return.</p>
 * @public
 */
export interface AgenticPersonaConfigurationError {
  /**
   * <p>The identifier of the persona configuration.</p>
   * @public
   */
  AgenticPersonaConfigurationId: string | undefined;

  /**
   * <p>The reason that the service couldn't return the item. <code>NOT_FOUND</code> indicates that the item doesn't exist or isn't available to your account.</p>
   * @public
   */
  ErrorCode: AgenticPersonaConfigurationErrorCode | undefined;

  /**
   * <p>A description of the error.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * <p>Summary information about an agentic persona configuration.</p>
 * @public
 */
export interface AgenticPersonaConfigurationSummary {
  /**
   * <p>The identifier of the persona configuration.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the persona configuration.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the persona configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The management mode of the persona configuration.</p>
   * @public
   */
  AgenticManagementMode?: AgenticManagementMode | undefined;
}

/**
 * <p>Describes the current health of the agent on a WorkSpace, as the agent reports it.</p>
 * @public
 */
export interface AgenticRuntimeState {
  /**
   * <p>The health of the agent. <code>UNKNOWN</code> indicates that the service couldn't determine the agent's health, for example, because the WorkSpace isn't running.</p>
   * @public
   */
  Status: AgenticRuntimeStatus | undefined;

  /**
   * <p>The check or operation that set the agent's health status. This field isn't returned when the health status is <code>AVAILABLE</code>, and might not be returned for other statuses. The service can add values, so make sure that your code handles values that aren't in the list of valid values.</p>
   * @public
   */
  ErrorCode?: AgenticRuntimeErrorCode | undefined;

  /**
   * <p>A description of the agent's health status. This field isn't returned when the health status is <code>AVAILABLE</code>. It's returned for every other status, even when <code>ErrorCode</code> isn't returned.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Describes the agent runtime of a WorkSpace.</p>
 * @public
 */
export interface WorkspaceAgentRuntime {
  /**
   * <p>The identifier of the agent runtime.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the agent runtime.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * <p>Describes an agentic connector associated with a WorkSpace.</p>
 * @public
 */
export interface WorkspaceAgenticConnector {
  /**
   * <p>The identifier of the connector.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the connector.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * <p>Describes an agentic context associated with a WorkSpace.</p>
 * @public
 */
export interface WorkspaceAgenticContext {
  /**
   * <p>The identifier of the context.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the context.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The type of the context. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>STEERING</code> – Guidance that shapes how the agent behaves.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SKILL</code> – A reusable capability that the agent can use.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>WORKFLOW</code> – A multi-step procedure that the agent follows.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ContextType: AgenticContextType | undefined;

  /**
   * <p>The name of the Markdown file that the context is written to on the WorkSpace.</p>
   * @public
   */
  FileName: string | undefined;
}

/**
 * <p>Describes a model associated with a WorkSpace.</p>
 * @public
 */
export interface WorkspaceModel {
  /**
   * <p>The identifier of the model.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the model.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * <p>Describes the WorkSpace-enforced policy associated with a WorkSpace, and whether the WorkSpace has applied it.</p>
 * @public
 */
export interface WorkspaceEnforcedPolicyAssociation {
  /**
   * <p>The identifier of the policy.</p>
   * @public
   */
  PolicyId: string | undefined;

  /**
   * <p>Whether the policy is applied:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>PENDING_UPDATE</code> – The WorkSpace hasn't confirmed the policy yet.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>IN_SYNC</code> – The policy is applied.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>FAILED</code> – The policy isn't applied.</p>
   *             </li>
   *          </ul>
   *          <p>This field isn't returned if the service can't determine the status. Don't treat a missing value as <code>IN_SYNC</code>.</p>
   * @public
   */
  SyncStatus?: EnforcedPolicySyncStatus | undefined;

  /**
   * <p>The reason that the policy wasn't applied. This field is returned only when <code>SyncStatus</code> is <code>FAILED</code> because of this policy. If <code>SyncStatus</code> is <code>FAILED</code> and this field isn't returned, the failure has another cause.</p>
   * @public
   */
  ErrorCode?: EnforcedPolicyErrorCode | undefined;

  /**
   * <p>A description of why the policy wasn't applied to the WorkSpace. This field is usually returned when <code>ErrorCode</code> is returned.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Describes the agentic configuration of a WorkSpace.</p>
 * @public
 */
export interface AgenticWorkspaceConfiguration {
  /**
   * <p>The models associated with the WorkSpace.</p>
   * @public
   */
  Models: WorkspaceModel[] | undefined;

  /**
   * <p>The agent runtime of the WorkSpace.</p>
   * @public
   */
  AgentRuntime: WorkspaceAgentRuntime | undefined;

  /**
   * <p>The connectors associated with the WorkSpace.</p>
   * @public
   */
  Connectors?: WorkspaceAgenticConnector[] | undefined;

  /**
   * <p>The contexts associated with the WorkSpace.</p>
   * @public
   */
  Contexts?: WorkspaceAgenticContext[] | undefined;

  /**
   * <p>The WorkSpace-enforced policy associated with the WorkSpace. This field is absent if none is associated.</p>
   * @public
   */
  WorkspaceEnforcedPolicy?: WorkspaceEnforcedPolicyAssociation | undefined;

  /**
   * <p>The agent-enforced policy associated with the WorkSpace. This field is absent if none is associated.</p>
   * @public
   */
  AgentEnforcedPolicy?: AgentEnforcedPolicyAssociation | undefined;

  /**
   * <p>The health of the agent on the WorkSpace. This field isn't returned if the service can't get the agent's health.</p>
   * @public
   */
  AgenticRuntimeState?: AgenticRuntimeState | undefined;

  /**
   * <p>The management mode of the persona configuration that the WorkSpace was created from.</p>
   * @public
   */
  AgenticManagementMode?: AgenticManagementMode | undefined;
}

/**
 * <p>Describes an agent runtime.</p>
 * @public
 */
export interface AgentRuntime {
  /**
   * <p>The identifier of the agent runtime.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the agent runtime.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * <p>Describes an agent runtime that the service couldn't return.</p>
 * @public
 */
export interface AgentRuntimeError {
  /**
   * <p>The identifier of the agent runtime.</p>
   * @public
   */
  AgentRuntimeId: string | undefined;

  /**
   * <p>The reason that the service couldn't return the item. <code>NOT_FOUND</code> indicates that the item doesn't exist or isn't available to your account.</p>
   * @public
   */
  ErrorCode: AgentRuntimeErrorCode | undefined;

  /**
   * <p>A description of the error.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * <p>Indicates the reason that the association deployment failed, including the error code and error message.</p>
 * @public
 */
export interface AssociationStateReason {
  /**
   * <p>The error code of the association deployment failure.</p>
   * @public
   */
  ErrorCode?: AssociationErrorCode | undefined;

  /**
   * <p>The error message of the association deployment failure.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Describes the association between an application and an application resource.</p>
 * @public
 */
export interface ApplicationResourceAssociation {
  /**
   * <p>The identifier of the application.</p>
   * @public
   */
  ApplicationId?: string | undefined;

  /**
   * <p>The identifier of the associated resource.</p>
   * @public
   */
  AssociatedResourceId?: string | undefined;

  /**
   * <p>The resource type of the associated resource.</p>
   * @public
   */
  AssociatedResourceType?: ApplicationAssociatedResourceType | undefined;

  /**
   * <p>The time the association was created.</p>
   * @public
   */
  Created?: Date | undefined;

  /**
   * <p>The time the association status was last updated.</p>
   * @public
   */
  LastUpdatedTime?: Date | undefined;

  /**
   * <p>The status of the application resource association.</p>
   * @public
   */
  State?: AssociationState | undefined;

  /**
   * <p>The reason the association deployment failed.</p>
   * @public
   */
  StateReason?: AssociationStateReason | undefined;
}

/**
 * <p>The persistent application settings for WorkSpaces Pools users.</p>
 * @public
 */
export interface ApplicationSettingsRequest {
  /**
   * <p>Enables or disables persistent application settings for users during their pool sessions.</p>
   * @public
   */
  Status: ApplicationSettingsStatusEnum | undefined;

  /**
   * <p>The path prefix for the S3 bucket where users’ persistent application settings are stored.
   *          You can allow the same persistent application settings to be used across multiple pools by specifying
   *          the same settings group for each pool.</p>
   * @public
   */
  SettingsGroup?: string | undefined;
}

/**
 * <p>Describes the persistent application settings for WorkSpaces Pools users.</p>
 * @public
 */
export interface ApplicationSettingsResponse {
  /**
   * <p>Specifies whether persistent application settings are enabled for users during their pool sessions.</p>
   * @public
   */
  Status: ApplicationSettingsStatusEnum | undefined;

  /**
   * <p>The path prefix for the S3 bucket where users’ persistent application settings are stored.</p>
   * @public
   */
  SettingsGroup?: string | undefined;

  /**
   * <p>The S3 bucket where users’ persistent application settings are stored. When persistent
   *          application settings are enabled for the first time for an account in an Amazon Web Services Region,
   *          an S3 bucket is created. The bucket is unique to the Amazon Web Services account and the Region.</p>
   * @public
   */
  S3BucketName?: string | undefined;
}

/**
 * @public
 */
export interface AssociateAccountModelsRequest {
  /**
   * <p>The identifiers of the models to add to your account's model list.</p>
   * @public
   */
  ModelIds: string[] | undefined;
}

/**
 * @public
 */
export interface AssociateAccountModelsResult {}

/**
 * @public
 */
export interface AssociateAgentEnforcedPolicyRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifier of the policy.</p>
   * @public
   */
  PolicyId: string | undefined;
}

/**
 * @public
 */
export interface AssociateAgentEnforcedPolicyResult {}

/**
 * @public
 */
export interface AssociateConnectionAliasRequest {
  /**
   * <p>The identifier of the connection alias.</p>
   * @public
   */
  AliasId: string | undefined;

  /**
   * <p>The identifier of the directory to associate the connection alias with.</p>
   * @public
   */
  ResourceId: string | undefined;
}

/**
 * @public
 */
export interface AssociateConnectionAliasResult {
  /**
   * <p>The identifier of the connection alias association. You use the connection identifier in
   *          the DNS TXT record when you're configuring your DNS routing policies. </p>
   * @public
   */
  ConnectionIdentifier?: string | undefined;
}

/**
 * @public
 */
export interface AssociateIpGroupsRequest {
  /**
   * <p>The identifier of the directory.</p>
   * @public
   */
  DirectoryId: string | undefined;

  /**
   * <p>The identifiers of one or more IP access control groups.</p>
   * @public
   */
  GroupIds: string[] | undefined;
}

/**
 * @public
 */
export interface AssociateIpGroupsResult {}

/**
 * @public
 */
export interface AssociateWorkspaceAgenticConnectorsRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifiers of the connectors to associate.</p>
   * @public
   */
  AgenticConnectorIds: string[] | undefined;
}

/**
 * @public
 */
export interface AssociateWorkspaceAgenticConnectorsResult {}

/**
 * @public
 */
export interface AssociateWorkspaceAgenticContextsRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifiers of the contexts to associate.</p>
   * @public
   */
  AgenticContextIds: string[] | undefined;
}

/**
 * @public
 */
export interface AssociateWorkspaceAgenticContextsResult {}

/**
 * @public
 */
export interface AssociateWorkspaceApplicationRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifier of the application.</p>
   * @public
   */
  ApplicationId: string | undefined;
}

/**
 * <p>Describes the association between an application and a WorkSpace resource.</p>
 * @public
 */
export interface WorkspaceResourceAssociation {
  /**
   * <p>The identifier of the associated resource.</p>
   * @public
   */
  AssociatedResourceId?: string | undefined;

  /**
   * <p>The resource types of the associated resource.</p>
   * @public
   */
  AssociatedResourceType?: WorkSpaceAssociatedResourceType | undefined;

  /**
   * <p>The time the association is created.</p>
   * @public
   */
  Created?: Date | undefined;

  /**
   * <p>The time the association status was last updated.</p>
   * @public
   */
  LastUpdatedTime?: Date | undefined;

  /**
   * <p>The status of the WorkSpace resource association.</p>
   * @public
   */
  State?: AssociationState | undefined;

  /**
   * <p>The reason the association deployment failed.</p>
   * @public
   */
  StateReason?: AssociationStateReason | undefined;

  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId?: string | undefined;
}

/**
 * @public
 */
export interface AssociateWorkspaceApplicationResult {
  /**
   * <p>Information about the association between the specified WorkSpace and the specified application.</p>
   * @public
   */
  Association?: WorkspaceResourceAssociation | undefined;
}

/**
 * @public
 */
export interface AssociateWorkspaceEnforcedPolicyRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifier of the policy.</p>
   * @public
   */
  PolicyId: string | undefined;
}

/**
 * @public
 */
export interface AssociateWorkspaceEnforcedPolicyResult {}

/**
 * @public
 */
export interface AssociateWorkspaceModelsRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifiers of the models to associate.</p>
   * @public
   */
  ModelIds: string[] | undefined;
}

/**
 * @public
 */
export interface AssociateWorkspaceModelsResult {}

/**
 * <p>Describes a rule for an IP access control group.</p>
 * @public
 */
export interface IpRuleItem {
  /**
   * <p>The IP address range, in CIDR notation.</p>
   * @public
   */
  ipRule?: string | undefined;

  /**
   * <p>The description.</p>
   * @public
   */
  ruleDesc?: string | undefined;
}

/**
 * @public
 */
export interface AuthorizeIpRulesRequest {
  /**
   * <p>The identifier of the group.</p>
   * @public
   */
  GroupId: string | undefined;

  /**
   * <p>The rules to add to the group.</p>
   * @public
   */
  UserRules: IpRuleItem[] | undefined;
}

/**
 * @public
 */
export interface AuthorizeIpRulesResult {}

/**
 * @public
 */
export interface BatchGetAgentEnforcedPolicyRequest {
  /**
   * <p>The identifiers of the policies to describe. If you specify an identifier more than once, the response includes it only once.</p>
   * @public
   */
  PolicyIds: string[] | undefined;
}

/**
 * @public
 */
export interface BatchGetAgentEnforcedPolicyResult {
  /**
   * <p>The policies.</p>
   * @public
   */
  Policies: AgentEnforcedPolicy[] | undefined;

  /**
   * <p>The identifiers that the service couldn't return, with the reason for each.</p>
   * @public
   */
  Errors: AgentEnforcedPolicyError[] | undefined;
}

/**
 * @public
 */
export interface BatchGetAgenticConnectorRequest {
  /**
   * <p>The identifiers of the connectors to describe. If you specify an identifier more than once, the response includes it only once.</p>
   * @public
   */
  AgenticConnectorIds: string[] | undefined;
}

/**
 * @public
 */
export interface BatchGetAgenticConnectorResult {
  /**
   * <p>The connectors.</p>
   * @public
   */
  Connectors: AgenticConnector[] | undefined;

  /**
   * <p>The identifiers that the service couldn't return, with the reason for each.</p>
   * @public
   */
  Errors: AgenticConnectorError[] | undefined;
}

/**
 * @public
 */
export interface BatchGetAgenticContextMetadataRequest {
  /**
   * <p>The identifiers of the contexts to describe. If you specify an identifier more than once, the response includes it only once.</p>
   * @public
   */
  AgenticContextIds: string[] | undefined;
}

/**
 * @public
 */
export interface BatchGetAgenticContextMetadataResult {
  /**
   * <p>The agentic context metadata.</p>
   * @public
   */
  AgenticContextMetadata: AgenticContextMetadata[] | undefined;

  /**
   * <p>The identifiers that the service couldn't return, with the reason for each.</p>
   * @public
   */
  Errors: AgenticContextError[] | undefined;
}

/**
 * @public
 */
export interface BatchGetAgenticPersonaConfigurationRequest {
  /**
   * <p>The identifiers of the persona configurations to describe. If you specify an identifier more than once, the response includes it only once.</p>
   * @public
   */
  AgenticPersonaConfigurationIds: string[] | undefined;
}

/**
 * @public
 */
export interface BatchGetAgenticPersonaConfigurationResult {
  /**
   * <p>The agentic persona configurations.</p>
   * @public
   */
  AgenticPersonaConfigurations: AgenticPersonaConfiguration[] | undefined;

  /**
   * <p>The identifiers that the service couldn't return, with the reason for each.</p>
   * @public
   */
  Errors: AgenticPersonaConfigurationError[] | undefined;
}

/**
 * @public
 */
export interface BatchGetAgentRuntimeRequest {
  /**
   * <p>The identifiers of the agent runtimes to describe. If you specify an identifier more than once, the response includes it only once.</p>
   * @public
   */
  AgentRuntimeIds: string[] | undefined;
}

/**
 * @public
 */
export interface BatchGetAgentRuntimeResult {
  /**
   * <p>The agent runtimes.</p>
   * @public
   */
  AgentRuntimes: AgentRuntime[] | undefined;

  /**
   * <p>The identifiers that the service couldn't return, with the reason for each.</p>
   * @public
   */
  Errors: AgentRuntimeError[] | undefined;
}

/**
 * @public
 */
export interface BatchGetModelRequest {
  /**
   * <p>The identifiers of the models to describe. If you specify an identifier more than once, the response includes it only once.</p>
   * @public
   */
  ModelIds: string[] | undefined;
}

/**
 * <p>Describes a model that the service couldn't return.</p>
 * @public
 */
export interface ModelError {
  /**
   * <p>The identifier of the model.</p>
   * @public
   */
  ModelId: string | undefined;

  /**
   * <p>The reason that the service couldn't return the item. <code>NOT_FOUND</code> indicates that the item doesn't exist or isn't available to your account.</p>
   * @public
   */
  ErrorCode: ModelErrorCode | undefined;

  /**
   * <p>A description of the error.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * <p>Describes a model from the supported model catalog.</p>
 * @public
 */
export interface Model {
  /**
   * <p>The identifier of the model.</p>
   * @public
   */
  ModelId: string | undefined;

  /**
   * <p>The name of the model.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface BatchGetModelResult {
  /**
   * <p>The models.</p>
   * @public
   */
  Models: Model[] | undefined;

  /**
   * <p>The identifiers that the service couldn't return, with the reason for each.</p>
   * @public
   */
  Errors: ModelError[] | undefined;
}

/**
 * @public
 */
export interface BatchGetWorkspaceEnforcedPolicyRequest {
  /**
   * <p>The identifiers of the policies to describe. If you specify an identifier more than once, the response includes it only once.</p>
   * @public
   */
  PolicyIds: string[] | undefined;
}

/**
 * <p>Describes a WorkSpace-enforced policy that the service couldn't return.</p>
 * @public
 */
export interface WorkspaceEnforcedPolicyError {
  /**
   * <p>The identifier of the policy.</p>
   * @public
   */
  PolicyId: string | undefined;

  /**
   * <p>The reason that the service couldn't return the item. <code>NOT_FOUND</code> indicates that the item doesn't exist or isn't available to your account.</p>
   * @public
   */
  ErrorCode: WorkspaceEnforcedPolicyErrorCode | undefined;

  /**
   * <p>A description of the error.</p>
   * @public
   */
  Message: string | undefined;
}

/**
 * <p>Describes a WorkSpace-enforced policy.</p>
 * @public
 */
export interface WorkspaceEnforcedPolicy {
  /**
   * <p>The identifier of the WorkSpace-enforced policy.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the WorkSpace-enforced policy.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Specifies the policy document, in JSON format, that defines the enforced policy. It can be up to 65,536 characters long.</p>
   * @public
   */
  PolicyBody: string | undefined;

  /**
   * <p>The time when the WorkSpace-enforced policy was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The owner of the WorkSpace-enforced policy:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>SELF</code> – Your account owns the policy.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AMAZON</code> – Amazon owns the policy. You can use it, but you can't change or delete it.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Owner: ResourceOwnerType | undefined;
}

/**
 * @public
 */
export interface BatchGetWorkspaceEnforcedPolicyResult {
  /**
   * <p>The policies.</p>
   * @public
   */
  Policies: WorkspaceEnforcedPolicy[] | undefined;

  /**
   * <p>The identifiers that the service couldn't return, with the reason for each.</p>
   * @public
   */
  Errors: WorkspaceEnforcedPolicyError[] | undefined;
}

/**
 * <p>Describes the compute type of the bundle.</p>
 * @public
 */
export interface ComputeType {
  /**
   * <p>The compute type.</p>
   * @public
   */
  Name?: Compute | undefined;
}

/**
 * <p>Describes the root volume for a WorkSpace bundle.</p>
 * @public
 */
export interface RootStorage {
  /**
   * <p>The size of the root volume.</p>
   * @public
   */
  Capacity: string | undefined;
}

/**
 * <p>Describes the user volume for a WorkSpace bundle.</p>
 * @public
 */
export interface UserStorage {
  /**
   * <p>The size of the user volume.</p>
   * @public
   */
  Capacity: string | undefined;
}

/**
 * <p>Describes a WorkSpace bundle.</p>
 * @public
 */
export interface WorkspaceBundle {
  /**
   * <p>The identifier of the bundle.</p>
   * @public
   */
  BundleId?: string | undefined;

  /**
   * <p>The name of the bundle.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The owner of the bundle. This is the account identifier of the owner, or
   *          <code>AMAZON</code> if the bundle is provided by Amazon Web Services.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The description of the bundle.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The identifier of the image that was used to create the bundle.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The size of the root volume.</p>
   * @public
   */
  RootStorage?: RootStorage | undefined;

  /**
   * <p>The size of the user volume.</p>
   * @public
   */
  UserStorage?: UserStorage | undefined;

  /**
   * <p>The compute type of the bundle. For more information, see
   *          <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces Bundles</a>.</p>
   * @public
   */
  ComputeType?: ComputeType | undefined;

  /**
   * <p>The last time that the bundle was updated.</p>
   * @public
   */
  LastUpdatedTime?: Date | undefined;

  /**
   * <p>The time when the bundle was created.</p>
   * @public
   */
  CreationTime?: Date | undefined;

  /**
   * <p>The state of the WorkSpace bundle.</p>
   * @public
   */
  State?: WorkspaceBundleState | undefined;

  /**
   * <p>The type of WorkSpace bundle.</p>
   * @public
   */
  BundleType?: BundleType | undefined;
}

/**
 * <p>Describes the association between an application and a bundle resource.</p>
 * @public
 */
export interface BundleResourceAssociation {
  /**
   * <p>The identifier of the associated resource.</p>
   * @public
   */
  AssociatedResourceId?: string | undefined;

  /**
   * <p>The resource type of the associated resources.</p>
   * @public
   */
  AssociatedResourceType?: BundleAssociatedResourceType | undefined;

  /**
   * <p>The identifier of the bundle.</p>
   * @public
   */
  BundleId?: string | undefined;

  /**
   * <p>The time the association is created.</p>
   * @public
   */
  Created?: Date | undefined;

  /**
   * <p>The time the association status was last updated.</p>
   * @public
   */
  LastUpdatedTime?: Date | undefined;

  /**
   * <p>The status of the bundle resource association.</p>
   * @public
   */
  State?: AssociationState | undefined;

  /**
   * <p>The reason the association deployment failed.</p>
   * @public
   */
  StateReason?: AssociationStateReason | undefined;
}

/**
 * <p>Describes the user capacity for a pool of WorkSpaces.</p>
 * @public
 */
export interface Capacity {
  /**
   * <p>The desired number of user sessions for the WorkSpaces in the pool.</p>
   * @public
   */
  DesiredUserSessions: number | undefined;
}

/**
 * <p>Describes the capacity status for a pool of WorkSpaces.</p>
 * @public
 */
export interface CapacityStatus {
  /**
   * <p>The number of user sessions currently available for streaming from your pool.</p>
   *          <p>AvailableUserSessions = ActualUserSessions - ActiveUserSessions</p>
   * @public
   */
  AvailableUserSessions: number | undefined;

  /**
   * <p>The total number of sessions slots that are either running or pending. This
   *          represents the total number of concurrent streaming sessions your pool can support
   *          in a steady state.</p>
   * @public
   */
  DesiredUserSessions: number | undefined;

  /**
   * <p>The total number of user sessions that are available for streaming or are currently
   *          streaming in your pool.</p>
   *          <p>ActualUserSessions = AvailableUserSessions + ActiveUserSessions</p>
   * @public
   */
  ActualUserSessions: number | undefined;

  /**
   * <p>The number of user sessions currently being used for your pool.</p>
   * @public
   */
  ActiveUserSessions: number | undefined;
}

/**
 * <p>Describes the properties of the certificate-based authentication you want to use
 *          with your WorkSpaces.</p>
 * @public
 */
export interface CertificateBasedAuthProperties {
  /**
   * <p>The status of the certificate-based authentication properties.</p>
   * @public
   */
  Status?: CertificateBasedAuthStatusEnum | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the Amazon Web Services Certificate Manager Private CA resource.</p>
   * @public
   */
  CertificateAuthorityArn?: string | undefined;
}

/**
 * <p>Describes an Amazon WorkSpaces client.</p>
 * @public
 */
export interface ClientProperties {
  /**
   * <p>Specifies whether users can cache their credentials on the Amazon WorkSpaces client.
   *          When enabled, users can choose to reconnect to their WorkSpaces without re-entering their
   *          credentials. </p>
   * @public
   */
  ReconnectEnabled?: ReconnectEnum | undefined;

  /**
   * <p>Specifies whether users can upload diagnostic log files of Amazon WorkSpaces client directly to
   *          WorkSpaces to troubleshoot issues when using the WorkSpaces client.
   *          When enabled, the log files will be sent to WorkSpaces automatically and will be applied to all
   *          users in the specified directory.</p>
   * @public
   */
  LogUploadEnabled?: LogUploadEnum | undefined;

  /**
   * <p>The client experience policy that determines which client experience the user sees.
   *          Administrators can set this policy to control the client experience for users in a directory.
   *          Valid values include <code>FORCE_CLASSIC</code>, <code>FORCE_UI_2026</code>,
   *          and <code>USER_CHOICE</code>.</p>
   * @public
   */
  ClientExperiencePolicy?: string | undefined;
}

/**
 * <p>Information about the Amazon WorkSpaces client.</p>
 * @public
 */
export interface ClientPropertiesResult {
  /**
   * <p>The resource identifier, in the form of a directory ID.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>Information about the Amazon WorkSpaces client.</p>
   * @public
   */
  ClientProperties?: ClientProperties | undefined;
}

/**
 * <p>Describes an Connect Customer client add-in.</p>
 * @public
 */
export interface ConnectClientAddIn {
  /**
   * <p>The client add-in identifier.</p>
   * @public
   */
  AddInId?: string | undefined;

  /**
   * <p>The directory identifier for which the client add-in is configured.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The name of the client add in.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The endpoint URL of the client add-in.</p>
   * @public
   */
  URL?: string | undefined;
}

/**
 * <p>Describes a connection alias association that is used for cross-Region redirection. For
 *          more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region
 *             Redirection for Amazon WorkSpaces</a>.</p>
 * @public
 */
export interface ConnectionAliasAssociation {
  /**
   * <p>The association status of the connection alias.</p>
   * @public
   */
  AssociationStatus?: AssociationStatus | undefined;

  /**
   * <p>The identifier of the Amazon Web Services account that associated the connection alias
   *          with a directory.</p>
   * @public
   */
  AssociatedAccountId?: string | undefined;

  /**
   * <p>The identifier of the directory associated with a connection alias.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The identifier of the connection alias association. You use the connection identifier in
   *          the DNS TXT record when you're configuring your DNS routing policies.</p>
   * @public
   */
  ConnectionIdentifier?: string | undefined;
}

/**
 * <p>Describes a connection alias. Connection aliases are used for cross-Region redirection.
 *          For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region
 *             Redirection for Amazon WorkSpaces</a>.</p>
 * @public
 */
export interface ConnectionAlias {
  /**
   * <p>The connection string specified for the connection alias. The connection string must be
   *          in the form of a fully qualified domain name (FQDN), such as
   *          <code>www.example.com</code>.</p>
   * @public
   */
  ConnectionString?: string | undefined;

  /**
   * <p>The identifier of the connection alias.</p>
   * @public
   */
  AliasId?: string | undefined;

  /**
   * <p>The current state of the connection alias.</p>
   * @public
   */
  State?: ConnectionAliasState | undefined;

  /**
   * <p>The identifier of the Amazon Web Services account that owns the connection alias.</p>
   * @public
   */
  OwnerAccountId?: string | undefined;

  /**
   * <p>The association status of the connection alias.</p>
   * @public
   */
  Associations?: ConnectionAliasAssociation[] | undefined;
}

/**
 * <p>Describes the permissions for a connection alias. Connection aliases are used for
 *          cross-Region redirection. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/cross-region-redirection.html"> Cross-Region
 *             Redirection for Amazon WorkSpaces</a>.</p>
 * @public
 */
export interface ConnectionAliasPermission {
  /**
   * <p>The identifier of the Amazon Web Services account that the connection alias is shared
   *          with.</p>
   * @public
   */
  SharedAccountId: string | undefined;

  /**
   * <p>Indicates whether the specified Amazon Web Services account is allowed to associate the
   *          connection alias with a directory.</p>
   * @public
   */
  AllowAssociation: boolean | undefined;
}

/**
 * <p>Describes a tag.</p>
 * @public
 */
export interface Tag {
  /**
   * <p>The key of the tag.</p>
   * @public
   */
  Key: string | undefined;

  /**
   * <p>The value of the tag.</p>
   * @public
   */
  Value?: string | undefined;
}

/**
 * @public
 */
export interface CopyWorkspaceImageRequest {
  /**
   * <p>The name of the image.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description of the image.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The identifier of the source image.</p>
   * @public
   */
  SourceImageId: string | undefined;

  /**
   * <p>The identifier of the source Region.</p>
   * @public
   */
  SourceRegion: string | undefined;

  /**
   * <p>The tags for the image.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CopyWorkspaceImageResult {
  /**
   * <p>The identifier of the image.</p>
   * @public
   */
  ImageId?: string | undefined;
}

/**
 * @public
 */
export interface CreateAccountLinkInvitationRequest {
  /**
   * <p>The identifier of the target account.</p>
   * @public
   */
  TargetAccountId: string | undefined;

  /**
   * <p>A string of up to 64 ASCII characters that Amazon WorkSpaces uses to ensure idempotent creation.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateAccountLinkInvitationResult {
  /**
   * <p>Information about the account link.</p>
   * @public
   */
  AccountLink?: AccountLink | undefined;
}

/**
 * @public
 */
export interface CreateAgentEnforcedPolicyRequest {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If this token matches a previous request with the same parameters, the service returns the result of that request and doesn't create another agent-enforced policy.</p>
   *          <p>If you reuse the token with different parameters, the operation returns <code>ValidationException</code>. If you deleted the policy created with this token, the operation returns <code>ConflictException</code>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The name of the agent-enforced policy.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Specifies the policy document, in JSON format, that defines the enforced policy. It can be up to 65,536 characters long and can't contain control characters other than tab, line feed, and carriage return.</p>
   * @public
   */
  PolicyBody: string | undefined;

  /**
   * <p>The tags to add to the agent-enforced policy. Each tag key can appear only once.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateAgentEnforcedPolicyResult {
  /**
   * <p>Summary information about the new policy. The response doesn't include the policy document.</p>
   * @public
   */
  PolicySummary: AgentEnforcedPolicySummary | undefined;
}

/**
 * @public
 */
export interface CreateAgenticContextRequest {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If this token matches a previous request with the same parameters, the service returns the result of that request and doesn't create another context.</p>
   *          <p>If you reuse the token with different parameters, the operation returns <code>ValidationException</code>. If you deleted the context created with this token, the operation returns <code>ResourceNotFoundException</code>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The name of the context.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the context.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The type of the context. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>STEERING</code> – Guidance that shapes how the agent behaves.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SKILL</code> – A reusable capability that the agent can use.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>WORKFLOW</code> – A multi-step procedure that the agent follows.</p>
   *             </li>
   *          </ul>
   * @public
   */
  ContextType: AgenticContextType | undefined;

  /**
   * <p>The name of the Markdown file that the context is written to on the WorkSpace, for example <code>code-review.md</code>. This is a file name, not a path. It can contain letters, digits, periods (.), underscores (_), and hyphens (-), can be 1–255 characters long, and can't be <code>.</code> or <code>..</code>.</p>
   * @public
   */
  TargetFilePath: string | undefined;

  /**
   * <p>The Markdown content of the context, up to 1 MiB of UTF-8 text. Currently, you must specify this field.</p>
   * @public
   */
  ContextBody?: string | undefined;

  /**
   * <p>The tags to add to the context. Each tag key can appear only once.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateAgenticContextResult {
  /**
   * <p>The identifier of the context.</p>
   * @public
   */
  AgenticContextId: string | undefined;
}

/**
 * @public
 */
export interface CreateAgenticPersonaConfigurationRequest {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If this token matches a previous request with the same parameters, the service returns the result of that request and doesn't create another persona configuration.</p>
   *          <p>If you reuse the token with different parameters, the operation returns <code>ValidationException</code>. If you deleted the persona configuration created with this token, the operation returns <code>ResourceNotFoundException</code>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The name of the persona configuration.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the persona configuration.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The identifiers of the models that WorkSpaces created with this configuration can use. Specify 1–25 models. The models must be on your account's model list.</p>
   * @public
   */
  ModelIds: string[] | undefined;

  /**
   * <p>The identifiers of the connectors to add to WorkSpaces created with this configuration. The connectors must be activated for your account.</p>
   * @public
   */
  AgenticConnectorIds?: string[] | undefined;

  /**
   * <p>The identifiers of the contexts to add to WorkSpaces created with this configuration.</p>
   * @public
   */
  AgenticContextIds?: string[] | undefined;

  /**
   * <p>The identifier of the WorkSpace-enforced policy to apply to WorkSpaces created with this configuration.</p>
   * @public
   */
  WorkspaceEnforcedPolicyId?: string | undefined;

  /**
   * <p>The identifier of the agent-enforced policy to apply to WorkSpaces created with this configuration.</p>
   * @public
   */
  AgentEnforcedPolicyId?: string | undefined;

  /**
   * <p>The management mode of WorkSpaces that you create with this persona configuration. The management mode specifies who manages the agent. Valid values:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>AMAZON_MANAGED</code> – WorkSpaces applies the configuration's models, connectors, contexts, and policies to the WorkSpace, and routes the agent's model requests through the WorkSpaces gateway.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SELF_MANAGED</code> – You manage how the agent is configured and used, and users sign in with the methods that you allow. WorkSpaces stores the configuration but doesn't apply any of it or use the WorkSpaces gateway. WorkSpaces that you create with this configuration don't enforce its WorkSpace-enforced or agent-enforced policies.</p>
   *             </li>
   *          </ul>
   *          <p>If you don't specify a management mode, the persona configuration is <code>AMAZON_MANAGED</code>.</p>
   *          <p>You can't change the management mode after you create the configuration.</p>
   * @public
   */
  AgenticManagementMode?: AgenticManagementMode | undefined;

  /**
   * <p>The tags to add to the persona configuration.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateAgenticPersonaConfigurationResult {
  /**
   * <p>The identifier of the persona configuration.</p>
   * @public
   */
  AgenticPersonaConfigurationId: string | undefined;
}

/**
 * @public
 */
export interface CreateConnectClientAddInRequest {
  /**
   * <p>The directory identifier for which to configure the client add-in.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The name of the client add-in.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The endpoint URL of the Connect Customer client add-in.</p>
   * @public
   */
  URL: string | undefined;
}

/**
 * @public
 */
export interface CreateConnectClientAddInResult {
  /**
   * <p>The client add-in identifier.</p>
   * @public
   */
  AddInId?: string | undefined;
}

/**
 * @public
 */
export interface CreateConnectionAliasRequest {
  /**
   * <p>A connection string in the form of a fully qualified domain name (FQDN), such as
   *             <code>www.example.com</code>.</p>
   *          <important>
   *             <p>After you create a connection string, it is always associated to your Amazon Web Services account. You cannot recreate the same connection string with a different
   *             account, even if you delete all instances of it from the original account. The
   *             connection string is globally reserved for your account.</p>
   *          </important>
   * @public
   */
  ConnectionString: string | undefined;

  /**
   * <p>The tags to associate with the connection alias.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateConnectionAliasResult {
  /**
   * <p>The identifier of the connection alias.</p>
   * @public
   */
  AliasId?: string | undefined;
}

/**
 * @public
 */
export interface CreateIpGroupRequest {
  /**
   * <p>The name of the group.</p>
   * @public
   */
  GroupName: string | undefined;

  /**
   * <p>The description of the group.</p>
   * @public
   */
  GroupDesc?: string | undefined;

  /**
   * <p>The rules to add to the group.</p>
   * @public
   */
  UserRules?: IpRuleItem[] | undefined;

  /**
   * <p>The tags. Each WorkSpaces resource can have a maximum of 50 tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateIpGroupResult {
  /**
   * <p>The identifier of the group.</p>
   * @public
   */
  GroupId?: string | undefined;
}

/**
 * <p>Describes a standby WorkSpace.</p>
 * @public
 */
export interface StandbyWorkspace {
  /**
   * <p>The identifier of the standby WorkSpace.</p>
   * @public
   */
  PrimaryWorkspaceId: string | undefined;

  /**
   * <p>The volume encryption key of the standby WorkSpace.</p>
   * @public
   */
  VolumeEncryptionKey?: string | undefined;

  /**
   * <p>The identifier of the directory for the standby WorkSpace.</p>
   * @public
   */
  DirectoryId: string | undefined;

  /**
   * <p>The tags associated with the standby WorkSpace.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Indicates whether data replication is enabled, and if enabled, the type of data replication.</p>
   * @public
   */
  DataReplication?: DataReplication | undefined;
}

/**
 * @public
 */
export interface CreateStandbyWorkspacesRequest {
  /**
   * <p>The Region of the primary WorkSpace.</p>
   * @public
   */
  PrimaryRegion: string | undefined;

  /**
   * <p>Information about the standby WorkSpace to be created.</p>
   * @public
   */
  StandbyWorkspaces: StandbyWorkspace[] | undefined;
}

/**
 * <p>Describes the standby WorkSpace that could not be created.</p>
 * @public
 */
export interface FailedCreateStandbyWorkspacesRequest {
  /**
   * <p>Information about the standby WorkSpace that could not be created.</p>
   * @public
   */
  StandbyWorkspaceRequest?: StandbyWorkspace | undefined;

  /**
   * <p>The error code that is returned if the standby WorkSpace could not be created.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The text of the error message that is returned if the standby WorkSpace could not be created.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Information about the standby WorkSpace.</p>
 * @public
 */
export interface PendingCreateStandbyWorkspacesRequest {
  /**
   * <p>Describes the standby WorkSpace that was created.</p>
   *          <p>Because this operation is asynchronous, the identifier returned is not immediately
   *          available for use with other operations. For example, if you call
   *          <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html">
   *             DescribeWorkspaces</a>
   *          before the WorkSpace is created, the information returned can be incomplete. </p>
   * @public
   */
  UserName?: string | undefined;

  /**
   * <p>The identifier of the directory for the standby WorkSpace.</p>
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * <p>The operational state of the standby WorkSpace.</p>
   * @public
   */
  State?: WorkspaceState | undefined;

  /**
   * <p>The identifier of the standby WorkSpace.</p>
   * @public
   */
  WorkspaceId?: string | undefined;
}

/**
 * @public
 */
export interface CreateStandbyWorkspacesResult {
  /**
   * <p>Information about the standby WorkSpace that could not be created. </p>
   * @public
   */
  FailedStandbyRequests?: FailedCreateStandbyWorkspacesRequest[] | undefined;

  /**
   * <p>Information about the standby WorkSpace that was created.</p>
   * @public
   */
  PendingStandbyRequests?: PendingCreateStandbyWorkspacesRequest[] | undefined;
}

/**
 * @public
 */
export interface CreateTagsRequest {
  /**
   * <p>The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces,
   *          registered directories, images, custom bundles, IP access control groups, connection
   *          aliases, agentic persona configurations, agentic contexts (Markdown content files for
   *          agents), WorkSpace-enforced policies, and agent-enforced policies.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The tags. Each WorkSpaces resource can have a maximum of 50 tags.</p>
   * @public
   */
  Tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateTagsResult {}

/**
 * @public
 */
export interface CreateUpdatedWorkspaceImageRequest {
  /**
   * <p>The name of the new updated WorkSpace image.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>A description of whether updates for the WorkSpace image are available.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>The identifier of the source WorkSpace image.</p>
   * @public
   */
  SourceImageId: string | undefined;

  /**
   * <p>The tags that you want to add to the new updated WorkSpace image.</p>
   *          <note>
   *             <p>To add tags at the same time when you're creating the updated image, you must create
   *             an IAM policy that grants your IAM user permissions to use
   *                <code>workspaces:CreateTags</code>. </p>
   *          </note>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateUpdatedWorkspaceImageResult {
  /**
   * <p>The identifier of the new updated WorkSpace image.</p>
   * @public
   */
  ImageId?: string | undefined;
}

/**
 * @public
 */
export interface CreateWorkspaceBundleRequest {
  /**
   * <p>The name of the bundle.</p>
   * @public
   */
  BundleName: string | undefined;

  /**
   * <p>The description of the bundle.</p>
   * @public
   */
  BundleDescription: string | undefined;

  /**
   * <p>The identifier of the image that is used to create the bundle.</p>
   * @public
   */
  ImageId: string | undefined;

  /**
   * <p>Describes the compute type of the bundle.</p>
   * @public
   */
  ComputeType: ComputeType | undefined;

  /**
   * <p>Describes the user volume for a WorkSpace bundle.</p>
   * @public
   */
  UserStorage: UserStorage | undefined;

  /**
   * <p>Describes the root volume for a WorkSpace bundle.</p>
   * @public
   */
  RootStorage?: RootStorage | undefined;

  /**
   * <p>The tags associated with the bundle.</p>
   *          <note>
   *             <p>To add tags at the same time when you're creating the bundle, you must create an IAM policy that
   *             grants your IAM user permissions to use <code>workspaces:CreateTags</code>. </p>
   *          </note>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateWorkspaceBundleResult {
  /**
   * <p>Describes a WorkSpace bundle.</p>
   * @public
   */
  WorkspaceBundle?: WorkspaceBundle | undefined;
}

/**
 * @public
 */
export interface CreateWorkspaceEnforcedPolicyRequest {
  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the operation completes no more than one time. If this token matches a previous request with the same parameters, the service returns the result of that request and doesn't create another WorkSpace-enforced policy.</p>
   *          <p>If you reuse the token with different parameters, the operation returns <code>ValidationException</code>. If you deleted the policy created with this token, the operation returns <code>ConflictException</code>.</p>
   * @public
   */
  ClientToken?: string | undefined;

  /**
   * <p>The name of the WorkSpace-enforced policy.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>Specifies the policy document, in JSON format, that defines the enforced policy. It can be up to 65,536 characters long and can't contain control characters other than tab, line feed, and carriage return.</p>
   * @public
   */
  PolicyBody: string | undefined;

  /**
   * <p>The tags to add to the WorkSpace-enforced policy. Each tag key can appear only once.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * <p>Summary information about a WorkSpace-enforced policy.</p>
 * @public
 */
export interface WorkspaceEnforcedPolicySummary {
  /**
   * <p>The identifier of the WorkSpace-enforced policy.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the WorkSpace-enforced policy.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The time when the WorkSpace-enforced policy was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The owner of the WorkSpace-enforced policy:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>SELF</code> – Your account owns the policy.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AMAZON</code> – Amazon owns the policy. You can use it, but you can't change or delete it.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Owner: ResourceOwnerType | undefined;
}

/**
 * @public
 */
export interface CreateWorkspaceEnforcedPolicyResult {
  /**
   * <p>Summary information about the new policy. The response doesn't include the policy document.</p>
   * @public
   */
  PolicySummary: WorkspaceEnforcedPolicySummary | undefined;
}

/**
 * @public
 */
export interface CreateWorkspaceImageRequest {
  /**
   * <p>The name of the new WorkSpace image.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The description of the new WorkSpace image.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>The identifier of the source WorkSpace</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The tags that you want to add to the new WorkSpace image.
   *          To add tags when you're creating the image, you must create an IAM policy that grants
   *          your IAM user permission to use <code>workspaces:CreateTags</code>.</p>
   * @public
   */
  Tags?: Tag[] | undefined;
}

/**
 * <p>The operating system that the image is running.</p>
 * @public
 */
export interface OperatingSystem {
  /**
   * <p>The operating system.</p>
   * @public
   */
  Type?: OperatingSystemType | undefined;
}

/**
 * @public
 */
export interface CreateWorkspaceImageResult {
  /**
   * <p>The identifier of the new WorkSpace image.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The name of the image.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description of the image.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The operating system that the image is running.</p>
   * @public
   */
  OperatingSystem?: OperatingSystem | undefined;

  /**
   * <p>The availability status of the image.</p>
   * @public
   */
  State?: WorkspaceImageState | undefined;

  /**
   * <p>Specifies whether the image is running on dedicated hardware.
   *          When Bring Your Own License (BYOL) is enabled, this value is set
   *          to DEDICATED. For more information, see
   *          <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.htm">
   *             Bring Your Own Windows Desktop Images.</a>.</p>
   * @public
   */
  RequiredTenancy?: WorkspaceImageRequiredTenancy | undefined;

  /**
   * <p>The date when the image was created.</p>
   * @public
   */
  Created?: Date | undefined;

  /**
   * <p>The identifier of the Amazon Web Services account that owns the image.</p>
   * @public
   */
  OwnerAccountId?: string | undefined;
}

/**
 * <p>Describes the Global Accelerator for WorkSpaces.</p>
 * @public
 */
export interface GlobalAcceleratorForWorkSpace {
  /**
   * <p>Indicates if Global Accelerator for WorkSpaces is enabled, disabled,
   *          or the same mode as the associated directory.</p>
   * @public
   */
  Mode: AGAModeForWorkSpaceEnum | undefined;

  /**
   * <p>Indicates the preferred protocol for Global Accelerator.</p>
   * @public
   */
  PreferredProtocol?: AGAPreferredProtocolForWorkSpace | undefined;
}

/**
 * <p>Describes a WorkSpace.</p>
 * @public
 */
export interface WorkspaceProperties {
  /**
   * <p>The running mode. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/running-mode.html">Manage the WorkSpace Running
   *          Mode</a>.</p>
   *          <note>
   *             <p>The <code>MANUAL</code> value is only supported by Amazon WorkSpaces Core. Contact
   *             your account team to be allow-listed to use this value. For more information, see
   *             <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p>
   *          </note>
   *          <p>Review your running mode to ensure you are using one that is optimal for your needs and
   *          budget. For more information on switching running modes, see <a href="http://aws.amazon.com/workspaces-family/workspaces/faqs/#:~:text=Can%20I%20switch%20between%20hourly%20and%20monthly%20billing%20on%20WorkSpaces%20Personal%3F"> Can I switch between hourly and monthly billing?</a>
   *          </p>
   * @public
   */
  RunningMode?: RunningMode | undefined;

  /**
   * <p>The time after a user logs off when WorkSpaces are automatically stopped. Configured in
   *          60-minute intervals.</p>
   * @public
   */
  RunningModeAutoStopTimeoutInMinutes?: number | undefined;

  /**
   * <p>The size of the root volume. For important information about how to modify the size of
   *          the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a
   *          WorkSpace</a>.</p>
   * @public
   */
  RootVolumeSizeGib?: number | undefined;

  /**
   * <p>The size of the user storage. For important information about how to modify the size of
   *          the root and user volumes, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/modify-workspaces.html">Modify a
   *          WorkSpace</a>.</p>
   * @public
   */
  UserVolumeSizeGib?: number | undefined;

  /**
   * <p>The compute type. For more information, see <a href="http://aws.amazon.com/workspaces/details/#Amazon_WorkSpaces_Bundles">Amazon WorkSpaces
   *          Bundles</a>.</p>
   * @public
   */
  ComputeTypeName?: Compute | undefined;

  /**
   * <p>The protocol. For more information, see
   *          <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-protocols.html">
   *             Protocols for Amazon WorkSpaces</a>.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>Only available for WorkSpaces created with PCoIP bundles.</p>
   *                </li>
   *                <li>
   *                   <p>The <code>Protocols</code> property is case sensitive. Make sure you specify <code>PCOIP</code> or <code>WSP</code>. To use DCV, specify <code>WSP</code>.</p>
   *                </li>
   *                <li>
   *                   <p>Unavailable for Windows 7 WorkSpaces and WorkSpaces using GPU-based bundles
   *                (Graphics, GraphicsPro, Graphics.g4dn, GraphicsPro.g4dn, Graphics.g6, and Graphics.g7).</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  Protocols?: Protocol[] | undefined;

  /**
   * <p>The name of the operating system.</p>
   * @public
   */
  OperatingSystemName?: OperatingSystemName | undefined;

  /**
   * <p>Indicates the Global Accelerator properties.</p>
   * @public
   */
  GlobalAccelerator?: GlobalAcceleratorForWorkSpace | undefined;

  /**
   * <p>Specifies whether nested virtualization is enabled for the WorkSpace.</p>
   *          <p>For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/nested-virtualization.html">Nested virtualization
   *          for Amazon WorkSpaces</a>.</p>
   * @public
   */
  NestedVirtualizationEnabled?: boolean | undefined;
}

/**
 * <p>Describes the information used to create a WorkSpace.</p>
 * @public
 */
export interface WorkspaceRequest {
  /**
   * <p>The identifier of the Directory Service directory for the WorkSpace. You can use <a>DescribeWorkspaceDirectories</a> to list the available directories.</p>
   * @public
   */
  DirectoryId: string | undefined;

  /**
   * <p>The user name of the user for the WorkSpace. This user name must exist in the Directory Service directory for the WorkSpace.</p>
   *          <p>The username is not case-sensitive, but we recommend matching the case in the Directory Service directory to avoid potential incompatibilities.</p>
   *          <p>The reserved keyword, <code>[UNDEFINED]</code>, is used when creating user-decoupled WorkSpaces.</p>
   * @public
   */
  UserName: string | undefined;

  /**
   * <p>The identifier of the bundle for the WorkSpace. You can use <a>DescribeWorkspaceBundles</a> to list the available bundles.</p>
   * @public
   */
  BundleId: string | undefined;

  /**
   * <p>The ARN of the symmetric KMS key used to encrypt data stored on your WorkSpace.
   *          Amazon WorkSpaces does not support asymmetric KMS keys.</p>
   * @public
   */
  VolumeEncryptionKey?: string | undefined;

  /**
   * <p>Indicates whether the data stored on the user volume is encrypted.</p>
   * @public
   */
  UserVolumeEncryptionEnabled?: boolean | undefined;

  /**
   * <p>Indicates whether the data stored on the root volume is encrypted.</p>
   * @public
   */
  RootVolumeEncryptionEnabled?: boolean | undefined;

  /**
   * <p>The WorkSpace properties.</p>
   * @public
   */
  WorkspaceProperties?: WorkspaceProperties | undefined;

  /**
   * <p>The tags for the WorkSpace.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The name of the user-decoupled WorkSpace.</p>
   *          <note>
   *             <p>
   *                <code>WorkspaceName</code> is required if <code>UserName</code> is
   *             <code>[UNDEFINED]</code> for user-decoupled WorkSpaces.
   *             <code>WorkspaceName</code> is not applicable if <code>UserName</code> is specified
   *             for user-assigned WorkSpaces.</p>
   *          </note>
   * @public
   */
  WorkspaceName?: string | undefined;

  /**
   * <p>The IPv6 address for the WorkSpace.</p>
   * @public
   */
  Ipv6Address?: string | undefined;

  /**
   * <p>The identifier of the agentic persona configuration to apply when you create the WorkSpace. If you omit this field, the service creates the WorkSpace without a persona configuration.</p>
   *          <p>The persona configuration must be in your account, and your account must have its agentic models set up. The models in the persona configuration must be allowed for your account, and its connectors must be activated.</p>
   *          <p>The bundle must meet all of these requirements:</p>
   *          <ul>
   *             <li>
   *                <p>It runs Windows Server 2025.</p>
   *             </li>
   *             <li>
   *                <p>It uses the DCV (formerly WSP) protocol.</p>
   *             </li>
   *             <li>
   *                <p>It isn't a Bring Your Own License or Bring Your Own Protocol bundle.</p>
   *             </li>
   *             <li>
   *                <p>It doesn't use the Value, Standard, or Performance compute type.</p>
   *             </li>
   *          </ul>
   *          <p>If the persona configuration isn't found or your account can't use it, the request is listed in <code>FailedRequests</code> with the error code <code>AgenticWorkspaceInvalidPersona</code>, and the WorkSpace isn't created. An unsupported bundle is also listed in <code>FailedRequests</code>, and the WorkSpace isn't created.</p>
   *          <p>A WorkSpace that you create with a persona configuration has the <code>AGENTIC</code> category. If you delete the persona configuration before the WorkSpace is provisioned, the WorkSpace goes to the <code>ERROR</code> state with the error code <code>AgenticConfiguration.PersonaNotFound</code>.</p>
   * @public
   */
  AgenticPersonaConfigurationId?: string | undefined;
}

/**
 * @public
 */
export interface CreateWorkspacesRequest {
  /**
   * <p>The WorkSpaces to create. You can specify up to 25 WorkSpaces.</p>
   * @public
   */
  Workspaces: WorkspaceRequest[] | undefined;
}

/**
 * <p>Describes a WorkSpace that cannot be created.</p>
 * @public
 */
export interface FailedCreateWorkspaceRequest {
  /**
   * <p>Information about the WorkSpace.</p>
   * @public
   */
  WorkspaceRequest?: WorkspaceRequest | undefined;

  /**
   * <p>The error code that is returned if the WorkSpace cannot be created.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The text of the error message that is returned if the WorkSpace cannot be
   *          created.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Describes the data replication settings.</p>
 * @public
 */
export interface DataReplicationSettings {
  /**
   * <p>Indicates whether data replication is enabled, and if enabled, the type of data replication.</p>
   * @public
   */
  DataReplication?: DataReplication | undefined;

  /**
   * <p>The date and time at which the last successful snapshot was taken of the
   *          primary WorkSpace used for replicating data.</p>
   * @public
   */
  RecoverySnapshotTime?: Date | undefined;
}

/**
 * <p>Describes a WorkSpace modification.</p>
 * @public
 */
export interface ModificationState {
  /**
   * <p>The WorkSpace property being modified.</p>
   * @public
   */
  Resource?: ModificationResourceEnum | undefined;

  /**
   * <p>The modification state.</p>
   * @public
   */
  State?: ModificationStateEnum | undefined;
}

/**
 * <p>Describes the related WorkSpace. The related WorkSpace could be a standby WorkSpace or
 *          primary WorkSpace related to the specified WorkSpace.</p>
 * @public
 */
export interface RelatedWorkspaceProperties {
  /**
   * <p>The identifier of the related WorkSpace.</p>
   * @public
   */
  WorkspaceId?: string | undefined;

  /**
   * <p>The Region of the related WorkSpace.</p>
   * @public
   */
  Region?: string | undefined;

  /**
   * <p>Indicates the state of the WorkSpace.</p>
   * @public
   */
  State?: WorkspaceState | undefined;

  /**
   * <p>Indicates the type of WorkSpace.</p>
   * @public
   */
  Type?: StandbyWorkspaceRelationshipType | undefined;
}

/**
 * <p>Describes the properties of the related standby WorkSpaces. </p>
 * @public
 */
export interface StandbyWorkspacesProperties {
  /**
   * <p>The identifier of the standby WorkSpace</p>
   * @public
   */
  StandbyWorkspaceId?: string | undefined;

  /**
   * <p>Indicates whether data replication is enabled, and if enabled, the type of data replication.</p>
   * @public
   */
  DataReplication?: DataReplication | undefined;

  /**
   * <p>The date and time at which the last successful snapshot was taken of the
   *          primary WorkSpace used for replicating data.</p>
   * @public
   */
  RecoverySnapshotTime?: Date | undefined;
}

/**
 * <p>Describes a WorkSpace.</p>
 * @public
 */
export interface Workspace {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId?: string | undefined;

  /**
   * <p>The identifier of the Directory Service directory for the WorkSpace.</p>
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * <p>The user for the WorkSpace.</p>
   * @public
   */
  UserName?: string | undefined;

  /**
   * <p>The IP address of the WorkSpace.</p>
   * @public
   */
  IpAddress?: string | undefined;

  /**
   * <p>The IPv6 address of the WorkSpace.</p>
   * @public
   */
  Ipv6Address?: string | undefined;

  /**
   * <p>The operational state of the WorkSpace.</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>PENDING</code> – The WorkSpace is in a waiting state (for example, the WorkSpace is being created).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AVAILABLE</code> – The WorkSpace is running and has passed the health checks.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>IMPAIRED</code> – Refer to <code>UNHEALTHY</code> state.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>UNHEALTHY</code> – The WorkSpace is not responding to health checks.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>REBOOTING</code> – The WorkSpace is being rebooted (restarted).</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>STARTING</code> – The WorkSpace is starting up and health checks are being run.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>REBUILDING</code> – The WorkSpace is being rebuilt.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>RESTORING</code> – The WorkSpace is being restored.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>MAINTENANCE</code> – The WorkSpace is undergoing scheduled maintenance by Amazon Web Services.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ADMIN_MAINTENANCE</code>  – The WorkSpace is undergoing maintenance by the WorkSpaces administrator.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>TERMINATING</code> – The WorkSpace is being deleted.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>TERMINATED</code> – The WorkSpace has been deleted.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>SUSPENDED</code> – The WorkSpace has been suspended for image creation.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>UPDATING</code> – The WorkSpace is undergoing an update.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>STOPPING</code> – The WorkSpace is being stopped.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>STOPPED</code> – The WorkSpace has been stopped.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>ERROR </code> – The WorkSpace is an error state (for example, an error occurred during startup).</p>
   *             </li>
   *          </ul>
   *          <note>
   *             <p>After a WorkSpace is terminated, the <code>TERMINATED</code> state is returned only
   *             briefly before the WorkSpace directory metadata is cleaned up, so this state is rarely
   *             returned. To confirm that a WorkSpace is terminated, check for the WorkSpace ID by using
   *                <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaces.html">
   *                DescribeWorkSpaces</a>. If the WorkSpace ID isn't returned, then the WorkSpace
   *             has been successfully terminated.</p>
   *          </note>
   * @public
   */
  State?: WorkspaceState | undefined;

  /**
   * <p>The identifier of the bundle used to create the WorkSpace.</p>
   * @public
   */
  BundleId?: string | undefined;

  /**
   * <p>The identifier of the subnet for the WorkSpace.</p>
   * @public
   */
  SubnetId?: string | undefined;

  /**
   * <p>The text of the error message that is returned if the WorkSpace cannot be
   *          created.</p>
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * <p>The error code that is returned if the WorkSpace cannot be created.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The name of the WorkSpace, as seen by the operating system. The format of this name
   *          varies. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/launch-workspaces-tutorials.html"> Launch a
   *             WorkSpace</a>. </p>
   * @public
   */
  ComputerName?: string | undefined;

  /**
   * <p>The ARN of the symmetric KMS key used to encrypt data stored on your WorkSpace.
   *          Amazon WorkSpaces does not support asymmetric KMS keys.</p>
   * @public
   */
  VolumeEncryptionKey?: string | undefined;

  /**
   * <p>Indicates whether the data stored on the user volume is encrypted.</p>
   * @public
   */
  UserVolumeEncryptionEnabled?: boolean | undefined;

  /**
   * <p>Indicates whether the data stored on the root volume is encrypted.</p>
   * @public
   */
  RootVolumeEncryptionEnabled?: boolean | undefined;

  /**
   * <p>The name of the user-decoupled WorkSpace.</p>
   * @public
   */
  WorkspaceName?: string | undefined;

  /**
   * <p>The properties of the WorkSpace.</p>
   * @public
   */
  WorkspaceProperties?: WorkspaceProperties | undefined;

  /**
   * <p>The modification states of the WorkSpace.</p>
   * @public
   */
  ModificationStates?: ModificationState[] | undefined;

  /**
   * <p>The standby WorkSpace or primary WorkSpace related to the specified WorkSpace.</p>
   * @public
   */
  RelatedWorkspaces?: RelatedWorkspaceProperties[] | undefined;

  /**
   * <p>Indicates the settings of the data replication.</p>
   * @public
   */
  DataReplicationSettings?: DataReplicationSettings | undefined;

  /**
   * <p>The properties of the standby WorkSpace</p>
   * @public
   */
  StandbyWorkspacesProperties?: StandbyWorkspacesProperties[] | undefined;

  /**
   * <p>The category of the WorkSpace: <code>PERSONAL</code> or <code>AGENTIC</code>.</p>
   * @public
   */
  WorkspaceCategory?: WorkspaceCategory | undefined;
}

/**
 * @public
 */
export interface CreateWorkspacesResult {
  /**
   * <p>Information about the WorkSpaces that could not be created.</p>
   * @public
   */
  FailedRequests?: FailedCreateWorkspaceRequest[] | undefined;

  /**
   * <p>Information about the WorkSpaces that were created.</p>
   *          <p>Because this operation is asynchronous, the identifier returned is not immediately
   *          available for use with other operations. For example, if you call <a>DescribeWorkspaces</a> before the WorkSpace is created, the information returned
   *          can be incomplete.</p>
   * @public
   */
  PendingRequests?: Workspace[] | undefined;
}

/**
 * <p>Describes the timeout settings for a pool of WorkSpaces.</p>
 * @public
 */
export interface TimeoutSettings {
  /**
   * <p>Specifies the amount of time, in seconds, that a streaming session remains active after users disconnect.
   *          If users try to reconnect to the streaming session after a disconnection or network interruption
   *          within the time set, they are connected to their previous session. Otherwise, they are connected
   *          to a new session with a new streaming instance.</p>
   * @public
   */
  DisconnectTimeoutInSeconds?: number | undefined;

  /**
   * <p>The amount of time in seconds a connection will stay active while idle.</p>
   * @public
   */
  IdleDisconnectTimeoutInSeconds?: number | undefined;

  /**
   * <p>Specifies the maximum amount of time, in seconds, that a streaming session can remain active.
   *          If users are still connected to a streaming instance five minutes before this limit is reached,
   *          they are prompted to save any open documents before being disconnected. After this time elapses,
   *          the instance is terminated and replaced by a new instance.</p>
   * @public
   */
  MaxUserDurationInSeconds?: number | undefined;
}

/**
 * @public
 */
export interface CreateWorkspacesPoolRequest {
  /**
   * <p>The name of the pool.</p>
   * @public
   */
  PoolName: string | undefined;

  /**
   * <p>The pool description.</p>
   * @public
   */
  Description: string | undefined;

  /**
   * <p>The identifier of the bundle for the pool.</p>
   * @public
   */
  BundleId: string | undefined;

  /**
   * <p>The identifier of the directory for the pool.</p>
   * @public
   */
  DirectoryId: string | undefined;

  /**
   * <p>The user capacity of the pool.</p>
   * @public
   */
  Capacity: Capacity | undefined;

  /**
   * <p>The tags for the pool.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>Indicates the application settings of the pool.</p>
   * @public
   */
  ApplicationSettings?: ApplicationSettingsRequest | undefined;

  /**
   * <p>Indicates the timeout settings of the pool.</p>
   * @public
   */
  TimeoutSettings?: TimeoutSettings | undefined;

  /**
   * <p>The running mode for the pool.</p>
   * @public
   */
  RunningMode?: PoolsRunningMode | undefined;
}

/**
 * <p>Describes a pool error.</p>
 * @public
 */
export interface WorkspacesPoolError {
  /**
   * <p>The error code.</p>
   * @public
   */
  ErrorCode?: WorkspacesPoolErrorCode | undefined;

  /**
   * <p>The error message.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Describes a pool of WorkSpaces.</p>
 * @public
 */
export interface WorkspacesPool {
  /**
   * <p>The identifier of a pool.</p>
   * @public
   */
  PoolId: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) for the pool.</p>
   * @public
   */
  PoolArn: string | undefined;

  /**
   * <p>The capacity status for the pool</p>
   * @public
   */
  CapacityStatus: CapacityStatus | undefined;

  /**
   * <p>The name of the pool.</p>
   * @public
   */
  PoolName: string | undefined;

  /**
   * <p>The description of the pool.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The current state of the pool.</p>
   * @public
   */
  State: WorkspacesPoolState | undefined;

  /**
   * <p>The time the pool was created.</p>
   * @public
   */
  CreatedAt: Date | undefined;

  /**
   * <p>The identifier of the bundle used by the pool.</p>
   * @public
   */
  BundleId: string | undefined;

  /**
   * <p>The identifier of the directory used by the pool.</p>
   * @public
   */
  DirectoryId: string | undefined;

  /**
   * <p>The pool errors.</p>
   * @public
   */
  Errors?: WorkspacesPoolError[] | undefined;

  /**
   * <p>The persistent application settings for users of the pool.</p>
   * @public
   */
  ApplicationSettings?: ApplicationSettingsResponse | undefined;

  /**
   * <p>The amount of time that a pool session remains active after users disconnect.
   *          If they try to reconnect to the pool session after a disconnection or network interruption
   *          within this time interval, they are connected to their previous session.
   *          Otherwise, they are connected to a new session with a new pool instance.</p>
   * @public
   */
  TimeoutSettings?: TimeoutSettings | undefined;

  /**
   * <p>The running mode of the pool.</p>
   * @public
   */
  RunningMode: PoolsRunningMode | undefined;
}

/**
 * @public
 */
export interface CreateWorkspacesPoolResult {
  /**
   * <p>Indicates the pool to create.</p>
   * @public
   */
  WorkspacesPool?: WorkspacesPool | undefined;
}

/**
 * <p>Describes in-depth details about the error. These details include the
 *          possible causes of the error and troubleshooting information.</p>
 * @public
 */
export interface CustomWorkspaceImageImportErrorDetails {
  /**
   * <p>The error code that is returned for the image import.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The text of the error message that is returned for the image import.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Returns default client branding attributes that were imported. These attributes display
 *          on the client login screen.</p>
 *          <important>
 *             <p>Client branding attributes are public facing. Ensure that you don't include sensitive
 *             information.</p>
 *          </important>
 * @public
 */
export interface DefaultClientBrandingAttributes {
  /**
   * <p>The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p>
   * @public
   */
  LogoUrl?: string | undefined;

  /**
   * <p>The support email. The company's customer support email address.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>In each platform type, the <code>SupportEmail</code> and
   *                      <code>SupportLink</code> parameters are mutually exclusive. You can specify one
   *                   parameter for each platform type, but not both.</p>
   *                </li>
   *                <li>
   *                   <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  SupportEmail?: string | undefined;

  /**
   * <p>The support link. The link for the company's customer support page for their
   *          WorkSpace.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>In each platform type, the <code>SupportEmail</code> and
   *                      <code>SupportLink</code> parameters are mutually exclusive.You can specify one
   *                   parameter for each platform type, but not both.</p>
   *                </li>
   *                <li>
   *                   <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  SupportLink?: string | undefined;

  /**
   * <p>The forgotten password link. This is the web address that users can go to if they forget
   *          the password for their WorkSpace.</p>
   * @public
   */
  ForgotPasswordLink?: string | undefined;

  /**
   * <p>The login message. Specified as a key value pair, in which the key is a locale and the
   *          value is the localized message for that locale. The only key supported is
   *          <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em,
   *             i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.</p>
   * @public
   */
  LoginMessage?: Record<string, string> | undefined;
}

/**
 * <p>The default client branding attributes to be imported. These attributes display on the
 *          client login screen.</p>
 *          <important>
 *             <p>Client branding attributes are public facing. Ensure that you do not include
 *             sensitive information.</p>
 *          </important>
 * @public
 */
export interface DefaultImportClientBrandingAttributes {
  /**
   * <p>The logo. The only image format accepted is a binary data object that is converted from a <code>.png</code> file.</p>
   * @public
   */
  Logo?: Uint8Array | undefined;

  /**
   * <p>The support email. The company's customer support email address.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>In each platform type, the <code>SupportEmail</code> and
   *                      <code>SupportLink</code> parameters are mutually exclusive. You can specify one
   *                   parameter for each platform type, but not both.</p>
   *                </li>
   *                <li>
   *                   <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  SupportEmail?: string | undefined;

  /**
   * <p>The support link. The link for the company's customer support page for their
   *          WorkSpace.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>In each platform type, the <code>SupportEmail</code> and
   *                      <code>SupportLink</code> parameters are mutually exclusive. You can specify one
   *                   parameter for each platform type, but not both.</p>
   *                </li>
   *                <li>
   *                   <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  SupportLink?: string | undefined;

  /**
   * <p>The forgotten password link. This is the web address that users can go to if they forget
   *          the password for their WorkSpace.</p>
   * @public
   */
  ForgotPasswordLink?: string | undefined;

  /**
   * <p>The login message. Specified as a key value pair, in which the key is a locale and the
   *          value is the localized message for that locale. The only key supported is
   *          <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em,
   *             i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.</p>
   * @public
   */
  LoginMessage?: Record<string, string> | undefined;
}

/**
 * <p>Describes the default values that are used to create WorkSpaces. For more information,
 *          see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/update-directory-details.html">Update Directory
 *             Details for Your WorkSpaces</a>.</p>
 * @public
 */
export interface DefaultWorkspaceCreationProperties {
  /**
   * <p>Specifies whether to automatically assign an Elastic public IP address to WorkSpaces in
   *          this directory by default. If enabled, the Elastic public IP address allows outbound
   *          internet access from your WorkSpaces when you’re using an internet gateway in the Amazon
   *          VPC in which your WorkSpaces are located. If you're using a Network Address Translation
   *          (NAT) gateway for outbound internet access from your VPC, or if your WorkSpaces are in
   *          public subnets and you manually assign them Elastic IP addresses, you should disable this
   *          setting. This setting applies to new WorkSpaces that you launch or to existing WorkSpaces
   *          that you rebuild. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-vpc.html"> Configure a VPC for
   *             Amazon WorkSpaces</a>.</p>
   * @public
   */
  EnableInternetAccess?: boolean | undefined;

  /**
   * <p>The organizational unit (OU) in the directory for the WorkSpace machine accounts.</p>
   * @public
   */
  DefaultOu?: string | undefined;

  /**
   * <p>The identifier of the default security group to apply to WorkSpaces when they are
   *          created. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/amazon-workspaces-security-groups.html"> Security
   *             Groups for Your WorkSpaces</a>.</p>
   * @public
   */
  CustomSecurityGroupId?: string | undefined;

  /**
   * <p>Specifies whether WorkSpace users are local administrators on their WorkSpaces.</p>
   * @public
   */
  UserEnabledAsLocalAdministrator?: boolean | undefined;

  /**
   * <p>Specifies whether maintenance mode is enabled for WorkSpaces. For more information, see
   *             <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspace-maintenance.html">WorkSpace
   *             Maintenance</a>.</p>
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
export interface DeleteAccountLinkInvitationRequest {
  /**
   * <p>The identifier of the account link.</p>
   * @public
   */
  LinkId: string | undefined;

  /**
   * <p>A string of up to 64 ASCII characters that Amazon WorkSpaces uses to ensure idempotent creation.</p>
   * @public
   */
  ClientToken?: string | undefined;
}

/**
 * @public
 */
export interface DeleteAccountLinkInvitationResult {
  /**
   * <p>Information about the account link.</p>
   * @public
   */
  AccountLink?: AccountLink | undefined;
}

/**
 * @public
 */
export interface DeleteAgentEnforcedPolicyRequest {
  /**
   * <p>The identifier of the policy.</p>
   * @public
   */
  PolicyId: string | undefined;
}

/**
 * @public
 */
export interface DeleteAgentEnforcedPolicyResult {}

/**
 * @public
 */
export interface DeleteAgenticContextRequest {
  /**
   * <p>The identifier of the context.</p>
   * @public
   */
  AgenticContextId: string | undefined;
}

/**
 * @public
 */
export interface DeleteAgenticContextResult {}

/**
 * @public
 */
export interface DeleteAgenticPersonaConfigurationRequest {
  /**
   * <p>The identifier of the persona configuration.</p>
   * @public
   */
  AgenticPersonaConfigurationId: string | undefined;
}

/**
 * @public
 */
export interface DeleteAgenticPersonaConfigurationResult {}

/**
 * @public
 */
export interface DeleteClientBrandingRequest {
  /**
   * <p>The directory identifier of the WorkSpace for which you want to delete client
   *          branding.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The device type for which you want to delete client branding.</p>
   * @public
   */
  Platforms: ClientDeviceType[] | undefined;
}

/**
 * @public
 */
export interface DeleteClientBrandingResult {}

/**
 * @public
 */
export interface DeleteConnectClientAddInRequest {
  /**
   * <p>The identifier of the client add-in to delete.</p>
   * @public
   */
  AddInId: string | undefined;

  /**
   * <p>The directory identifier for which the client add-in is configured.</p>
   * @public
   */
  ResourceId: string | undefined;
}

/**
 * @public
 */
export interface DeleteConnectClientAddInResult {}

/**
 * @public
 */
export interface DeleteConnectionAliasRequest {
  /**
   * <p>The identifier of the connection alias to delete.</p>
   * @public
   */
  AliasId: string | undefined;
}

/**
 * @public
 */
export interface DeleteConnectionAliasResult {}

/**
 * @public
 */
export interface DeleteIpGroupRequest {
  /**
   * <p>The identifier of the IP access control group.</p>
   * @public
   */
  GroupId: string | undefined;
}

/**
 * @public
 */
export interface DeleteIpGroupResult {}

/**
 * @public
 */
export interface DeleteTagsRequest {
  /**
   * <p>The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces,
   *          registered directories, images, custom bundles, IP access control groups, connection
   *          aliases, agentic persona configurations, agentic contexts (Markdown content files for
   *          agents), WorkSpace-enforced policies, and agent-enforced policies.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The tag keys.</p>
   * @public
   */
  TagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteTagsResult {}

/**
 * @public
 */
export interface DeleteWorkspaceBundleRequest {
  /**
   * <p>The identifier of the bundle.</p>
   * @public
   */
  BundleId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteWorkspaceBundleResult {}

/**
 * @public
 */
export interface DeleteWorkspaceEnforcedPolicyRequest {
  /**
   * <p>The identifier of the policy.</p>
   * @public
   */
  PolicyId: string | undefined;
}

/**
 * @public
 */
export interface DeleteWorkspaceEnforcedPolicyResult {}

/**
 * @public
 */
export interface DeleteWorkspaceImageRequest {
  /**
   * <p>The identifier of the image.</p>
   * @public
   */
  ImageId: string | undefined;
}

/**
 * @public
 */
export interface DeleteWorkspaceImageResult {}

/**
 * @public
 */
export interface DeployWorkspaceApplicationsRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>Indicates whether the force flag is applied for the specified WorkSpace. When the force flag is enabled,
   *          it allows previously failed deployments to be retried.</p>
   * @public
   */
  Force?: boolean | undefined;
}

/**
 * <p>Describes the WorkSpace application deployment.</p>
 * @public
 */
export interface WorkSpaceApplicationDeployment {
  /**
   * <p>The associations between the applications and the associated resources.</p>
   * @public
   */
  Associations?: WorkspaceResourceAssociation[] | undefined;
}

/**
 * @public
 */
export interface DeployWorkspaceApplicationsResult {
  /**
   * <p>The list of deployed associations and information about them.</p>
   * @public
   */
  Deployment?: WorkSpaceApplicationDeployment | undefined;
}

/**
 * @public
 */
export interface DeregisterWorkspaceDirectoryRequest {
  /**
   * <p>The identifier of the directory. If any WorkSpaces are registered to this directory, you
   *          must remove them before you deregister the directory, or you will receive an
   *          OperationNotSupportedException error.</p>
   * @public
   */
  DirectoryId: string | undefined;
}

/**
 * @public
 */
export interface DeregisterWorkspaceDirectoryResult {}

/**
 * @public
 */
export interface DescribeAccountRequest {}

/**
 * @public
 */
export interface DescribeAccountResult {
  /**
   * <p>The status of BYOL (whether BYOL is enabled or disabled).</p>
   * @public
   */
  DedicatedTenancySupport?: DedicatedTenancySupportResultEnum | undefined;

  /**
   * <p>The IP address range, specified as an IPv4 CIDR block, used for the management network
   *          interface.</p>
   *          <p>The management network interface is connected to a secure Amazon WorkSpaces management
   *          network. It is used for interactive streaming of the WorkSpace desktop to Amazon WorkSpaces
   *          clients, and to allow Amazon WorkSpaces to manage the WorkSpace.</p>
   * @public
   */
  DedicatedTenancyManagementCidrRange?: string | undefined;

  /**
   * <p>The type of linked account.</p>
   * @public
   */
  DedicatedTenancyAccountType?: DedicatedTenancyAccountType | undefined;

  /**
   * <p>The text message to describe the status of BYOL.</p>
   * @public
   */
  Message?: string | undefined;
}

/**
 * @public
 */
export interface DescribeAccountModificationsRequest {
  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeAccountModificationsResult {
  /**
   * <p>The list of modifications to the configuration of BYOL.</p>
   * @public
   */
  AccountModifications?: AccountModification[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationAssociationsRequest {
  /**
   * <p>The maximum number of associations to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The identifier of the specified application.</p>
   * @public
   */
  ApplicationId: string | undefined;

  /**
   * <p>The resource type of the associated resources.</p>
   * @public
   */
  AssociatedResourceTypes: ApplicationAssociatedResourceType[] | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationAssociationsResult {
  /**
   * <p>List of associations and information about them.</p>
   * @public
   */
  Associations?: ApplicationResourceAssociation[] | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationsRequest {
  /**
   * <p>The identifiers of one or more applications.</p>
   * @public
   */
  ApplicationIds?: string[] | undefined;

  /**
   * <p>The compute types supported by the applications.</p>
   * @public
   */
  ComputeTypeNames?: Compute[] | undefined;

  /**
   * <p>The license availability for the applications.</p>
   * @public
   */
  LicenseType?: WorkSpaceApplicationLicenseType | undefined;

  /**
   * <p>The operating systems supported by the applications.</p>
   * @public
   */
  OperatingSystemNames?: OperatingSystemName[] | undefined;

  /**
   * <p>The owner of the applications.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The maximum number of applications to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Describes the WorkSpace application.</p>
 * @public
 */
export interface WorkSpaceApplication {
  /**
   * <p>The identifier of the application.</p>
   * @public
   */
  ApplicationId?: string | undefined;

  /**
   * <p>The time the application is created.</p>
   * @public
   */
  Created?: Date | undefined;

  /**
   * <p>The description of the WorkSpace application.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The license availability for the applications.</p>
   * @public
   */
  LicenseType?: WorkSpaceApplicationLicenseType | undefined;

  /**
   * <p>The name of the WorkSpace application.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The owner of the WorkSpace application.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The status of WorkSpace application.</p>
   * @public
   */
  State?: WorkSpaceApplicationState | undefined;

  /**
   * <p>The supported compute types of the WorkSpace application.</p>
   * @public
   */
  SupportedComputeTypeNames?: Compute[] | undefined;

  /**
   * <p>The supported operating systems of the WorkSpace application.</p>
   * @public
   */
  SupportedOperatingSystemNames?: OperatingSystemName[] | undefined;
}

/**
 * @public
 */
export interface DescribeApplicationsResult {
  /**
   * <p>List of information about the specified applications.</p>
   * @public
   */
  Applications?: WorkSpaceApplication[] | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeBundleAssociationsRequest {
  /**
   * <p>The identifier of the bundle.</p>
   * @public
   */
  BundleId: string | undefined;

  /**
   * <p>The resource types of the associated resource.</p>
   * @public
   */
  AssociatedResourceTypes: BundleAssociatedResourceType[] | undefined;
}

/**
 * @public
 */
export interface DescribeBundleAssociationsResult {
  /**
   * <p>List of information about the specified associations.</p>
   * @public
   */
  Associations?: BundleResourceAssociation[] | undefined;
}

/**
 * @public
 */
export interface DescribeClientBrandingRequest {
  /**
   * <p>The directory identifier of the WorkSpace for which you want to view client branding
   *          information.</p>
   * @public
   */
  ResourceId: string | undefined;
}

/**
 * <p>The client branding attributes for iOS device types. These attributes are displayed on
 *          the iOS client login screen only.</p>
 *          <important>
 *             <p>Client branding attributes are public facing. Ensure you do not include sensitive
 *             information.</p>
 *          </important>
 * @public
 */
export interface IosClientBrandingAttributes {
  /**
   * <p>The logo. This is the standard-resolution display that has a 1:1 pixel density
   *          (or @1x), where one pixel is equal
   *          to one point. The only image format accepted is a binary data object that is converted from
   *          a <code>.png</code> file.</p>
   * @public
   */
  LogoUrl?: string | undefined;

  /**
   * <p>The @2x version of the logo. This is the higher resolution display that offers a scale
   *          factor of 2.0 (or @2x). The only image format accepted is a binary data object that is
   *          converted from a <code>.png</code> file.</p>
   *          <note>
   *             <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface
   *                Guidelines</i>.</p>
   *          </note>
   * @public
   */
  Logo2xUrl?: string | undefined;

  /**
   * <p>The @3x version of the logo. This is the higher resolution display that offers a scale
   *          factor of 3.0 (or @3x).The only image format accepted is a binary data object that is
   *          converted from a <code>.png</code> file.</p>
   *          <note>
   *             <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface
   *                Guidelines</i>.</p>
   *          </note>
   * @public
   */
  Logo3xUrl?: string | undefined;

  /**
   * <p>The support email. The company's customer support email address.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>In each platform type, the <code>SupportEmail</code> and
   *                      <code>SupportLink</code> parameters are mutually exclusive. You can specify one
   *                   parameter for each platform type, but not both.</p>
   *                </li>
   *                <li>
   *                   <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  SupportEmail?: string | undefined;

  /**
   * <p>The support link. The link for the company's customer support page for their
   *          WorkSpace.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>In each platform type, the <code>SupportEmail</code> and
   *                      <code>SupportLink</code> parameters are mutually exclusive. You can specify one
   *                   parameter for each platform type, but not both.</p>
   *                </li>
   *                <li>
   *                   <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  SupportLink?: string | undefined;

  /**
   * <p>The forgotten password link. This is the web address that users can go to if they forget
   *          the password for their WorkSpace.</p>
   * @public
   */
  ForgotPasswordLink?: string | undefined;

  /**
   * <p>The login message. Specified as a key value pair, in which the key is a locale and the
   *          value is the localized message for that locale. The only key supported is
   *          <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em,
   *             i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.</p>
   * @public
   */
  LoginMessage?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface DescribeClientBrandingResult {
  /**
   * <p>The branding information for Windows devices.</p>
   * @public
   */
  DeviceTypeWindows?: DefaultClientBrandingAttributes | undefined;

  /**
   * <p>The branding information for macOS devices.</p>
   * @public
   */
  DeviceTypeOsx?: DefaultClientBrandingAttributes | undefined;

  /**
   * <p>The branding information for Android devices.</p>
   * @public
   */
  DeviceTypeAndroid?: DefaultClientBrandingAttributes | undefined;

  /**
   * <p>The branding information for iOS devices.</p>
   * @public
   */
  DeviceTypeIos?: IosClientBrandingAttributes | undefined;

  /**
   * <p>The branding information for Linux devices.</p>
   * @public
   */
  DeviceTypeLinux?: DefaultClientBrandingAttributes | undefined;

  /**
   * <p>The branding information for Web access.</p>
   * @public
   */
  DeviceTypeWeb?: DefaultClientBrandingAttributes | undefined;
}

/**
 * @public
 */
export interface DescribeClientPropertiesRequest {
  /**
   * <p>The resource identifier, in the form of directory IDs.</p>
   * @public
   */
  ResourceIds: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeClientPropertiesResult {
  /**
   * <p>Information about the specified Amazon WorkSpaces clients.</p>
   * @public
   */
  ClientPropertiesList?: ClientPropertiesResult[] | undefined;
}

/**
 * @public
 */
export interface DescribeConnectClientAddInsRequest {
  /**
   * <p>The directory identifier for which the client add-in is configured.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of items to return.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface DescribeConnectClientAddInsResult {
  /**
   * <p>Information about client add-ins.</p>
   * @public
   */
  AddIns?: ConnectClientAddIn[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeConnectionAliasesRequest {
  /**
   * <p>The identifiers of the connection aliases to describe.</p>
   * @public
   */
  AliasIds?: string[] | undefined;

  /**
   * <p>The identifier of the directory associated with the connection alias.</p>
   * @public
   */
  ResourceId?: string | undefined;

  /**
   * <p>The maximum number of connection aliases to return.</p>
   * @public
   */
  Limit?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeConnectionAliasesResult {
  /**
   * <p>Information about the specified connection aliases.</p>
   * @public
   */
  ConnectionAliases?: ConnectionAlias[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeConnectionAliasPermissionsRequest {
  /**
   * <p>The identifier of the connection alias.</p>
   * @public
   */
  AliasId: string | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results. </p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface DescribeConnectionAliasPermissionsResult {
  /**
   * <p>The identifier of the connection alias.</p>
   * @public
   */
  AliasId?: string | undefined;

  /**
   * <p>The permissions associated with a connection alias.</p>
   * @public
   */
  ConnectionAliasPermissions?: ConnectionAliasPermission[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeCustomWorkspaceImageImportRequest {
  /**
   * <p>The identifier of the WorkSpace image.</p>
   * @public
   */
  ImageId: string | undefined;
}

/**
 * <p>Describes the image import source.</p>
 * @public
 */
export type ImageSourceIdentifier =
  | ImageSourceIdentifier.Ec2ImageIdMember
  | ImageSourceIdentifier.Ec2ImportTaskIdMember
  | ImageSourceIdentifier.ImageBuildVersionArnMember
  | ImageSourceIdentifier.$UnknownMember;

/**
 * @public
 */
export namespace ImageSourceIdentifier {
  /**
   * <p>The EC2 import task ID to import the image from the Amazon EC2 VM import process.</p>
   * @public
   */
  export interface Ec2ImportTaskIdMember {
    Ec2ImportTaskId: string;
    ImageBuildVersionArn?: never;
    Ec2ImageId?: never;
    $unknown?: never;
  }

  /**
   * <p>The ARN of the EC2 Image Builder image.</p>
   * @public
   */
  export interface ImageBuildVersionArnMember {
    Ec2ImportTaskId?: never;
    ImageBuildVersionArn: string;
    Ec2ImageId?: never;
    $unknown?: never;
  }

  /**
   * <p>The identifier of the EC2 image.</p>
   * @public
   */
  export interface Ec2ImageIdMember {
    Ec2ImportTaskId?: never;
    ImageBuildVersionArn?: never;
    Ec2ImageId: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    Ec2ImportTaskId?: never;
    ImageBuildVersionArn?: never;
    Ec2ImageId?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    Ec2ImportTaskId: (value: string) => T;
    ImageBuildVersionArn: (value: string) => T;
    Ec2ImageId: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface DescribeCustomWorkspaceImageImportResult {
  /**
   * <p>The identifier of the WorkSpace image.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The infrastructure configuration ARN that specifies how the WorkSpace image is built.</p>
   * @public
   */
  InfrastructureConfigurationArn?: string | undefined;

  /**
   * <p>The state of the WorkSpace image.</p>
   * @public
   */
  State?: CustomWorkspaceImageImportState | undefined;

  /**
   * <p>The state message of the WorkSpace image import workflow.</p>
   * @public
   */
  StateMessage?: string | undefined;

  /**
   * <p>The estimated progress percentage of the WorkSpace image import workflow.</p>
   * @public
   */
  ProgressPercentage?: number | undefined;

  /**
   * <p>The timestamp when the WorkSpace image import was created.</p>
   * @public
   */
  Created?: Date | undefined;

  /**
   * <p>The timestamp when the WorkSpace image import was last updated.</p>
   * @public
   */
  LastUpdatedTime?: Date | undefined;

  /**
   * <p>Describes the image import source.</p>
   * @public
   */
  ImageSource?: ImageSourceIdentifier | undefined;

  /**
   * <p>The image builder instance ID of the WorkSpace image.</p>
   * @public
   */
  ImageBuilderInstanceId?: string | undefined;

  /**
   * <p>Describes in-depth details about the error. These details include the
   *          possible causes of the error and troubleshooting information.</p>
   * @public
   */
  ErrorDetails?: CustomWorkspaceImageImportErrorDetails[] | undefined;
}

/**
 * @public
 */
export interface DescribeImageAssociationsRequest {
  /**
   * <p>The identifier of the image.</p>
   * @public
   */
  ImageId: string | undefined;

  /**
   * <p>The resource types of the associated resource.</p>
   * @public
   */
  AssociatedResourceTypes: ImageAssociatedResourceType[] | undefined;
}

/**
 * <p>Describes the association between an application and an image resource.</p>
 * @public
 */
export interface ImageResourceAssociation {
  /**
   * <p>The identifier of the associated resource.</p>
   * @public
   */
  AssociatedResourceId?: string | undefined;

  /**
   * <p>The resource type of the associated resources.</p>
   * @public
   */
  AssociatedResourceType?: ImageAssociatedResourceType | undefined;

  /**
   * <p>The time the association is created.</p>
   * @public
   */
  Created?: Date | undefined;

  /**
   * <p>The time the association status was last updated.</p>
   * @public
   */
  LastUpdatedTime?: Date | undefined;

  /**
   * <p>The identifier of the image.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The status of the image resource association.</p>
   * @public
   */
  State?: AssociationState | undefined;

  /**
   * <p>The reason the association deployment failed.</p>
   * @public
   */
  StateReason?: AssociationStateReason | undefined;
}

/**
 * @public
 */
export interface DescribeImageAssociationsResult {
  /**
   * <p>List of information about the specified associations.</p>
   * @public
   */
  Associations?: ImageResourceAssociation[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpGroupsRequest {
  /**
   * <p>The identifiers of one or more IP access control groups.</p>
   * @public
   */
  GroupIds?: string[] | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of items to return.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>Describes an IP access control group.</p>
 * @public
 */
export interface WorkspacesIpGroup {
  /**
   * <p>The identifier of the group.</p>
   * @public
   */
  groupId?: string | undefined;

  /**
   * <p>The name of the group.</p>
   * @public
   */
  groupName?: string | undefined;

  /**
   * <p>The description of the group.</p>
   * @public
   */
  groupDesc?: string | undefined;

  /**
   * <p>The rules.</p>
   * @public
   */
  userRules?: IpRuleItem[] | undefined;
}

/**
 * @public
 */
export interface DescribeIpGroupsResult {
  /**
   * <p>Information about the IP access control groups.</p>
   * @public
   */
  Result?: WorkspacesIpGroup[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeTagsRequest {
  /**
   * <p>The identifier of the WorkSpaces resource. The supported resource types are WorkSpaces,
   *          registered directories, images, custom bundles, IP access control groups, connection
   *          aliases, agentic persona configurations, agentic contexts (Markdown content files for
   *          agents), WorkSpace-enforced policies, and agent-enforced policies.</p>
   * @public
   */
  ResourceId: string | undefined;
}

/**
 * @public
 */
export interface DescribeTagsResult {
  /**
   * <p>The tags.</p>
   * @public
   */
  TagList?: Tag[] | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceAssociationsRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The resource types of the associated resources.</p>
   * @public
   */
  AssociatedResourceTypes: WorkSpaceAssociatedResourceType[] | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceAssociationsResult {
  /**
   * <p>List of information about the specified associations.</p>
   * @public
   */
  Associations?: WorkspaceResourceAssociation[] | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceBundlesRequest {
  /**
   * <p>The identifiers of the bundles. You cannot combine this parameter with any other filter.</p>
   * @public
   */
  BundleIds?: string[] | undefined;

  /**
   * <p>The owner of the bundles. You cannot combine this parameter with any other filter.</p>
   *          <p>To describe the bundles provided by Amazon Web Services, specify <code>AMAZON</code>.
   *          To describe the bundles that belong to your account, don't specify a value.</p>
   * @public
   */
  Owner?: string | undefined;

  /**
   * <p>The token for the next set of results. (You received this token from a previous call.)</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceBundlesResult {
  /**
   * <p>Information about the bundles.</p>
   * @public
   */
  Bundles?: WorkspaceBundle[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are no more
   *          results to return. This token is valid for one day and must be used within that time
   *          frame.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Describes the filter conditions for the WorkSpaces to return.</p>
 * @public
 */
export interface DescribeWorkspaceDirectoriesFilter {
  /**
   * <p>The name of the WorkSpaces to filter.</p>
   * @public
   */
  Name: DescribeWorkspaceDirectoriesFilterName | undefined;

  /**
   * <p>The values for filtering WorkSpaces</p>
   * @public
   */
  Values: string[] | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceDirectoriesRequest {
  /**
   * <p>The identifiers of the directories. If the value is null, all directories are
   *          retrieved.</p>
   * @public
   */
  DirectoryIds?: string[] | undefined;

  /**
   * <p>The names of the WorkSpace directories.</p>
   * @public
   */
  WorkspaceDirectoryNames?: string[] | undefined;

  /**
   * <p>The maximum number of directories to return.</p>
   * @public
   */
  Limit?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The filter condition for the WorkSpaces.</p>
   * @public
   */
  Filters?: DescribeWorkspaceDirectoriesFilter[] | undefined;
}

/**
 * <p>Specifies the configurations of the identity center.</p>
 * @public
 */
export interface IDCConfig {
  /**
   * <p>The Amazon Resource Name (ARN) of the identity center instance.</p>
   * @public
   */
  InstanceArn?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the application.</p>
   * @public
   */
  ApplicationArn?: string | undefined;
}

/**
 * <p>Specifies the configurations of the Microsoft Entra.</p>
 * @public
 */
export interface MicrosoftEntraConfig {
  /**
   * <p>The identifier of the tenant.</p>
   * @public
   */
  TenantId?: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the application config.</p>
   * @public
   */
  ApplicationConfigSecretArn?: string | undefined;
}

/**
 * <p>Describes the enablement status, user access URL, and relay state parameter name that
 *          are used for configuring federation with an SAML 2.0 identity provider.</p>
 * @public
 */
export interface SamlProperties {
  /**
   * <p>Indicates the status of SAML 2.0 authentication. These statuses include the following.</p>
   *          <ul>
   *             <li>
   *                <p>If the setting is <code>DISABLED</code>, end users will be directed to login with their directory credentials.</p>
   *             </li>
   *             <li>
   *                <p>If the setting is <code>ENABLED</code>, end users will be directed to login via the user access URL. Users attempting
   *                to connect to WorkSpaces from a client application that does not support SAML 2.0 authentication will not be able to
   *                connect.</p>
   *             </li>
   *             <li>
   *                <p>If the setting is <code>ENABLED_WITH_DIRECTORY_LOGIN_FALLBACK</code>, end users will be directed to login via the user
   *                access URL on supported client applications, but will not prevent clients that do not support SAML 2.0 authentication
   *                from connecting as if SAML 2.0 authentication was disabled.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Status?: SamlStatusEnum | undefined;

  /**
   * <p>The SAML 2.0 identity provider (IdP) user access URL is the URL a user would navigate to in their web browser in
   *          order to federate from the IdP and directly access the application, without any SAML 2.0 service provider (SP)
   *          bindings.</p>
   * @public
   */
  UserAccessUrl?: string | undefined;

  /**
   * <p>The relay state parameter name supported by the SAML 2.0 identity provider (IdP). When the end user is redirected to
   *          the user access URL from the WorkSpaces client application, this relay state parameter name is appended as a query
   *          parameter to the URL along with the relay state endpoint to return the user to the client application session.</p>
   *          <p>To use SAML 2.0 authentication with WorkSpaces, the IdP must support IdP-initiated deep linking for the relay state
   *          URL. Consult your IdP documentation for more information.</p>
   * @public
   */
  RelayStateParameterName?: string | undefined;
}

/**
 * <p>Describes the self-service permissions for a directory. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/enable-user-self-service-workspace-management.html">Enable Self-Service WorkSpace Management Capabilities for Your Users</a>.</p>
 * @public
 */
export interface SelfservicePermissions {
  /**
   * <p>Specifies whether users can restart their WorkSpace.</p>
   * @public
   */
  RestartWorkspace?: ReconnectEnum | undefined;

  /**
   * <p>Specifies whether users can increase the volume size of the drives on their
   *          WorkSpace.</p>
   * @public
   */
  IncreaseVolumeSize?: ReconnectEnum | undefined;

  /**
   * <p>Specifies whether users can change the compute type (bundle) for their WorkSpace.</p>
   * @public
   */
  ChangeComputeType?: ReconnectEnum | undefined;

  /**
   * <p>Specifies whether users can switch the running mode of their WorkSpace.</p>
   * @public
   */
  SwitchRunningMode?: ReconnectEnum | undefined;

  /**
   * <p>Specifies whether users can rebuild the operating system of a WorkSpace to its original
   *          state.</p>
   * @public
   */
  RebuildWorkspace?: ReconnectEnum | undefined;

  /**
   * <p>Specifies whether users can enable or disable nested virtualization on their WorkSpace.
   *          The default value is <code>DISABLED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/nested-virtualization.html">Nested virtualization
   *          for Amazon WorkSpaces</a>.</p>
   * @public
   */
  NestedVirtualization?: ReconnectEnum | undefined;

  /**
   * <p>Specifies whether users can use End User Advisor in the WorkSpaces client for Windows to
   *          see their session health and get recommended actions for common issues. The default value
   *          is <code>ENABLED</code>. For more information, see Proactive troubleshooting for your
   *          WorkSpaces users.</p>
   * @public
   */
  EnableEndUserAdvisor?: ReconnectEnum | undefined;
}

/**
 * <p>Describes the Global Accelerator for directory</p>
 * @public
 */
export interface GlobalAcceleratorForDirectory {
  /**
   * <p>Indicates if Global Accelerator for directory is enabled or disabled.</p>
   * @public
   */
  Mode: AGAModeForDirectoryEnum | undefined;

  /**
   * <p>Indicates the preferred protocol for Global Accelerator.</p>
   * @public
   */
  PreferredProtocol?: AGAPreferredProtocolForDirectory | undefined;
}

/**
 * <p>Describes the storage connector.</p>
 * @public
 */
export interface StorageConnector {
  /**
   * <p>The type of connector used to save user files.</p>
   * @public
   */
  ConnectorType: StorageConnectorTypeEnum | undefined;

  /**
   * <p>Indicates if the storage connetor is enabled or disabled.</p>
   * @public
   */
  Status: StorageConnectorStatusEnum | undefined;
}

/**
 * <p>Information about the user's permission settings.</p>
 * @public
 */
export interface UserSetting {
  /**
   * <p>Indicates the type of action.</p>
   * @public
   */
  Action: UserSettingActionEnum | undefined;

  /**
   * <p>Indicates if the setting is enabled or disabled.</p>
   * @public
   */
  Permission: UserSettingPermissionEnum | undefined;

  /**
   * <p>Indicates the maximum character length for the specified user setting.</p>
   * @public
   */
  MaximumLength?: number | undefined;
}

/**
 * <p>Describes the streaming properties.</p>
 * @public
 */
export interface StreamingProperties {
  /**
   * <p>Indicates the type of preferred protocol for the streaming experience.</p>
   * @public
   */
  StreamingExperiencePreferredProtocol?: StreamingExperiencePreferredProtocolEnum | undefined;

  /**
   * <p>Indicates the permission settings asscoiated with the user.</p>
   * @public
   */
  UserSettings?: UserSetting[] | undefined;

  /**
   * <p>Indicates the storage connector used </p>
   * @public
   */
  StorageConnectors?: StorageConnector[] | undefined;

  /**
   * <p>Indicates the Global Accelerator properties.</p>
   * @public
   */
  GlobalAccelerator?: GlobalAcceleratorForDirectory | undefined;
}

/**
 * <p>The device types and operating systems that can be used to access a WorkSpace. For more
 *          information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/workspaces-network-requirements.html">Amazon
 *             WorkSpaces Client Network Requirements</a>.</p>
 * @public
 */
export interface WorkspaceAccessProperties {
  /**
   * <p>Indicates whether users can use Windows clients to access their WorkSpaces.</p>
   * @public
   */
  DeviceTypeWindows?: AccessPropertyValue | undefined;

  /**
   * <p>Indicates whether users can use macOS clients to access their WorkSpaces.</p>
   * @public
   */
  DeviceTypeOsx?: AccessPropertyValue | undefined;

  /**
   * <p>Indicates whether users can access their WorkSpaces through a web browser.</p>
   * @public
   */
  DeviceTypeWeb?: AccessPropertyValue | undefined;

  /**
   * <p>Indicates whether users can use iOS devices to access their WorkSpaces.</p>
   * @public
   */
  DeviceTypeIos?: AccessPropertyValue | undefined;

  /**
   * <p>Indicates whether users can use Android and Android-compatible Chrome OS devices to
   *          access their WorkSpaces.</p>
   * @public
   */
  DeviceTypeAndroid?: AccessPropertyValue | undefined;

  /**
   * <p>Indicates whether users can use Chromebooks to access their WorkSpaces.</p>
   * @public
   */
  DeviceTypeChromeOs?: AccessPropertyValue | undefined;

  /**
   * <p>Indicates whether users can use zero client devices to access their WorkSpaces.</p>
   * @public
   */
  DeviceTypeZeroClient?: AccessPropertyValue | undefined;

  /**
   * <p>Indicates whether users can use Linux clients to access their WorkSpaces.</p>
   * @public
   */
  DeviceTypeLinux?: AccessPropertyValue | undefined;

  /**
   * <p>Indicates whether users can access their WorkSpaces through a WorkSpaces Thin Client.</p>
   * @public
   */
  DeviceTypeWorkSpacesThinClient?: AccessPropertyValue | undefined;

  /**
   * <p>Specifies the configuration for accessing the WorkSpace.</p>
   * @public
   */
  AccessEndpointConfig?: AccessEndpointConfig | undefined;
}

/**
 * <p>Describes a directory that is used with Amazon WorkSpaces.</p>
 * @public
 */
export interface WorkspaceDirectory {
  /**
   * <p>The directory identifier.</p>
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * <p>The directory alias.</p>
   * @public
   */
  Alias?: string | undefined;

  /**
   * <p>The name of the directory.</p>
   * @public
   */
  DirectoryName?: string | undefined;

  /**
   * <p>The registration code for the directory. This is the code that users enter in their
   *          Amazon WorkSpaces client application to connect to the directory.</p>
   * @public
   */
  RegistrationCode?: string | undefined;

  /**
   * <p>The identifiers of the subnets used with the directory.</p>
   * @public
   */
  SubnetIds?: string[] | undefined;

  /**
   * <p>The IP addresses of the DNS servers for the directory.</p>
   * @public
   */
  DnsIpAddresses?: string[] | undefined;

  /**
   * <p>The IPv6 addresses of the DNS servers for the directory.</p>
   * @public
   */
  DnsIpv6Addresses?: string[] | undefined;

  /**
   * <p>The user name for the service account.</p>
   * @public
   */
  CustomerUserName?: string | undefined;

  /**
   * <p>The identifier of the IAM role. This is the role that allows Amazon WorkSpaces to make
   *          calls to other services, such as Amazon EC2, on your behalf.</p>
   * @public
   */
  IamRoleId?: string | undefined;

  /**
   * <p>The directory type.</p>
   * @public
   */
  DirectoryType?: WorkspaceDirectoryType | undefined;

  /**
   * <p>The identifier of the security group that is assigned to new WorkSpaces.</p>
   * @public
   */
  WorkspaceSecurityGroupId?: string | undefined;

  /**
   * <p>The state of the directory's registration with Amazon WorkSpaces. After a directory is
   *          deregistered, the <code>DEREGISTERED</code> state is returned very briefly before the
   *          directory metadata is cleaned up, so this state is rarely returned. To confirm that a
   *          directory is deregistered, check for the directory ID by using <a href="https://docs.aws.amazon.com/workspaces/latest/api/API_DescribeWorkspaceDirectories.html">
   *             DescribeWorkspaceDirectories</a>. If the directory ID isn't returned, then the
   *          directory has been successfully deregistered.</p>
   * @public
   */
  State?: WorkspaceDirectoryState | undefined;

  /**
   * <p>The default creation properties for all WorkSpaces in the directory.</p>
   * @public
   */
  WorkspaceCreationProperties?: DefaultWorkspaceCreationProperties | undefined;

  /**
   * <p>The identifiers of the IP access control groups associated with the directory.</p>
   * @public
   */
  ipGroupIds?: string[] | undefined;

  /**
   * <p>The devices and operating systems that users can use to access WorkSpaces.</p>
   * @public
   */
  WorkspaceAccessProperties?: WorkspaceAccessProperties | undefined;

  /**
   * <p>Specifies whether the directory is dedicated or shared. To use Bring Your Own License
   *          (BYOL), this value must be set to <code>DEDICATED</code>. For more information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring
   *             Your Own Windows Desktop Images</a>.</p>
   * @public
   */
  Tenancy?: Tenancy | undefined;

  /**
   * <p>The default self-service permissions for WorkSpaces in the directory.</p>
   * @public
   */
  SelfservicePermissions?: SelfservicePermissions | undefined;

  /**
   * <p>Describes the enablement status, user access URL, and relay state parameter name that are used for configuring
   *          federation with an SAML 2.0 identity provider.</p>
   * @public
   */
  SamlProperties?: SamlProperties | undefined;

  /**
   * <p>The certificate-based authentication properties used to authenticate SAML 2.0 Identity Provider (IdP)
   *          user identities to Active Directory for WorkSpaces login.</p>
   * @public
   */
  CertificateBasedAuthProperties?: CertificateBasedAuthProperties | undefined;

  /**
   * <p>Endpoint encryption mode that allows you to configure the specified directory between
   *          Standard TLS and FIPS 140-2 validated mode.</p>
   * @public
   */
  EndpointEncryptionMode?: EndpointEncryptionMode | undefined;

  /**
   * <p>Specifies details about Microsoft Entra configurations.</p>
   * @public
   */
  MicrosoftEntraConfig?: MicrosoftEntraConfig | undefined;

  /**
   * <p>The name fo the WorkSpace directory.</p>
   * @public
   */
  WorkspaceDirectoryName?: string | undefined;

  /**
   * <p>The description of the WorkSpace directory</p>
   * @public
   */
  WorkspaceDirectoryDescription?: string | undefined;

  /**
   * <p>Indicates the identity type of the specifired user.</p>
   * @public
   */
  UserIdentityType?: UserIdentityType | undefined;

  /**
   * <p>Indicates whether the directory's WorkSpace type is personal or pools.</p>
   * @public
   */
  WorkspaceType?: WorkspaceType | undefined;

  /**
   * <p>Specifies details about identity center configurations.</p>
   * @public
   */
  IDCConfig?: IDCConfig | undefined;

  /**
   * <p>Information about the Active Directory config.</p>
   * @public
   */
  ActiveDirectoryConfig?: ActiveDirectoryConfig | undefined;

  /**
   * <p>The streaming properties to configure.</p>
   * @public
   */
  StreamingProperties?: StreamingProperties | undefined;

  /**
   * <p>Indicates how users are set up on the WorkSpace operating system.</p>
   * @public
   */
  WorkspaceOsUserMode?: WorkspaceOSUserMode | undefined;

  /**
   * <p>The error message returned.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceDirectoriesResult {
  /**
   * <p>Information about the directories.</p>
   * @public
   */
  Directories?: WorkspaceDirectory[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceImagePermissionsRequest {
  /**
   * <p>The identifier of the image.</p>
   * @public
   */
  ImageId: string | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of items to return.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>Describes the Amazon Web Services accounts that have been granted permission to use a
 *          shared image. For more information about sharing images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/share-custom-image.html"> Share or Unshare a Custom
 *             WorkSpaces Image</a>.</p>
 * @public
 */
export interface ImagePermission {
  /**
   * <p>The identifier of the Amazon Web Services account that an image has been shared
   *          with.</p>
   * @public
   */
  SharedAccountId?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceImagePermissionsResult {
  /**
   * <p>The identifier of the image.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The identifiers of the Amazon Web Services accounts that the image has been shared
   *          with.</p>
   * @public
   */
  ImagePermissions?: ImagePermission[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceImagesRequest {
  /**
   * <p>The identifier of the image.</p>
   * @public
   */
  ImageIds?: string[] | undefined;

  /**
   * <p>The type (owned or shared) of the image.</p>
   * @public
   */
  ImageType?: ImageType | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of items to return.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * <p>Describes in-depth details about the error. These details include the
 *          possible causes of the error and troubleshooting information.</p>
 * @public
 */
export interface ErrorDetails {
  /**
   * <p>Indicates the error code returned.</p>
   * @public
   */
  ErrorCode?: WorkspaceImageErrorDetailCode | undefined;

  /**
   * <p>The text of the error message related the error code.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * <p>Describes whether a WorkSpace image needs to be updated with the latest drivers and
 *          other components required by Amazon WorkSpaces.</p>
 *          <note>
 *             <p>Only Windows 10 WorkSpace images can be programmatically updated at this time.</p>
 *          </note>
 * @public
 */
export interface UpdateResult {
  /**
   * <p>Indicates whether updated drivers or other components are available for the specified
   *          WorkSpace image.</p>
   * @public
   */
  UpdateAvailable?: boolean | undefined;

  /**
   * <p>A description of whether updates for the WorkSpace image are pending or
   *          available.</p>
   * @public
   */
  Description?: string | undefined;
}

/**
 * <p>Describes a WorkSpace image.</p>
 * @public
 */
export interface WorkspaceImage {
  /**
   * <p>The identifier of the image.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The name of the image.</p>
   * @public
   */
  Name?: string | undefined;

  /**
   * <p>The description of the image.</p>
   * @public
   */
  Description?: string | undefined;

  /**
   * <p>The operating system that the image is running. </p>
   * @public
   */
  OperatingSystem?: OperatingSystem | undefined;

  /**
   * <p>The status of the image.</p>
   * @public
   */
  State?: WorkspaceImageState | undefined;

  /**
   * <p>Specifies whether the image is running on dedicated hardware. When Bring Your Own
   *          License (BYOL) is enabled, this value is set to <code>DEDICATED</code>. For more
   *          information, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html">Bring Your Own Windows
   *             Desktop Images</a>.</p>
   * @public
   */
  RequiredTenancy?: WorkspaceImageRequiredTenancy | undefined;

  /**
   * <p>The error code that is returned for the image.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The text of the error message that is returned for the image.</p>
   * @public
   */
  ErrorMessage?: string | undefined;

  /**
   * <p>The date when the image was created. If the image has been shared, the Amazon Web Services account that the image has been shared with sees the original creation date
   *          of the image.</p>
   * @public
   */
  Created?: Date | undefined;

  /**
   * <p>The identifier of the Amazon Web Services account that owns the image.</p>
   * @public
   */
  OwnerAccountId?: string | undefined;

  /**
   * <p>The updates (if any) that are available for the specified image.</p>
   * @public
   */
  Updates?: UpdateResult | undefined;

  /**
   * <p>Additional details of the error returned for the image, including the
   *          possible causes of the errors and troubleshooting information.</p>
   * @public
   */
  ErrorDetails?: ErrorDetails[] | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceImagesResult {
  /**
   * <p>Information about the images.</p>
   * @public
   */
  Images?: WorkspaceImage[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspacesRequest {
  /**
   * <p>The identifiers of the WorkSpaces. You cannot combine this parameter with any other
   *          filter.</p>
   *          <p>Because the <a>CreateWorkspaces</a> operation is asynchronous, the identifier
   *          it returns is not immediately available. If you immediately call <a>DescribeWorkspaces</a> with this identifier, no information is returned.</p>
   * @public
   */
  WorkspaceIds?: string[] | undefined;

  /**
   * <p>The identifier of the directory. In addition, you can optionally specify a specific
   *          directory user (see <code>UserName</code>). You cannot combine this parameter with any
   *          other filter.</p>
   * @public
   */
  DirectoryId?: string | undefined;

  /**
   * <p>The name of the directory user. You must specify this parameter with
   *             <code>DirectoryId</code>.</p>
   * @public
   */
  UserName?: string | undefined;

  /**
   * <p>The identifier of the bundle. All WorkSpaces that are created from this bundle are
   *          retrieved. You cannot combine this parameter with any other filter.</p>
   * @public
   */
  BundleId?: string | undefined;

  /**
   * <p>The maximum number of items to return.</p>
   * @public
   */
  Limit?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The name of the user-decoupled WorkSpace.</p>
   * @public
   */
  WorkspaceName?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspacesResult {
  /**
   * <p>Information about the WorkSpaces.</p>
   *          <p>Because <a>CreateWorkspaces</a> is an asynchronous operation, some of the
   *          returned information could be incomplete.</p>
   * @public
   */
  Workspaces?: Workspace[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspacesConnectionStatusRequest {
  /**
   * <p>The identifiers of the WorkSpaces. You can specify up to 25 WorkSpaces.</p>
   * @public
   */
  WorkspaceIds?: string[] | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Describes the connection status of a WorkSpace.</p>
 * @public
 */
export interface WorkspaceConnectionStatus {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId?: string | undefined;

  /**
   * <p>The connection state of the WorkSpace. The connection state is unknown if the WorkSpace
   *          is stopped.</p>
   * @public
   */
  ConnectionState?: ConnectionState | undefined;

  /**
   * <p>The timestamp of the connection status check.</p>
   * @public
   */
  ConnectionStateCheckTimestamp?: Date | undefined;

  /**
   * <p>The timestamp of the last known user connection.</p>
   * @public
   */
  LastKnownUserConnectionTimestamp?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspacesConnectionStatusResult {
  /**
   * <p>Information about the connection status of the WorkSpace.</p>
   * @public
   */
  WorkspacesConnectionStatus?: WorkspaceConnectionStatus[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceSnapshotsRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;
}

/**
 * <p>Describes a snapshot.</p>
 * @public
 */
export interface Snapshot {
  /**
   * <p>The time when the snapshot was created.</p>
   * @public
   */
  SnapshotTime?: Date | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspaceSnapshotsResult {
  /**
   * <p>Information about the snapshots that can be used to rebuild a WorkSpace. These snapshots
   *          include the user volume.</p>
   * @public
   */
  RebuildSnapshots?: Snapshot[] | undefined;

  /**
   * <p>Information about the snapshots that can be used to restore a WorkSpace. These snapshots
   *          include both the root volume and the user volume.</p>
   * @public
   */
  RestoreSnapshots?: Snapshot[] | undefined;
}

/**
 * <p>Describes the filter conditions for WorkSpaces Pools to return.</p>
 * @public
 */
export interface DescribeWorkspacesPoolsFilter {
  /**
   * <p>The name of the pool to filter.</p>
   * @public
   */
  Name: DescribeWorkspacesPoolsFilterName | undefined;

  /**
   * <p>The values for filtering WorkSpaces Pools.</p>
   * @public
   */
  Values: string[] | undefined;

  /**
   * <p>The operator values for filtering WorkSpaces Pools.</p>
   * @public
   */
  Operator: DescribeWorkspacesPoolsFilterOperator | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspacesPoolsRequest {
  /**
   * <p>The identifier of the WorkSpaces Pools.</p>
   * @public
   */
  PoolIds?: string[] | undefined;

  /**
   * <p>The filter conditions for the WorkSpaces Pool to return.</p>
   * @public
   */
  Filters?: DescribeWorkspacesPoolsFilter[] | undefined;

  /**
   * <p>The maximum number of items to return.</p>
   * @public
   */
  Limit?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspacesPoolsResult {
  /**
   * <p>Information about the WorkSpaces Pools.</p>
   * @public
   */
  WorkspacesPools?: WorkspacesPool[] | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspacesPoolSessionsRequest {
  /**
   * <p>The identifier of the pool.</p>
   * @public
   */
  PoolId: string | undefined;

  /**
   * <p>The identifier of the user.</p>
   * @public
   */
  UserId?: string | undefined;

  /**
   * <p>The maximum size of each page of results. The default value is 20 and the maximum value
   *          is 50.</p>
   * @public
   */
  Limit?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Describes the network details of a WorkSpaces Pool.</p>
 * @public
 */
export interface NetworkAccessConfiguration {
  /**
   * <p>The private IP address of the elastic network interface that is attached to instances in your VPC.</p>
   * @public
   */
  EniPrivateIpAddress?: string | undefined;

  /**
   * <p>The resource identifier of the elastic network interface that is attached to instances in your
   *          VPC. All network interfaces have the eni-xxxxxxxx resource identifier.</p>
   * @public
   */
  EniId?: string | undefined;
}

/**
 * <p>Describes a pool session.</p>
 * @public
 */
export interface WorkspacesPoolSession {
  /**
   * <p>The authentication method. The user is authenticated using a
   *          WorkSpaces Pools URL (API) or SAML 2.0 federation (SAML).</p>
   * @public
   */
  AuthenticationType?: AuthenticationType | undefined;

  /**
   * <p>Specifies whether a user is connected to the pool session.</p>
   * @public
   */
  ConnectionState?: SessionConnectionState | undefined;

  /**
   * <p>The identifier of the session.</p>
   * @public
   */
  SessionId: string | undefined;

  /**
   * <p>The identifier for the instance hosting the session.</p>
   * @public
   */
  InstanceId?: string | undefined;

  /**
   * <p>The identifier of the pool.</p>
   * @public
   */
  PoolId: string | undefined;

  /**
   * <p>The time that the pool session ended.</p>
   * @public
   */
  ExpirationTime?: Date | undefined;

  /**
   * <p>Describes the network details of the pool.</p>
   * @public
   */
  NetworkAccessConfiguration?: NetworkAccessConfiguration | undefined;

  /**
   * <p>The time that the pool sission started.</p>
   * @public
   */
  StartTime?: Date | undefined;

  /**
   * <p>The identifier of the user.</p>
   * @public
   */
  UserId: string | undefined;
}

/**
 * @public
 */
export interface DescribeWorkspacesPoolSessionsResult {
  /**
   * <p>Describes the pool sessions.</p>
   * @public
   */
  Sessions?: WorkspacesPoolSession[] | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface DisassociateAccountModelsRequest {
  /**
   * <p>The identifiers of the models to remove from your account's model list.</p>
   * @public
   */
  ModelIds: string[] | undefined;
}

/**
 * @public
 */
export interface DisassociateAccountModelsResult {}

/**
 * @public
 */
export interface DisassociateConnectionAliasRequest {
  /**
   * <p>The identifier of the connection alias to disassociate.</p>
   * @public
   */
  AliasId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateConnectionAliasResult {}

/**
 * @public
 */
export interface DisassociateIpGroupsRequest {
  /**
   * <p>The identifier of the directory.</p>
   * @public
   */
  DirectoryId: string | undefined;

  /**
   * <p>The identifiers of one or more IP access control groups.</p>
   * @public
   */
  GroupIds: string[] | undefined;
}

/**
 * @public
 */
export interface DisassociateIpGroupsResult {}

/**
 * @public
 */
export interface DisassociateWorkspaceAgenticConnectorsRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifiers of the connectors to disassociate.</p>
   * @public
   */
  AgenticConnectorIds: string[] | undefined;
}

/**
 * @public
 */
export interface DisassociateWorkspaceAgenticConnectorsResult {}

/**
 * @public
 */
export interface DisassociateWorkspaceAgenticContextsRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifiers of the contexts to disassociate.</p>
   * @public
   */
  AgenticContextIds: string[] | undefined;
}

/**
 * @public
 */
export interface DisassociateWorkspaceAgenticContextsResult {}

/**
 * @public
 */
export interface DisassociateWorkspaceApplicationRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifier of the application.</p>
   * @public
   */
  ApplicationId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateWorkspaceApplicationResult {
  /**
   * <p>Information about the targeted association.</p>
   * @public
   */
  Association?: WorkspaceResourceAssociation | undefined;
}

/**
 * @public
 */
export interface DisassociateWorkspaceModelsRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;

  /**
   * <p>The identifiers of the models to disassociate.</p>
   * @public
   */
  ModelIds: string[] | undefined;
}

/**
 * @public
 */
export interface DisassociateWorkspaceModelsResult {}

/**
 * <p>Describes a WorkSpace that could not be rebooted. (<a>RebootWorkspaces</a>),
 *          rebuilt (<a>RebuildWorkspaces</a>), restored (<a>RestoreWorkspace</a>), terminated (<a>TerminateWorkspaces</a>), started (<a>StartWorkspaces</a>), or stopped (<a>StopWorkspaces</a>).</p>
 * @public
 */
export interface FailedWorkspaceChangeRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId?: string | undefined;

  /**
   * <p>The error code that is returned if the WorkSpace cannot be rebooted.</p>
   * @public
   */
  ErrorCode?: string | undefined;

  /**
   * <p>The text of the error message that is returned if the WorkSpace cannot be
   *          rebooted.</p>
   * @public
   */
  ErrorMessage?: string | undefined;
}

/**
 * @public
 */
export interface GetAccountLinkRequest {
  /**
   * <p>The identifier of the account to link.</p>
   * @public
   */
  LinkId?: string | undefined;

  /**
   * <p>The identifier of the account link</p>
   * @public
   */
  LinkedAccountId?: string | undefined;
}

/**
 * @public
 */
export interface GetAccountLinkResult {
  /**
   * <p>The account link of the account link to retrieve.</p>
   * @public
   */
  AccountLink?: AccountLink | undefined;
}

/**
 * @public
 */
export interface GetAgenticAccountSetupRequest {}

/**
 * @public
 */
export interface GetAgenticAccountSetupResult {
  /**
   * <p>The agentic account setup.</p>
   * @public
   */
  AgenticAccountSetup: AgenticAccountSetup | undefined;
}

/**
 * @public
 */
export interface GetAgenticContextRequest {
  /**
   * <p>The identifier of the context.</p>
   * @public
   */
  AgenticContextId: string | undefined;
}

/**
 * @public
 */
export interface GetAgenticContextResult {
  /**
   * <p>The agentic context.</p>
   * @public
   */
  AgenticContext: AgenticContext | undefined;
}

/**
 * @public
 */
export interface GetAgenticWorkspaceConfigurationRequest {
  /**
   * <p>The identifier of the WorkSpace.</p>
   * @public
   */
  WorkspaceId: string | undefined;
}

/**
 * @public
 */
export interface GetAgenticWorkspaceConfigurationResult {
  /**
   * <p>The agentic configuration of the WorkSpace.</p>
   * @public
   */
  AgenticWorkspaceConfiguration: AgenticWorkspaceConfiguration | undefined;
}

/**
 * <p>The client branding attributes to import for iOS device types. These attributes are
 *          displayed on the iOS client login screen.</p>
 *          <important>
 *             <p>Client branding attributes are public facing. Ensure you do not include sensitive
 *             information.</p>
 *          </important>
 * @public
 */
export interface IosImportClientBrandingAttributes {
  /**
   * <p>The logo. This is the
   *          standard-resolution display that has a 1:1 pixel density (or @1x), where one pixel is equal
   *          to one point. The only image format accepted is a binary data object that is converted
   *          from a <code>.png</code> file.</p>
   * @public
   */
  Logo?: Uint8Array | undefined;

  /**
   * <p>The @2x version of the logo. This is the higher resolution display that offers a scale
   *          factor of 2.0 (or @2x). The only image format accepted is a binary data object that is
   *          converted from a <code>.png</code> file.</p>
   *          <note>
   *             <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface
   *                Guidelines</i>.</p>
   *          </note>
   * @public
   */
  Logo2x?: Uint8Array | undefined;

  /**
   * <p>The @3x version of the logo. This is the higher resolution display that offers a scale
   *          factor of 3.0 (or @3x). The only image format accepted is a binary data object that is
   *          converted from a <code>.png</code> file.</p>
   *          <note>
   *             <p> For more information about iOS image size and resolution, see <a href="https://developer.apple.com/design/human-interface-guidelines/ios/icons-and-images/image-size-and-resolution/">Image Size and Resolution </a> in the <i>Apple Human Interface
   *                Guidelines</i>.</p>
   *          </note>
   * @public
   */
  Logo3x?: Uint8Array | undefined;

  /**
   * <p>The support email. The company's customer support email address.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>In each platform type, the <code>SupportEmail</code> and
   *                      <code>SupportLink</code> parameters are mutually exclusive. You can specify one
   *                   parameter for each platform type, but not both.</p>
   *                </li>
   *                <li>
   *                   <p>The default email is <code>workspaces-feedback@amazon.com</code>.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  SupportEmail?: string | undefined;

  /**
   * <p>The support link. The link for the company's customer support page for their
   *          WorkSpace.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>In each platform type, the <code>SupportEmail</code> and
   *                      <code>SupportLink</code> parameters are mutually exclusive. You can specify one
   *                   parameter for each platform type, but not both.</p>
   *                </li>
   *                <li>
   *                   <p>The default support link is <code>workspaces-feedback@amazon.com</code>.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  SupportLink?: string | undefined;

  /**
   * <p>The forgotten password link. This is the web address that users can go to if they forget
   *          the password for their WorkSpace.</p>
   * @public
   */
  ForgotPasswordLink?: string | undefined;

  /**
   * <p>The login message. Specified as a key value pair, in which the key is a locale and the
   *          value is the localized message for that locale. The only key supported is
   *          <code>en_US</code>. The HTML tags supported include the following: <code>a, b, blockquote, br, cite, code, dd, dl, dt, div, em,
   *             i, li, ol, p, pre, q, small, span, strike, strong, sub, sup, u, ul</code>.</p>
   * @public
   */
  LoginMessage?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ImportClientBrandingRequest {
  /**
   * <p>The directory identifier of the WorkSpace for which you want to import client
   *          branding.</p>
   * @public
   */
  ResourceId: string | undefined;

  /**
   * <p>The branding information to import for Windows devices.</p>
   * @public
   */
  DeviceTypeWindows?: DefaultImportClientBrandingAttributes | undefined;

  /**
   * <p>The branding information to import for macOS devices.</p>
   * @public
   */
  DeviceTypeOsx?: DefaultImportClientBrandingAttributes | undefined;

  /**
   * <p>The branding information to import for Android devices.</p>
   * @public
   */
  DeviceTypeAndroid?: DefaultImportClientBrandingAttributes | undefined;

  /**
   * <p>The branding information to import for iOS devices.</p>
   * @public
   */
  DeviceTypeIos?: IosImportClientBrandingAttributes | undefined;

  /**
   * <p>The branding information to import for Linux devices.</p>
   * @public
   */
  DeviceTypeLinux?: DefaultImportClientBrandingAttributes | undefined;

  /**
   * <p>The branding information to import for web access.</p>
   * @public
   */
  DeviceTypeWeb?: DefaultImportClientBrandingAttributes | undefined;
}

/**
 * @public
 */
export interface ImportClientBrandingResult {
  /**
   * <p>The branding information configured for Windows devices.</p>
   * @public
   */
  DeviceTypeWindows?: DefaultClientBrandingAttributes | undefined;

  /**
   * <p>The branding information configured for macOS devices.</p>
   * @public
   */
  DeviceTypeOsx?: DefaultClientBrandingAttributes | undefined;

  /**
   * <p>The branding information configured for Android devices.</p>
   * @public
   */
  DeviceTypeAndroid?: DefaultClientBrandingAttributes | undefined;

  /**
   * <p>The branding information configured for iOS devices.</p>
   * @public
   */
  DeviceTypeIos?: IosClientBrandingAttributes | undefined;

  /**
   * <p>The branding information configured for Linux devices.</p>
   * @public
   */
  DeviceTypeLinux?: DefaultClientBrandingAttributes | undefined;

  /**
   * <p>The branding information configured for web access.</p>
   * @public
   */
  DeviceTypeWeb?: DefaultClientBrandingAttributes | undefined;
}

/**
 * @public
 */
export interface ImportCustomWorkspaceImageRequest {
  /**
   * <p>The name of the WorkSpace image.</p>
   * @public
   */
  ImageName: string | undefined;

  /**
   * <p>The description of the WorkSpace image.</p>
   * @public
   */
  ImageDescription: string | undefined;

  /**
   * <p>The supported compute type for the WorkSpace image.</p>
   * @public
   */
  ComputeType: ImageComputeType | undefined;

  /**
   * <p>The supported protocol for the WorkSpace image. Windows 11 does not support PCOIP protocol.</p>
   * @public
   */
  Protocol: CustomImageProtocol | undefined;

  /**
   * <p>The options for image import source.</p>
   * @public
   */
  ImageSource: ImageSourceIdentifier | undefined;

  /**
   * <p>The infrastructure configuration ARN that specifies how the WorkSpace image is built.</p>
   * @public
   */
  InfrastructureConfigurationArn: string | undefined;

  /**
   * <p>The platform for the WorkSpace image source.</p>
   * @public
   */
  Platform: Platform | undefined;

  /**
   * <p>The OS version for the WorkSpace image source.</p>
   * @public
   */
  OsVersion: OSVersion | undefined;

  /**
   * <p>The resource tags. Each WorkSpaces resource can have a maximum of 50 tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>The image validation mode for the WorkSpace image import.</p>
   * @public
   */
  ImageValidationMode?: ImageValidationMode | undefined;
}

/**
 * @public
 */
export interface ImportCustomWorkspaceImageResult {
  /**
   * <p>The identifier of the WorkSpace image.</p>
   * @public
   */
  ImageId?: string | undefined;

  /**
   * <p>The state of the WorkSpace image.</p>
   * @public
   */
  State?: CustomWorkspaceImageImportState | undefined;
}

/**
 * @public
 */
export interface ImportWorkspaceImageRequest {
  /**
   * <p>The identifier of the EC2 image.</p>
   * @public
   */
  Ec2ImageId: string | undefined;

  /**
   * <p>The ingestion process to be used when importing the image, depending on which protocol
   *          you want to use for your BYOL Workspace image, either PCoIP, WSP, or
   *          bring your own protocol (BYOP). To use DCV, specify a value that ends in
   *          <code>_WSP</code>. To use PCoIP, specify a value that does not end in <code>_WSP</code>.
   *          To use BYOP, specify a value that ends in <code>_BYOP</code>.</p>
   *          <p>For non-GPU-enabled bundles (bundles other than Graphics or GraphicsPro), specify
   *          <code>BYOL_REGULAR</code>, <code>BYOL_REGULAR_WSP</code>, or <code>BYOL_REGULAR_BYOP</code>,
   *          depending on the protocol.</p>
   *          <note>
   *             <p>The <code>BYOL_REGULAR_BYOP</code> and <code>BYOL_GRAPHICS_G4DN_BYOP</code> values
   *             are only supported by Amazon WorkSpaces Core. Contact your account team to be
   *             allow-listed to use these values. For more information, see <a href="http://aws.amazon.com/workspaces/core/">Amazon WorkSpaces Core</a>.</p>
   *          </note>
   * @public
   */
  IngestionProcess: WorkspaceImageIngestionProcess | undefined;

  /**
   * <p>The name of the WorkSpace image.</p>
   * @public
   */
  ImageName: string | undefined;

  /**
   * <p>The description of the WorkSpace image.</p>
   * @public
   */
  ImageDescription: string | undefined;

  /**
   * <p>The tags. Each WorkSpaces resource can have a maximum of 50 tags.</p>
   * @public
   */
  Tags?: Tag[] | undefined;

  /**
   * <p>If specified, the version of Microsoft Office to subscribe to. Valid only for Windows 10 and 11
   *          BYOL images. For more information about subscribing to Office for BYOL images, see <a href="https://docs.aws.amazon.com/workspaces/latest/adminguide/byol-windows-images.html"> Bring
   *             Your Own Windows Desktop Licenses</a>.</p>
   *          <note>
   *             <ul>
   *                <li>
   *                   <p>Although this parameter is an array, only one item is allowed at this
   *                   time.</p>
   *                </li>
   *                <li>
   *                   <p>During the image import process, non-GPU DCV (formerly WSP) WorkSpaces with Windows 11 support
   *                   only <code>Microsoft_Office_2019</code>. GPU DCV (formerly WSP) WorkSpaces with Windows 11 do not
   *                   support Office installation.</p>
   *                </li>
   *             </ul>
   *          </note>
   * @public
   */
  Applications?: Application[] | undefined;
}

/**
 * @public
 */
export interface ImportWorkspaceImageResult {
  /**
   * <p>The identifier of the WorkSpace image.</p>
   * @public
   */
  ImageId?: string | undefined;
}

/**
 * @public
 */
export interface ListAccountLinksRequest {
  /**
   * <p>Filters the account based on their link status.</p>
   * @public
   */
  LinkStatusFilter?: AccountLinkStatusEnum[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are no more results to return.</p>
   * @public
   */
  NextToken?: string | undefined;

  /**
   * <p>The maximum number of accounts to return.</p>
   * @public
   */
  MaxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAccountLinksResult {
  /**
   * <p>Information about the account links.</p>
   * @public
   */
  AccountLinks?: AccountLink[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are no more results to return.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAccountModelsRequest {
  /**
   * <p>The maximum number of items to return. Valid range: 1–100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAccountModelsResult {
  /**
   * <p>The models.</p>
   * @public
   */
  Models: AccountModel[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results, or null if there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgentEnforcedPoliciesRequest {
  /**
   * <p>If you specify this field, the operation returns only policies with this owner: <code>SELF</code> or <code>AMAZON</code>. Omit it to return both.</p>
   * @public
   */
  Owner?: ResourceOwnerType | undefined;

  /**
   * <p>The maximum number of items to return. Valid range: 1–100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgentEnforcedPoliciesResult {
  /**
   * <p>The policy summaries.</p>
   * @public
   */
  PolicySummaries: AgentEnforcedPolicyListSummary[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results, or null if there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgenticConnectorsRequest {
  /**
   * <p>If you specify this field, the operation returns only connectors with this activation status. Omit it to return connectors in every status.</p>
   * @public
   */
  ActivationStatus?: AgenticConnectorActivationStatus | undefined;

  /**
   * <p>The maximum number of items to return. Valid range: 1–25. The default is 25.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgenticConnectorsResult {
  /**
   * <p>The agentic connector summaries.</p>
   * @public
   */
  AgenticConnectorSummaries: AgenticConnectorSummary[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results, or null if there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgenticContextsRequest {
  /**
   * <p>If you specify this field, the operation returns only contexts of this type. Omit it to return contexts of every type. When you filter by type, a page can contain fewer than <code>MaxResults</code> items, or none, even when more results are available. Continue to call the operation until the response doesn't include a <code>NextToken</code>.</p>
   * @public
   */
  ContextType?: AgenticContextType | undefined;

  /**
   * <p>The maximum number of items to return. Valid range: 1–100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgenticContextsResult {
  /**
   * <p>The agentic context summaries.</p>
   * @public
   */
  AgenticContextSummaries: AgenticContextSummary[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results, or null if there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgenticPersonaConfigurationsRequest {
  /**
   * <p>The maximum number of items to return. Valid range: 1–100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgenticPersonaConfigurationsResult {
  /**
   * <p>The agentic persona configuration summaries.</p>
   * @public
   */
  AgenticPersonaConfigurationSummaries: AgenticPersonaConfigurationSummary[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results, or null if there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAvailableManagementCidrRangesRequest {
  /**
   * <p>The IP address range to search. Specify an IP address range that is compatible with your
   *          network and in CIDR notation (that is, specify the range as an IPv4 CIDR block).</p>
   * @public
   */
  ManagementCidrRangeConstraint: string | undefined;

  /**
   * <p>The maximum number of items to return.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated,
   *          provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAvailableManagementCidrRangesResult {
  /**
   * <p>The list of available IP address ranges, specified as IPv4 CIDR blocks.</p>
   * @public
   */
  ManagementCidrRanges?: string[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results. This value is null when there are
   *          no more results to return. </p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSupportedModelsRequest {
  /**
   * <p>The maximum number of items to return. Valid range: 1–100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Summary information about a model in the supported model catalog.</p>
 * @public
 */
export interface ModelSummary {
  /**
   * <p>The identifier of the model.</p>
   * @public
   */
  ModelId: string | undefined;

  /**
   * <p>The name of the model.</p>
   * @public
   */
  Name: string | undefined;
}

/**
 * @public
 */
export interface ListSupportedModelsResult {
  /**
   * <p>The model summaries.</p>
   * @public
   */
  ModelSummaries: ModelSummary[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results, or null if there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListWorkspaceEnforcedPoliciesRequest {
  /**
   * <p>If you specify this field, the operation returns only policies with this owner: <code>SELF</code> or <code>AMAZON</code>. Omit it to return both.</p>
   * @public
   */
  Owner?: ResourceOwnerType | undefined;

  /**
   * <p>The maximum number of items to return. Valid range: 1–100.</p>
   * @public
   */
  MaxResults?: number | undefined;

  /**
   * <p>If you received a <code>NextToken</code> from a previous call that was paginated, provide this token to receive the next set of results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * <p>Summary information about a WorkSpace-enforced policy in a list.</p>
 * @public
 */
export interface WorkspaceEnforcedPolicyListSummary {
  /**
   * <p>The identifier of the WorkSpace-enforced policy.</p>
   * @public
   */
  Id: string | undefined;

  /**
   * <p>The name of the WorkSpace-enforced policy.</p>
   * @public
   */
  Name: string | undefined;

  /**
   * <p>The owner of the WorkSpace-enforced policy:</p>
   *          <ul>
   *             <li>
   *                <p>
   *                   <code>SELF</code> – Your account owns the policy.</p>
   *             </li>
   *             <li>
   *                <p>
   *                   <code>AMAZON</code> – Amazon owns the policy. You can use it, but you can't change or delete it.</p>
   *             </li>
   *          </ul>
   * @public
   */
  Owner: ResourceOwnerType | undefined;
}

/**
 * @public
 */
export interface ListWorkspaceEnforcedPoliciesResult {
  /**
   * <p>The policy summaries.</p>
   * @public
   */
  PolicySummaries: WorkspaceEnforcedPolicyListSummary[] | undefined;

  /**
   * <p>The token to use to retrieve the next page of results, or null if there are no more results.</p>
   * @public
   */
  NextToken?: string | undefined;
}

/**
 * @public
 */
export interface MigrateWorkspaceRequest {
  /**
   * <p>The identifier of the WorkSpace to migrate from.</p>
   * @public
   */
  SourceWorkspaceId: string | undefined;

  /**
   * <p>The identifier of the target bundle type to migrate the WorkSpace to.</p>
   * @public
   */
  BundleId: string | undefined;
}

/**
 * @public
 */
export interface MigrateWorkspaceResult {
  /**
   * <p>The original identifier of the WorkSpace that is being migrated.</p>
   * @public
   */
  SourceWorkspaceId?: string | undefined;

  /**
   * <p>The new identifier of the WorkSpace that is being migrated. If the migration does not
   *          succeed, the target WorkSpace ID will not be used, and the WorkSpace will still have the
   *          original WorkSpace ID.</p>
   * @public
   */
  TargetWorkspaceId?: string | undefined;
}
