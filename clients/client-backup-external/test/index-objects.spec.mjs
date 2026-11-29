import {
  AccessDeniedException,
  AccessDeniedException$,
  AgentPlatform,
  ApplianceEnvironmentType,
  ApplianceHealthStatus,
  ApplianceListMember$,
  ApplianceManagementStatus,
  ApplianceNetworkConfigurationForCreate$,
  ApplianceNetworkConfigurationForGetAppliance$,
  ApplianceNetworkConfigurationForUpdate$,
  ApplianceNodeListMember$,
  ApplianceOperationMode,
  ApplianceOperationModeForUpdate,
  AssociateDisk$,
  AssociateDiskCommand,
  AssociateDiskInput$,
  AssociateDiskOutput$,
  BackupExternal,
  BackupExternalClient,
  BackupExternalServiceException,
  ConflictException,
  ConflictException$,
  CreateAppliance$,
  CreateApplianceCommand,
  CreateApplianceInput$,
  CreateApplianceOutput$,
  CreateResourceProvider$,
  CreateResourceProviderCommand,
  CreateResourceProviderInput$,
  CreateResourceProviderOutput$,
  DeleteAppliance$,
  DeleteApplianceCommand,
  DeleteApplianceInput$,
  DeleteApplianceOutput$,
  DeleteNode$,
  DeleteNodeCommand,
  DeleteNodeInput$,
  DeleteNodeOutput$,
  DeleteResourceProvider$,
  DeleteResourceProviderCommand,
  DeleteResourceProviderInput$,
  DeleteResourceProviderOutput$,
  DeleteResourceTarget$,
  DeleteResourceTargetCommand,
  DeleteResourceTargetInput$,
  DeleteResourceTargetOutput$,
  DiskStatus,
  DiskType,
  GetActivationCredentials$,
  GetActivationCredentialsCommand,
  GetActivationCredentialsInput$,
  GetActivationCredentialsOutput$,
  GetAgentDownload$,
  GetAgentDownloadCommand,
  GetAgentDownloadInput$,
  GetAgentDownloadOutput$,
  GetAgentUpgradeSettings$,
  GetAgentUpgradeSettingsCommand,
  GetAgentUpgradeSettingsInput$,
  GetAgentUpgradeSettingsOutput$,
  GetAppliance$,
  GetApplianceCommand,
  GetApplianceInput$,
  GetApplianceOutput$,
  GetApplianceSizingRecommendation$,
  GetApplianceSizingRecommendationCommand,
  GetApplianceSizingRecommendationInput$,
  GetApplianceSizingRecommendationOutput$,
  GetNode$,
  GetNodeCommand,
  GetNodeInput$,
  GetNodeOutput$,
  GetResourceProvider$,
  GetResourceProviderCommand,
  GetResourceProviderInput$,
  GetResourceProviderOutput$,
  GetResourceTarget$,
  GetResourceTargetCommand,
  GetResourceTargetInput$,
  GetResourceTargetOutput$,
  InternalServerException,
  InternalServerException$,
  ListAppliances$,
  ListAppliancesCommand,
  ListAppliancesInput$,
  ListAppliancesOutput$,
  ListDisks$,
  ListDisksCommand,
  ListDisksDiskSummary$,
  ListDisksInput$,
  ListDisksOutput$,
  ListNodes$,
  ListNodesCommand,
  ListNodesInput$,
  ListNodesOutput$,
  ListResourceProviders$,
  ListResourceProvidersCommand,
  ListResourceProvidersInput$,
  ListResourceProvidersOutput$,
  ListResourceTargets$,
  ListResourceTargetsCommand,
  ListResourceTargetsInput$,
  ListResourceTargetsOutput$,
  ListTags$,
  ListTagsCommand,
  ListTagsInput$,
  ListTagsOutput$,
  MssqlDatabaseRecoveryModel,
  NasProtocol,
  NodeHealthStatus,
  NodeManagementStatus,
  Notification$,
  paginateListAppliances,
  paginateListDisks,
  paginateListNodes,
  paginateListResourceProviders,
  paginateListResourceTargets,
  PutAgentUpgradeSettings$,
  PutAgentUpgradeSettingsCommand,
  PutAgentUpgradeSettingsInput$,
  PutAgentUpgradeSettingsOutput$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceProviderAgentComplianceStatus,
  ResourceProviderAgentUpgradeStatus,
  ResourceProviderConfiguration$,
  ResourceProviderConfigurationForMssqlServer$,
  ResourceProviderConfigurationForNasShare$,
  ResourceProviderConfigurationForOracledbCluster$,
  ResourceProviderConfigurationForOracledbServer$,
  ResourceProviderConfigurationForServerHost$,
  ResourceProviderConfigurationForVmwareEsxi$,
  ResourceProviderConfigurationForVmwareVcenter$,
  ResourceProviderListItem$,
  ResourceProviderMetadata$,
  ResourceProviderMetadataForMssqlServer$,
  ResourceProviderMetadataForNasShare$,
  ResourceProviderMetadataForOracledbCluster$,
  ResourceProviderMetadataForOracledbServer$,
  ResourceProviderMetadataForServerHost$,
  ResourceProviderMetadataForVmwareEsxi$,
  ResourceProviderMetadataForVmwareVcenter$,
  ResourceProviderStatus,
  ResourceProviderType,
  ResourceTargetConfiguration$,
  ResourceTargetConfigurationForMssqlDatabase$,
  ResourceTargetConfigurationForNasFilesystem$,
  ResourceTargetConfigurationForOracledbDatabase$,
  ResourceTargetConfigurationForServerFilesystem$,
  ResourceTargetConfigurationForVmwareVm$,
  ResourceTargetConfigurations$,
  ResourceTargetConfigurationSource,
  ResourceTargetListItem$,
  ResourceTargetMetadata$,
  ResourceTargetMetadataForMssqlDatabase$,
  ResourceTargetMetadataForNasFilesystem$,
  ResourceTargetMetadataForOracledbDatabase$,
  ResourceTargetMetadataForServerFilesystem$,
  ResourceTargetMetadataForVmwareVm$,
  ResourceTargetStatus,
  ResourceTargetType,
  ServerFilesystemBackupConsistency,
  ServerFilesystemPostBackupScript$,
  ServerFilesystemPreBackupScript$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  ServiceQuotaResourceType,
  SizingBackupConfiguration$,
  SizingBackupRule$,
  SizingDatabaseBackupConfiguration$,
  SizingIntervalUnit,
  SizingNasBackupConfiguration$,
  SizingNasDataProfile,
  SizingNodeType,
  SizingProjection$,
  SizingStandardBackupConfiguration$,
  SizingWorkload$,
  StartResourceProviderAgentUpgrade$,
  StartResourceProviderAgentUpgradeCommand,
  StartResourceProviderAgentUpgradeInput$,
  StartResourceProviderAgentUpgradeOutput$,
  StartResourceProviderMigration$,
  StartResourceProviderMigrationCommand,
  StartResourceProviderMigrationInput$,
  StartResourceProviderMigrationOutput$,
  StartResourceProviderSync$,
  StartResourceProviderSyncCommand,
  StartResourceProviderSyncInput$,
  StartResourceProviderSyncOutput$,
  TagResource$,
  TagResourceCommand,
  TagResourceInput$,
  TagResourceOutput$,
  ThrottlingException,
  ThrottlingException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceInput$,
  UntagResourceOutput$,
  UpdateAppliance$,
  UpdateApplianceCommand,
  UpdateApplianceInput$,
  UpdateApplianceOutput$,
  UpdateResourceProvider$,
  UpdateResourceProviderCommand,
  UpdateResourceProviderInput$,
  UpdateResourceProviderOutput$,
  UpdateResourceTarget$,
  UpdateResourceTargetCommand,
  UpdateResourceTargetInput$,
  UpdateResourceTargetOutput$,
  ValidationException,
  ValidationException$,
  VerifiedApplianceNodeListMember$,
  VerifyNodes$,
  VerifyNodesCommand,
  VerifyNodesInput$,
  VerifyNodesOutput$,
  VmwareVmBackupConsistency,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof BackupExternalClient === "function");
assert(typeof BackupExternal === "function");
// commands
assert(typeof AssociateDiskCommand === "function");
assert(typeof AssociateDisk$ === "object");
assert(typeof CreateApplianceCommand === "function");
assert(typeof CreateAppliance$ === "object");
assert(typeof CreateResourceProviderCommand === "function");
assert(typeof CreateResourceProvider$ === "object");
assert(typeof DeleteApplianceCommand === "function");
assert(typeof DeleteAppliance$ === "object");
assert(typeof DeleteNodeCommand === "function");
assert(typeof DeleteNode$ === "object");
assert(typeof DeleteResourceProviderCommand === "function");
assert(typeof DeleteResourceProvider$ === "object");
assert(typeof DeleteResourceTargetCommand === "function");
assert(typeof DeleteResourceTarget$ === "object");
assert(typeof GetActivationCredentialsCommand === "function");
assert(typeof GetActivationCredentials$ === "object");
assert(typeof GetAgentDownloadCommand === "function");
assert(typeof GetAgentDownload$ === "object");
assert(typeof GetAgentUpgradeSettingsCommand === "function");
assert(typeof GetAgentUpgradeSettings$ === "object");
assert(typeof GetApplianceCommand === "function");
assert(typeof GetAppliance$ === "object");
assert(typeof GetApplianceSizingRecommendationCommand === "function");
assert(typeof GetApplianceSizingRecommendation$ === "object");
assert(typeof GetNodeCommand === "function");
assert(typeof GetNode$ === "object");
assert(typeof GetResourceProviderCommand === "function");
assert(typeof GetResourceProvider$ === "object");
assert(typeof GetResourceTargetCommand === "function");
assert(typeof GetResourceTarget$ === "object");
assert(typeof ListAppliancesCommand === "function");
assert(typeof ListAppliances$ === "object");
assert(typeof ListDisksCommand === "function");
assert(typeof ListDisks$ === "object");
assert(typeof ListNodesCommand === "function");
assert(typeof ListNodes$ === "object");
assert(typeof ListResourceProvidersCommand === "function");
assert(typeof ListResourceProviders$ === "object");
assert(typeof ListResourceTargetsCommand === "function");
assert(typeof ListResourceTargets$ === "object");
assert(typeof ListTagsCommand === "function");
assert(typeof ListTags$ === "object");
assert(typeof PutAgentUpgradeSettingsCommand === "function");
assert(typeof PutAgentUpgradeSettings$ === "object");
assert(typeof StartResourceProviderAgentUpgradeCommand === "function");
assert(typeof StartResourceProviderAgentUpgrade$ === "object");
assert(typeof StartResourceProviderMigrationCommand === "function");
assert(typeof StartResourceProviderMigration$ === "object");
assert(typeof StartResourceProviderSyncCommand === "function");
assert(typeof StartResourceProviderSync$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateApplianceCommand === "function");
assert(typeof UpdateAppliance$ === "object");
assert(typeof UpdateResourceProviderCommand === "function");
assert(typeof UpdateResourceProvider$ === "object");
assert(typeof UpdateResourceTargetCommand === "function");
assert(typeof UpdateResourceTarget$ === "object");
assert(typeof VerifyNodesCommand === "function");
assert(typeof VerifyNodes$ === "object");
// structural schemas
assert(typeof ApplianceListMember$ === "object");
assert(typeof ApplianceNetworkConfigurationForCreate$ === "object");
assert(typeof ApplianceNetworkConfigurationForGetAppliance$ === "object");
assert(typeof ApplianceNetworkConfigurationForUpdate$ === "object");
assert(typeof ApplianceNodeListMember$ === "object");
assert(typeof AssociateDiskInput$ === "object");
assert(typeof AssociateDiskOutput$ === "object");
assert(typeof CreateApplianceInput$ === "object");
assert(typeof CreateApplianceOutput$ === "object");
assert(typeof CreateResourceProviderInput$ === "object");
assert(typeof CreateResourceProviderOutput$ === "object");
assert(typeof DeleteApplianceInput$ === "object");
assert(typeof DeleteApplianceOutput$ === "object");
assert(typeof DeleteNodeInput$ === "object");
assert(typeof DeleteNodeOutput$ === "object");
assert(typeof DeleteResourceProviderInput$ === "object");
assert(typeof DeleteResourceProviderOutput$ === "object");
assert(typeof DeleteResourceTargetInput$ === "object");
assert(typeof DeleteResourceTargetOutput$ === "object");
assert(typeof GetActivationCredentialsInput$ === "object");
assert(typeof GetActivationCredentialsOutput$ === "object");
assert(typeof GetAgentDownloadInput$ === "object");
assert(typeof GetAgentDownloadOutput$ === "object");
assert(typeof GetAgentUpgradeSettingsInput$ === "object");
assert(typeof GetAgentUpgradeSettingsOutput$ === "object");
assert(typeof GetApplianceInput$ === "object");
assert(typeof GetApplianceOutput$ === "object");
assert(typeof GetApplianceSizingRecommendationInput$ === "object");
assert(typeof GetApplianceSizingRecommendationOutput$ === "object");
assert(typeof GetNodeInput$ === "object");
assert(typeof GetNodeOutput$ === "object");
assert(typeof GetResourceProviderInput$ === "object");
assert(typeof GetResourceProviderOutput$ === "object");
assert(typeof GetResourceTargetInput$ === "object");
assert(typeof GetResourceTargetOutput$ === "object");
assert(typeof ListAppliancesInput$ === "object");
assert(typeof ListAppliancesOutput$ === "object");
assert(typeof ListDisksDiskSummary$ === "object");
assert(typeof ListDisksInput$ === "object");
assert(typeof ListDisksOutput$ === "object");
assert(typeof ListNodesInput$ === "object");
assert(typeof ListNodesOutput$ === "object");
assert(typeof ListResourceProvidersInput$ === "object");
assert(typeof ListResourceProvidersOutput$ === "object");
assert(typeof ListResourceTargetsInput$ === "object");
assert(typeof ListResourceTargetsOutput$ === "object");
assert(typeof ListTagsInput$ === "object");
assert(typeof ListTagsOutput$ === "object");
assert(typeof Notification$ === "object");
assert(typeof PutAgentUpgradeSettingsInput$ === "object");
assert(typeof PutAgentUpgradeSettingsOutput$ === "object");
assert(typeof ResourceProviderConfiguration$ === "object");
assert(typeof ResourceProviderConfigurationForMssqlServer$ === "object");
assert(typeof ResourceProviderConfigurationForNasShare$ === "object");
assert(typeof ResourceProviderConfigurationForOracledbCluster$ === "object");
assert(typeof ResourceProviderConfigurationForOracledbServer$ === "object");
assert(typeof ResourceProviderConfigurationForServerHost$ === "object");
assert(typeof ResourceProviderConfigurationForVmwareEsxi$ === "object");
assert(typeof ResourceProviderConfigurationForVmwareVcenter$ === "object");
assert(typeof ResourceProviderListItem$ === "object");
assert(typeof ResourceProviderMetadata$ === "object");
assert(typeof ResourceProviderMetadataForMssqlServer$ === "object");
assert(typeof ResourceProviderMetadataForNasShare$ === "object");
assert(typeof ResourceProviderMetadataForOracledbCluster$ === "object");
assert(typeof ResourceProviderMetadataForOracledbServer$ === "object");
assert(typeof ResourceProviderMetadataForServerHost$ === "object");
assert(typeof ResourceProviderMetadataForVmwareEsxi$ === "object");
assert(typeof ResourceProviderMetadataForVmwareVcenter$ === "object");
assert(typeof ResourceTargetConfiguration$ === "object");
assert(typeof ResourceTargetConfigurationForMssqlDatabase$ === "object");
assert(typeof ResourceTargetConfigurationForNasFilesystem$ === "object");
assert(typeof ResourceTargetConfigurationForOracledbDatabase$ === "object");
assert(typeof ResourceTargetConfigurationForServerFilesystem$ === "object");
assert(typeof ResourceTargetConfigurationForVmwareVm$ === "object");
assert(typeof ResourceTargetConfigurations$ === "object");
assert(typeof ResourceTargetListItem$ === "object");
assert(typeof ResourceTargetMetadata$ === "object");
assert(typeof ResourceTargetMetadataForMssqlDatabase$ === "object");
assert(typeof ResourceTargetMetadataForNasFilesystem$ === "object");
assert(typeof ResourceTargetMetadataForOracledbDatabase$ === "object");
assert(typeof ResourceTargetMetadataForServerFilesystem$ === "object");
assert(typeof ResourceTargetMetadataForVmwareVm$ === "object");
assert(typeof ServerFilesystemPostBackupScript$ === "object");
assert(typeof ServerFilesystemPreBackupScript$ === "object");
assert(typeof SizingBackupConfiguration$ === "object");
assert(typeof SizingBackupRule$ === "object");
assert(typeof SizingDatabaseBackupConfiguration$ === "object");
assert(typeof SizingNasBackupConfiguration$ === "object");
assert(typeof SizingProjection$ === "object");
assert(typeof SizingStandardBackupConfiguration$ === "object");
assert(typeof SizingWorkload$ === "object");
assert(typeof StartResourceProviderAgentUpgradeInput$ === "object");
assert(typeof StartResourceProviderAgentUpgradeOutput$ === "object");
assert(typeof StartResourceProviderMigrationInput$ === "object");
assert(typeof StartResourceProviderMigrationOutput$ === "object");
assert(typeof StartResourceProviderSyncInput$ === "object");
assert(typeof StartResourceProviderSyncOutput$ === "object");
assert(typeof TagResourceInput$ === "object");
assert(typeof TagResourceOutput$ === "object");
assert(typeof UntagResourceInput$ === "object");
assert(typeof UntagResourceOutput$ === "object");
assert(typeof UpdateApplianceInput$ === "object");
assert(typeof UpdateApplianceOutput$ === "object");
assert(typeof UpdateResourceProviderInput$ === "object");
assert(typeof UpdateResourceProviderOutput$ === "object");
assert(typeof UpdateResourceTargetInput$ === "object");
assert(typeof UpdateResourceTargetOutput$ === "object");
assert(typeof VerifiedApplianceNodeListMember$ === "object");
assert(typeof VerifyNodesInput$ === "object");
assert(typeof VerifyNodesOutput$ === "object");
// enums
assert(typeof AgentPlatform === "object");
assert(typeof ApplianceEnvironmentType === "object");
assert(typeof ApplianceHealthStatus === "object");
assert(typeof ApplianceManagementStatus === "object");
assert(typeof ApplianceOperationMode === "object");
assert(typeof ApplianceOperationModeForUpdate === "object");
assert(typeof DiskStatus === "object");
assert(typeof DiskType === "object");
assert(typeof MssqlDatabaseRecoveryModel === "object");
assert(typeof NasProtocol === "object");
assert(typeof NodeHealthStatus === "object");
assert(typeof NodeManagementStatus === "object");
assert(typeof ResourceProviderAgentComplianceStatus === "object");
assert(typeof ResourceProviderAgentUpgradeStatus === "object");
assert(typeof ResourceProviderStatus === "object");
assert(typeof ResourceProviderType === "object");
assert(typeof ResourceTargetConfigurationSource === "object");
assert(typeof ResourceTargetStatus === "object");
assert(typeof ResourceTargetType === "object");
assert(typeof ServerFilesystemBackupConsistency === "object");
assert(typeof ServiceQuotaResourceType === "object");
assert(typeof SizingIntervalUnit === "object");
assert(typeof SizingNasDataProfile === "object");
assert(typeof SizingNodeType === "object");
assert(typeof VmwareVmBackupConsistency === "object");
// errors
assert(AccessDeniedException.prototype instanceof BackupExternalServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof BackupExternalServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof BackupExternalServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof BackupExternalServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof BackupExternalServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof BackupExternalServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof BackupExternalServiceException);
assert(typeof ValidationException$ === "object");
assert(BackupExternalServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateListAppliances === "function");
assert(typeof paginateListDisks === "function");
assert(typeof paginateListNodes === "function");
assert(typeof paginateListResourceProviders === "function");
assert(typeof paginateListResourceTargets === "function");
console.log(`BackupExternal index test passed.`);
