import {
  AcceptAccountLinkInvitation$,
  AcceptAccountLinkInvitationCommand,
  AcceptAccountLinkInvitationRequest$,
  AcceptAccountLinkInvitationResult$,
  AccessDeniedException,
  AccessDeniedException$,
  AccessEndpoint$,
  AccessEndpointConfig$,
  AccessEndpointType,
  AccessPropertyValue,
  AccountLink$,
  AccountLinkStatusEnum,
  AccountModel$,
  AccountModelStatus,
  AccountModification$,
  ActiveDirectoryConfig$,
  AGAModeForDirectoryEnum,
  AGAModeForWorkSpaceEnum,
  AGAPreferredProtocolForDirectory,
  AGAPreferredProtocolForWorkSpace,
  AgentEnforcedPolicy$,
  AgentEnforcedPolicyAssociation$,
  AgentEnforcedPolicyError$,
  AgentEnforcedPolicyErrorCode,
  AgentEnforcedPolicyListSummary$,
  AgentEnforcedPolicySummary$,
  AgenticAccountSetup$,
  AgenticAccountSetupErrorCode,
  AgenticAccountSetupStatus,
  AgenticConnector$,
  AgenticConnectorActivationStatus,
  AgenticConnectorAuthType,
  AgenticConnectorError$,
  AgenticConnectorErrorCode,
  AgenticConnectorOAuthConfig$,
  AgenticConnectorServerType,
  AgenticConnectorSummary$,
  AgenticConnectorTargetActivationStatus,
  AgenticContext$,
  AgenticContextError$,
  AgenticContextErrorCode,
  AgenticContextMetadata$,
  AgenticContextSummary$,
  AgenticContextType,
  AgenticManagementMode,
  AgenticPersonaConfiguration$,
  AgenticPersonaConfigurationError$,
  AgenticPersonaConfigurationErrorCode,
  AgenticPersonaConfigurationSummary$,
  AgenticRuntimeErrorCode,
  AgenticRuntimeState$,
  AgenticRuntimeStatus,
  AgenticWorkspaceConfiguration$,
  AgentRuntime$,
  AgentRuntimeError$,
  AgentRuntimeErrorCode,
  Application,
  ApplicationAssociatedResourceType,
  ApplicationNotSupportedException,
  ApplicationNotSupportedException$,
  ApplicationResourceAssociation$,
  ApplicationSettingsRequest$,
  ApplicationSettingsResponse$,
  ApplicationSettingsStatusEnum,
  AssociateAccountModels$,
  AssociateAccountModelsCommand,
  AssociateAccountModelsRequest$,
  AssociateAccountModelsResult$,
  AssociateAgentEnforcedPolicy$,
  AssociateAgentEnforcedPolicyCommand,
  AssociateAgentEnforcedPolicyRequest$,
  AssociateAgentEnforcedPolicyResult$,
  AssociateConnectionAlias$,
  AssociateConnectionAliasCommand,
  AssociateConnectionAliasRequest$,
  AssociateConnectionAliasResult$,
  AssociateIpGroups$,
  AssociateIpGroupsCommand,
  AssociateIpGroupsRequest$,
  AssociateIpGroupsResult$,
  AssociateWorkspaceAgenticConnectors$,
  AssociateWorkspaceAgenticConnectorsCommand,
  AssociateWorkspaceAgenticConnectorsRequest$,
  AssociateWorkspaceAgenticConnectorsResult$,
  AssociateWorkspaceAgenticContexts$,
  AssociateWorkspaceAgenticContextsCommand,
  AssociateWorkspaceAgenticContextsRequest$,
  AssociateWorkspaceAgenticContextsResult$,
  AssociateWorkspaceApplication$,
  AssociateWorkspaceApplicationCommand,
  AssociateWorkspaceApplicationRequest$,
  AssociateWorkspaceApplicationResult$,
  AssociateWorkspaceEnforcedPolicy$,
  AssociateWorkspaceEnforcedPolicyCommand,
  AssociateWorkspaceEnforcedPolicyRequest$,
  AssociateWorkspaceEnforcedPolicyResult$,
  AssociateWorkspaceModels$,
  AssociateWorkspaceModelsCommand,
  AssociateWorkspaceModelsRequest$,
  AssociateWorkspaceModelsResult$,
  AssociationErrorCode,
  AssociationState,
  AssociationStateReason$,
  AssociationStatus,
  AuthenticationType,
  AuthorizeIpRules$,
  AuthorizeIpRulesCommand,
  AuthorizeIpRulesRequest$,
  AuthorizeIpRulesResult$,
  BatchGetAgentEnforcedPolicy$,
  BatchGetAgentEnforcedPolicyCommand,
  BatchGetAgentEnforcedPolicyRequest$,
  BatchGetAgentEnforcedPolicyResult$,
  BatchGetAgenticConnector$,
  BatchGetAgenticConnectorCommand,
  BatchGetAgenticConnectorRequest$,
  BatchGetAgenticConnectorResult$,
  BatchGetAgenticContextMetadata$,
  BatchGetAgenticContextMetadataCommand,
  BatchGetAgenticContextMetadataRequest$,
  BatchGetAgenticContextMetadataResult$,
  BatchGetAgenticPersonaConfiguration$,
  BatchGetAgenticPersonaConfigurationCommand,
  BatchGetAgenticPersonaConfigurationRequest$,
  BatchGetAgenticPersonaConfigurationResult$,
  BatchGetAgentRuntime$,
  BatchGetAgentRuntimeCommand,
  BatchGetAgentRuntimeRequest$,
  BatchGetAgentRuntimeResult$,
  BatchGetModel$,
  BatchGetModelCommand,
  BatchGetModelRequest$,
  BatchGetModelResult$,
  BatchGetWorkspaceEnforcedPolicy$,
  BatchGetWorkspaceEnforcedPolicyCommand,
  BatchGetWorkspaceEnforcedPolicyRequest$,
  BatchGetWorkspaceEnforcedPolicyResult$,
  BundleAssociatedResourceType,
  BundleResourceAssociation$,
  BundleType,
  Capacity$,
  CapacityStatus$,
  CertificateBasedAuthProperties$,
  CertificateBasedAuthStatusEnum,
  ClientDeviceType,
  ClientProperties$,
  ClientPropertiesResult$,
  Compute,
  ComputeNotCompatibleException,
  ComputeNotCompatibleException$,
  ComputeType$,
  ConflictException,
  ConflictException$,
  ConnectClientAddIn$,
  ConnectionAlias$,
  ConnectionAliasAssociation$,
  ConnectionAliasPermission$,
  ConnectionAliasState,
  ConnectionState,
  CopyWorkspaceImage$,
  CopyWorkspaceImageCommand,
  CopyWorkspaceImageRequest$,
  CopyWorkspaceImageResult$,
  CreateAccountLinkInvitation$,
  CreateAccountLinkInvitationCommand,
  CreateAccountLinkInvitationRequest$,
  CreateAccountLinkInvitationResult$,
  CreateAgentEnforcedPolicy$,
  CreateAgentEnforcedPolicyCommand,
  CreateAgentEnforcedPolicyRequest$,
  CreateAgentEnforcedPolicyResult$,
  CreateAgenticContext$,
  CreateAgenticContextCommand,
  CreateAgenticContextRequest$,
  CreateAgenticContextResult$,
  CreateAgenticPersonaConfiguration$,
  CreateAgenticPersonaConfigurationCommand,
  CreateAgenticPersonaConfigurationRequest$,
  CreateAgenticPersonaConfigurationResult$,
  CreateConnectClientAddIn$,
  CreateConnectClientAddInCommand,
  CreateConnectClientAddInRequest$,
  CreateConnectClientAddInResult$,
  CreateConnectionAlias$,
  CreateConnectionAliasCommand,
  CreateConnectionAliasRequest$,
  CreateConnectionAliasResult$,
  CreateIpGroup$,
  CreateIpGroupCommand,
  CreateIpGroupRequest$,
  CreateIpGroupResult$,
  CreateStandbyWorkspaces$,
  CreateStandbyWorkspacesCommand,
  CreateStandbyWorkspacesRequest$,
  CreateStandbyWorkspacesResult$,
  CreateTags$,
  CreateTagsCommand,
  CreateTagsRequest$,
  CreateTagsResult$,
  CreateUpdatedWorkspaceImage$,
  CreateUpdatedWorkspaceImageCommand,
  CreateUpdatedWorkspaceImageRequest$,
  CreateUpdatedWorkspaceImageResult$,
  CreateWorkspaceBundle$,
  CreateWorkspaceBundleCommand,
  CreateWorkspaceBundleRequest$,
  CreateWorkspaceBundleResult$,
  CreateWorkspaceEnforcedPolicy$,
  CreateWorkspaceEnforcedPolicyCommand,
  CreateWorkspaceEnforcedPolicyRequest$,
  CreateWorkspaceEnforcedPolicyResult$,
  CreateWorkspaceImage$,
  CreateWorkspaceImageCommand,
  CreateWorkspaceImageRequest$,
  CreateWorkspaceImageResult$,
  CreateWorkspaces$,
  CreateWorkspacesCommand,
  CreateWorkspacesPool$,
  CreateWorkspacesPoolCommand,
  CreateWorkspacesPoolRequest$,
  CreateWorkspacesPoolResult$,
  CreateWorkspacesRequest$,
  CreateWorkspacesResult$,
  CustomImageProtocol,
  CustomWorkspaceImageImportErrorDetails$,
  CustomWorkspaceImageImportState,
  DataReplication,
  DataReplicationSettings$,
  DedicatedTenancyAccountType,
  DedicatedTenancyModificationStateEnum,
  DedicatedTenancySupportEnum,
  DedicatedTenancySupportResultEnum,
  DefaultClientBrandingAttributes$,
  DefaultImportClientBrandingAttributes$,
  DefaultWorkspaceCreationProperties$,
  DeletableCertificateBasedAuthProperty,
  DeletableIamProperty,
  DeletableSamlProperty,
  DeleteAccountLinkInvitation$,
  DeleteAccountLinkInvitationCommand,
  DeleteAccountLinkInvitationRequest$,
  DeleteAccountLinkInvitationResult$,
  DeleteAgentEnforcedPolicy$,
  DeleteAgentEnforcedPolicyCommand,
  DeleteAgentEnforcedPolicyRequest$,
  DeleteAgentEnforcedPolicyResult$,
  DeleteAgenticContext$,
  DeleteAgenticContextCommand,
  DeleteAgenticContextRequest$,
  DeleteAgenticContextResult$,
  DeleteAgenticPersonaConfiguration$,
  DeleteAgenticPersonaConfigurationCommand,
  DeleteAgenticPersonaConfigurationRequest$,
  DeleteAgenticPersonaConfigurationResult$,
  DeleteClientBranding$,
  DeleteClientBrandingCommand,
  DeleteClientBrandingRequest$,
  DeleteClientBrandingResult$,
  DeleteConnectClientAddIn$,
  DeleteConnectClientAddInCommand,
  DeleteConnectClientAddInRequest$,
  DeleteConnectClientAddInResult$,
  DeleteConnectionAlias$,
  DeleteConnectionAliasCommand,
  DeleteConnectionAliasRequest$,
  DeleteConnectionAliasResult$,
  DeleteIpGroup$,
  DeleteIpGroupCommand,
  DeleteIpGroupRequest$,
  DeleteIpGroupResult$,
  DeleteTags$,
  DeleteTagsCommand,
  DeleteTagsRequest$,
  DeleteTagsResult$,
  DeleteWorkspaceBundle$,
  DeleteWorkspaceBundleCommand,
  DeleteWorkspaceBundleRequest$,
  DeleteWorkspaceBundleResult$,
  DeleteWorkspaceEnforcedPolicy$,
  DeleteWorkspaceEnforcedPolicyCommand,
  DeleteWorkspaceEnforcedPolicyRequest$,
  DeleteWorkspaceEnforcedPolicyResult$,
  DeleteWorkspaceImage$,
  DeleteWorkspaceImageCommand,
  DeleteWorkspaceImageRequest$,
  DeleteWorkspaceImageResult$,
  DeployWorkspaceApplications$,
  DeployWorkspaceApplicationsCommand,
  DeployWorkspaceApplicationsRequest$,
  DeployWorkspaceApplicationsResult$,
  DeregisterWorkspaceDirectory$,
  DeregisterWorkspaceDirectoryCommand,
  DeregisterWorkspaceDirectoryRequest$,
  DeregisterWorkspaceDirectoryResult$,
  DescribeAccount$,
  DescribeAccountCommand,
  DescribeAccountModifications$,
  DescribeAccountModificationsCommand,
  DescribeAccountModificationsRequest$,
  DescribeAccountModificationsResult$,
  DescribeAccountRequest$,
  DescribeAccountResult$,
  DescribeApplicationAssociations$,
  DescribeApplicationAssociationsCommand,
  DescribeApplicationAssociationsRequest$,
  DescribeApplicationAssociationsResult$,
  DescribeApplications$,
  DescribeApplicationsCommand,
  DescribeApplicationsRequest$,
  DescribeApplicationsResult$,
  DescribeBundleAssociations$,
  DescribeBundleAssociationsCommand,
  DescribeBundleAssociationsRequest$,
  DescribeBundleAssociationsResult$,
  DescribeClientBranding$,
  DescribeClientBrandingCommand,
  DescribeClientBrandingRequest$,
  DescribeClientBrandingResult$,
  DescribeClientProperties$,
  DescribeClientPropertiesCommand,
  DescribeClientPropertiesRequest$,
  DescribeClientPropertiesResult$,
  DescribeConnectClientAddIns$,
  DescribeConnectClientAddInsCommand,
  DescribeConnectClientAddInsRequest$,
  DescribeConnectClientAddInsResult$,
  DescribeConnectionAliases$,
  DescribeConnectionAliasesCommand,
  DescribeConnectionAliasesRequest$,
  DescribeConnectionAliasesResult$,
  DescribeConnectionAliasPermissions$,
  DescribeConnectionAliasPermissionsCommand,
  DescribeConnectionAliasPermissionsRequest$,
  DescribeConnectionAliasPermissionsResult$,
  DescribeCustomWorkspaceImageImport$,
  DescribeCustomWorkspaceImageImportCommand,
  DescribeCustomWorkspaceImageImportRequest$,
  DescribeCustomWorkspaceImageImportResult$,
  DescribeImageAssociations$,
  DescribeImageAssociationsCommand,
  DescribeImageAssociationsRequest$,
  DescribeImageAssociationsResult$,
  DescribeIpGroups$,
  DescribeIpGroupsCommand,
  DescribeIpGroupsRequest$,
  DescribeIpGroupsResult$,
  DescribeTags$,
  DescribeTagsCommand,
  DescribeTagsRequest$,
  DescribeTagsResult$,
  DescribeWorkspaceAssociations$,
  DescribeWorkspaceAssociationsCommand,
  DescribeWorkspaceAssociationsRequest$,
  DescribeWorkspaceAssociationsResult$,
  DescribeWorkspaceBundles$,
  DescribeWorkspaceBundlesCommand,
  DescribeWorkspaceBundlesRequest$,
  DescribeWorkspaceBundlesResult$,
  DescribeWorkspaceDirectories$,
  DescribeWorkspaceDirectoriesCommand,
  DescribeWorkspaceDirectoriesFilter$,
  DescribeWorkspaceDirectoriesFilterName,
  DescribeWorkspaceDirectoriesRequest$,
  DescribeWorkspaceDirectoriesResult$,
  DescribeWorkspaceImagePermissions$,
  DescribeWorkspaceImagePermissionsCommand,
  DescribeWorkspaceImagePermissionsRequest$,
  DescribeWorkspaceImagePermissionsResult$,
  DescribeWorkspaceImages$,
  DescribeWorkspaceImagesCommand,
  DescribeWorkspaceImagesRequest$,
  DescribeWorkspaceImagesResult$,
  DescribeWorkspaces$,
  DescribeWorkspacesCommand,
  DescribeWorkspacesConnectionStatus$,
  DescribeWorkspacesConnectionStatusCommand,
  DescribeWorkspacesConnectionStatusRequest$,
  DescribeWorkspacesConnectionStatusResult$,
  DescribeWorkspaceSnapshots$,
  DescribeWorkspaceSnapshotsCommand,
  DescribeWorkspaceSnapshotsRequest$,
  DescribeWorkspaceSnapshotsResult$,
  DescribeWorkspacesPools$,
  DescribeWorkspacesPoolsCommand,
  DescribeWorkspacesPoolSessions$,
  DescribeWorkspacesPoolSessionsCommand,
  DescribeWorkspacesPoolSessionsRequest$,
  DescribeWorkspacesPoolSessionsResult$,
  DescribeWorkspacesPoolsFilter$,
  DescribeWorkspacesPoolsFilterName,
  DescribeWorkspacesPoolsFilterOperator,
  DescribeWorkspacesPoolsRequest$,
  DescribeWorkspacesPoolsResult$,
  DescribeWorkspacesRequest$,
  DescribeWorkspacesResult$,
  DisassociateAccountModels$,
  DisassociateAccountModelsCommand,
  DisassociateAccountModelsRequest$,
  DisassociateAccountModelsResult$,
  DisassociateConnectionAlias$,
  DisassociateConnectionAliasCommand,
  DisassociateConnectionAliasRequest$,
  DisassociateConnectionAliasResult$,
  DisassociateIpGroups$,
  DisassociateIpGroupsCommand,
  DisassociateIpGroupsRequest$,
  DisassociateIpGroupsResult$,
  DisassociateWorkspaceAgenticConnectors$,
  DisassociateWorkspaceAgenticConnectorsCommand,
  DisassociateWorkspaceAgenticConnectorsRequest$,
  DisassociateWorkspaceAgenticConnectorsResult$,
  DisassociateWorkspaceAgenticContexts$,
  DisassociateWorkspaceAgenticContextsCommand,
  DisassociateWorkspaceAgenticContextsRequest$,
  DisassociateWorkspaceAgenticContextsResult$,
  DisassociateWorkspaceApplication$,
  DisassociateWorkspaceApplicationCommand,
  DisassociateWorkspaceApplicationRequest$,
  DisassociateWorkspaceApplicationResult$,
  DisassociateWorkspaceModels$,
  DisassociateWorkspaceModelsCommand,
  DisassociateWorkspaceModelsRequest$,
  DisassociateWorkspaceModelsResult$,
  EndpointEncryptionMode,
  EnforcedPolicyErrorCode,
  EnforcedPolicySyncStatus,
  ErrorDetails$,
  FailedCreateStandbyWorkspacesRequest$,
  FailedCreateWorkspaceRequest$,
  FailedWorkspaceChangeRequest$,
  GetAccountLink$,
  GetAccountLinkCommand,
  GetAccountLinkRequest$,
  GetAccountLinkResult$,
  GetAgenticAccountSetup$,
  GetAgenticAccountSetupCommand,
  GetAgenticAccountSetupRequest$,
  GetAgenticAccountSetupResult$,
  GetAgenticContext$,
  GetAgenticContextCommand,
  GetAgenticContextRequest$,
  GetAgenticContextResult$,
  GetAgenticWorkspaceConfiguration$,
  GetAgenticWorkspaceConfigurationCommand,
  GetAgenticWorkspaceConfigurationRequest$,
  GetAgenticWorkspaceConfigurationResult$,
  GlobalAcceleratorForDirectory$,
  GlobalAcceleratorForWorkSpace$,
  IamProperties$,
  IDCConfig$,
  ImageAssociatedResourceType,
  ImageComputeType,
  ImagePermission$,
  ImageResourceAssociation$,
  ImageSourceIdentifier$,
  ImageType,
  ImageValidationMode,
  ImportClientBranding$,
  ImportClientBrandingCommand,
  ImportClientBrandingRequest$,
  ImportClientBrandingResult$,
  ImportCustomWorkspaceImage$,
  ImportCustomWorkspaceImageCommand,
  ImportCustomWorkspaceImageRequest$,
  ImportCustomWorkspaceImageResult$,
  ImportWorkspaceImage$,
  ImportWorkspaceImageCommand,
  ImportWorkspaceImageRequest$,
  ImportWorkspaceImageResult$,
  IncompatibleApplicationsException,
  IncompatibleApplicationsException$,
  InstalledApplicationsDifference$,
  InternalServerException,
  InternalServerException$,
  InternetFallbackProtocol,
  InvalidParameterCombinationException,
  InvalidParameterCombinationException$,
  InvalidParameterValuesException,
  InvalidParameterValuesException$,
  InvalidResourceStateException,
  InvalidResourceStateException$,
  IosClientBrandingAttributes$,
  IosImportClientBrandingAttributes$,
  IpRuleItem$,
  ListAccountLinks$,
  ListAccountLinksCommand,
  ListAccountLinksRequest$,
  ListAccountLinksResult$,
  ListAccountModels$,
  ListAccountModelsCommand,
  ListAccountModelsRequest$,
  ListAccountModelsResult$,
  ListAgentEnforcedPolicies$,
  ListAgentEnforcedPoliciesCommand,
  ListAgentEnforcedPoliciesRequest$,
  ListAgentEnforcedPoliciesResult$,
  ListAgenticConnectors$,
  ListAgenticConnectorsCommand,
  ListAgenticConnectorsRequest$,
  ListAgenticConnectorsResult$,
  ListAgenticContexts$,
  ListAgenticContextsCommand,
  ListAgenticContextsRequest$,
  ListAgenticContextsResult$,
  ListAgenticPersonaConfigurations$,
  ListAgenticPersonaConfigurationsCommand,
  ListAgenticPersonaConfigurationsRequest$,
  ListAgenticPersonaConfigurationsResult$,
  ListAvailableManagementCidrRanges$,
  ListAvailableManagementCidrRangesCommand,
  ListAvailableManagementCidrRangesRequest$,
  ListAvailableManagementCidrRangesResult$,
  ListSupportedModels$,
  ListSupportedModelsCommand,
  ListSupportedModelsRequest$,
  ListSupportedModelsResult$,
  ListWorkspaceEnforcedPolicies$,
  ListWorkspaceEnforcedPoliciesCommand,
  ListWorkspaceEnforcedPoliciesRequest$,
  ListWorkspaceEnforcedPoliciesResult$,
  LogUploadEnum,
  MicrosoftEntraConfig$,
  MigrateWorkspace$,
  MigrateWorkspaceCommand,
  MigrateWorkspaceRequest$,
  MigrateWorkspaceResult$,
  Model$,
  ModelError$,
  ModelErrorCode,
  ModelSummary$,
  ModificationResourceEnum,
  ModificationState$,
  ModificationStateEnum,
  ModifyAccount$,
  ModifyAccountCommand,
  ModifyAccountRequest$,
  ModifyAccountResult$,
  ModifyCertificateBasedAuthProperties$,
  ModifyCertificateBasedAuthPropertiesCommand,
  ModifyCertificateBasedAuthPropertiesRequest$,
  ModifyCertificateBasedAuthPropertiesResult$,
  ModifyClientProperties$,
  ModifyClientPropertiesCommand,
  ModifyClientPropertiesRequest$,
  ModifyClientPropertiesResult$,
  ModifyEndpointEncryptionMode$,
  ModifyEndpointEncryptionModeCommand,
  ModifyEndpointEncryptionModeRequest$,
  ModifyEndpointEncryptionModeResponse$,
  ModifySamlProperties$,
  ModifySamlPropertiesCommand,
  ModifySamlPropertiesRequest$,
  ModifySamlPropertiesResult$,
  ModifySelfservicePermissions$,
  ModifySelfservicePermissionsCommand,
  ModifySelfservicePermissionsRequest$,
  ModifySelfservicePermissionsResult$,
  ModifyStreamingProperties$,
  ModifyStreamingPropertiesCommand,
  ModifyStreamingPropertiesRequest$,
  ModifyStreamingPropertiesResult$,
  ModifyWorkspaceAccessProperties$,
  ModifyWorkspaceAccessPropertiesCommand,
  ModifyWorkspaceAccessPropertiesRequest$,
  ModifyWorkspaceAccessPropertiesResult$,
  ModifyWorkspaceCreationProperties$,
  ModifyWorkspaceCreationPropertiesCommand,
  ModifyWorkspaceCreationPropertiesRequest$,
  ModifyWorkspaceCreationPropertiesResult$,
  ModifyWorkspaceIamProperties$,
  ModifyWorkspaceIamPropertiesCommand,
  ModifyWorkspaceIamPropertiesRequest$,
  ModifyWorkspaceIamPropertiesResult$,
  ModifyWorkspaceProperties$,
  ModifyWorkspacePropertiesCommand,
  ModifyWorkspacePropertiesRequest$,
  ModifyWorkspacePropertiesResult$,
  ModifyWorkspaceState$,
  ModifyWorkspaceStateCommand,
  ModifyWorkspaceStateRequest$,
  ModifyWorkspaceStateResult$,
  NetworkAccessConfiguration$,
  OperatingSystem$,
  OperatingSystemName,
  OperatingSystemNotCompatibleException,
  OperatingSystemNotCompatibleException$,
  OperatingSystemType,
  OperationInProgressException,
  OperationInProgressException$,
  OperationNotSupportedException,
  OperationNotSupportedException$,
  OSVersion,
  paginateDescribeApplicationAssociations,
  paginateDescribeApplications,
  paginateDescribeWorkspaceBundles,
  paginateDescribeWorkspaceDirectories,
  paginateDescribeWorkspaces,
  paginateListAccountLinks,
  paginateListAccountModels,
  paginateListAgentEnforcedPolicies,
  paginateListAgenticConnectors,
  paginateListAgenticContexts,
  paginateListAgenticPersonaConfigurations,
  paginateListSupportedModels,
  paginateListWorkspaceEnforcedPolicies,
  PendingCreateStandbyWorkspacesRequest$,
  Platform,
  PolicyApplyFailedException,
  PolicyApplyFailedException$,
  PoolsRunningMode,
  Protocol,
  RebootRequest$,
  RebootWorkspaces$,
  RebootWorkspacesCommand,
  RebootWorkspacesRequest$,
  RebootWorkspacesResult$,
  RebuildRequest$,
  RebuildWorkspaces$,
  RebuildWorkspacesCommand,
  RebuildWorkspacesRequest$,
  RebuildWorkspacesResult$,
  ReconnectEnum,
  RegisterWorkspaceDirectory$,
  RegisterWorkspaceDirectoryCommand,
  RegisterWorkspaceDirectoryRequest$,
  RegisterWorkspaceDirectoryResult$,
  RejectAccountLinkInvitation$,
  RejectAccountLinkInvitationCommand,
  RejectAccountLinkInvitationRequest$,
  RejectAccountLinkInvitationResult$,
  RelatedWorkspaceProperties$,
  ResourceAlreadyExistsException,
  ResourceAlreadyExistsException$,
  ResourceAssociatedException,
  ResourceAssociatedException$,
  ResourceCreationFailedException,
  ResourceCreationFailedException$,
  ResourceInUseException,
  ResourceInUseException$,
  ResourceLimitExceededException,
  ResourceLimitExceededException$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceOwnerType,
  ResourceUnavailableException,
  ResourceUnavailableException$,
  RestoreWorkspace$,
  RestoreWorkspaceCommand,
  RestoreWorkspaceRequest$,
  RestoreWorkspaceResult$,
  RevokeIpRules$,
  RevokeIpRulesCommand,
  RevokeIpRulesRequest$,
  RevokeIpRulesResult$,
  RootStorage$,
  RunningMode,
  SamlProperties$,
  SamlStatusEnum,
  SelfservicePermissions$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SessionConnectionState,
  Snapshot$,
  SnapshotProperties$,
  SnapshotPropertyDifference$,
  SnapshotPropertyDifferenceDetails$,
  SnapshotPropertyName,
  StandbyWorkspace$,
  StandbyWorkspaceRelationshipType,
  StandbyWorkspacesProperties$,
  StartAgenticAccountSetup$,
  StartAgenticAccountSetupCommand,
  StartAgenticAccountSetupRequest$,
  StartAgenticAccountSetupResult$,
  StartRequest$,
  StartWorkspaces$,
  StartWorkspacesCommand,
  StartWorkspacesPool$,
  StartWorkspacesPoolCommand,
  StartWorkspacesPoolRequest$,
  StartWorkspacesPoolResult$,
  StartWorkspacesRequest$,
  StartWorkspacesResult$,
  StopRequest$,
  StopWorkspaces$,
  StopWorkspacesCommand,
  StopWorkspacesPool$,
  StopWorkspacesPoolCommand,
  StopWorkspacesPoolRequest$,
  StopWorkspacesPoolResult$,
  StopWorkspacesRequest$,
  StopWorkspacesResult$,
  StorageConnector$,
  StorageConnectorStatusEnum,
  StorageConnectorTypeEnum,
  StreamingExperiencePreferredProtocolEnum,
  StreamingProperties$,
  Tag$,
  TargetWorkspaceState,
  Tenancy,
  TerminateRequest$,
  TerminateWorkspaces$,
  TerminateWorkspacesCommand,
  TerminateWorkspacesPool$,
  TerminateWorkspacesPoolCommand,
  TerminateWorkspacesPoolRequest$,
  TerminateWorkspacesPoolResult$,
  TerminateWorkspacesPoolSession$,
  TerminateWorkspacesPoolSessionCommand,
  TerminateWorkspacesPoolSessionRequest$,
  TerminateWorkspacesPoolSessionResult$,
  TerminateWorkspacesRequest$,
  TerminateWorkspacesResult$,
  ThrottlingException,
  ThrottlingException$,
  TimeoutSettings$,
  UnsupportedNetworkConfigurationException,
  UnsupportedNetworkConfigurationException$,
  UnsupportedWorkspaceConfigurationException,
  UnsupportedWorkspaceConfigurationException$,
  UpdateAgenticConnectorActivationStatus$,
  UpdateAgenticConnectorActivationStatusCommand,
  UpdateAgenticConnectorActivationStatusRequest$,
  UpdateAgenticConnectorActivationStatusResult$,
  UpdateConnectClientAddIn$,
  UpdateConnectClientAddInCommand,
  UpdateConnectClientAddInRequest$,
  UpdateConnectClientAddInResult$,
  UpdateConnectionAliasPermission$,
  UpdateConnectionAliasPermissionCommand,
  UpdateConnectionAliasPermissionRequest$,
  UpdateConnectionAliasPermissionResult$,
  UpdateResult$,
  UpdateRulesOfIpGroup$,
  UpdateRulesOfIpGroupCommand,
  UpdateRulesOfIpGroupRequest$,
  UpdateRulesOfIpGroupResult$,
  UpdateWorkspaceBundle$,
  UpdateWorkspaceBundleCommand,
  UpdateWorkspaceBundleRequest$,
  UpdateWorkspaceBundleResult$,
  UpdateWorkspaceImagePermission$,
  UpdateWorkspaceImagePermissionCommand,
  UpdateWorkspaceImagePermissionRequest$,
  UpdateWorkspaceImagePermissionResult$,
  UpdateWorkspacesPool$,
  UpdateWorkspacesPoolCommand,
  UpdateWorkspacesPoolRequest$,
  UpdateWorkspacesPoolResult$,
  UserIdentityType,
  UserSetting$,
  UserSettingActionEnum,
  UserSettingPermissionEnum,
  UserStorage$,
  ValidationException,
  ValidationException$,
  Workspace$,
  WorkspaceAccessProperties$,
  WorkspaceAgenticConnector$,
  WorkspaceAgenticContext$,
  WorkspaceAgentRuntime$,
  WorkSpaceApplication$,
  WorkSpaceApplicationDeployment$,
  WorkSpaceApplicationLicenseType,
  WorkSpaceApplicationState,
  WorkSpaceApplicationSummary$,
  WorkSpaceAssociatedResourceType,
  WorkspaceBundle$,
  WorkspaceBundleState,
  WorkspaceCategory,
  WorkspaceConnectionStatus$,
  WorkspaceCreationProperties$,
  WorkspaceDirectory$,
  WorkspaceDirectoryState,
  WorkspaceDirectoryType,
  WorkspaceEnforcedPolicy$,
  WorkspaceEnforcedPolicyAssociation$,
  WorkspaceEnforcedPolicyError$,
  WorkspaceEnforcedPolicyErrorCode,
  WorkspaceEnforcedPolicyListSummary$,
  WorkspaceEnforcedPolicySummary$,
  WorkspaceImage$,
  WorkspaceImageErrorDetailCode,
  WorkspaceImageIngestionProcess,
  WorkspaceImageRequiredTenancy,
  WorkspaceImageState,
  WorkspaceModel$,
  WorkspaceOSUserMode,
  WorkspaceProperties$,
  WorkspaceRequest$,
  WorkspaceResourceAssociation$,
  WorkSpaces,
  WorkSpacesClient,
  WorkspacesDefaultRoleNotFoundException,
  WorkspacesDefaultRoleNotFoundException$,
  WorkspacesIpGroup$,
  WorkspacesPool$,
  WorkspacesPoolError$,
  WorkspacesPoolErrorCode,
  WorkspacesPoolSession$,
  WorkspacesPoolState,
  WorkSpacesServiceException,
  WorkspaceState,
  WorkspaceType,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof WorkSpacesClient === "function");
assert(typeof WorkSpaces === "function");
// commands
assert(typeof AcceptAccountLinkInvitationCommand === "function");
assert(typeof AcceptAccountLinkInvitation$ === "object");
assert(typeof AssociateAccountModelsCommand === "function");
assert(typeof AssociateAccountModels$ === "object");
assert(typeof AssociateAgentEnforcedPolicyCommand === "function");
assert(typeof AssociateAgentEnforcedPolicy$ === "object");
assert(typeof AssociateConnectionAliasCommand === "function");
assert(typeof AssociateConnectionAlias$ === "object");
assert(typeof AssociateIpGroupsCommand === "function");
assert(typeof AssociateIpGroups$ === "object");
assert(typeof AssociateWorkspaceAgenticConnectorsCommand === "function");
assert(typeof AssociateWorkspaceAgenticConnectors$ === "object");
assert(typeof AssociateWorkspaceAgenticContextsCommand === "function");
assert(typeof AssociateWorkspaceAgenticContexts$ === "object");
assert(typeof AssociateWorkspaceApplicationCommand === "function");
assert(typeof AssociateWorkspaceApplication$ === "object");
assert(typeof AssociateWorkspaceEnforcedPolicyCommand === "function");
assert(typeof AssociateWorkspaceEnforcedPolicy$ === "object");
assert(typeof AssociateWorkspaceModelsCommand === "function");
assert(typeof AssociateWorkspaceModels$ === "object");
assert(typeof AuthorizeIpRulesCommand === "function");
assert(typeof AuthorizeIpRules$ === "object");
assert(typeof BatchGetAgentEnforcedPolicyCommand === "function");
assert(typeof BatchGetAgentEnforcedPolicy$ === "object");
assert(typeof BatchGetAgenticConnectorCommand === "function");
assert(typeof BatchGetAgenticConnector$ === "object");
assert(typeof BatchGetAgenticContextMetadataCommand === "function");
assert(typeof BatchGetAgenticContextMetadata$ === "object");
assert(typeof BatchGetAgenticPersonaConfigurationCommand === "function");
assert(typeof BatchGetAgenticPersonaConfiguration$ === "object");
assert(typeof BatchGetAgentRuntimeCommand === "function");
assert(typeof BatchGetAgentRuntime$ === "object");
assert(typeof BatchGetModelCommand === "function");
assert(typeof BatchGetModel$ === "object");
assert(typeof BatchGetWorkspaceEnforcedPolicyCommand === "function");
assert(typeof BatchGetWorkspaceEnforcedPolicy$ === "object");
assert(typeof CopyWorkspaceImageCommand === "function");
assert(typeof CopyWorkspaceImage$ === "object");
assert(typeof CreateAccountLinkInvitationCommand === "function");
assert(typeof CreateAccountLinkInvitation$ === "object");
assert(typeof CreateAgentEnforcedPolicyCommand === "function");
assert(typeof CreateAgentEnforcedPolicy$ === "object");
assert(typeof CreateAgenticContextCommand === "function");
assert(typeof CreateAgenticContext$ === "object");
assert(typeof CreateAgenticPersonaConfigurationCommand === "function");
assert(typeof CreateAgenticPersonaConfiguration$ === "object");
assert(typeof CreateConnectClientAddInCommand === "function");
assert(typeof CreateConnectClientAddIn$ === "object");
assert(typeof CreateConnectionAliasCommand === "function");
assert(typeof CreateConnectionAlias$ === "object");
assert(typeof CreateIpGroupCommand === "function");
assert(typeof CreateIpGroup$ === "object");
assert(typeof CreateStandbyWorkspacesCommand === "function");
assert(typeof CreateStandbyWorkspaces$ === "object");
assert(typeof CreateTagsCommand === "function");
assert(typeof CreateTags$ === "object");
assert(typeof CreateUpdatedWorkspaceImageCommand === "function");
assert(typeof CreateUpdatedWorkspaceImage$ === "object");
assert(typeof CreateWorkspaceBundleCommand === "function");
assert(typeof CreateWorkspaceBundle$ === "object");
assert(typeof CreateWorkspaceEnforcedPolicyCommand === "function");
assert(typeof CreateWorkspaceEnforcedPolicy$ === "object");
assert(typeof CreateWorkspaceImageCommand === "function");
assert(typeof CreateWorkspaceImage$ === "object");
assert(typeof CreateWorkspacesCommand === "function");
assert(typeof CreateWorkspaces$ === "object");
assert(typeof CreateWorkspacesPoolCommand === "function");
assert(typeof CreateWorkspacesPool$ === "object");
assert(typeof DeleteAccountLinkInvitationCommand === "function");
assert(typeof DeleteAccountLinkInvitation$ === "object");
assert(typeof DeleteAgentEnforcedPolicyCommand === "function");
assert(typeof DeleteAgentEnforcedPolicy$ === "object");
assert(typeof DeleteAgenticContextCommand === "function");
assert(typeof DeleteAgenticContext$ === "object");
assert(typeof DeleteAgenticPersonaConfigurationCommand === "function");
assert(typeof DeleteAgenticPersonaConfiguration$ === "object");
assert(typeof DeleteClientBrandingCommand === "function");
assert(typeof DeleteClientBranding$ === "object");
assert(typeof DeleteConnectClientAddInCommand === "function");
assert(typeof DeleteConnectClientAddIn$ === "object");
assert(typeof DeleteConnectionAliasCommand === "function");
assert(typeof DeleteConnectionAlias$ === "object");
assert(typeof DeleteIpGroupCommand === "function");
assert(typeof DeleteIpGroup$ === "object");
assert(typeof DeleteTagsCommand === "function");
assert(typeof DeleteTags$ === "object");
assert(typeof DeleteWorkspaceBundleCommand === "function");
assert(typeof DeleteWorkspaceBundle$ === "object");
assert(typeof DeleteWorkspaceEnforcedPolicyCommand === "function");
assert(typeof DeleteWorkspaceEnforcedPolicy$ === "object");
assert(typeof DeleteWorkspaceImageCommand === "function");
assert(typeof DeleteWorkspaceImage$ === "object");
assert(typeof DeployWorkspaceApplicationsCommand === "function");
assert(typeof DeployWorkspaceApplications$ === "object");
assert(typeof DeregisterWorkspaceDirectoryCommand === "function");
assert(typeof DeregisterWorkspaceDirectory$ === "object");
assert(typeof DescribeAccountCommand === "function");
assert(typeof DescribeAccount$ === "object");
assert(typeof DescribeAccountModificationsCommand === "function");
assert(typeof DescribeAccountModifications$ === "object");
assert(typeof DescribeApplicationAssociationsCommand === "function");
assert(typeof DescribeApplicationAssociations$ === "object");
assert(typeof DescribeApplicationsCommand === "function");
assert(typeof DescribeApplications$ === "object");
assert(typeof DescribeBundleAssociationsCommand === "function");
assert(typeof DescribeBundleAssociations$ === "object");
assert(typeof DescribeClientBrandingCommand === "function");
assert(typeof DescribeClientBranding$ === "object");
assert(typeof DescribeClientPropertiesCommand === "function");
assert(typeof DescribeClientProperties$ === "object");
assert(typeof DescribeConnectClientAddInsCommand === "function");
assert(typeof DescribeConnectClientAddIns$ === "object");
assert(typeof DescribeConnectionAliasesCommand === "function");
assert(typeof DescribeConnectionAliases$ === "object");
assert(typeof DescribeConnectionAliasPermissionsCommand === "function");
assert(typeof DescribeConnectionAliasPermissions$ === "object");
assert(typeof DescribeCustomWorkspaceImageImportCommand === "function");
assert(typeof DescribeCustomWorkspaceImageImport$ === "object");
assert(typeof DescribeImageAssociationsCommand === "function");
assert(typeof DescribeImageAssociations$ === "object");
assert(typeof DescribeIpGroupsCommand === "function");
assert(typeof DescribeIpGroups$ === "object");
assert(typeof DescribeTagsCommand === "function");
assert(typeof DescribeTags$ === "object");
assert(typeof DescribeWorkspaceAssociationsCommand === "function");
assert(typeof DescribeWorkspaceAssociations$ === "object");
assert(typeof DescribeWorkspaceBundlesCommand === "function");
assert(typeof DescribeWorkspaceBundles$ === "object");
assert(typeof DescribeWorkspaceDirectoriesCommand === "function");
assert(typeof DescribeWorkspaceDirectories$ === "object");
assert(typeof DescribeWorkspaceImagePermissionsCommand === "function");
assert(typeof DescribeWorkspaceImagePermissions$ === "object");
assert(typeof DescribeWorkspaceImagesCommand === "function");
assert(typeof DescribeWorkspaceImages$ === "object");
assert(typeof DescribeWorkspacesCommand === "function");
assert(typeof DescribeWorkspaces$ === "object");
assert(typeof DescribeWorkspacesConnectionStatusCommand === "function");
assert(typeof DescribeWorkspacesConnectionStatus$ === "object");
assert(typeof DescribeWorkspaceSnapshotsCommand === "function");
assert(typeof DescribeWorkspaceSnapshots$ === "object");
assert(typeof DescribeWorkspacesPoolsCommand === "function");
assert(typeof DescribeWorkspacesPools$ === "object");
assert(typeof DescribeWorkspacesPoolSessionsCommand === "function");
assert(typeof DescribeWorkspacesPoolSessions$ === "object");
assert(typeof DisassociateAccountModelsCommand === "function");
assert(typeof DisassociateAccountModels$ === "object");
assert(typeof DisassociateConnectionAliasCommand === "function");
assert(typeof DisassociateConnectionAlias$ === "object");
assert(typeof DisassociateIpGroupsCommand === "function");
assert(typeof DisassociateIpGroups$ === "object");
assert(typeof DisassociateWorkspaceAgenticConnectorsCommand === "function");
assert(typeof DisassociateWorkspaceAgenticConnectors$ === "object");
assert(typeof DisassociateWorkspaceAgenticContextsCommand === "function");
assert(typeof DisassociateWorkspaceAgenticContexts$ === "object");
assert(typeof DisassociateWorkspaceApplicationCommand === "function");
assert(typeof DisassociateWorkspaceApplication$ === "object");
assert(typeof DisassociateWorkspaceModelsCommand === "function");
assert(typeof DisassociateWorkspaceModels$ === "object");
assert(typeof GetAccountLinkCommand === "function");
assert(typeof GetAccountLink$ === "object");
assert(typeof GetAgenticAccountSetupCommand === "function");
assert(typeof GetAgenticAccountSetup$ === "object");
assert(typeof GetAgenticContextCommand === "function");
assert(typeof GetAgenticContext$ === "object");
assert(typeof GetAgenticWorkspaceConfigurationCommand === "function");
assert(typeof GetAgenticWorkspaceConfiguration$ === "object");
assert(typeof ImportClientBrandingCommand === "function");
assert(typeof ImportClientBranding$ === "object");
assert(typeof ImportCustomWorkspaceImageCommand === "function");
assert(typeof ImportCustomWorkspaceImage$ === "object");
assert(typeof ImportWorkspaceImageCommand === "function");
assert(typeof ImportWorkspaceImage$ === "object");
assert(typeof ListAccountLinksCommand === "function");
assert(typeof ListAccountLinks$ === "object");
assert(typeof ListAccountModelsCommand === "function");
assert(typeof ListAccountModels$ === "object");
assert(typeof ListAgentEnforcedPoliciesCommand === "function");
assert(typeof ListAgentEnforcedPolicies$ === "object");
assert(typeof ListAgenticConnectorsCommand === "function");
assert(typeof ListAgenticConnectors$ === "object");
assert(typeof ListAgenticContextsCommand === "function");
assert(typeof ListAgenticContexts$ === "object");
assert(typeof ListAgenticPersonaConfigurationsCommand === "function");
assert(typeof ListAgenticPersonaConfigurations$ === "object");
assert(typeof ListAvailableManagementCidrRangesCommand === "function");
assert(typeof ListAvailableManagementCidrRanges$ === "object");
assert(typeof ListSupportedModelsCommand === "function");
assert(typeof ListSupportedModels$ === "object");
assert(typeof ListWorkspaceEnforcedPoliciesCommand === "function");
assert(typeof ListWorkspaceEnforcedPolicies$ === "object");
assert(typeof MigrateWorkspaceCommand === "function");
assert(typeof MigrateWorkspace$ === "object");
assert(typeof ModifyAccountCommand === "function");
assert(typeof ModifyAccount$ === "object");
assert(typeof ModifyCertificateBasedAuthPropertiesCommand === "function");
assert(typeof ModifyCertificateBasedAuthProperties$ === "object");
assert(typeof ModifyClientPropertiesCommand === "function");
assert(typeof ModifyClientProperties$ === "object");
assert(typeof ModifyEndpointEncryptionModeCommand === "function");
assert(typeof ModifyEndpointEncryptionMode$ === "object");
assert(typeof ModifySamlPropertiesCommand === "function");
assert(typeof ModifySamlProperties$ === "object");
assert(typeof ModifySelfservicePermissionsCommand === "function");
assert(typeof ModifySelfservicePermissions$ === "object");
assert(typeof ModifyStreamingPropertiesCommand === "function");
assert(typeof ModifyStreamingProperties$ === "object");
assert(typeof ModifyWorkspaceAccessPropertiesCommand === "function");
assert(typeof ModifyWorkspaceAccessProperties$ === "object");
assert(typeof ModifyWorkspaceCreationPropertiesCommand === "function");
assert(typeof ModifyWorkspaceCreationProperties$ === "object");
assert(typeof ModifyWorkspaceIamPropertiesCommand === "function");
assert(typeof ModifyWorkspaceIamProperties$ === "object");
assert(typeof ModifyWorkspacePropertiesCommand === "function");
assert(typeof ModifyWorkspaceProperties$ === "object");
assert(typeof ModifyWorkspaceStateCommand === "function");
assert(typeof ModifyWorkspaceState$ === "object");
assert(typeof RebootWorkspacesCommand === "function");
assert(typeof RebootWorkspaces$ === "object");
assert(typeof RebuildWorkspacesCommand === "function");
assert(typeof RebuildWorkspaces$ === "object");
assert(typeof RegisterWorkspaceDirectoryCommand === "function");
assert(typeof RegisterWorkspaceDirectory$ === "object");
assert(typeof RejectAccountLinkInvitationCommand === "function");
assert(typeof RejectAccountLinkInvitation$ === "object");
assert(typeof RestoreWorkspaceCommand === "function");
assert(typeof RestoreWorkspace$ === "object");
assert(typeof RevokeIpRulesCommand === "function");
assert(typeof RevokeIpRules$ === "object");
assert(typeof StartAgenticAccountSetupCommand === "function");
assert(typeof StartAgenticAccountSetup$ === "object");
assert(typeof StartWorkspacesCommand === "function");
assert(typeof StartWorkspaces$ === "object");
assert(typeof StartWorkspacesPoolCommand === "function");
assert(typeof StartWorkspacesPool$ === "object");
assert(typeof StopWorkspacesCommand === "function");
assert(typeof StopWorkspaces$ === "object");
assert(typeof StopWorkspacesPoolCommand === "function");
assert(typeof StopWorkspacesPool$ === "object");
assert(typeof TerminateWorkspacesCommand === "function");
assert(typeof TerminateWorkspaces$ === "object");
assert(typeof TerminateWorkspacesPoolCommand === "function");
assert(typeof TerminateWorkspacesPool$ === "object");
assert(typeof TerminateWorkspacesPoolSessionCommand === "function");
assert(typeof TerminateWorkspacesPoolSession$ === "object");
assert(typeof UpdateAgenticConnectorActivationStatusCommand === "function");
assert(typeof UpdateAgenticConnectorActivationStatus$ === "object");
assert(typeof UpdateConnectClientAddInCommand === "function");
assert(typeof UpdateConnectClientAddIn$ === "object");
assert(typeof UpdateConnectionAliasPermissionCommand === "function");
assert(typeof UpdateConnectionAliasPermission$ === "object");
assert(typeof UpdateRulesOfIpGroupCommand === "function");
assert(typeof UpdateRulesOfIpGroup$ === "object");
assert(typeof UpdateWorkspaceBundleCommand === "function");
assert(typeof UpdateWorkspaceBundle$ === "object");
assert(typeof UpdateWorkspaceImagePermissionCommand === "function");
assert(typeof UpdateWorkspaceImagePermission$ === "object");
assert(typeof UpdateWorkspacesPoolCommand === "function");
assert(typeof UpdateWorkspacesPool$ === "object");
// structural schemas
assert(typeof AcceptAccountLinkInvitationRequest$ === "object");
assert(typeof AcceptAccountLinkInvitationResult$ === "object");
assert(typeof AccessEndpoint$ === "object");
assert(typeof AccessEndpointConfig$ === "object");
assert(typeof AccountLink$ === "object");
assert(typeof AccountModel$ === "object");
assert(typeof AccountModification$ === "object");
assert(typeof ActiveDirectoryConfig$ === "object");
assert(typeof AgentEnforcedPolicy$ === "object");
assert(typeof AgentEnforcedPolicyAssociation$ === "object");
assert(typeof AgentEnforcedPolicyError$ === "object");
assert(typeof AgentEnforcedPolicyListSummary$ === "object");
assert(typeof AgentEnforcedPolicySummary$ === "object");
assert(typeof AgenticAccountSetup$ === "object");
assert(typeof AgenticConnector$ === "object");
assert(typeof AgenticConnectorError$ === "object");
assert(typeof AgenticConnectorOAuthConfig$ === "object");
assert(typeof AgenticConnectorSummary$ === "object");
assert(typeof AgenticContext$ === "object");
assert(typeof AgenticContextError$ === "object");
assert(typeof AgenticContextMetadata$ === "object");
assert(typeof AgenticContextSummary$ === "object");
assert(typeof AgenticPersonaConfiguration$ === "object");
assert(typeof AgenticPersonaConfigurationError$ === "object");
assert(typeof AgenticPersonaConfigurationSummary$ === "object");
assert(typeof AgenticRuntimeState$ === "object");
assert(typeof AgenticWorkspaceConfiguration$ === "object");
assert(typeof AgentRuntime$ === "object");
assert(typeof AgentRuntimeError$ === "object");
assert(typeof ApplicationResourceAssociation$ === "object");
assert(typeof ApplicationSettingsRequest$ === "object");
assert(typeof ApplicationSettingsResponse$ === "object");
assert(typeof AssociateAccountModelsRequest$ === "object");
assert(typeof AssociateAccountModelsResult$ === "object");
assert(typeof AssociateAgentEnforcedPolicyRequest$ === "object");
assert(typeof AssociateAgentEnforcedPolicyResult$ === "object");
assert(typeof AssociateConnectionAliasRequest$ === "object");
assert(typeof AssociateConnectionAliasResult$ === "object");
assert(typeof AssociateIpGroupsRequest$ === "object");
assert(typeof AssociateIpGroupsResult$ === "object");
assert(typeof AssociateWorkspaceAgenticConnectorsRequest$ === "object");
assert(typeof AssociateWorkspaceAgenticConnectorsResult$ === "object");
assert(typeof AssociateWorkspaceAgenticContextsRequest$ === "object");
assert(typeof AssociateWorkspaceAgenticContextsResult$ === "object");
assert(typeof AssociateWorkspaceApplicationRequest$ === "object");
assert(typeof AssociateWorkspaceApplicationResult$ === "object");
assert(typeof AssociateWorkspaceEnforcedPolicyRequest$ === "object");
assert(typeof AssociateWorkspaceEnforcedPolicyResult$ === "object");
assert(typeof AssociateWorkspaceModelsRequest$ === "object");
assert(typeof AssociateWorkspaceModelsResult$ === "object");
assert(typeof AssociationStateReason$ === "object");
assert(typeof AuthorizeIpRulesRequest$ === "object");
assert(typeof AuthorizeIpRulesResult$ === "object");
assert(typeof BatchGetAgentEnforcedPolicyRequest$ === "object");
assert(typeof BatchGetAgentEnforcedPolicyResult$ === "object");
assert(typeof BatchGetAgenticConnectorRequest$ === "object");
assert(typeof BatchGetAgenticConnectorResult$ === "object");
assert(typeof BatchGetAgenticContextMetadataRequest$ === "object");
assert(typeof BatchGetAgenticContextMetadataResult$ === "object");
assert(typeof BatchGetAgenticPersonaConfigurationRequest$ === "object");
assert(typeof BatchGetAgenticPersonaConfigurationResult$ === "object");
assert(typeof BatchGetAgentRuntimeRequest$ === "object");
assert(typeof BatchGetAgentRuntimeResult$ === "object");
assert(typeof BatchGetModelRequest$ === "object");
assert(typeof BatchGetModelResult$ === "object");
assert(typeof BatchGetWorkspaceEnforcedPolicyRequest$ === "object");
assert(typeof BatchGetWorkspaceEnforcedPolicyResult$ === "object");
assert(typeof BundleResourceAssociation$ === "object");
assert(typeof Capacity$ === "object");
assert(typeof CapacityStatus$ === "object");
assert(typeof CertificateBasedAuthProperties$ === "object");
assert(typeof ClientProperties$ === "object");
assert(typeof ClientPropertiesResult$ === "object");
assert(typeof ComputeType$ === "object");
assert(typeof ConnectClientAddIn$ === "object");
assert(typeof ConnectionAlias$ === "object");
assert(typeof ConnectionAliasAssociation$ === "object");
assert(typeof ConnectionAliasPermission$ === "object");
assert(typeof CopyWorkspaceImageRequest$ === "object");
assert(typeof CopyWorkspaceImageResult$ === "object");
assert(typeof CreateAccountLinkInvitationRequest$ === "object");
assert(typeof CreateAccountLinkInvitationResult$ === "object");
assert(typeof CreateAgentEnforcedPolicyRequest$ === "object");
assert(typeof CreateAgentEnforcedPolicyResult$ === "object");
assert(typeof CreateAgenticContextRequest$ === "object");
assert(typeof CreateAgenticContextResult$ === "object");
assert(typeof CreateAgenticPersonaConfigurationRequest$ === "object");
assert(typeof CreateAgenticPersonaConfigurationResult$ === "object");
assert(typeof CreateConnectClientAddInRequest$ === "object");
assert(typeof CreateConnectClientAddInResult$ === "object");
assert(typeof CreateConnectionAliasRequest$ === "object");
assert(typeof CreateConnectionAliasResult$ === "object");
assert(typeof CreateIpGroupRequest$ === "object");
assert(typeof CreateIpGroupResult$ === "object");
assert(typeof CreateStandbyWorkspacesRequest$ === "object");
assert(typeof CreateStandbyWorkspacesResult$ === "object");
assert(typeof CreateTagsRequest$ === "object");
assert(typeof CreateTagsResult$ === "object");
assert(typeof CreateUpdatedWorkspaceImageRequest$ === "object");
assert(typeof CreateUpdatedWorkspaceImageResult$ === "object");
assert(typeof CreateWorkspaceBundleRequest$ === "object");
assert(typeof CreateWorkspaceBundleResult$ === "object");
assert(typeof CreateWorkspaceEnforcedPolicyRequest$ === "object");
assert(typeof CreateWorkspaceEnforcedPolicyResult$ === "object");
assert(typeof CreateWorkspaceImageRequest$ === "object");
assert(typeof CreateWorkspaceImageResult$ === "object");
assert(typeof CreateWorkspacesPoolRequest$ === "object");
assert(typeof CreateWorkspacesPoolResult$ === "object");
assert(typeof CreateWorkspacesRequest$ === "object");
assert(typeof CreateWorkspacesResult$ === "object");
assert(typeof CustomWorkspaceImageImportErrorDetails$ === "object");
assert(typeof DataReplicationSettings$ === "object");
assert(typeof DefaultClientBrandingAttributes$ === "object");
assert(typeof DefaultImportClientBrandingAttributes$ === "object");
assert(typeof DefaultWorkspaceCreationProperties$ === "object");
assert(typeof DeleteAccountLinkInvitationRequest$ === "object");
assert(typeof DeleteAccountLinkInvitationResult$ === "object");
assert(typeof DeleteAgentEnforcedPolicyRequest$ === "object");
assert(typeof DeleteAgentEnforcedPolicyResult$ === "object");
assert(typeof DeleteAgenticContextRequest$ === "object");
assert(typeof DeleteAgenticContextResult$ === "object");
assert(typeof DeleteAgenticPersonaConfigurationRequest$ === "object");
assert(typeof DeleteAgenticPersonaConfigurationResult$ === "object");
assert(typeof DeleteClientBrandingRequest$ === "object");
assert(typeof DeleteClientBrandingResult$ === "object");
assert(typeof DeleteConnectClientAddInRequest$ === "object");
assert(typeof DeleteConnectClientAddInResult$ === "object");
assert(typeof DeleteConnectionAliasRequest$ === "object");
assert(typeof DeleteConnectionAliasResult$ === "object");
assert(typeof DeleteIpGroupRequest$ === "object");
assert(typeof DeleteIpGroupResult$ === "object");
assert(typeof DeleteTagsRequest$ === "object");
assert(typeof DeleteTagsResult$ === "object");
assert(typeof DeleteWorkspaceBundleRequest$ === "object");
assert(typeof DeleteWorkspaceBundleResult$ === "object");
assert(typeof DeleteWorkspaceEnforcedPolicyRequest$ === "object");
assert(typeof DeleteWorkspaceEnforcedPolicyResult$ === "object");
assert(typeof DeleteWorkspaceImageRequest$ === "object");
assert(typeof DeleteWorkspaceImageResult$ === "object");
assert(typeof DeployWorkspaceApplicationsRequest$ === "object");
assert(typeof DeployWorkspaceApplicationsResult$ === "object");
assert(typeof DeregisterWorkspaceDirectoryRequest$ === "object");
assert(typeof DeregisterWorkspaceDirectoryResult$ === "object");
assert(typeof DescribeAccountModificationsRequest$ === "object");
assert(typeof DescribeAccountModificationsResult$ === "object");
assert(typeof DescribeAccountRequest$ === "object");
assert(typeof DescribeAccountResult$ === "object");
assert(typeof DescribeApplicationAssociationsRequest$ === "object");
assert(typeof DescribeApplicationAssociationsResult$ === "object");
assert(typeof DescribeApplicationsRequest$ === "object");
assert(typeof DescribeApplicationsResult$ === "object");
assert(typeof DescribeBundleAssociationsRequest$ === "object");
assert(typeof DescribeBundleAssociationsResult$ === "object");
assert(typeof DescribeClientBrandingRequest$ === "object");
assert(typeof DescribeClientBrandingResult$ === "object");
assert(typeof DescribeClientPropertiesRequest$ === "object");
assert(typeof DescribeClientPropertiesResult$ === "object");
assert(typeof DescribeConnectClientAddInsRequest$ === "object");
assert(typeof DescribeConnectClientAddInsResult$ === "object");
assert(typeof DescribeConnectionAliasesRequest$ === "object");
assert(typeof DescribeConnectionAliasesResult$ === "object");
assert(typeof DescribeConnectionAliasPermissionsRequest$ === "object");
assert(typeof DescribeConnectionAliasPermissionsResult$ === "object");
assert(typeof DescribeCustomWorkspaceImageImportRequest$ === "object");
assert(typeof DescribeCustomWorkspaceImageImportResult$ === "object");
assert(typeof DescribeImageAssociationsRequest$ === "object");
assert(typeof DescribeImageAssociationsResult$ === "object");
assert(typeof DescribeIpGroupsRequest$ === "object");
assert(typeof DescribeIpGroupsResult$ === "object");
assert(typeof DescribeTagsRequest$ === "object");
assert(typeof DescribeTagsResult$ === "object");
assert(typeof DescribeWorkspaceAssociationsRequest$ === "object");
assert(typeof DescribeWorkspaceAssociationsResult$ === "object");
assert(typeof DescribeWorkspaceBundlesRequest$ === "object");
assert(typeof DescribeWorkspaceBundlesResult$ === "object");
assert(typeof DescribeWorkspaceDirectoriesFilter$ === "object");
assert(typeof DescribeWorkspaceDirectoriesRequest$ === "object");
assert(typeof DescribeWorkspaceDirectoriesResult$ === "object");
assert(typeof DescribeWorkspaceImagePermissionsRequest$ === "object");
assert(typeof DescribeWorkspaceImagePermissionsResult$ === "object");
assert(typeof DescribeWorkspaceImagesRequest$ === "object");
assert(typeof DescribeWorkspaceImagesResult$ === "object");
assert(typeof DescribeWorkspacesConnectionStatusRequest$ === "object");
assert(typeof DescribeWorkspacesConnectionStatusResult$ === "object");
assert(typeof DescribeWorkspaceSnapshotsRequest$ === "object");
assert(typeof DescribeWorkspaceSnapshotsResult$ === "object");
assert(typeof DescribeWorkspacesPoolSessionsRequest$ === "object");
assert(typeof DescribeWorkspacesPoolSessionsResult$ === "object");
assert(typeof DescribeWorkspacesPoolsFilter$ === "object");
assert(typeof DescribeWorkspacesPoolsRequest$ === "object");
assert(typeof DescribeWorkspacesPoolsResult$ === "object");
assert(typeof DescribeWorkspacesRequest$ === "object");
assert(typeof DescribeWorkspacesResult$ === "object");
assert(typeof DisassociateAccountModelsRequest$ === "object");
assert(typeof DisassociateAccountModelsResult$ === "object");
assert(typeof DisassociateConnectionAliasRequest$ === "object");
assert(typeof DisassociateConnectionAliasResult$ === "object");
assert(typeof DisassociateIpGroupsRequest$ === "object");
assert(typeof DisassociateIpGroupsResult$ === "object");
assert(typeof DisassociateWorkspaceAgenticConnectorsRequest$ === "object");
assert(typeof DisassociateWorkspaceAgenticConnectorsResult$ === "object");
assert(typeof DisassociateWorkspaceAgenticContextsRequest$ === "object");
assert(typeof DisassociateWorkspaceAgenticContextsResult$ === "object");
assert(typeof DisassociateWorkspaceApplicationRequest$ === "object");
assert(typeof DisassociateWorkspaceApplicationResult$ === "object");
assert(typeof DisassociateWorkspaceModelsRequest$ === "object");
assert(typeof DisassociateWorkspaceModelsResult$ === "object");
assert(typeof ErrorDetails$ === "object");
assert(typeof FailedCreateStandbyWorkspacesRequest$ === "object");
assert(typeof FailedCreateWorkspaceRequest$ === "object");
assert(typeof FailedWorkspaceChangeRequest$ === "object");
assert(typeof GetAccountLinkRequest$ === "object");
assert(typeof GetAccountLinkResult$ === "object");
assert(typeof GetAgenticAccountSetupRequest$ === "object");
assert(typeof GetAgenticAccountSetupResult$ === "object");
assert(typeof GetAgenticContextRequest$ === "object");
assert(typeof GetAgenticContextResult$ === "object");
assert(typeof GetAgenticWorkspaceConfigurationRequest$ === "object");
assert(typeof GetAgenticWorkspaceConfigurationResult$ === "object");
assert(typeof GlobalAcceleratorForDirectory$ === "object");
assert(typeof GlobalAcceleratorForWorkSpace$ === "object");
assert(typeof IamProperties$ === "object");
assert(typeof IDCConfig$ === "object");
assert(typeof ImagePermission$ === "object");
assert(typeof ImageResourceAssociation$ === "object");
assert(typeof ImageSourceIdentifier$ === "object");
assert(typeof ImportClientBrandingRequest$ === "object");
assert(typeof ImportClientBrandingResult$ === "object");
assert(typeof ImportCustomWorkspaceImageRequest$ === "object");
assert(typeof ImportCustomWorkspaceImageResult$ === "object");
assert(typeof ImportWorkspaceImageRequest$ === "object");
assert(typeof ImportWorkspaceImageResult$ === "object");
assert(typeof InstalledApplicationsDifference$ === "object");
assert(typeof IosClientBrandingAttributes$ === "object");
assert(typeof IosImportClientBrandingAttributes$ === "object");
assert(typeof IpRuleItem$ === "object");
assert(typeof ListAccountLinksRequest$ === "object");
assert(typeof ListAccountLinksResult$ === "object");
assert(typeof ListAccountModelsRequest$ === "object");
assert(typeof ListAccountModelsResult$ === "object");
assert(typeof ListAgentEnforcedPoliciesRequest$ === "object");
assert(typeof ListAgentEnforcedPoliciesResult$ === "object");
assert(typeof ListAgenticConnectorsRequest$ === "object");
assert(typeof ListAgenticConnectorsResult$ === "object");
assert(typeof ListAgenticContextsRequest$ === "object");
assert(typeof ListAgenticContextsResult$ === "object");
assert(typeof ListAgenticPersonaConfigurationsRequest$ === "object");
assert(typeof ListAgenticPersonaConfigurationsResult$ === "object");
assert(typeof ListAvailableManagementCidrRangesRequest$ === "object");
assert(typeof ListAvailableManagementCidrRangesResult$ === "object");
assert(typeof ListSupportedModelsRequest$ === "object");
assert(typeof ListSupportedModelsResult$ === "object");
assert(typeof ListWorkspaceEnforcedPoliciesRequest$ === "object");
assert(typeof ListWorkspaceEnforcedPoliciesResult$ === "object");
assert(typeof MicrosoftEntraConfig$ === "object");
assert(typeof MigrateWorkspaceRequest$ === "object");
assert(typeof MigrateWorkspaceResult$ === "object");
assert(typeof Model$ === "object");
assert(typeof ModelError$ === "object");
assert(typeof ModelSummary$ === "object");
assert(typeof ModificationState$ === "object");
assert(typeof ModifyAccountRequest$ === "object");
assert(typeof ModifyAccountResult$ === "object");
assert(typeof ModifyCertificateBasedAuthPropertiesRequest$ === "object");
assert(typeof ModifyCertificateBasedAuthPropertiesResult$ === "object");
assert(typeof ModifyClientPropertiesRequest$ === "object");
assert(typeof ModifyClientPropertiesResult$ === "object");
assert(typeof ModifyEndpointEncryptionModeRequest$ === "object");
assert(typeof ModifyEndpointEncryptionModeResponse$ === "object");
assert(typeof ModifySamlPropertiesRequest$ === "object");
assert(typeof ModifySamlPropertiesResult$ === "object");
assert(typeof ModifySelfservicePermissionsRequest$ === "object");
assert(typeof ModifySelfservicePermissionsResult$ === "object");
assert(typeof ModifyStreamingPropertiesRequest$ === "object");
assert(typeof ModifyStreamingPropertiesResult$ === "object");
assert(typeof ModifyWorkspaceAccessPropertiesRequest$ === "object");
assert(typeof ModifyWorkspaceAccessPropertiesResult$ === "object");
assert(typeof ModifyWorkspaceCreationPropertiesRequest$ === "object");
assert(typeof ModifyWorkspaceCreationPropertiesResult$ === "object");
assert(typeof ModifyWorkspaceIamPropertiesRequest$ === "object");
assert(typeof ModifyWorkspaceIamPropertiesResult$ === "object");
assert(typeof ModifyWorkspacePropertiesRequest$ === "object");
assert(typeof ModifyWorkspacePropertiesResult$ === "object");
assert(typeof ModifyWorkspaceStateRequest$ === "object");
assert(typeof ModifyWorkspaceStateResult$ === "object");
assert(typeof NetworkAccessConfiguration$ === "object");
assert(typeof OperatingSystem$ === "object");
assert(typeof PendingCreateStandbyWorkspacesRequest$ === "object");
assert(typeof RebootRequest$ === "object");
assert(typeof RebootWorkspacesRequest$ === "object");
assert(typeof RebootWorkspacesResult$ === "object");
assert(typeof RebuildRequest$ === "object");
assert(typeof RebuildWorkspacesRequest$ === "object");
assert(typeof RebuildWorkspacesResult$ === "object");
assert(typeof RegisterWorkspaceDirectoryRequest$ === "object");
assert(typeof RegisterWorkspaceDirectoryResult$ === "object");
assert(typeof RejectAccountLinkInvitationRequest$ === "object");
assert(typeof RejectAccountLinkInvitationResult$ === "object");
assert(typeof RelatedWorkspaceProperties$ === "object");
assert(typeof RestoreWorkspaceRequest$ === "object");
assert(typeof RestoreWorkspaceResult$ === "object");
assert(typeof RevokeIpRulesRequest$ === "object");
assert(typeof RevokeIpRulesResult$ === "object");
assert(typeof RootStorage$ === "object");
assert(typeof SamlProperties$ === "object");
assert(typeof SelfservicePermissions$ === "object");
assert(typeof Snapshot$ === "object");
assert(typeof SnapshotProperties$ === "object");
assert(typeof SnapshotPropertyDifference$ === "object");
assert(typeof SnapshotPropertyDifferenceDetails$ === "object");
assert(typeof StandbyWorkspace$ === "object");
assert(typeof StandbyWorkspacesProperties$ === "object");
assert(typeof StartAgenticAccountSetupRequest$ === "object");
assert(typeof StartAgenticAccountSetupResult$ === "object");
assert(typeof StartRequest$ === "object");
assert(typeof StartWorkspacesPoolRequest$ === "object");
assert(typeof StartWorkspacesPoolResult$ === "object");
assert(typeof StartWorkspacesRequest$ === "object");
assert(typeof StartWorkspacesResult$ === "object");
assert(typeof StopRequest$ === "object");
assert(typeof StopWorkspacesPoolRequest$ === "object");
assert(typeof StopWorkspacesPoolResult$ === "object");
assert(typeof StopWorkspacesRequest$ === "object");
assert(typeof StopWorkspacesResult$ === "object");
assert(typeof StorageConnector$ === "object");
assert(typeof StreamingProperties$ === "object");
assert(typeof Tag$ === "object");
assert(typeof TerminateRequest$ === "object");
assert(typeof TerminateWorkspacesPoolRequest$ === "object");
assert(typeof TerminateWorkspacesPoolResult$ === "object");
assert(typeof TerminateWorkspacesPoolSessionRequest$ === "object");
assert(typeof TerminateWorkspacesPoolSessionResult$ === "object");
assert(typeof TerminateWorkspacesRequest$ === "object");
assert(typeof TerminateWorkspacesResult$ === "object");
assert(typeof TimeoutSettings$ === "object");
assert(typeof UpdateAgenticConnectorActivationStatusRequest$ === "object");
assert(typeof UpdateAgenticConnectorActivationStatusResult$ === "object");
assert(typeof UpdateConnectClientAddInRequest$ === "object");
assert(typeof UpdateConnectClientAddInResult$ === "object");
assert(typeof UpdateConnectionAliasPermissionRequest$ === "object");
assert(typeof UpdateConnectionAliasPermissionResult$ === "object");
assert(typeof UpdateResult$ === "object");
assert(typeof UpdateRulesOfIpGroupRequest$ === "object");
assert(typeof UpdateRulesOfIpGroupResult$ === "object");
assert(typeof UpdateWorkspaceBundleRequest$ === "object");
assert(typeof UpdateWorkspaceBundleResult$ === "object");
assert(typeof UpdateWorkspaceImagePermissionRequest$ === "object");
assert(typeof UpdateWorkspaceImagePermissionResult$ === "object");
assert(typeof UpdateWorkspacesPoolRequest$ === "object");
assert(typeof UpdateWorkspacesPoolResult$ === "object");
assert(typeof UserSetting$ === "object");
assert(typeof UserStorage$ === "object");
assert(typeof Workspace$ === "object");
assert(typeof WorkspaceAccessProperties$ === "object");
assert(typeof WorkspaceAgenticConnector$ === "object");
assert(typeof WorkspaceAgenticContext$ === "object");
assert(typeof WorkspaceAgentRuntime$ === "object");
assert(typeof WorkSpaceApplication$ === "object");
assert(typeof WorkSpaceApplicationDeployment$ === "object");
assert(typeof WorkSpaceApplicationSummary$ === "object");
assert(typeof WorkspaceBundle$ === "object");
assert(typeof WorkspaceConnectionStatus$ === "object");
assert(typeof WorkspaceCreationProperties$ === "object");
assert(typeof WorkspaceDirectory$ === "object");
assert(typeof WorkspaceEnforcedPolicy$ === "object");
assert(typeof WorkspaceEnforcedPolicyAssociation$ === "object");
assert(typeof WorkspaceEnforcedPolicyError$ === "object");
assert(typeof WorkspaceEnforcedPolicyListSummary$ === "object");
assert(typeof WorkspaceEnforcedPolicySummary$ === "object");
assert(typeof WorkspaceImage$ === "object");
assert(typeof WorkspaceModel$ === "object");
assert(typeof WorkspaceProperties$ === "object");
assert(typeof WorkspaceRequest$ === "object");
assert(typeof WorkspaceResourceAssociation$ === "object");
assert(typeof WorkspacesIpGroup$ === "object");
assert(typeof WorkspacesPool$ === "object");
assert(typeof WorkspacesPoolError$ === "object");
assert(typeof WorkspacesPoolSession$ === "object");
// enums
assert(typeof AccessEndpointType === "object");
assert(typeof AccessPropertyValue === "object");
assert(typeof AccountLinkStatusEnum === "object");
assert(typeof AccountModelStatus === "object");
assert(typeof AGAModeForDirectoryEnum === "object");
assert(typeof AGAModeForWorkSpaceEnum === "object");
assert(typeof AGAPreferredProtocolForDirectory === "object");
assert(typeof AGAPreferredProtocolForWorkSpace === "object");
assert(typeof AgentEnforcedPolicyErrorCode === "object");
assert(typeof AgenticAccountSetupErrorCode === "object");
assert(typeof AgenticAccountSetupStatus === "object");
assert(typeof AgenticConnectorActivationStatus === "object");
assert(typeof AgenticConnectorAuthType === "object");
assert(typeof AgenticConnectorErrorCode === "object");
assert(typeof AgenticConnectorServerType === "object");
assert(typeof AgenticConnectorTargetActivationStatus === "object");
assert(typeof AgenticContextErrorCode === "object");
assert(typeof AgenticContextType === "object");
assert(typeof AgenticManagementMode === "object");
assert(typeof AgenticPersonaConfigurationErrorCode === "object");
assert(typeof AgenticRuntimeErrorCode === "object");
assert(typeof AgenticRuntimeStatus === "object");
assert(typeof AgentRuntimeErrorCode === "object");
assert(typeof Application === "object");
assert(typeof ApplicationAssociatedResourceType === "object");
assert(typeof ApplicationSettingsStatusEnum === "object");
assert(typeof AssociationErrorCode === "object");
assert(typeof AssociationState === "object");
assert(typeof AssociationStatus === "object");
assert(typeof AuthenticationType === "object");
assert(typeof BundleAssociatedResourceType === "object");
assert(typeof BundleType === "object");
assert(typeof CertificateBasedAuthStatusEnum === "object");
assert(typeof ClientDeviceType === "object");
assert(typeof Compute === "object");
assert(typeof ConnectionAliasState === "object");
assert(typeof ConnectionState === "object");
assert(typeof CustomImageProtocol === "object");
assert(typeof CustomWorkspaceImageImportState === "object");
assert(typeof DataReplication === "object");
assert(typeof DedicatedTenancyAccountType === "object");
assert(typeof DedicatedTenancyModificationStateEnum === "object");
assert(typeof DedicatedTenancySupportEnum === "object");
assert(typeof DedicatedTenancySupportResultEnum === "object");
assert(typeof DeletableCertificateBasedAuthProperty === "object");
assert(typeof DeletableIamProperty === "object");
assert(typeof DeletableSamlProperty === "object");
assert(typeof DescribeWorkspaceDirectoriesFilterName === "object");
assert(typeof DescribeWorkspacesPoolsFilterName === "object");
assert(typeof DescribeWorkspacesPoolsFilterOperator === "object");
assert(typeof EndpointEncryptionMode === "object");
assert(typeof EnforcedPolicyErrorCode === "object");
assert(typeof EnforcedPolicySyncStatus === "object");
assert(typeof ImageAssociatedResourceType === "object");
assert(typeof ImageComputeType === "object");
assert(typeof ImageType === "object");
assert(typeof ImageValidationMode === "object");
assert(typeof InternetFallbackProtocol === "object");
assert(typeof LogUploadEnum === "object");
assert(typeof ModelErrorCode === "object");
assert(typeof ModificationResourceEnum === "object");
assert(typeof ModificationStateEnum === "object");
assert(typeof OperatingSystemName === "object");
assert(typeof OperatingSystemType === "object");
assert(typeof OSVersion === "object");
assert(typeof Platform === "object");
assert(typeof PoolsRunningMode === "object");
assert(typeof Protocol === "object");
assert(typeof ReconnectEnum === "object");
assert(typeof ResourceOwnerType === "object");
assert(typeof RunningMode === "object");
assert(typeof SamlStatusEnum === "object");
assert(typeof SessionConnectionState === "object");
assert(typeof SnapshotPropertyName === "object");
assert(typeof StandbyWorkspaceRelationshipType === "object");
assert(typeof StorageConnectorStatusEnum === "object");
assert(typeof StorageConnectorTypeEnum === "object");
assert(typeof StreamingExperiencePreferredProtocolEnum === "object");
assert(typeof TargetWorkspaceState === "object");
assert(typeof Tenancy === "object");
assert(typeof UserIdentityType === "object");
assert(typeof UserSettingActionEnum === "object");
assert(typeof UserSettingPermissionEnum === "object");
assert(typeof WorkSpaceApplicationLicenseType === "object");
assert(typeof WorkSpaceApplicationState === "object");
assert(typeof WorkSpaceAssociatedResourceType === "object");
assert(typeof WorkspaceBundleState === "object");
assert(typeof WorkspaceCategory === "object");
assert(typeof WorkspaceDirectoryState === "object");
assert(typeof WorkspaceDirectoryType === "object");
assert(typeof WorkspaceEnforcedPolicyErrorCode === "object");
assert(typeof WorkspaceImageErrorDetailCode === "object");
assert(typeof WorkspaceImageIngestionProcess === "object");
assert(typeof WorkspaceImageRequiredTenancy === "object");
assert(typeof WorkspaceImageState === "object");
assert(typeof WorkspaceOSUserMode === "object");
assert(typeof WorkspacesPoolErrorCode === "object");
assert(typeof WorkspacesPoolState === "object");
assert(typeof WorkspaceState === "object");
assert(typeof WorkspaceType === "object");
// errors
assert(AccessDeniedException.prototype instanceof WorkSpacesServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ApplicationNotSupportedException.prototype instanceof WorkSpacesServiceException);
assert(typeof ApplicationNotSupportedException$ === "object");
assert(ComputeNotCompatibleException.prototype instanceof WorkSpacesServiceException);
assert(typeof ComputeNotCompatibleException$ === "object");
assert(ConflictException.prototype instanceof WorkSpacesServiceException);
assert(typeof ConflictException$ === "object");
assert(IncompatibleApplicationsException.prototype instanceof WorkSpacesServiceException);
assert(typeof IncompatibleApplicationsException$ === "object");
assert(InternalServerException.prototype instanceof WorkSpacesServiceException);
assert(typeof InternalServerException$ === "object");
assert(InvalidParameterCombinationException.prototype instanceof WorkSpacesServiceException);
assert(typeof InvalidParameterCombinationException$ === "object");
assert(InvalidParameterValuesException.prototype instanceof WorkSpacesServiceException);
assert(typeof InvalidParameterValuesException$ === "object");
assert(InvalidResourceStateException.prototype instanceof WorkSpacesServiceException);
assert(typeof InvalidResourceStateException$ === "object");
assert(OperatingSystemNotCompatibleException.prototype instanceof WorkSpacesServiceException);
assert(typeof OperatingSystemNotCompatibleException$ === "object");
assert(OperationInProgressException.prototype instanceof WorkSpacesServiceException);
assert(typeof OperationInProgressException$ === "object");
assert(OperationNotSupportedException.prototype instanceof WorkSpacesServiceException);
assert(typeof OperationNotSupportedException$ === "object");
assert(PolicyApplyFailedException.prototype instanceof WorkSpacesServiceException);
assert(typeof PolicyApplyFailedException$ === "object");
assert(ResourceAlreadyExistsException.prototype instanceof WorkSpacesServiceException);
assert(typeof ResourceAlreadyExistsException$ === "object");
assert(ResourceAssociatedException.prototype instanceof WorkSpacesServiceException);
assert(typeof ResourceAssociatedException$ === "object");
assert(ResourceCreationFailedException.prototype instanceof WorkSpacesServiceException);
assert(typeof ResourceCreationFailedException$ === "object");
assert(ResourceInUseException.prototype instanceof WorkSpacesServiceException);
assert(typeof ResourceInUseException$ === "object");
assert(ResourceLimitExceededException.prototype instanceof WorkSpacesServiceException);
assert(typeof ResourceLimitExceededException$ === "object");
assert(ResourceNotFoundException.prototype instanceof WorkSpacesServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ResourceUnavailableException.prototype instanceof WorkSpacesServiceException);
assert(typeof ResourceUnavailableException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof WorkSpacesServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof WorkSpacesServiceException);
assert(typeof ThrottlingException$ === "object");
assert(UnsupportedNetworkConfigurationException.prototype instanceof WorkSpacesServiceException);
assert(typeof UnsupportedNetworkConfigurationException$ === "object");
assert(UnsupportedWorkspaceConfigurationException.prototype instanceof WorkSpacesServiceException);
assert(typeof UnsupportedWorkspaceConfigurationException$ === "object");
assert(ValidationException.prototype instanceof WorkSpacesServiceException);
assert(typeof ValidationException$ === "object");
assert(WorkspacesDefaultRoleNotFoundException.prototype instanceof WorkSpacesServiceException);
assert(typeof WorkspacesDefaultRoleNotFoundException$ === "object");
assert(WorkSpacesServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateDescribeApplicationAssociations === "function");
assert(typeof paginateDescribeApplications === "function");
assert(typeof paginateDescribeWorkspaceBundles === "function");
assert(typeof paginateDescribeWorkspaceDirectories === "function");
assert(typeof paginateDescribeWorkspaces === "function");
assert(typeof paginateListAccountLinks === "function");
assert(typeof paginateListAccountModels === "function");
assert(typeof paginateListAgentEnforcedPolicies === "function");
assert(typeof paginateListAgenticConnectors === "function");
assert(typeof paginateListAgenticContexts === "function");
assert(typeof paginateListAgenticPersonaConfigurations === "function");
assert(typeof paginateListSupportedModels === "function");
assert(typeof paginateListWorkspaceEnforcedPolicies === "function");
console.log(`WorkSpaces index test passed.`);
