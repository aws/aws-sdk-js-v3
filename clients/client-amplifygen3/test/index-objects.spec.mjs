import {
  AcceptForkPullRequestDeployment$,
  AcceptForkPullRequestDeploymentCommand,
  AcceptForkPullRequestDeploymentRequest$,
  AcceptForkPullRequestDeploymentResponse$,
  AccessControlGrantType,
  AccessControlRule$,
  AccessControlScope,
  AccessControlStatus,
  AccessControlSummary$,
  AccessControlTokenType,
  AccessDeniedException,
  AccessDeniedException$,
  AccessLogConfig$,
  AccessLogConfigRequest$,
  AccessRuleCondition$,
  AccessRuleOperator,
  AliasRouting$,
  AliasSummary$,
  AliasType,
  AmplifyGen3,
  AmplifyGen3Client,
  AmplifyGen3ServiceException,
  ApiKeyStatus,
  ApiKeySummary$,
  AppBackend$,
  AppBackendRequest$,
  AppBuildConfig$,
  AppBuildConfigRequest$,
  AppEnvironmentType,
  AppGitHubSource$,
  AppGitHubSourceRequest$,
  AppGitLabSource$,
  AppGitLabSourceRequest$,
  AppLimit$,
  AppSourceConfig$,
  AppSourceConfigRequest$,
  AppSummary$,
  AppUpdateBuildConfigRequest$,
  AppUpdateGitHubSourceRequest$,
  AppUpdateGitLabSourceRequest$,
  AppUpdateSourceConfigRequest$,
  AppUpdateWebConfigRequest$,
  AppWebConfig$,
  AppWebConfigRequest$,
  BackendDatabaseUsage$,
  BackendStatus,
  BedrockConfiguration$,
  BranchBackend$,
  BranchDatabaseConfiguration$,
  BranchDatabaseConnection$,
  BranchDatabaseUsage$,
  BranchStatus,
  BranchSummary$,
  BuildStep$,
  CancelGradualRollout$,
  CancelGradualRolloutCommand,
  CancelGradualRolloutRequest$,
  CancelGradualRolloutResponse$,
  CertificateStatus,
  CloudWatchLogsDeliveryConfig$,
  CloudWatchLogsDeliveryConfigRequest$,
  CloudWatchLogsDeliveryStatus,
  ConflictException,
  ConflictException$,
  ConnectionType,
  ConnectorReferenceSummary$,
  CreateApp$,
  CreateAppCommand,
  CreateAppRequest$,
  CreateAppResponse$,
  CreateDeployment$,
  CreateDeploymentCommand,
  CreateDeploymentRequest$,
  CreateDeploymentResponse$,
  CreateDomainAssociation$,
  CreateDomainAssociationCommand,
  CreateDomainAssociationRequest$,
  CreateDomainAssociationResponse$,
  CreateEnvironment$,
  CreateEnvironmentCommand,
  CreateEnvironmentRequest$,
  CreateEnvironmentResponse$,
  CreateIntegrationConfiguration$,
  CreateIntegrationConfigurationCommand,
  CreateIntegrationConfigurationRequest$,
  CreateIntegrationConfigurationResponse$,
  CreateIntegrationConnection$,
  CreateIntegrationConnectionCommand,
  CreateIntegrationConnectionRequest$,
  CreateIntegrationConnectionResponse$,
  CreateNetworkConnector$,
  CreateNetworkConnectorCommand,
  CreateNetworkConnectorRequest$,
  CreateNetworkConnectorResponse$,
  CreateSourceUpload$,
  CreateSourceUploadCommand,
  CreateSourceUploadRequest$,
  CreateSourceUploadResponse$,
  CustomConfiguration$,
  DatabaseCloudWatchLogsDeliveryConfig$,
  DatabaseCloudWatchLogsDeliveryConfigRequest$,
  DatabaseCloudWatchLogsDeliveryStatus,
  DatabaseConfig$,
  DatabaseConfigRequest$,
  DatabaseLogConfig$,
  DatabaseLogConfigRequest$,
  DatabaseS3DeliveryConfig$,
  DatabaseS3DeliveryConfigRequest$,
  DatabaseS3DeliveryStatus,
  DefaultEnvironmentConfiguration$,
  DeleteAlias$,
  DeleteAliasCommand,
  DeleteAliasRequest$,
  DeleteAliasResponse$,
  DeleteApp$,
  DeleteAppCommand,
  DeleteAppRequest$,
  DeleteAppResponse$,
  DeleteBackendFromApp$,
  DeleteBackendFromAppCommand,
  DeleteBackendFromAppRequest$,
  DeleteBackendFromAppResponse$,
  DeleteBranch$,
  DeleteBranchCommand,
  DeleteBranchRequest$,
  DeleteBranchResponse$,
  DeleteDeployment$,
  DeleteDeploymentCommand,
  DeleteDeploymentRequest$,
  DeleteDeploymentResponse$,
  DeleteDomainAssociation$,
  DeleteDomainAssociationCommand,
  DeleteDomainAssociationRequest$,
  DeleteDomainAssociationResponse$,
  DeleteEnvironment$,
  DeleteEnvironmentCommand,
  DeleteEnvironmentRequest$,
  DeleteEnvironmentResponse$,
  DeleteEnvironmentVariables$,
  DeleteEnvironmentVariablesCommand,
  DeleteEnvironmentVariablesRequest$,
  DeleteEnvironmentVariablesResponse$,
  DeleteGitConnection$,
  DeleteGitConnectionCommand,
  DeleteGitConnectionRequest$,
  DeleteIdentityProviderConfig$,
  DeleteIdentityProviderConfigCommand,
  DeleteIdentityProviderConfigRequest$,
  DeleteIdentityProviderConfigResponse$,
  DeleteIntegrationConfiguration$,
  DeleteIntegrationConfigurationCommand,
  DeleteIntegrationConfigurationRequest$,
  DeleteIntegrationConfigurationResponse$,
  DeleteIntegrationConnection$,
  DeleteIntegrationConnectionCommand,
  DeleteIntegrationConnectionRequest$,
  DeleteIntegrationConnectionResponse$,
  DeleteNetworkConnector$,
  DeleteNetworkConnectorCommand,
  DeleteNetworkConnectorRequest$,
  DeleteNetworkConnectorResponse$,
  DeleteSourceUpload$,
  DeleteSourceUploadCommand,
  DeleteSourceUploadRequest$,
  DeploymentBackend$,
  DeploymentBranch$,
  DeploymentBranchBackend$,
  DeploymentGitSource$,
  DeploymentGitSourceRequest$,
  DeploymentManualUploadSource$,
  DeploymentManualUploadSourceRequest$,
  DeploymentSourceConfig$,
  DeploymentSourceConfigRequest$,
  DeploymentStatus,
  DeploymentStatusReasonCode,
  DeploymentSteps$,
  DeploymentStepStatus,
  DeploymentSummary$,
  DeploymentTriggerEvent,
  DeployStep$,
  DisableAccessControl$,
  DisableAccessControlCommand,
  DisableAccessControlRequest$,
  DisableAccessControlResponse$,
  DnsManagementType,
  DnsRecord$,
  DnsRecordPurpose,
  DnsRecordType,
  DomainAssociationAccountSummary$,
  DomainAssociationStatus,
  DomainAssociationSummary$,
  DomainConnectStatus,
  DomainStatusReasonCode,
  DsqlConfiguration$,
  EnableAccessControl$,
  EnableAccessControlCommand,
  EnableAccessControlRequest$,
  EnableAccessControlResponse$,
  EnvironmentAliasConfig$,
  EnvironmentAliasRoutingMode,
  EnvironmentBackend$,
  EnvironmentBackendConfigRequest$,
  EnvironmentBackendSummary$,
  EnvironmentGitSource$,
  EnvironmentGitSourceRequest$,
  EnvironmentNetworkConfig$,
  EnvironmentNetworkConfigRequest$,
  EnvironmentPermissionsConfigRequest$,
  EnvironmentRolePermissionMode,
  EnvironmentSourceConfig$,
  EnvironmentSourceConfigRequest$,
  EnvironmentSummary$,
  EnvironmentType,
  EnvironmentUpdateBackendRequest$,
  EnvironmentUpdateNetworkConfigRequest$,
  EnvironmentUpdateSourceConfigRequest$,
  EnvironmentUpdateWebConfigRequest$,
  EnvironmentVariableInput$,
  EnvironmentVariableOutput$,
  EnvironmentVariableScope,
  EnvironmentVariableType,
  EnvironmentWebConfig$,
  EnvironmentWebConfigRequest$,
  EnvironmentWebConfigSummary$,
  FileReference$,
  FolderReference$,
  ForkPullRequestAcceptanceOutcome,
  GetAccessControl$,
  GetAccessControlCommand,
  GetAccessControlRequest$,
  GetAccessControlResponse$,
  GetAlias$,
  GetAliasCommand,
  GetAliasRequest$,
  GetAliasResponse$,
  GetApiKey$,
  GetApiKeyCommand,
  GetApiKeyRequest$,
  GetApiKeyResponse$,
  GetApp$,
  GetAppCommand,
  GetAppRequest$,
  GetAppResponse$,
  GetBranch$,
  GetBranchCommand,
  GetBranchRequest$,
  GetBranchResponse$,
  GetDeployment$,
  GetDeploymentCommand,
  GetDeploymentRequest$,
  GetDeploymentResponse$,
  GetDomainAssociation$,
  GetDomainAssociationCommand,
  GetDomainAssociationRequest$,
  GetDomainAssociationResponse$,
  GetDomainConnectUrl$,
  GetDomainConnectUrlCommand,
  GetDomainConnectUrlRequest$,
  GetDomainConnectUrlResponse$,
  GetEnvironment$,
  GetEnvironmentCommand,
  GetEnvironmentRequest$,
  GetEnvironmentResponse$,
  GetEnvironmentsForNetworkConnector$,
  GetEnvironmentsForNetworkConnectorCommand,
  GetEnvironmentsForNetworkConnectorRequest$,
  GetEnvironmentsForNetworkConnectorResponse$,
  GetFile$,
  GetFileCommand,
  GetFileRequest$,
  GetFileResponse$,
  GetFolder$,
  GetFolderCommand,
  GetFolderRequest$,
  GetFolderResponse$,
  GetIdentityProviderConfig$,
  GetIdentityProviderConfigCommand,
  GetIdentityProviderConfigRequest$,
  GetIdentityProviderConfigResponse$,
  GetIntegrationConfiguration$,
  GetIntegrationConfigurationCommand,
  GetIntegrationConfigurationRequest$,
  GetIntegrationConfigurationResponse$,
  GetIntegrationConnection$,
  GetIntegrationConnectionCommand,
  GetIntegrationConnectionRequest$,
  GetIntegrationConnectionResponse$,
  GetNetworkConnector$,
  GetNetworkConnectorCommand,
  GetNetworkConnectorRequest$,
  GetNetworkConnectorResponse$,
  GetRestoreWindow$,
  GetRestoreWindowCommand,
  GetRestoreWindowRequest$,
  GetRestoreWindowResponse$,
  GetSourceUpload$,
  GetSourceUploadCommand,
  GetSourceUploadRequest$,
  GetSourceUploadResponse$,
  GitBranchSummary$,
  GitConnectionDisconnectedException,
  GitConnectionDisconnectedException$,
  GitConnectionSummary$,
  GitProvider,
  GradualRolloutConfig$,
  GradualRolloutState$,
  GradualRolloutStatus,
  IamIdentityCenterConfig$,
  IdentityProviderConfig$,
  IdentityProviderConfigRequest$,
  IdentityProviderStatus,
  IntegrationConfigurationSummary$,
  IntegrationConnectionSummary$,
  IntegrationEnvironmentVariable$,
  IntegrationEnvironmentVariableDescriptor$,
  IntegrationEnvironmentVariableInput$,
  IntegrationType$,
  InternalServerException,
  InternalServerException$,
  ListAccessControls$,
  ListAccessControlsCommand,
  ListAccessControlsRequest$,
  ListAccessControlsResponse$,
  ListAliases$,
  ListAliasesCommand,
  ListAliasesRequest$,
  ListAliasesResponse$,
  ListApiKeys$,
  ListApiKeysCommand,
  ListApiKeysRequest$,
  ListApiKeysResponse$,
  ListApps$,
  ListAppsCommand,
  ListAppsRequest$,
  ListAppsResponse$,
  ListBranches$,
  ListBranchesCommand,
  ListBranchesRequest$,
  ListBranchesResponse$,
  ListDeploymentsForApp$,
  ListDeploymentsForAppCommand,
  ListDeploymentsForAppRequest$,
  ListDeploymentsForAppResponse$,
  ListDeploymentsForEnvironment$,
  ListDeploymentsForEnvironmentCommand,
  ListDeploymentsForEnvironmentRequest$,
  ListDeploymentsForEnvironmentResponse$,
  ListDomainAssociationsForAccount$,
  ListDomainAssociationsForAccountCommand,
  ListDomainAssociationsForAccountRequest$,
  ListDomainAssociationsForAccountResponse$,
  ListDomainAssociationsForApp$,
  ListDomainAssociationsForAppCommand,
  ListDomainAssociationsForAppRequest$,
  ListDomainAssociationsForAppResponse$,
  ListEnvironments$,
  ListEnvironmentsCommand,
  ListEnvironmentsRequest$,
  ListEnvironmentsResponse$,
  ListEnvironmentVariables$,
  ListEnvironmentVariablesCommand,
  ListEnvironmentVariablesRequest$,
  ListEnvironmentVariablesResponse$,
  ListGitBranches$,
  ListGitBranchesCommand,
  ListGitBranchesRequest$,
  ListGitBranchesResponse$,
  ListGitConnections$,
  ListGitConnectionsCommand,
  ListGitConnectionsRequest$,
  ListGitConnectionsResponse$,
  ListIntegrationConfigurations$,
  ListIntegrationConfigurationsCommand,
  ListIntegrationConfigurationsRequest$,
  ListIntegrationConfigurationsResponse$,
  ListIntegrationConnections$,
  ListIntegrationConnectionsCommand,
  ListIntegrationConnectionsRequest$,
  ListIntegrationConnectionsResponse$,
  ListIntegrationTypes$,
  ListIntegrationTypesCommand,
  ListIntegrationTypesRequest$,
  ListIntegrationTypesResponse$,
  ListNetworkConnectors$,
  ListNetworkConnectorsCommand,
  ListNetworkConnectorsRequest$,
  ListNetworkConnectorsResponse$,
  ListPlanViolations$,
  ListPlanViolationsCommand,
  ListPlanViolationsRequest$,
  ListPlanViolationsResponse$,
  ListRepositories$,
  ListRepositoriesCommand,
  ListRepositoriesRequest$,
  ListRepositoriesResponse$,
  ListSourceUploads$,
  ListSourceUploadsCommand,
  ListSourceUploadsRequest$,
  ListSourceUploadsResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  MigrationStep$,
  NetworkConnectorStatus,
  NetworkConnectorSummary$,
  NoSource$,
  OidcConfig$,
  OidcConfigOutput$,
  OwnershipVerificationStatus,
  paginateGetEnvironmentsForNetworkConnector,
  paginateListAccessControls,
  paginateListAliases,
  paginateListApiKeys,
  paginateListApps,
  paginateListBranches,
  paginateListDeploymentsForApp,
  paginateListDeploymentsForEnvironment,
  paginateListDomainAssociationsForAccount,
  paginateListDomainAssociationsForApp,
  paginateListEnvironments,
  paginateListEnvironmentVariables,
  paginateListGitBranches,
  paginateListGitConnections,
  paginateListIntegrationConfigurations,
  paginateListIntegrationConnections,
  paginateListIntegrationTypes,
  paginateListNetworkConnectors,
  paginateListPlanViolations,
  paginateListRepositories,
  paginateListSourceUploads,
  PlanTier,
  PlanViolation$,
  PresetConfig$,
  ProviderType,
  PublishableKeyAction,
  PutEnvironmentVariables$,
  PutEnvironmentVariablesCommand,
  PutEnvironmentVariablesRequest$,
  PutEnvironmentVariablesResponse$,
  PutIdentityProviderConfig$,
  PutIdentityProviderConfigCommand,
  PutIdentityProviderConfigRequest$,
  PutIdentityProviderConfigResponse$,
  RedirectRouting$,
  RedirectStatusCode,
  RefreshTokenStrategy,
  RegionLimit$,
  RepositorySummary$,
  ResetCache$,
  ResetCacheCommand,
  ResetCacheInput$,
  ResetCacheOutput$,
  ResourceConfiguration$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  RestoreBranch$,
  RestoreBranchCommand,
  RestoreBranchRequest$,
  RestoreBranchResponse$,
  RestoreSourceBranch$,
  ResumeBackend$,
  ResumeBackendCommand,
  ResumeBackendRequest$,
  ResumeBackendResponse$,
  RevokeApiKey$,
  RevokeApiKeyCommand,
  RevokeApiKeyRequest$,
  RevokeApiKeyResponse$,
  RoleNotAssumableException,
  RoleNotAssumableException$,
  RolloutPreset,
  RolloutStage$,
  RotateIdentityProviderSecret$,
  RotateIdentityProviderSecretCommand,
  RotateIdentityProviderSecretRequest$,
  RotateIdentityProviderSecretResponse$,
  Routing$,
  RoutingConfigEntry$,
  S3Configuration$,
  S3DeliveryConfig$,
  S3DeliveryConfigRequest$,
  S3DeliveryStatus,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SkewProtectionConfig$,
  SkewProtectionStatus,
  SourceType,
  SourceUploadSummary$,
  StartAuthorizationFlow$,
  StartAuthorizationFlowCommand,
  StartAuthorizationFlowRequest$,
  StartAuthorizationFlowResponse$,
  StartCacheRevalidation$,
  StartCacheRevalidationCommand,
  StartCacheRevalidationInput$,
  StartCacheRevalidationOutput$,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  TagResourceResponse$,
  ThrottlingException,
  ThrottlingException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UntagResourceResponse$,
  UpdateAccessControl$,
  UpdateAccessControlCommand,
  UpdateAccessControlRequest$,
  UpdateAccessControlResponse$,
  UpdateAliasRouting$,
  UpdateAliasRoutingCommand,
  UpdateAliasRoutingRequest$,
  UpdateAliasRoutingResponse$,
  UpdateApp$,
  UpdateAppCommand,
  UpdateAppRequest$,
  UpdateAppResponse$,
  UpdateDomainAssociation$,
  UpdateDomainAssociationCommand,
  UpdateDomainAssociationRequest$,
  UpdateDomainAssociationResponse$,
  UpdateEnvironment$,
  UpdateEnvironmentCommand,
  UpdateEnvironmentRequest$,
  UpdateEnvironmentResponse$,
  UpdateIntegrationConfiguration$,
  UpdateIntegrationConfigurationCommand,
  UpdateIntegrationConfigurationRequest$,
  UpdateIntegrationConfigurationResponse$,
  UpdateNetworkConnector$,
  UpdateNetworkConnectorCommand,
  UpdateNetworkConnectorRequest$,
  UpdateNetworkConnectorResponse$,
  ValidationException,
  ValidationException$,
  ViolationCode,
  ViolationResource$,
  WafCloudWatchLogsDeliveryConfig$,
  WafCloudWatchLogsDeliveryConfigRequest$,
  WafCloudWatchLogsDeliveryStatus,
  WafConfig$,
  WafLogConfig$,
  WafLogConfigRequest$,
  WafLogScope,
  WafS3DeliveryConfig$,
  WafS3DeliveryConfigRequest$,
  WafS3DeliveryStatus,
  WafStatus,
  WafStatusReasonCode,
  ZipUpload$,
  ZipUploadRequest$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof AmplifyGen3Client === "function");
assert(typeof AmplifyGen3 === "function");
// commands
assert(typeof AcceptForkPullRequestDeploymentCommand === "function");
assert(typeof AcceptForkPullRequestDeployment$ === "object");
assert(typeof CancelGradualRolloutCommand === "function");
assert(typeof CancelGradualRollout$ === "object");
assert(typeof CreateAppCommand === "function");
assert(typeof CreateApp$ === "object");
assert(typeof CreateDeploymentCommand === "function");
assert(typeof CreateDeployment$ === "object");
assert(typeof CreateDomainAssociationCommand === "function");
assert(typeof CreateDomainAssociation$ === "object");
assert(typeof CreateEnvironmentCommand === "function");
assert(typeof CreateEnvironment$ === "object");
assert(typeof CreateIntegrationConfigurationCommand === "function");
assert(typeof CreateIntegrationConfiguration$ === "object");
assert(typeof CreateIntegrationConnectionCommand === "function");
assert(typeof CreateIntegrationConnection$ === "object");
assert(typeof CreateNetworkConnectorCommand === "function");
assert(typeof CreateNetworkConnector$ === "object");
assert(typeof CreateSourceUploadCommand === "function");
assert(typeof CreateSourceUpload$ === "object");
assert(typeof DeleteAliasCommand === "function");
assert(typeof DeleteAlias$ === "object");
assert(typeof DeleteAppCommand === "function");
assert(typeof DeleteApp$ === "object");
assert(typeof DeleteBackendFromAppCommand === "function");
assert(typeof DeleteBackendFromApp$ === "object");
assert(typeof DeleteBranchCommand === "function");
assert(typeof DeleteBranch$ === "object");
assert(typeof DeleteDeploymentCommand === "function");
assert(typeof DeleteDeployment$ === "object");
assert(typeof DeleteDomainAssociationCommand === "function");
assert(typeof DeleteDomainAssociation$ === "object");
assert(typeof DeleteEnvironmentCommand === "function");
assert(typeof DeleteEnvironment$ === "object");
assert(typeof DeleteEnvironmentVariablesCommand === "function");
assert(typeof DeleteEnvironmentVariables$ === "object");
assert(typeof DeleteGitConnectionCommand === "function");
assert(typeof DeleteGitConnection$ === "object");
assert(typeof DeleteIdentityProviderConfigCommand === "function");
assert(typeof DeleteIdentityProviderConfig$ === "object");
assert(typeof DeleteIntegrationConfigurationCommand === "function");
assert(typeof DeleteIntegrationConfiguration$ === "object");
assert(typeof DeleteIntegrationConnectionCommand === "function");
assert(typeof DeleteIntegrationConnection$ === "object");
assert(typeof DeleteNetworkConnectorCommand === "function");
assert(typeof DeleteNetworkConnector$ === "object");
assert(typeof DeleteSourceUploadCommand === "function");
assert(typeof DeleteSourceUpload$ === "object");
assert(typeof DisableAccessControlCommand === "function");
assert(typeof DisableAccessControl$ === "object");
assert(typeof EnableAccessControlCommand === "function");
assert(typeof EnableAccessControl$ === "object");
assert(typeof GetAccessControlCommand === "function");
assert(typeof GetAccessControl$ === "object");
assert(typeof GetAliasCommand === "function");
assert(typeof GetAlias$ === "object");
assert(typeof GetApiKeyCommand === "function");
assert(typeof GetApiKey$ === "object");
assert(typeof GetAppCommand === "function");
assert(typeof GetApp$ === "object");
assert(typeof GetBranchCommand === "function");
assert(typeof GetBranch$ === "object");
assert(typeof GetDeploymentCommand === "function");
assert(typeof GetDeployment$ === "object");
assert(typeof GetDomainAssociationCommand === "function");
assert(typeof GetDomainAssociation$ === "object");
assert(typeof GetDomainConnectUrlCommand === "function");
assert(typeof GetDomainConnectUrl$ === "object");
assert(typeof GetEnvironmentCommand === "function");
assert(typeof GetEnvironment$ === "object");
assert(typeof GetEnvironmentsForNetworkConnectorCommand === "function");
assert(typeof GetEnvironmentsForNetworkConnector$ === "object");
assert(typeof GetFileCommand === "function");
assert(typeof GetFile$ === "object");
assert(typeof GetFolderCommand === "function");
assert(typeof GetFolder$ === "object");
assert(typeof GetIdentityProviderConfigCommand === "function");
assert(typeof GetIdentityProviderConfig$ === "object");
assert(typeof GetIntegrationConfigurationCommand === "function");
assert(typeof GetIntegrationConfiguration$ === "object");
assert(typeof GetIntegrationConnectionCommand === "function");
assert(typeof GetIntegrationConnection$ === "object");
assert(typeof GetNetworkConnectorCommand === "function");
assert(typeof GetNetworkConnector$ === "object");
assert(typeof GetRestoreWindowCommand === "function");
assert(typeof GetRestoreWindow$ === "object");
assert(typeof GetSourceUploadCommand === "function");
assert(typeof GetSourceUpload$ === "object");
assert(typeof ListAccessControlsCommand === "function");
assert(typeof ListAccessControls$ === "object");
assert(typeof ListAliasesCommand === "function");
assert(typeof ListAliases$ === "object");
assert(typeof ListApiKeysCommand === "function");
assert(typeof ListApiKeys$ === "object");
assert(typeof ListAppsCommand === "function");
assert(typeof ListApps$ === "object");
assert(typeof ListBranchesCommand === "function");
assert(typeof ListBranches$ === "object");
assert(typeof ListDeploymentsForAppCommand === "function");
assert(typeof ListDeploymentsForApp$ === "object");
assert(typeof ListDeploymentsForEnvironmentCommand === "function");
assert(typeof ListDeploymentsForEnvironment$ === "object");
assert(typeof ListDomainAssociationsForAccountCommand === "function");
assert(typeof ListDomainAssociationsForAccount$ === "object");
assert(typeof ListDomainAssociationsForAppCommand === "function");
assert(typeof ListDomainAssociationsForApp$ === "object");
assert(typeof ListEnvironmentsCommand === "function");
assert(typeof ListEnvironments$ === "object");
assert(typeof ListEnvironmentVariablesCommand === "function");
assert(typeof ListEnvironmentVariables$ === "object");
assert(typeof ListGitBranchesCommand === "function");
assert(typeof ListGitBranches$ === "object");
assert(typeof ListGitConnectionsCommand === "function");
assert(typeof ListGitConnections$ === "object");
assert(typeof ListIntegrationConfigurationsCommand === "function");
assert(typeof ListIntegrationConfigurations$ === "object");
assert(typeof ListIntegrationConnectionsCommand === "function");
assert(typeof ListIntegrationConnections$ === "object");
assert(typeof ListIntegrationTypesCommand === "function");
assert(typeof ListIntegrationTypes$ === "object");
assert(typeof ListNetworkConnectorsCommand === "function");
assert(typeof ListNetworkConnectors$ === "object");
assert(typeof ListPlanViolationsCommand === "function");
assert(typeof ListPlanViolations$ === "object");
assert(typeof ListRepositoriesCommand === "function");
assert(typeof ListRepositories$ === "object");
assert(typeof ListSourceUploadsCommand === "function");
assert(typeof ListSourceUploads$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof PutEnvironmentVariablesCommand === "function");
assert(typeof PutEnvironmentVariables$ === "object");
assert(typeof PutIdentityProviderConfigCommand === "function");
assert(typeof PutIdentityProviderConfig$ === "object");
assert(typeof ResetCacheCommand === "function");
assert(typeof ResetCache$ === "object");
assert(typeof RestoreBranchCommand === "function");
assert(typeof RestoreBranch$ === "object");
assert(typeof ResumeBackendCommand === "function");
assert(typeof ResumeBackend$ === "object");
assert(typeof RevokeApiKeyCommand === "function");
assert(typeof RevokeApiKey$ === "object");
assert(typeof RotateIdentityProviderSecretCommand === "function");
assert(typeof RotateIdentityProviderSecret$ === "object");
assert(typeof StartAuthorizationFlowCommand === "function");
assert(typeof StartAuthorizationFlow$ === "object");
assert(typeof StartCacheRevalidationCommand === "function");
assert(typeof StartCacheRevalidation$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateAccessControlCommand === "function");
assert(typeof UpdateAccessControl$ === "object");
assert(typeof UpdateAliasRoutingCommand === "function");
assert(typeof UpdateAliasRouting$ === "object");
assert(typeof UpdateAppCommand === "function");
assert(typeof UpdateApp$ === "object");
assert(typeof UpdateDomainAssociationCommand === "function");
assert(typeof UpdateDomainAssociation$ === "object");
assert(typeof UpdateEnvironmentCommand === "function");
assert(typeof UpdateEnvironment$ === "object");
assert(typeof UpdateIntegrationConfigurationCommand === "function");
assert(typeof UpdateIntegrationConfiguration$ === "object");
assert(typeof UpdateNetworkConnectorCommand === "function");
assert(typeof UpdateNetworkConnector$ === "object");
// structural schemas
assert(typeof AcceptForkPullRequestDeploymentRequest$ === "object");
assert(typeof AcceptForkPullRequestDeploymentResponse$ === "object");
assert(typeof AccessControlRule$ === "object");
assert(typeof AccessControlSummary$ === "object");
assert(typeof AccessLogConfig$ === "object");
assert(typeof AccessLogConfigRequest$ === "object");
assert(typeof AccessRuleCondition$ === "object");
assert(typeof AliasRouting$ === "object");
assert(typeof AliasSummary$ === "object");
assert(typeof ApiKeySummary$ === "object");
assert(typeof AppBackend$ === "object");
assert(typeof AppBackendRequest$ === "object");
assert(typeof AppBuildConfig$ === "object");
assert(typeof AppBuildConfigRequest$ === "object");
assert(typeof AppGitHubSource$ === "object");
assert(typeof AppGitHubSourceRequest$ === "object");
assert(typeof AppGitLabSource$ === "object");
assert(typeof AppGitLabSourceRequest$ === "object");
assert(typeof AppLimit$ === "object");
assert(typeof AppSourceConfig$ === "object");
assert(typeof AppSourceConfigRequest$ === "object");
assert(typeof AppSummary$ === "object");
assert(typeof AppUpdateBuildConfigRequest$ === "object");
assert(typeof AppUpdateGitHubSourceRequest$ === "object");
assert(typeof AppUpdateGitLabSourceRequest$ === "object");
assert(typeof AppUpdateSourceConfigRequest$ === "object");
assert(typeof AppUpdateWebConfigRequest$ === "object");
assert(typeof AppWebConfig$ === "object");
assert(typeof AppWebConfigRequest$ === "object");
assert(typeof BackendDatabaseUsage$ === "object");
assert(typeof BedrockConfiguration$ === "object");
assert(typeof BranchBackend$ === "object");
assert(typeof BranchDatabaseConfiguration$ === "object");
assert(typeof BranchDatabaseConnection$ === "object");
assert(typeof BranchDatabaseUsage$ === "object");
assert(typeof BranchSummary$ === "object");
assert(typeof BuildStep$ === "object");
assert(typeof CancelGradualRolloutRequest$ === "object");
assert(typeof CancelGradualRolloutResponse$ === "object");
assert(typeof CloudWatchLogsDeliveryConfig$ === "object");
assert(typeof CloudWatchLogsDeliveryConfigRequest$ === "object");
assert(typeof ConnectorReferenceSummary$ === "object");
assert(typeof CreateAppRequest$ === "object");
assert(typeof CreateAppResponse$ === "object");
assert(typeof CreateDeploymentRequest$ === "object");
assert(typeof CreateDeploymentResponse$ === "object");
assert(typeof CreateDomainAssociationRequest$ === "object");
assert(typeof CreateDomainAssociationResponse$ === "object");
assert(typeof CreateEnvironmentRequest$ === "object");
assert(typeof CreateEnvironmentResponse$ === "object");
assert(typeof CreateIntegrationConfigurationRequest$ === "object");
assert(typeof CreateIntegrationConfigurationResponse$ === "object");
assert(typeof CreateIntegrationConnectionRequest$ === "object");
assert(typeof CreateIntegrationConnectionResponse$ === "object");
assert(typeof CreateNetworkConnectorRequest$ === "object");
assert(typeof CreateNetworkConnectorResponse$ === "object");
assert(typeof CreateSourceUploadRequest$ === "object");
assert(typeof CreateSourceUploadResponse$ === "object");
assert(typeof CustomConfiguration$ === "object");
assert(typeof DatabaseCloudWatchLogsDeliveryConfig$ === "object");
assert(typeof DatabaseCloudWatchLogsDeliveryConfigRequest$ === "object");
assert(typeof DatabaseConfig$ === "object");
assert(typeof DatabaseConfigRequest$ === "object");
assert(typeof DatabaseLogConfig$ === "object");
assert(typeof DatabaseLogConfigRequest$ === "object");
assert(typeof DatabaseS3DeliveryConfig$ === "object");
assert(typeof DatabaseS3DeliveryConfigRequest$ === "object");
assert(typeof DefaultEnvironmentConfiguration$ === "object");
assert(typeof DeleteAliasRequest$ === "object");
assert(typeof DeleteAliasResponse$ === "object");
assert(typeof DeleteAppRequest$ === "object");
assert(typeof DeleteAppResponse$ === "object");
assert(typeof DeleteBackendFromAppRequest$ === "object");
assert(typeof DeleteBackendFromAppResponse$ === "object");
assert(typeof DeleteBranchRequest$ === "object");
assert(typeof DeleteBranchResponse$ === "object");
assert(typeof DeleteDeploymentRequest$ === "object");
assert(typeof DeleteDeploymentResponse$ === "object");
assert(typeof DeleteDomainAssociationRequest$ === "object");
assert(typeof DeleteDomainAssociationResponse$ === "object");
assert(typeof DeleteEnvironmentRequest$ === "object");
assert(typeof DeleteEnvironmentResponse$ === "object");
assert(typeof DeleteEnvironmentVariablesRequest$ === "object");
assert(typeof DeleteEnvironmentVariablesResponse$ === "object");
assert(typeof DeleteGitConnectionRequest$ === "object");
assert(typeof DeleteIdentityProviderConfigRequest$ === "object");
assert(typeof DeleteIdentityProviderConfigResponse$ === "object");
assert(typeof DeleteIntegrationConfigurationRequest$ === "object");
assert(typeof DeleteIntegrationConfigurationResponse$ === "object");
assert(typeof DeleteIntegrationConnectionRequest$ === "object");
assert(typeof DeleteIntegrationConnectionResponse$ === "object");
assert(typeof DeleteNetworkConnectorRequest$ === "object");
assert(typeof DeleteNetworkConnectorResponse$ === "object");
assert(typeof DeleteSourceUploadRequest$ === "object");
assert(typeof DeploymentBackend$ === "object");
assert(typeof DeploymentBranch$ === "object");
assert(typeof DeploymentBranchBackend$ === "object");
assert(typeof DeploymentGitSource$ === "object");
assert(typeof DeploymentGitSourceRequest$ === "object");
assert(typeof DeploymentManualUploadSource$ === "object");
assert(typeof DeploymentManualUploadSourceRequest$ === "object");
assert(typeof DeploymentSourceConfig$ === "object");
assert(typeof DeploymentSourceConfigRequest$ === "object");
assert(typeof DeploymentSteps$ === "object");
assert(typeof DeploymentSummary$ === "object");
assert(typeof DeployStep$ === "object");
assert(typeof DisableAccessControlRequest$ === "object");
assert(typeof DisableAccessControlResponse$ === "object");
assert(typeof DnsRecord$ === "object");
assert(typeof DomainAssociationAccountSummary$ === "object");
assert(typeof DomainAssociationSummary$ === "object");
assert(typeof DsqlConfiguration$ === "object");
assert(typeof EnableAccessControlRequest$ === "object");
assert(typeof EnableAccessControlResponse$ === "object");
assert(typeof EnvironmentAliasConfig$ === "object");
assert(typeof EnvironmentBackend$ === "object");
assert(typeof EnvironmentBackendConfigRequest$ === "object");
assert(typeof EnvironmentBackendSummary$ === "object");
assert(typeof EnvironmentGitSource$ === "object");
assert(typeof EnvironmentGitSourceRequest$ === "object");
assert(typeof EnvironmentNetworkConfig$ === "object");
assert(typeof EnvironmentNetworkConfigRequest$ === "object");
assert(typeof EnvironmentPermissionsConfigRequest$ === "object");
assert(typeof EnvironmentSourceConfig$ === "object");
assert(typeof EnvironmentSourceConfigRequest$ === "object");
assert(typeof EnvironmentSummary$ === "object");
assert(typeof EnvironmentUpdateBackendRequest$ === "object");
assert(typeof EnvironmentUpdateNetworkConfigRequest$ === "object");
assert(typeof EnvironmentUpdateSourceConfigRequest$ === "object");
assert(typeof EnvironmentUpdateWebConfigRequest$ === "object");
assert(typeof EnvironmentVariableInput$ === "object");
assert(typeof EnvironmentVariableOutput$ === "object");
assert(typeof EnvironmentWebConfig$ === "object");
assert(typeof EnvironmentWebConfigRequest$ === "object");
assert(typeof EnvironmentWebConfigSummary$ === "object");
assert(typeof FileReference$ === "object");
assert(typeof FolderReference$ === "object");
assert(typeof GetAccessControlRequest$ === "object");
assert(typeof GetAccessControlResponse$ === "object");
assert(typeof GetAliasRequest$ === "object");
assert(typeof GetAliasResponse$ === "object");
assert(typeof GetApiKeyRequest$ === "object");
assert(typeof GetApiKeyResponse$ === "object");
assert(typeof GetAppRequest$ === "object");
assert(typeof GetAppResponse$ === "object");
assert(typeof GetBranchRequest$ === "object");
assert(typeof GetBranchResponse$ === "object");
assert(typeof GetDeploymentRequest$ === "object");
assert(typeof GetDeploymentResponse$ === "object");
assert(typeof GetDomainAssociationRequest$ === "object");
assert(typeof GetDomainAssociationResponse$ === "object");
assert(typeof GetDomainConnectUrlRequest$ === "object");
assert(typeof GetDomainConnectUrlResponse$ === "object");
assert(typeof GetEnvironmentRequest$ === "object");
assert(typeof GetEnvironmentResponse$ === "object");
assert(typeof GetEnvironmentsForNetworkConnectorRequest$ === "object");
assert(typeof GetEnvironmentsForNetworkConnectorResponse$ === "object");
assert(typeof GetFileRequest$ === "object");
assert(typeof GetFileResponse$ === "object");
assert(typeof GetFolderRequest$ === "object");
assert(typeof GetFolderResponse$ === "object");
assert(typeof GetIdentityProviderConfigRequest$ === "object");
assert(typeof GetIdentityProviderConfigResponse$ === "object");
assert(typeof GetIntegrationConfigurationRequest$ === "object");
assert(typeof GetIntegrationConfigurationResponse$ === "object");
assert(typeof GetIntegrationConnectionRequest$ === "object");
assert(typeof GetIntegrationConnectionResponse$ === "object");
assert(typeof GetNetworkConnectorRequest$ === "object");
assert(typeof GetNetworkConnectorResponse$ === "object");
assert(typeof GetRestoreWindowRequest$ === "object");
assert(typeof GetRestoreWindowResponse$ === "object");
assert(typeof GetSourceUploadRequest$ === "object");
assert(typeof GetSourceUploadResponse$ === "object");
assert(typeof GitBranchSummary$ === "object");
assert(typeof GitConnectionSummary$ === "object");
assert(typeof GradualRolloutConfig$ === "object");
assert(typeof GradualRolloutState$ === "object");
assert(typeof IamIdentityCenterConfig$ === "object");
assert(typeof IdentityProviderConfig$ === "object");
assert(typeof IdentityProviderConfigRequest$ === "object");
assert(typeof IntegrationConfigurationSummary$ === "object");
assert(typeof IntegrationConnectionSummary$ === "object");
assert(typeof IntegrationEnvironmentVariable$ === "object");
assert(typeof IntegrationEnvironmentVariableDescriptor$ === "object");
assert(typeof IntegrationEnvironmentVariableInput$ === "object");
assert(typeof IntegrationType$ === "object");
assert(typeof ListAccessControlsRequest$ === "object");
assert(typeof ListAccessControlsResponse$ === "object");
assert(typeof ListAliasesRequest$ === "object");
assert(typeof ListAliasesResponse$ === "object");
assert(typeof ListApiKeysRequest$ === "object");
assert(typeof ListApiKeysResponse$ === "object");
assert(typeof ListAppsRequest$ === "object");
assert(typeof ListAppsResponse$ === "object");
assert(typeof ListBranchesRequest$ === "object");
assert(typeof ListBranchesResponse$ === "object");
assert(typeof ListDeploymentsForAppRequest$ === "object");
assert(typeof ListDeploymentsForAppResponse$ === "object");
assert(typeof ListDeploymentsForEnvironmentRequest$ === "object");
assert(typeof ListDeploymentsForEnvironmentResponse$ === "object");
assert(typeof ListDomainAssociationsForAccountRequest$ === "object");
assert(typeof ListDomainAssociationsForAccountResponse$ === "object");
assert(typeof ListDomainAssociationsForAppRequest$ === "object");
assert(typeof ListDomainAssociationsForAppResponse$ === "object");
assert(typeof ListEnvironmentsRequest$ === "object");
assert(typeof ListEnvironmentsResponse$ === "object");
assert(typeof ListEnvironmentVariablesRequest$ === "object");
assert(typeof ListEnvironmentVariablesResponse$ === "object");
assert(typeof ListGitBranchesRequest$ === "object");
assert(typeof ListGitBranchesResponse$ === "object");
assert(typeof ListGitConnectionsRequest$ === "object");
assert(typeof ListGitConnectionsResponse$ === "object");
assert(typeof ListIntegrationConfigurationsRequest$ === "object");
assert(typeof ListIntegrationConfigurationsResponse$ === "object");
assert(typeof ListIntegrationConnectionsRequest$ === "object");
assert(typeof ListIntegrationConnectionsResponse$ === "object");
assert(typeof ListIntegrationTypesRequest$ === "object");
assert(typeof ListIntegrationTypesResponse$ === "object");
assert(typeof ListNetworkConnectorsRequest$ === "object");
assert(typeof ListNetworkConnectorsResponse$ === "object");
assert(typeof ListPlanViolationsRequest$ === "object");
assert(typeof ListPlanViolationsResponse$ === "object");
assert(typeof ListRepositoriesRequest$ === "object");
assert(typeof ListRepositoriesResponse$ === "object");
assert(typeof ListSourceUploadsRequest$ === "object");
assert(typeof ListSourceUploadsResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof MigrationStep$ === "object");
assert(typeof NetworkConnectorSummary$ === "object");
assert(typeof NoSource$ === "object");
assert(typeof OidcConfig$ === "object");
assert(typeof OidcConfigOutput$ === "object");
assert(typeof PlanViolation$ === "object");
assert(typeof PresetConfig$ === "object");
assert(typeof PutEnvironmentVariablesRequest$ === "object");
assert(typeof PutEnvironmentVariablesResponse$ === "object");
assert(typeof PutIdentityProviderConfigRequest$ === "object");
assert(typeof PutIdentityProviderConfigResponse$ === "object");
assert(typeof RedirectRouting$ === "object");
assert(typeof RegionLimit$ === "object");
assert(typeof RepositorySummary$ === "object");
assert(typeof ResetCacheInput$ === "object");
assert(typeof ResetCacheOutput$ === "object");
assert(typeof ResourceConfiguration$ === "object");
assert(typeof RestoreBranchRequest$ === "object");
assert(typeof RestoreBranchResponse$ === "object");
assert(typeof RestoreSourceBranch$ === "object");
assert(typeof ResumeBackendRequest$ === "object");
assert(typeof ResumeBackendResponse$ === "object");
assert(typeof RevokeApiKeyRequest$ === "object");
assert(typeof RevokeApiKeyResponse$ === "object");
assert(typeof RolloutStage$ === "object");
assert(typeof RotateIdentityProviderSecretRequest$ === "object");
assert(typeof RotateIdentityProviderSecretResponse$ === "object");
assert(typeof Routing$ === "object");
assert(typeof RoutingConfigEntry$ === "object");
assert(typeof S3Configuration$ === "object");
assert(typeof S3DeliveryConfig$ === "object");
assert(typeof S3DeliveryConfigRequest$ === "object");
assert(typeof SkewProtectionConfig$ === "object");
assert(typeof SourceUploadSummary$ === "object");
assert(typeof StartAuthorizationFlowRequest$ === "object");
assert(typeof StartAuthorizationFlowResponse$ === "object");
assert(typeof StartCacheRevalidationInput$ === "object");
assert(typeof StartCacheRevalidationOutput$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof TagResourceResponse$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UntagResourceResponse$ === "object");
assert(typeof UpdateAccessControlRequest$ === "object");
assert(typeof UpdateAccessControlResponse$ === "object");
assert(typeof UpdateAliasRoutingRequest$ === "object");
assert(typeof UpdateAliasRoutingResponse$ === "object");
assert(typeof UpdateAppRequest$ === "object");
assert(typeof UpdateAppResponse$ === "object");
assert(typeof UpdateDomainAssociationRequest$ === "object");
assert(typeof UpdateDomainAssociationResponse$ === "object");
assert(typeof UpdateEnvironmentRequest$ === "object");
assert(typeof UpdateEnvironmentResponse$ === "object");
assert(typeof UpdateIntegrationConfigurationRequest$ === "object");
assert(typeof UpdateIntegrationConfigurationResponse$ === "object");
assert(typeof UpdateNetworkConnectorRequest$ === "object");
assert(typeof UpdateNetworkConnectorResponse$ === "object");
assert(typeof ViolationResource$ === "object");
assert(typeof WafCloudWatchLogsDeliveryConfig$ === "object");
assert(typeof WafCloudWatchLogsDeliveryConfigRequest$ === "object");
assert(typeof WafConfig$ === "object");
assert(typeof WafLogConfig$ === "object");
assert(typeof WafLogConfigRequest$ === "object");
assert(typeof WafS3DeliveryConfig$ === "object");
assert(typeof WafS3DeliveryConfigRequest$ === "object");
assert(typeof ZipUpload$ === "object");
assert(typeof ZipUploadRequest$ === "object");
// enums
assert(typeof AccessControlGrantType === "object");
assert(typeof AccessControlScope === "object");
assert(typeof AccessControlStatus === "object");
assert(typeof AccessControlTokenType === "object");
assert(typeof AccessRuleOperator === "object");
assert(typeof AliasType === "object");
assert(typeof ApiKeyStatus === "object");
assert(typeof AppEnvironmentType === "object");
assert(typeof BackendStatus === "object");
assert(typeof BranchStatus === "object");
assert(typeof CertificateStatus === "object");
assert(typeof CloudWatchLogsDeliveryStatus === "object");
assert(typeof ConnectionType === "object");
assert(typeof DatabaseCloudWatchLogsDeliveryStatus === "object");
assert(typeof DatabaseS3DeliveryStatus === "object");
assert(typeof DeploymentStatus === "object");
assert(typeof DeploymentStatusReasonCode === "object");
assert(typeof DeploymentStepStatus === "object");
assert(typeof DeploymentTriggerEvent === "object");
assert(typeof DnsManagementType === "object");
assert(typeof DnsRecordPurpose === "object");
assert(typeof DnsRecordType === "object");
assert(typeof DomainAssociationStatus === "object");
assert(typeof DomainConnectStatus === "object");
assert(typeof DomainStatusReasonCode === "object");
assert(typeof EnvironmentAliasRoutingMode === "object");
assert(typeof EnvironmentRolePermissionMode === "object");
assert(typeof EnvironmentType === "object");
assert(typeof EnvironmentVariableScope === "object");
assert(typeof EnvironmentVariableType === "object");
assert(typeof ForkPullRequestAcceptanceOutcome === "object");
assert(typeof GitProvider === "object");
assert(typeof GradualRolloutStatus === "object");
assert(typeof IdentityProviderStatus === "object");
assert(typeof NetworkConnectorStatus === "object");
assert(typeof OwnershipVerificationStatus === "object");
assert(typeof PlanTier === "object");
assert(typeof ProviderType === "object");
assert(typeof PublishableKeyAction === "object");
assert(typeof RedirectStatusCode === "object");
assert(typeof RefreshTokenStrategy === "object");
assert(typeof RolloutPreset === "object");
assert(typeof S3DeliveryStatus === "object");
assert(typeof SkewProtectionStatus === "object");
assert(typeof SourceType === "object");
assert(typeof ViolationCode === "object");
assert(typeof WafCloudWatchLogsDeliveryStatus === "object");
assert(typeof WafLogScope === "object");
assert(typeof WafS3DeliveryStatus === "object");
assert(typeof WafStatus === "object");
assert(typeof WafStatusReasonCode === "object");
// errors
assert(AccessDeniedException.prototype instanceof AmplifyGen3ServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof AmplifyGen3ServiceException);
assert(typeof ConflictException$ === "object");
assert(GitConnectionDisconnectedException.prototype instanceof AmplifyGen3ServiceException);
assert(typeof GitConnectionDisconnectedException$ === "object");
assert(InternalServerException.prototype instanceof AmplifyGen3ServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof AmplifyGen3ServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(RoleNotAssumableException.prototype instanceof AmplifyGen3ServiceException);
assert(typeof RoleNotAssumableException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof AmplifyGen3ServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof AmplifyGen3ServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof AmplifyGen3ServiceException);
assert(typeof ValidationException$ === "object");
assert(AmplifyGen3ServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateGetEnvironmentsForNetworkConnector === "function");
assert(typeof paginateListAccessControls === "function");
assert(typeof paginateListAliases === "function");
assert(typeof paginateListApiKeys === "function");
assert(typeof paginateListApps === "function");
assert(typeof paginateListBranches === "function");
assert(typeof paginateListDeploymentsForApp === "function");
assert(typeof paginateListDeploymentsForEnvironment === "function");
assert(typeof paginateListDomainAssociationsForAccount === "function");
assert(typeof paginateListDomainAssociationsForApp === "function");
assert(typeof paginateListEnvironmentVariables === "function");
assert(typeof paginateListEnvironments === "function");
assert(typeof paginateListGitBranches === "function");
assert(typeof paginateListGitConnections === "function");
assert(typeof paginateListIntegrationConfigurations === "function");
assert(typeof paginateListIntegrationConnections === "function");
assert(typeof paginateListIntegrationTypes === "function");
assert(typeof paginateListNetworkConnectors === "function");
assert(typeof paginateListPlanViolations === "function");
assert(typeof paginateListRepositories === "function");
assert(typeof paginateListSourceUploads === "function");
console.log(`AmplifyGen3 index test passed.`);
