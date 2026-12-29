import {
  AccessDeniedException,
  AccessDeniedException$,
  ActionCategory,
  AnalyzerType,
  Application$,
  ApplicationAggregatedStatus$,
  ApplicationHealthStatus,
  ApplicationProgressStatus,
  ArchiveApplication$,
  ArchiveApplicationCommand,
  ArchiveApplicationRequest$,
  ArchiveWave$,
  ArchiveWaveCommand,
  ArchiveWaveRequest$,
  AssociateApplications$,
  AssociateApplicationsCommand,
  AssociateApplicationsRequest$,
  AssociateApplicationsResponse$,
  AssociateSourceServers$,
  AssociateSourceServersCommand,
  AssociateSourceServersRequest$,
  AssociateSourceServersResponse$,
  BootMode,
  ChangeServerLifeCycleState$,
  ChangeServerLifeCycleStateCommand,
  ChangeServerLifeCycleStateRequest$,
  ChangeServerLifeCycleStateSourceServerLifecycle$,
  ChangeServerLifeCycleStateSourceServerLifecycleState,
  Checksum$,
  CidrMapping$,
  CodeGenerationOutputFormatStatus,
  CodeGenerationOutputFormatStatusDetails$,
  CodeGenerationOutputFormatType,
  ConflictException,
  ConflictException$,
  Connector$,
  ConnectorSsmCommandConfig$,
  CPU$,
  CreateApplication$,
  CreateApplicationCommand,
  CreateApplicationRequest$,
  CreateConnector$,
  CreateConnectorCommand,
  CreateConnectorRequest$,
  CreateLaunchConfigurationTemplate$,
  CreateLaunchConfigurationTemplateCommand,
  CreateLaunchConfigurationTemplateRequest$,
  CreateNetworkMigrationDefinition$,
  CreateNetworkMigrationDefinitionCommand,
  CreateNetworkMigrationDefinitionRequest$,
  CreateOperation$,
  CreateRemoteSourceAction$,
  CreateRemoteSourceActionCommand,
  CreateRemoteSourceActionRequest$,
  CreateRemoteSourceActionResponse$,
  CreateReplicationConfigurationTemplate$,
  CreateReplicationConfigurationTemplateCommand,
  CreateReplicationConfigurationTemplateRequest$,
  CreateWave$,
  CreateWaveCommand,
  CreateWaveRequest$,
  DataReplicationError$,
  DataReplicationErrorString,
  DataReplicationInfo$,
  DataReplicationInfoReplicatedDisk$,
  DataReplicationInitiation$,
  DataReplicationInitiationStep$,
  DataReplicationInitiationStepName,
  DataReplicationInitiationStepStatus,
  DataReplicationState,
  DefinitionType,
  DeleteApplication$,
  DeleteApplicationCommand,
  DeleteApplicationRequest$,
  DeleteApplicationResponse$,
  DeleteConnector$,
  DeleteConnectorCommand,
  DeleteConnectorRequest$,
  DeleteJob$,
  DeleteJobCommand,
  DeleteJobRequest$,
  DeleteJobResponse$,
  DeleteLaunchConfigurationTemplate$,
  DeleteLaunchConfigurationTemplateCommand,
  DeleteLaunchConfigurationTemplateRequest$,
  DeleteLaunchConfigurationTemplateResponse$,
  DeleteNetworkMigrationDefinition$,
  DeleteNetworkMigrationDefinitionCommand,
  DeleteNetworkMigrationDefinitionRequest$,
  DeleteNetworkMigrationDefinitionResponse$,
  DeleteOnTermination,
  DeleteOperation$,
  DeleteRemoteSourceAction$,
  DeleteRemoteSourceActionCommand,
  DeleteRemoteSourceActionRequest$,
  DeleteRemoteSourceActionResponse$,
  DeleteReplicationConfigurationTemplate$,
  DeleteReplicationConfigurationTemplateCommand,
  DeleteReplicationConfigurationTemplateRequest$,
  DeleteReplicationConfigurationTemplateResponse$,
  DeleteSourceServer$,
  DeleteSourceServerCommand,
  DeleteSourceServerRequest$,
  DeleteSourceServerResponse$,
  DeleteVcenterClient$,
  DeleteVcenterClientCommand,
  DeleteVcenterClientRequest$,
  DeleteWave$,
  DeleteWaveCommand,
  DeleteWaveRequest$,
  DeleteWaveResponse$,
  DescribeJobLogItems$,
  DescribeJobLogItemsCommand,
  DescribeJobLogItemsRequest$,
  DescribeJobLogItemsResponse$,
  DescribeJobs$,
  DescribeJobsCommand,
  DescribeJobsRequest$,
  DescribeJobsRequestFilters$,
  DescribeJobsResponse$,
  DescribeLaunchConfigurationTemplates$,
  DescribeLaunchConfigurationTemplatesCommand,
  DescribeLaunchConfigurationTemplatesRequest$,
  DescribeLaunchConfigurationTemplatesResponse$,
  DescribeReplicationConfigurationTemplates$,
  DescribeReplicationConfigurationTemplatesCommand,
  DescribeReplicationConfigurationTemplatesRequest$,
  DescribeReplicationConfigurationTemplatesResponse$,
  DescribeSourceServers$,
  DescribeSourceServersCommand,
  DescribeSourceServersRequest$,
  DescribeSourceServersRequestFilters$,
  DescribeSourceServersResponse$,
  DescribeVcenterClients$,
  DescribeVcenterClientsCommand,
  DescribeVcenterClientsRequest$,
  DescribeVcenterClientsResponse$,
  DisassociateApplications$,
  DisassociateApplicationsCommand,
  DisassociateApplicationsRequest$,
  DisassociateApplicationsResponse$,
  DisassociateSourceServers$,
  DisassociateSourceServersCommand,
  DisassociateSourceServersRequest$,
  DisassociateSourceServersResponse$,
  DisconnectFromService$,
  DisconnectFromServiceCommand,
  DisconnectFromServiceRequest$,
  Disk$,
  EncryptionAlgorithm,
  EnrichmentSourceS3Configuration$,
  EnrichmentTargetS3Configuration$,
  ErrorDetails$,
  ExecutionStage,
  ExecutionStageActivity,
  ExecutionStatus,
  ExportErrorData$,
  ExportStatus,
  ExportTask$,
  ExportTaskError$,
  ExportTaskSummary$,
  FinalizeCutover$,
  FinalizeCutoverCommand,
  FinalizeCutoverRequest$,
  FirstBoot,
  FsxOntapConfiguration$,
  GetLaunchConfiguration$,
  GetLaunchConfigurationCommand,
  GetLaunchConfigurationDefaults$,
  GetLaunchConfigurationDefaultsCommand,
  GetLaunchConfigurationDefaultsRequest$,
  GetLaunchConfigurationDefaultsResponse$,
  GetLaunchConfigurationRequest$,
  GetNetworkMigrationDefinition$,
  GetNetworkMigrationDefinitionCommand,
  GetNetworkMigrationDefinitionRequest$,
  GetNetworkMigrationMapperSegmentConstruct$,
  GetNetworkMigrationMapperSegmentConstructCommand,
  GetNetworkMigrationMapperSegmentConstructRequest$,
  GetNetworkMigrationMapperSegmentConstructResponse$,
  GetReplicationConfiguration$,
  GetReplicationConfigurationCommand,
  GetReplicationConfigurationRequest$,
  IdentificationHints$,
  ImportErrorData$,
  ImportErrorType,
  ImportFileEnrichment$,
  ImportFileEnrichmentStatus,
  ImportStatus,
  ImportTask$,
  ImportTaskError$,
  ImportTaskSummary$,
  ImportTaskSummaryApplications$,
  ImportTaskSummaryServers$,
  ImportTaskSummaryWaves$,
  InitializeService$,
  InitializeServiceCommand,
  InitializeServiceRequest$,
  InitializeServiceResponse$,
  InitiatedBy,
  InsightLevel,
  InsightMessage$,
  InsightProducerName,
  InsightProducerType,
  InsightType,
  InternalServerException,
  InternalServerException$,
  InternetProtocol,
  IpAssignmentStrategy,
  Job$,
  JobLog$,
  JobLogEvent,
  JobLogEventData$,
  JobPostLaunchActionsLaunchStatus$,
  JobStatus,
  JobType,
  LastKnownCheck$,
  LastKnownCheckStatus,
  LastKnownCheckType,
  LaunchConfiguration$,
  LaunchConfigurationTemplate$,
  LaunchDisposition,
  LaunchedInstance$,
  LaunchStatus,
  LaunchTemplateDiskConf$,
  Licensing$,
  LifeCycle$,
  LifeCycleLastCutover$,
  LifeCycleLastCutoverFinalized$,
  LifeCycleLastCutoverInitiated$,
  LifeCycleLastCutoverReverted$,
  LifeCycleLastTest$,
  LifeCycleLastTestFinalized$,
  LifeCycleLastTestInitiated$,
  LifeCycleLastTestReverted$,
  LifeCycleState,
  ListApplications$,
  ListApplicationsCommand,
  ListApplicationsRequest$,
  ListApplicationsRequestFilters$,
  ListApplicationsResponse$,
  ListConnectors$,
  ListConnectorsCommand,
  ListConnectorsRequest$,
  ListConnectorsRequestFilters$,
  ListConnectorsResponse$,
  ListExportErrors$,
  ListExportErrorsCommand,
  ListExportErrorsRequest$,
  ListExportErrorsResponse$,
  ListExports$,
  ListExportsCommand,
  ListExportsRequest$,
  ListExportsRequestFilters$,
  ListExportsResponse$,
  ListImportErrors$,
  ListImportErrorsCommand,
  ListImportErrorsRequest$,
  ListImportErrorsResponse$,
  ListImportFileEnrichments$,
  ListImportFileEnrichmentsCommand,
  ListImportFileEnrichmentsFilters$,
  ListImportFileEnrichmentsRequest$,
  ListImportFileEnrichmentsResponse$,
  ListImports$,
  ListImportsCommand,
  ListImportsRequest$,
  ListImportsRequestFilters$,
  ListImportsResponse$,
  ListManagedAccounts$,
  ListManagedAccountsCommand,
  ListManagedAccountsRequest$,
  ListManagedAccountsResponse$,
  ListNetworkMigrationAnalyses$,
  ListNetworkMigrationAnalysesCommand,
  ListNetworkMigrationAnalysesFilters$,
  ListNetworkMigrationAnalysesRequest$,
  ListNetworkMigrationAnalysesResponse$,
  ListNetworkMigrationAnalysisResults$,
  ListNetworkMigrationAnalysisResultsCommand,
  ListNetworkMigrationAnalysisResultsFilters$,
  ListNetworkMigrationAnalysisResultsRequest$,
  ListNetworkMigrationAnalysisResultsResponse$,
  ListNetworkMigrationCodeGenerations$,
  ListNetworkMigrationCodeGenerationsCommand,
  ListNetworkMigrationCodeGenerationSegments$,
  ListNetworkMigrationCodeGenerationSegmentsCommand,
  ListNetworkMigrationCodeGenerationSegmentsFilters$,
  ListNetworkMigrationCodeGenerationSegmentsRequest$,
  ListNetworkMigrationCodeGenerationSegmentsResponse$,
  ListNetworkMigrationCodeGenerationsFilters$,
  ListNetworkMigrationCodeGenerationsRequest$,
  ListNetworkMigrationCodeGenerationsResponse$,
  ListNetworkMigrationDefinitions$,
  ListNetworkMigrationDefinitionsCommand,
  ListNetworkMigrationDefinitionsRequest$,
  ListNetworkMigrationDefinitionsRequestFilters$,
  ListNetworkMigrationDefinitionsResponse$,
  ListNetworkMigrationDeployedStacks$,
  ListNetworkMigrationDeployedStacksCommand,
  ListNetworkMigrationDeployedStacksRequest$,
  ListNetworkMigrationDeployedStacksResponse$,
  ListNetworkMigrationDeployerJobFilters$,
  ListNetworkMigrationDeployerJobResponse$,
  ListNetworkMigrationDeployments$,
  ListNetworkMigrationDeploymentsCommand,
  ListNetworkMigrationDeploymentsRequest$,
  ListNetworkMigrationExecutionRequestFilters$,
  ListNetworkMigrationExecutions$,
  ListNetworkMigrationExecutionsCommand,
  ListNetworkMigrationExecutionsRequest$,
  ListNetworkMigrationExecutionsResponse$,
  ListNetworkMigrationInsights$,
  ListNetworkMigrationInsightsCommand,
  ListNetworkMigrationInsightsFilters$,
  ListNetworkMigrationInsightsRequest$,
  ListNetworkMigrationInsightsResponse$,
  ListNetworkMigrationMapperSegmentConstructs$,
  ListNetworkMigrationMapperSegmentConstructsCommand,
  ListNetworkMigrationMapperSegmentConstructsFilters$,
  ListNetworkMigrationMapperSegmentConstructsRequest$,
  ListNetworkMigrationMapperSegmentConstructsResponse$,
  ListNetworkMigrationMapperSegments$,
  ListNetworkMigrationMapperSegmentsCommand,
  ListNetworkMigrationMapperSegmentsFilters$,
  ListNetworkMigrationMapperSegmentsRequest$,
  ListNetworkMigrationMapperSegmentsResponse$,
  ListNetworkMigrationMappings$,
  ListNetworkMigrationMappingsCommand,
  ListNetworkMigrationMappingsFilters$,
  ListNetworkMigrationMappingsRequest$,
  ListNetworkMigrationMappingsResponse$,
  ListNetworkMigrationMappingUpdates$,
  ListNetworkMigrationMappingUpdatesCommand,
  ListNetworkMigrationMappingUpdatesFilters$,
  ListNetworkMigrationMappingUpdatesRequest$,
  ListNetworkMigrationMappingUpdatesResponse$,
  ListRemoteSourceActionInvocationResults$,
  ListRemoteSourceActionInvocationResultsCommand,
  ListRemoteSourceActionInvocationResultsRequest$,
  ListRemoteSourceActionInvocationResultsResponse$,
  ListRemoteSourceActionInvocations$,
  ListRemoteSourceActionInvocationsCommand,
  ListRemoteSourceActionInvocationsRequest$,
  ListRemoteSourceActionInvocationsRequestFilters$,
  ListRemoteSourceActionInvocationsResponse$,
  ListRemoteSourceActionJobs$,
  ListRemoteSourceActionJobsCommand,
  ListRemoteSourceActionJobsRequest$,
  ListRemoteSourceActionJobsRequestFilters$,
  ListRemoteSourceActionJobsResponse$,
  ListRemoteSourceActions$,
  ListRemoteSourceActionsCommand,
  ListRemoteSourceActionsRequest$,
  ListRemoteSourceActionsRequestFilters$,
  ListRemoteSourceActionsResponse$,
  ListSourceServerActions$,
  ListSourceServerActionsCommand,
  ListSourceServerActionsRequest$,
  ListSourceServerActionsResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  ListTemplateActions$,
  ListTemplateActionsCommand,
  ListTemplateActionsRequest$,
  ListTemplateActionsResponse$,
  ListWaves$,
  ListWavesCommand,
  ListWavesRequest$,
  ListWavesRequestFilters$,
  ListWavesResponse$,
  ManagedAccount$,
  MarkAsArchived$,
  MarkAsArchivedCommand,
  MarkAsArchivedRequest$,
  MergeConstruct$,
  MergeOperation$,
  Mgn,
  MgnClient,
  MgnServiceException,
  NetworkInterface$,
  NetworkMigrationAnalysisJobDetails$,
  NetworkMigrationAnalysisResult$,
  NetworkMigrationAnalysisResultSource$,
  NetworkMigrationAnalysisResultStatus,
  NetworkMigrationAnalysisResultTarget$,
  NetworkMigrationCodeGenerationArtifact$,
  NetworkMigrationCodeGenerationArtifactSubType,
  NetworkMigrationCodeGenerationArtifactType,
  NetworkMigrationCodeGenerationJobDetails$,
  NetworkMigrationCodeGenerationSegment$,
  NetworkMigrationCodeGenerationSegmentType,
  NetworkMigrationDefinition$,
  NetworkMigrationDefinitionSummary$,
  NetworkMigrationDeployedStackDetails$,
  NetworkMigrationDeployedStackStatus,
  NetworkMigrationDeployerJobDetails$,
  NetworkMigrationExecution$,
  NetworkMigrationFailedResourceDetails$,
  NetworkMigrationFailedResourceStatus,
  NetworkMigrationInsight$,
  NetworkMigrationJobStatus,
  NetworkMigrationMapperSegment$,
  NetworkMigrationMapperSegmentConstruct$,
  NetworkMigrationMapperSegmentType,
  NetworkMigrationMappingJobDetails$,
  NetworkMigrationMappingUpdateJobDetails$,
  OperationConfigurationUnion$,
  OperationUnion$,
  OS$,
  OutpostSnapshotLocation,
  paginateDescribeJobLogItems,
  paginateDescribeJobs,
  paginateDescribeLaunchConfigurationTemplates,
  paginateDescribeReplicationConfigurationTemplates,
  paginateDescribeSourceServers,
  paginateDescribeVcenterClients,
  paginateListApplications,
  paginateListConnectors,
  paginateListExportErrors,
  paginateListExports,
  paginateListImportErrors,
  paginateListImportFileEnrichments,
  paginateListImports,
  paginateListManagedAccounts,
  paginateListNetworkMigrationAnalyses,
  paginateListNetworkMigrationAnalysisResults,
  paginateListNetworkMigrationCodeGenerations,
  paginateListNetworkMigrationCodeGenerationSegments,
  paginateListNetworkMigrationDefinitions,
  paginateListNetworkMigrationDeployedStacks,
  paginateListNetworkMigrationDeployments,
  paginateListNetworkMigrationExecutions,
  paginateListNetworkMigrationInsights,
  paginateListNetworkMigrationMapperSegmentConstructs,
  paginateListNetworkMigrationMapperSegments,
  paginateListNetworkMigrationMappings,
  paginateListNetworkMigrationMappingUpdates,
  paginateListRemoteSourceActionInvocationResults,
  paginateListRemoteSourceActionInvocations,
  paginateListRemoteSourceActionJobs,
  paginateListRemoteSourceActions,
  paginateListSourceServerActions,
  paginateListTemplateActions,
  paginateListWaves,
  ParticipatingServer$,
  PauseReplication$,
  PauseReplicationCommand,
  PauseReplicationRequest$,
  PostLaunchActionExecutionStatus,
  PostLaunchActions$,
  PostLaunchActionsDeploymentType,
  PostLaunchActionsStatus$,
  PutSourceServerAction$,
  PutSourceServerActionCommand,
  PutSourceServerActionRequest$,
  PutTemplateAction$,
  PutTemplateActionCommand,
  PutTemplateActionRequest$,
  RemoteSourceAction$,
  RemoteSourceActionInvocation$,
  RemoteSourceActionInvocationResult$,
  RemoteSourceActionInvocationStatus,
  RemoteSourceActionJob$,
  RemoteSourceActionJobStatus,
  RemoveSourceServerAction$,
  RemoveSourceServerActionCommand,
  RemoveSourceServerActionRequest$,
  RemoveSourceServerActionResponse$,
  RemoveTemplateAction$,
  RemoveTemplateActionCommand,
  RemoveTemplateActionRequest$,
  RemoveTemplateActionResponse$,
  ReplicationConfiguration$,
  ReplicationConfigurationDataPlaneRouting,
  ReplicationConfigurationDefaultLargeStagingDiskType,
  ReplicationConfigurationEbsEncryption,
  ReplicationConfigurationReplicatedDisk$,
  ReplicationConfigurationReplicatedDiskStagingDiskType,
  ReplicationConfigurationTemplate$,
  ReplicationType,
  ResourceConfiguration$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResumeReplication$,
  ResumeReplicationCommand,
  ResumeReplicationRequest$,
  RetryDataReplication$,
  RetryDataReplicationCommand,
  RetryDataReplicationRequest$,
  S3BucketSource$,
  S3Configuration$,
  SecurityGroupAssociations$,
  SecurityGroupConfiguration$,
  SecurityGroupMappingStrategy,
  SecurityGroupRuleConfiguration$,
  SegmentCreateOperation$,
  SegmentDeleteOperation$,
  SegmentOperation$,
  SegmentUpdateOperation$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SourceConfiguration$,
  SourceEnvironment,
  SourceProperties$,
  SourceS3Configuration$,
  SourceServer$,
  SourceServerActionDocument$,
  SourceServerActionsRequestFilters$,
  SourceServerConnectorAction$,
  SourceServerVolumeConfiguration$,
  SplitConstruct$,
  SplitOperation$,
  SsmDocument$,
  SsmDocumentType,
  SsmExternalParameter$,
  SsmParameterStoreParameter$,
  SsmParameterStoreParameterType,
  StartCutover$,
  StartCutoverCommand,
  StartCutoverRequest$,
  StartCutoverResponse$,
  StartExport$,
  StartExportCommand,
  StartExportRequest$,
  StartExportResponse$,
  StartImport$,
  StartImportCommand,
  StartImportFileEnrichment$,
  StartImportFileEnrichmentCommand,
  StartImportFileEnrichmentRequest$,
  StartImportFileEnrichmentResponse$,
  StartImportRequest$,
  StartImportResponse$,
  StartNetworkMigrationAnalysis$,
  StartNetworkMigrationAnalysisCommand,
  StartNetworkMigrationAnalysisRequest$,
  StartNetworkMigrationAnalysisResponse$,
  StartNetworkMigrationCodeGeneration$,
  StartNetworkMigrationCodeGenerationCommand,
  StartNetworkMigrationCodeGenerationRequest$,
  StartNetworkMigrationCodeGenerationResponse$,
  StartNetworkMigrationDeployerJobResponse$,
  StartNetworkMigrationDeployment$,
  StartNetworkMigrationDeploymentCommand,
  StartNetworkMigrationDeploymentRequest$,
  StartNetworkMigrationMapping$,
  StartNetworkMigrationMappingCommand,
  StartNetworkMigrationMappingRequest$,
  StartNetworkMigrationMappingResponse$,
  StartNetworkMigrationMappingUpdate$,
  StartNetworkMigrationMappingUpdateCommand,
  StartNetworkMigrationMappingUpdateConstruct$,
  StartNetworkMigrationMappingUpdateRequest$,
  StartNetworkMigrationMappingUpdateResponse$,
  StartNetworkMigrationMappingUpdateSegment$,
  StartRemoteSourceActionJob$,
  StartRemoteSourceActionJobCommand,
  StartRemoteSourceActionJobRequest$,
  StartRemoteSourceActionJobResponse$,
  StartReplication$,
  StartReplicationCommand,
  StartReplicationRequest$,
  StartTest$,
  StartTestCommand,
  StartTestRequest$,
  StartTestResponse$,
  StopReplication$,
  StopReplicationCommand,
  StopReplicationRequest$,
  StorageConfiguration$,
  StorageType,
  SubnetConfiguration$,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  TargetDeployment,
  TargetInstanceTypeRightSizingMethod,
  TargetNetwork$,
  TargetNetworkTopology,
  TargetNetworkUpdate$,
  TargetS3Configuration$,
  TargetS3ConfigurationUpdate$,
  TemplateActionDocument$,
  TemplateActionsRequestFilters$,
  TerminateTargetInstances$,
  TerminateTargetInstancesCommand,
  TerminateTargetInstancesRequest$,
  TerminateTargetInstancesResponse$,
  ThrottlingException,
  ThrottlingException$,
  UnarchiveApplication$,
  UnarchiveApplicationCommand,
  UnarchiveApplicationRequest$,
  UnarchiveWave$,
  UnarchiveWaveCommand,
  UnarchiveWaveRequest$,
  UninitializedAccountException,
  UninitializedAccountException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UpdateApplication$,
  UpdateApplicationCommand,
  UpdateApplicationRequest$,
  UpdateConnector$,
  UpdateConnectorCommand,
  UpdateConnectorRequest$,
  UpdateLaunchConfiguration$,
  UpdateLaunchConfigurationCommand,
  UpdateLaunchConfigurationDefaults$,
  UpdateLaunchConfigurationDefaultsCommand,
  UpdateLaunchConfigurationDefaultsRequest$,
  UpdateLaunchConfigurationDefaultsResponse$,
  UpdateLaunchConfigurationRequest$,
  UpdateLaunchConfigurationTemplate$,
  UpdateLaunchConfigurationTemplateCommand,
  UpdateLaunchConfigurationTemplateRequest$,
  UpdateNetworkMigrationDefinition$,
  UpdateNetworkMigrationDefinitionCommand,
  UpdateNetworkMigrationDefinitionRequest$,
  UpdateNetworkMigrationMapperSegment$,
  UpdateNetworkMigrationMapperSegmentCommand,
  UpdateNetworkMigrationMapperSegmentRequest$,
  UpdateOperation$,
  UpdateOperationV2$,
  UpdateRemoteSourceAction$,
  UpdateRemoteSourceActionCommand,
  UpdateRemoteSourceActionRequest$,
  UpdateRemoteSourceActionResponse$,
  UpdateReplicationConfiguration$,
  UpdateReplicationConfigurationCommand,
  UpdateReplicationConfigurationRequest$,
  UpdateReplicationConfigurationTemplate$,
  UpdateReplicationConfigurationTemplateCommand,
  UpdateReplicationConfigurationTemplateRequest$,
  UpdateSourceServer$,
  UpdateSourceServerCommand,
  UpdateSourceServerReplicationType$,
  UpdateSourceServerReplicationTypeCommand,
  UpdateSourceServerReplicationTypeRequest$,
  UpdateSourceServerRequest$,
  UpdateWave$,
  UpdateWaveCommand,
  UpdateWaveRequest$,
  ValidationException,
  ValidationException$,
  ValidationExceptionField$,
  ValidationExceptionReason,
  VcenterClient$,
  VolumeType,
  VpcProvisioningStrategy,
  Wave$,
  WaveAggregatedStatus$,
  WaveHealthStatus,
  WaveProgressStatus,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof MgnClient === "function");
assert(typeof Mgn === "function");
// commands
assert(typeof ArchiveApplicationCommand === "function");
assert(typeof ArchiveApplication$ === "object");
assert(typeof ArchiveWaveCommand === "function");
assert(typeof ArchiveWave$ === "object");
assert(typeof AssociateApplicationsCommand === "function");
assert(typeof AssociateApplications$ === "object");
assert(typeof AssociateSourceServersCommand === "function");
assert(typeof AssociateSourceServers$ === "object");
assert(typeof ChangeServerLifeCycleStateCommand === "function");
assert(typeof ChangeServerLifeCycleState$ === "object");
assert(typeof CreateApplicationCommand === "function");
assert(typeof CreateApplication$ === "object");
assert(typeof CreateConnectorCommand === "function");
assert(typeof CreateConnector$ === "object");
assert(typeof CreateLaunchConfigurationTemplateCommand === "function");
assert(typeof CreateLaunchConfigurationTemplate$ === "object");
assert(typeof CreateNetworkMigrationDefinitionCommand === "function");
assert(typeof CreateNetworkMigrationDefinition$ === "object");
assert(typeof CreateRemoteSourceActionCommand === "function");
assert(typeof CreateRemoteSourceAction$ === "object");
assert(typeof CreateReplicationConfigurationTemplateCommand === "function");
assert(typeof CreateReplicationConfigurationTemplate$ === "object");
assert(typeof CreateWaveCommand === "function");
assert(typeof CreateWave$ === "object");
assert(typeof DeleteApplicationCommand === "function");
assert(typeof DeleteApplication$ === "object");
assert(typeof DeleteConnectorCommand === "function");
assert(typeof DeleteConnector$ === "object");
assert(typeof DeleteJobCommand === "function");
assert(typeof DeleteJob$ === "object");
assert(typeof DeleteLaunchConfigurationTemplateCommand === "function");
assert(typeof DeleteLaunchConfigurationTemplate$ === "object");
assert(typeof DeleteNetworkMigrationDefinitionCommand === "function");
assert(typeof DeleteNetworkMigrationDefinition$ === "object");
assert(typeof DeleteRemoteSourceActionCommand === "function");
assert(typeof DeleteRemoteSourceAction$ === "object");
assert(typeof DeleteReplicationConfigurationTemplateCommand === "function");
assert(typeof DeleteReplicationConfigurationTemplate$ === "object");
assert(typeof DeleteSourceServerCommand === "function");
assert(typeof DeleteSourceServer$ === "object");
assert(typeof DeleteVcenterClientCommand === "function");
assert(typeof DeleteVcenterClient$ === "object");
assert(typeof DeleteWaveCommand === "function");
assert(typeof DeleteWave$ === "object");
assert(typeof DescribeJobLogItemsCommand === "function");
assert(typeof DescribeJobLogItems$ === "object");
assert(typeof DescribeJobsCommand === "function");
assert(typeof DescribeJobs$ === "object");
assert(typeof DescribeLaunchConfigurationTemplatesCommand === "function");
assert(typeof DescribeLaunchConfigurationTemplates$ === "object");
assert(typeof DescribeReplicationConfigurationTemplatesCommand === "function");
assert(typeof DescribeReplicationConfigurationTemplates$ === "object");
assert(typeof DescribeSourceServersCommand === "function");
assert(typeof DescribeSourceServers$ === "object");
assert(typeof DescribeVcenterClientsCommand === "function");
assert(typeof DescribeVcenterClients$ === "object");
assert(typeof DisassociateApplicationsCommand === "function");
assert(typeof DisassociateApplications$ === "object");
assert(typeof DisassociateSourceServersCommand === "function");
assert(typeof DisassociateSourceServers$ === "object");
assert(typeof DisconnectFromServiceCommand === "function");
assert(typeof DisconnectFromService$ === "object");
assert(typeof FinalizeCutoverCommand === "function");
assert(typeof FinalizeCutover$ === "object");
assert(typeof GetLaunchConfigurationCommand === "function");
assert(typeof GetLaunchConfiguration$ === "object");
assert(typeof GetLaunchConfigurationDefaultsCommand === "function");
assert(typeof GetLaunchConfigurationDefaults$ === "object");
assert(typeof GetNetworkMigrationDefinitionCommand === "function");
assert(typeof GetNetworkMigrationDefinition$ === "object");
assert(typeof GetNetworkMigrationMapperSegmentConstructCommand === "function");
assert(typeof GetNetworkMigrationMapperSegmentConstruct$ === "object");
assert(typeof GetReplicationConfigurationCommand === "function");
assert(typeof GetReplicationConfiguration$ === "object");
assert(typeof InitializeServiceCommand === "function");
assert(typeof InitializeService$ === "object");
assert(typeof ListApplicationsCommand === "function");
assert(typeof ListApplications$ === "object");
assert(typeof ListConnectorsCommand === "function");
assert(typeof ListConnectors$ === "object");
assert(typeof ListExportErrorsCommand === "function");
assert(typeof ListExportErrors$ === "object");
assert(typeof ListExportsCommand === "function");
assert(typeof ListExports$ === "object");
assert(typeof ListImportErrorsCommand === "function");
assert(typeof ListImportErrors$ === "object");
assert(typeof ListImportFileEnrichmentsCommand === "function");
assert(typeof ListImportFileEnrichments$ === "object");
assert(typeof ListImportsCommand === "function");
assert(typeof ListImports$ === "object");
assert(typeof ListManagedAccountsCommand === "function");
assert(typeof ListManagedAccounts$ === "object");
assert(typeof ListNetworkMigrationAnalysesCommand === "function");
assert(typeof ListNetworkMigrationAnalyses$ === "object");
assert(typeof ListNetworkMigrationAnalysisResultsCommand === "function");
assert(typeof ListNetworkMigrationAnalysisResults$ === "object");
assert(typeof ListNetworkMigrationCodeGenerationsCommand === "function");
assert(typeof ListNetworkMigrationCodeGenerations$ === "object");
assert(typeof ListNetworkMigrationCodeGenerationSegmentsCommand === "function");
assert(typeof ListNetworkMigrationCodeGenerationSegments$ === "object");
assert(typeof ListNetworkMigrationDefinitionsCommand === "function");
assert(typeof ListNetworkMigrationDefinitions$ === "object");
assert(typeof ListNetworkMigrationDeployedStacksCommand === "function");
assert(typeof ListNetworkMigrationDeployedStacks$ === "object");
assert(typeof ListNetworkMigrationDeploymentsCommand === "function");
assert(typeof ListNetworkMigrationDeployments$ === "object");
assert(typeof ListNetworkMigrationExecutionsCommand === "function");
assert(typeof ListNetworkMigrationExecutions$ === "object");
assert(typeof ListNetworkMigrationInsightsCommand === "function");
assert(typeof ListNetworkMigrationInsights$ === "object");
assert(typeof ListNetworkMigrationMapperSegmentConstructsCommand === "function");
assert(typeof ListNetworkMigrationMapperSegmentConstructs$ === "object");
assert(typeof ListNetworkMigrationMapperSegmentsCommand === "function");
assert(typeof ListNetworkMigrationMapperSegments$ === "object");
assert(typeof ListNetworkMigrationMappingsCommand === "function");
assert(typeof ListNetworkMigrationMappings$ === "object");
assert(typeof ListNetworkMigrationMappingUpdatesCommand === "function");
assert(typeof ListNetworkMigrationMappingUpdates$ === "object");
assert(typeof ListRemoteSourceActionInvocationResultsCommand === "function");
assert(typeof ListRemoteSourceActionInvocationResults$ === "object");
assert(typeof ListRemoteSourceActionInvocationsCommand === "function");
assert(typeof ListRemoteSourceActionInvocations$ === "object");
assert(typeof ListRemoteSourceActionJobsCommand === "function");
assert(typeof ListRemoteSourceActionJobs$ === "object");
assert(typeof ListRemoteSourceActionsCommand === "function");
assert(typeof ListRemoteSourceActions$ === "object");
assert(typeof ListSourceServerActionsCommand === "function");
assert(typeof ListSourceServerActions$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof ListTemplateActionsCommand === "function");
assert(typeof ListTemplateActions$ === "object");
assert(typeof ListWavesCommand === "function");
assert(typeof ListWaves$ === "object");
assert(typeof MarkAsArchivedCommand === "function");
assert(typeof MarkAsArchived$ === "object");
assert(typeof PauseReplicationCommand === "function");
assert(typeof PauseReplication$ === "object");
assert(typeof PutSourceServerActionCommand === "function");
assert(typeof PutSourceServerAction$ === "object");
assert(typeof PutTemplateActionCommand === "function");
assert(typeof PutTemplateAction$ === "object");
assert(typeof RemoveSourceServerActionCommand === "function");
assert(typeof RemoveSourceServerAction$ === "object");
assert(typeof RemoveTemplateActionCommand === "function");
assert(typeof RemoveTemplateAction$ === "object");
assert(typeof ResumeReplicationCommand === "function");
assert(typeof ResumeReplication$ === "object");
assert(typeof RetryDataReplicationCommand === "function");
assert(typeof RetryDataReplication$ === "object");
assert(typeof StartCutoverCommand === "function");
assert(typeof StartCutover$ === "object");
assert(typeof StartExportCommand === "function");
assert(typeof StartExport$ === "object");
assert(typeof StartImportCommand === "function");
assert(typeof StartImport$ === "object");
assert(typeof StartImportFileEnrichmentCommand === "function");
assert(typeof StartImportFileEnrichment$ === "object");
assert(typeof StartNetworkMigrationAnalysisCommand === "function");
assert(typeof StartNetworkMigrationAnalysis$ === "object");
assert(typeof StartNetworkMigrationCodeGenerationCommand === "function");
assert(typeof StartNetworkMigrationCodeGeneration$ === "object");
assert(typeof StartNetworkMigrationDeploymentCommand === "function");
assert(typeof StartNetworkMigrationDeployment$ === "object");
assert(typeof StartNetworkMigrationMappingCommand === "function");
assert(typeof StartNetworkMigrationMapping$ === "object");
assert(typeof StartNetworkMigrationMappingUpdateCommand === "function");
assert(typeof StartNetworkMigrationMappingUpdate$ === "object");
assert(typeof StartRemoteSourceActionJobCommand === "function");
assert(typeof StartRemoteSourceActionJob$ === "object");
assert(typeof StartReplicationCommand === "function");
assert(typeof StartReplication$ === "object");
assert(typeof StartTestCommand === "function");
assert(typeof StartTest$ === "object");
assert(typeof StopReplicationCommand === "function");
assert(typeof StopReplication$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof TerminateTargetInstancesCommand === "function");
assert(typeof TerminateTargetInstances$ === "object");
assert(typeof UnarchiveApplicationCommand === "function");
assert(typeof UnarchiveApplication$ === "object");
assert(typeof UnarchiveWaveCommand === "function");
assert(typeof UnarchiveWave$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateApplicationCommand === "function");
assert(typeof UpdateApplication$ === "object");
assert(typeof UpdateConnectorCommand === "function");
assert(typeof UpdateConnector$ === "object");
assert(typeof UpdateLaunchConfigurationCommand === "function");
assert(typeof UpdateLaunchConfiguration$ === "object");
assert(typeof UpdateLaunchConfigurationDefaultsCommand === "function");
assert(typeof UpdateLaunchConfigurationDefaults$ === "object");
assert(typeof UpdateLaunchConfigurationTemplateCommand === "function");
assert(typeof UpdateLaunchConfigurationTemplate$ === "object");
assert(typeof UpdateNetworkMigrationDefinitionCommand === "function");
assert(typeof UpdateNetworkMigrationDefinition$ === "object");
assert(typeof UpdateNetworkMigrationMapperSegmentCommand === "function");
assert(typeof UpdateNetworkMigrationMapperSegment$ === "object");
assert(typeof UpdateRemoteSourceActionCommand === "function");
assert(typeof UpdateRemoteSourceAction$ === "object");
assert(typeof UpdateReplicationConfigurationCommand === "function");
assert(typeof UpdateReplicationConfiguration$ === "object");
assert(typeof UpdateReplicationConfigurationTemplateCommand === "function");
assert(typeof UpdateReplicationConfigurationTemplate$ === "object");
assert(typeof UpdateSourceServerCommand === "function");
assert(typeof UpdateSourceServer$ === "object");
assert(typeof UpdateSourceServerReplicationTypeCommand === "function");
assert(typeof UpdateSourceServerReplicationType$ === "object");
assert(typeof UpdateWaveCommand === "function");
assert(typeof UpdateWave$ === "object");
// structural schemas
assert(typeof Application$ === "object");
assert(typeof ApplicationAggregatedStatus$ === "object");
assert(typeof ArchiveApplicationRequest$ === "object");
assert(typeof ArchiveWaveRequest$ === "object");
assert(typeof AssociateApplicationsRequest$ === "object");
assert(typeof AssociateApplicationsResponse$ === "object");
assert(typeof AssociateSourceServersRequest$ === "object");
assert(typeof AssociateSourceServersResponse$ === "object");
assert(typeof ChangeServerLifeCycleStateRequest$ === "object");
assert(typeof ChangeServerLifeCycleStateSourceServerLifecycle$ === "object");
assert(typeof Checksum$ === "object");
assert(typeof CidrMapping$ === "object");
assert(typeof CodeGenerationOutputFormatStatusDetails$ === "object");
assert(typeof Connector$ === "object");
assert(typeof ConnectorSsmCommandConfig$ === "object");
assert(typeof CPU$ === "object");
assert(typeof CreateApplicationRequest$ === "object");
assert(typeof CreateConnectorRequest$ === "object");
assert(typeof CreateLaunchConfigurationTemplateRequest$ === "object");
assert(typeof CreateNetworkMigrationDefinitionRequest$ === "object");
assert(typeof CreateOperation$ === "object");
assert(typeof CreateRemoteSourceActionRequest$ === "object");
assert(typeof CreateRemoteSourceActionResponse$ === "object");
assert(typeof CreateReplicationConfigurationTemplateRequest$ === "object");
assert(typeof CreateWaveRequest$ === "object");
assert(typeof DataReplicationError$ === "object");
assert(typeof DataReplicationInfo$ === "object");
assert(typeof DataReplicationInfoReplicatedDisk$ === "object");
assert(typeof DataReplicationInitiation$ === "object");
assert(typeof DataReplicationInitiationStep$ === "object");
assert(typeof DeleteApplicationRequest$ === "object");
assert(typeof DeleteApplicationResponse$ === "object");
assert(typeof DeleteConnectorRequest$ === "object");
assert(typeof DeleteJobRequest$ === "object");
assert(typeof DeleteJobResponse$ === "object");
assert(typeof DeleteLaunchConfigurationTemplateRequest$ === "object");
assert(typeof DeleteLaunchConfigurationTemplateResponse$ === "object");
assert(typeof DeleteNetworkMigrationDefinitionRequest$ === "object");
assert(typeof DeleteNetworkMigrationDefinitionResponse$ === "object");
assert(typeof DeleteOperation$ === "object");
assert(typeof DeleteRemoteSourceActionRequest$ === "object");
assert(typeof DeleteRemoteSourceActionResponse$ === "object");
assert(typeof DeleteReplicationConfigurationTemplateRequest$ === "object");
assert(typeof DeleteReplicationConfigurationTemplateResponse$ === "object");
assert(typeof DeleteSourceServerRequest$ === "object");
assert(typeof DeleteSourceServerResponse$ === "object");
assert(typeof DeleteVcenterClientRequest$ === "object");
assert(typeof DeleteWaveRequest$ === "object");
assert(typeof DeleteWaveResponse$ === "object");
assert(typeof DescribeJobLogItemsRequest$ === "object");
assert(typeof DescribeJobLogItemsResponse$ === "object");
assert(typeof DescribeJobsRequest$ === "object");
assert(typeof DescribeJobsRequestFilters$ === "object");
assert(typeof DescribeJobsResponse$ === "object");
assert(typeof DescribeLaunchConfigurationTemplatesRequest$ === "object");
assert(typeof DescribeLaunchConfigurationTemplatesResponse$ === "object");
assert(typeof DescribeReplicationConfigurationTemplatesRequest$ === "object");
assert(typeof DescribeReplicationConfigurationTemplatesResponse$ === "object");
assert(typeof DescribeSourceServersRequest$ === "object");
assert(typeof DescribeSourceServersRequestFilters$ === "object");
assert(typeof DescribeSourceServersResponse$ === "object");
assert(typeof DescribeVcenterClientsRequest$ === "object");
assert(typeof DescribeVcenterClientsResponse$ === "object");
assert(typeof DisassociateApplicationsRequest$ === "object");
assert(typeof DisassociateApplicationsResponse$ === "object");
assert(typeof DisassociateSourceServersRequest$ === "object");
assert(typeof DisassociateSourceServersResponse$ === "object");
assert(typeof DisconnectFromServiceRequest$ === "object");
assert(typeof Disk$ === "object");
assert(typeof EnrichmentSourceS3Configuration$ === "object");
assert(typeof EnrichmentTargetS3Configuration$ === "object");
assert(typeof ErrorDetails$ === "object");
assert(typeof ExportErrorData$ === "object");
assert(typeof ExportTask$ === "object");
assert(typeof ExportTaskError$ === "object");
assert(typeof ExportTaskSummary$ === "object");
assert(typeof FinalizeCutoverRequest$ === "object");
assert(typeof FsxOntapConfiguration$ === "object");
assert(typeof GetLaunchConfigurationDefaultsRequest$ === "object");
assert(typeof GetLaunchConfigurationDefaultsResponse$ === "object");
assert(typeof GetLaunchConfigurationRequest$ === "object");
assert(typeof GetNetworkMigrationDefinitionRequest$ === "object");
assert(typeof GetNetworkMigrationMapperSegmentConstructRequest$ === "object");
assert(typeof GetNetworkMigrationMapperSegmentConstructResponse$ === "object");
assert(typeof GetReplicationConfigurationRequest$ === "object");
assert(typeof IdentificationHints$ === "object");
assert(typeof ImportErrorData$ === "object");
assert(typeof ImportFileEnrichment$ === "object");
assert(typeof ImportTask$ === "object");
assert(typeof ImportTaskError$ === "object");
assert(typeof ImportTaskSummary$ === "object");
assert(typeof ImportTaskSummaryApplications$ === "object");
assert(typeof ImportTaskSummaryServers$ === "object");
assert(typeof ImportTaskSummaryWaves$ === "object");
assert(typeof InitializeServiceRequest$ === "object");
assert(typeof InitializeServiceResponse$ === "object");
assert(typeof InsightMessage$ === "object");
assert(typeof Job$ === "object");
assert(typeof JobLog$ === "object");
assert(typeof JobLogEventData$ === "object");
assert(typeof JobPostLaunchActionsLaunchStatus$ === "object");
assert(typeof LastKnownCheck$ === "object");
assert(typeof LaunchConfiguration$ === "object");
assert(typeof LaunchConfigurationTemplate$ === "object");
assert(typeof LaunchedInstance$ === "object");
assert(typeof LaunchTemplateDiskConf$ === "object");
assert(typeof Licensing$ === "object");
assert(typeof LifeCycle$ === "object");
assert(typeof LifeCycleLastCutover$ === "object");
assert(typeof LifeCycleLastCutoverFinalized$ === "object");
assert(typeof LifeCycleLastCutoverInitiated$ === "object");
assert(typeof LifeCycleLastCutoverReverted$ === "object");
assert(typeof LifeCycleLastTest$ === "object");
assert(typeof LifeCycleLastTestFinalized$ === "object");
assert(typeof LifeCycleLastTestInitiated$ === "object");
assert(typeof LifeCycleLastTestReverted$ === "object");
assert(typeof ListApplicationsRequest$ === "object");
assert(typeof ListApplicationsRequestFilters$ === "object");
assert(typeof ListApplicationsResponse$ === "object");
assert(typeof ListConnectorsRequest$ === "object");
assert(typeof ListConnectorsRequestFilters$ === "object");
assert(typeof ListConnectorsResponse$ === "object");
assert(typeof ListExportErrorsRequest$ === "object");
assert(typeof ListExportErrorsResponse$ === "object");
assert(typeof ListExportsRequest$ === "object");
assert(typeof ListExportsRequestFilters$ === "object");
assert(typeof ListExportsResponse$ === "object");
assert(typeof ListImportErrorsRequest$ === "object");
assert(typeof ListImportErrorsResponse$ === "object");
assert(typeof ListImportFileEnrichmentsFilters$ === "object");
assert(typeof ListImportFileEnrichmentsRequest$ === "object");
assert(typeof ListImportFileEnrichmentsResponse$ === "object");
assert(typeof ListImportsRequest$ === "object");
assert(typeof ListImportsRequestFilters$ === "object");
assert(typeof ListImportsResponse$ === "object");
assert(typeof ListManagedAccountsRequest$ === "object");
assert(typeof ListManagedAccountsResponse$ === "object");
assert(typeof ListNetworkMigrationAnalysesFilters$ === "object");
assert(typeof ListNetworkMigrationAnalysesRequest$ === "object");
assert(typeof ListNetworkMigrationAnalysesResponse$ === "object");
assert(typeof ListNetworkMigrationAnalysisResultsFilters$ === "object");
assert(typeof ListNetworkMigrationAnalysisResultsRequest$ === "object");
assert(typeof ListNetworkMigrationAnalysisResultsResponse$ === "object");
assert(typeof ListNetworkMigrationCodeGenerationSegmentsFilters$ === "object");
assert(typeof ListNetworkMigrationCodeGenerationSegmentsRequest$ === "object");
assert(typeof ListNetworkMigrationCodeGenerationSegmentsResponse$ === "object");
assert(typeof ListNetworkMigrationCodeGenerationsFilters$ === "object");
assert(typeof ListNetworkMigrationCodeGenerationsRequest$ === "object");
assert(typeof ListNetworkMigrationCodeGenerationsResponse$ === "object");
assert(typeof ListNetworkMigrationDefinitionsRequest$ === "object");
assert(typeof ListNetworkMigrationDefinitionsRequestFilters$ === "object");
assert(typeof ListNetworkMigrationDefinitionsResponse$ === "object");
assert(typeof ListNetworkMigrationDeployedStacksRequest$ === "object");
assert(typeof ListNetworkMigrationDeployedStacksResponse$ === "object");
assert(typeof ListNetworkMigrationDeployerJobFilters$ === "object");
assert(typeof ListNetworkMigrationDeployerJobResponse$ === "object");
assert(typeof ListNetworkMigrationDeploymentsRequest$ === "object");
assert(typeof ListNetworkMigrationExecutionRequestFilters$ === "object");
assert(typeof ListNetworkMigrationExecutionsRequest$ === "object");
assert(typeof ListNetworkMigrationExecutionsResponse$ === "object");
assert(typeof ListNetworkMigrationInsightsFilters$ === "object");
assert(typeof ListNetworkMigrationInsightsRequest$ === "object");
assert(typeof ListNetworkMigrationInsightsResponse$ === "object");
assert(typeof ListNetworkMigrationMapperSegmentConstructsFilters$ === "object");
assert(typeof ListNetworkMigrationMapperSegmentConstructsRequest$ === "object");
assert(typeof ListNetworkMigrationMapperSegmentConstructsResponse$ === "object");
assert(typeof ListNetworkMigrationMapperSegmentsFilters$ === "object");
assert(typeof ListNetworkMigrationMapperSegmentsRequest$ === "object");
assert(typeof ListNetworkMigrationMapperSegmentsResponse$ === "object");
assert(typeof ListNetworkMigrationMappingsFilters$ === "object");
assert(typeof ListNetworkMigrationMappingsRequest$ === "object");
assert(typeof ListNetworkMigrationMappingsResponse$ === "object");
assert(typeof ListNetworkMigrationMappingUpdatesFilters$ === "object");
assert(typeof ListNetworkMigrationMappingUpdatesRequest$ === "object");
assert(typeof ListNetworkMigrationMappingUpdatesResponse$ === "object");
assert(typeof ListRemoteSourceActionInvocationResultsRequest$ === "object");
assert(typeof ListRemoteSourceActionInvocationResultsResponse$ === "object");
assert(typeof ListRemoteSourceActionInvocationsRequest$ === "object");
assert(typeof ListRemoteSourceActionInvocationsRequestFilters$ === "object");
assert(typeof ListRemoteSourceActionInvocationsResponse$ === "object");
assert(typeof ListRemoteSourceActionJobsRequest$ === "object");
assert(typeof ListRemoteSourceActionJobsRequestFilters$ === "object");
assert(typeof ListRemoteSourceActionJobsResponse$ === "object");
assert(typeof ListRemoteSourceActionsRequest$ === "object");
assert(typeof ListRemoteSourceActionsRequestFilters$ === "object");
assert(typeof ListRemoteSourceActionsResponse$ === "object");
assert(typeof ListSourceServerActionsRequest$ === "object");
assert(typeof ListSourceServerActionsResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof ListTemplateActionsRequest$ === "object");
assert(typeof ListTemplateActionsResponse$ === "object");
assert(typeof ListWavesRequest$ === "object");
assert(typeof ListWavesRequestFilters$ === "object");
assert(typeof ListWavesResponse$ === "object");
assert(typeof ManagedAccount$ === "object");
assert(typeof MarkAsArchivedRequest$ === "object");
assert(typeof MergeConstruct$ === "object");
assert(typeof MergeOperation$ === "object");
assert(typeof NetworkInterface$ === "object");
assert(typeof NetworkMigrationAnalysisJobDetails$ === "object");
assert(typeof NetworkMigrationAnalysisResult$ === "object");
assert(typeof NetworkMigrationAnalysisResultSource$ === "object");
assert(typeof NetworkMigrationAnalysisResultTarget$ === "object");
assert(typeof NetworkMigrationCodeGenerationArtifact$ === "object");
assert(typeof NetworkMigrationCodeGenerationJobDetails$ === "object");
assert(typeof NetworkMigrationCodeGenerationSegment$ === "object");
assert(typeof NetworkMigrationDefinition$ === "object");
assert(typeof NetworkMigrationDefinitionSummary$ === "object");
assert(typeof NetworkMigrationDeployedStackDetails$ === "object");
assert(typeof NetworkMigrationDeployerJobDetails$ === "object");
assert(typeof NetworkMigrationExecution$ === "object");
assert(typeof NetworkMigrationFailedResourceDetails$ === "object");
assert(typeof NetworkMigrationInsight$ === "object");
assert(typeof NetworkMigrationMapperSegment$ === "object");
assert(typeof NetworkMigrationMapperSegmentConstruct$ === "object");
assert(typeof NetworkMigrationMappingJobDetails$ === "object");
assert(typeof NetworkMigrationMappingUpdateJobDetails$ === "object");
assert(typeof OperationConfigurationUnion$ === "object");
assert(typeof OperationUnion$ === "object");
assert(typeof OS$ === "object");
assert(typeof ParticipatingServer$ === "object");
assert(typeof PauseReplicationRequest$ === "object");
assert(typeof PostLaunchActions$ === "object");
assert(typeof PostLaunchActionsStatus$ === "object");
assert(typeof PutSourceServerActionRequest$ === "object");
assert(typeof PutTemplateActionRequest$ === "object");
assert(typeof RemoteSourceAction$ === "object");
assert(typeof RemoteSourceActionInvocation$ === "object");
assert(typeof RemoteSourceActionInvocationResult$ === "object");
assert(typeof RemoteSourceActionJob$ === "object");
assert(typeof RemoveSourceServerActionRequest$ === "object");
assert(typeof RemoveSourceServerActionResponse$ === "object");
assert(typeof RemoveTemplateActionRequest$ === "object");
assert(typeof RemoveTemplateActionResponse$ === "object");
assert(typeof ReplicationConfiguration$ === "object");
assert(typeof ReplicationConfigurationReplicatedDisk$ === "object");
assert(typeof ReplicationConfigurationTemplate$ === "object");
assert(typeof ResourceConfiguration$ === "object");
assert(typeof ResumeReplicationRequest$ === "object");
assert(typeof RetryDataReplicationRequest$ === "object");
assert(typeof S3BucketSource$ === "object");
assert(typeof S3Configuration$ === "object");
assert(typeof SecurityGroupAssociations$ === "object");
assert(typeof SecurityGroupConfiguration$ === "object");
assert(typeof SecurityGroupRuleConfiguration$ === "object");
assert(typeof SegmentCreateOperation$ === "object");
assert(typeof SegmentDeleteOperation$ === "object");
assert(typeof SegmentOperation$ === "object");
assert(typeof SegmentUpdateOperation$ === "object");
assert(typeof SourceConfiguration$ === "object");
assert(typeof SourceProperties$ === "object");
assert(typeof SourceS3Configuration$ === "object");
assert(typeof SourceServer$ === "object");
assert(typeof SourceServerActionDocument$ === "object");
assert(typeof SourceServerActionsRequestFilters$ === "object");
assert(typeof SourceServerConnectorAction$ === "object");
assert(typeof SourceServerVolumeConfiguration$ === "object");
assert(typeof SplitConstruct$ === "object");
assert(typeof SplitOperation$ === "object");
assert(typeof SsmDocument$ === "object");
assert(typeof SsmExternalParameter$ === "object");
assert(typeof SsmParameterStoreParameter$ === "object");
assert(typeof StartCutoverRequest$ === "object");
assert(typeof StartCutoverResponse$ === "object");
assert(typeof StartExportRequest$ === "object");
assert(typeof StartExportResponse$ === "object");
assert(typeof StartImportFileEnrichmentRequest$ === "object");
assert(typeof StartImportFileEnrichmentResponse$ === "object");
assert(typeof StartImportRequest$ === "object");
assert(typeof StartImportResponse$ === "object");
assert(typeof StartNetworkMigrationAnalysisRequest$ === "object");
assert(typeof StartNetworkMigrationAnalysisResponse$ === "object");
assert(typeof StartNetworkMigrationCodeGenerationRequest$ === "object");
assert(typeof StartNetworkMigrationCodeGenerationResponse$ === "object");
assert(typeof StartNetworkMigrationDeployerJobResponse$ === "object");
assert(typeof StartNetworkMigrationDeploymentRequest$ === "object");
assert(typeof StartNetworkMigrationMappingRequest$ === "object");
assert(typeof StartNetworkMigrationMappingResponse$ === "object");
assert(typeof StartNetworkMigrationMappingUpdateConstruct$ === "object");
assert(typeof StartNetworkMigrationMappingUpdateRequest$ === "object");
assert(typeof StartNetworkMigrationMappingUpdateResponse$ === "object");
assert(typeof StartNetworkMigrationMappingUpdateSegment$ === "object");
assert(typeof StartRemoteSourceActionJobRequest$ === "object");
assert(typeof StartRemoteSourceActionJobResponse$ === "object");
assert(typeof StartReplicationRequest$ === "object");
assert(typeof StartTestRequest$ === "object");
assert(typeof StartTestResponse$ === "object");
assert(typeof StopReplicationRequest$ === "object");
assert(typeof StorageConfiguration$ === "object");
assert(typeof SubnetConfiguration$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof TargetNetwork$ === "object");
assert(typeof TargetNetworkUpdate$ === "object");
assert(typeof TargetS3Configuration$ === "object");
assert(typeof TargetS3ConfigurationUpdate$ === "object");
assert(typeof TemplateActionDocument$ === "object");
assert(typeof TemplateActionsRequestFilters$ === "object");
assert(typeof TerminateTargetInstancesRequest$ === "object");
assert(typeof TerminateTargetInstancesResponse$ === "object");
assert(typeof UnarchiveApplicationRequest$ === "object");
assert(typeof UnarchiveWaveRequest$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UpdateApplicationRequest$ === "object");
assert(typeof UpdateConnectorRequest$ === "object");
assert(typeof UpdateLaunchConfigurationDefaultsRequest$ === "object");
assert(typeof UpdateLaunchConfigurationDefaultsResponse$ === "object");
assert(typeof UpdateLaunchConfigurationRequest$ === "object");
assert(typeof UpdateLaunchConfigurationTemplateRequest$ === "object");
assert(typeof UpdateNetworkMigrationDefinitionRequest$ === "object");
assert(typeof UpdateNetworkMigrationMapperSegmentRequest$ === "object");
assert(typeof UpdateOperation$ === "object");
assert(typeof UpdateOperationV2$ === "object");
assert(typeof UpdateRemoteSourceActionRequest$ === "object");
assert(typeof UpdateRemoteSourceActionResponse$ === "object");
assert(typeof UpdateReplicationConfigurationRequest$ === "object");
assert(typeof UpdateReplicationConfigurationTemplateRequest$ === "object");
assert(typeof UpdateSourceServerReplicationTypeRequest$ === "object");
assert(typeof UpdateSourceServerRequest$ === "object");
assert(typeof UpdateWaveRequest$ === "object");
assert(typeof ValidationExceptionField$ === "object");
assert(typeof VcenterClient$ === "object");
assert(typeof Wave$ === "object");
assert(typeof WaveAggregatedStatus$ === "object");
// enums
assert(typeof ActionCategory === "object");
assert(typeof AnalyzerType === "object");
assert(typeof ApplicationHealthStatus === "object");
assert(typeof ApplicationProgressStatus === "object");
assert(typeof BootMode === "object");
assert(typeof ChangeServerLifeCycleStateSourceServerLifecycleState === "object");
assert(typeof CodeGenerationOutputFormatStatus === "object");
assert(typeof CodeGenerationOutputFormatType === "object");
assert(typeof DataReplicationErrorString === "object");
assert(typeof DataReplicationInitiationStepName === "object");
assert(typeof DataReplicationInitiationStepStatus === "object");
assert(typeof DataReplicationState === "object");
assert(typeof DefinitionType === "object");
assert(typeof DeleteOnTermination === "object");
assert(typeof EncryptionAlgorithm === "object");
assert(typeof ExecutionStage === "object");
assert(typeof ExecutionStageActivity === "object");
assert(typeof ExecutionStatus === "object");
assert(typeof ExportStatus === "object");
assert(typeof FirstBoot === "object");
assert(typeof ImportErrorType === "object");
assert(typeof ImportFileEnrichmentStatus === "object");
assert(typeof ImportStatus === "object");
assert(typeof InitiatedBy === "object");
assert(typeof InsightLevel === "object");
assert(typeof InsightProducerName === "object");
assert(typeof InsightProducerType === "object");
assert(typeof InsightType === "object");
assert(typeof InternetProtocol === "object");
assert(typeof IpAssignmentStrategy === "object");
assert(typeof JobLogEvent === "object");
assert(typeof JobStatus === "object");
assert(typeof JobType === "object");
assert(typeof LastKnownCheckStatus === "object");
assert(typeof LastKnownCheckType === "object");
assert(typeof LaunchDisposition === "object");
assert(typeof LaunchStatus === "object");
assert(typeof LifeCycleState === "object");
assert(typeof NetworkMigrationAnalysisResultStatus === "object");
assert(typeof NetworkMigrationCodeGenerationArtifactSubType === "object");
assert(typeof NetworkMigrationCodeGenerationArtifactType === "object");
assert(typeof NetworkMigrationCodeGenerationSegmentType === "object");
assert(typeof NetworkMigrationDeployedStackStatus === "object");
assert(typeof NetworkMigrationFailedResourceStatus === "object");
assert(typeof NetworkMigrationJobStatus === "object");
assert(typeof NetworkMigrationMapperSegmentType === "object");
assert(typeof OutpostSnapshotLocation === "object");
assert(typeof PostLaunchActionExecutionStatus === "object");
assert(typeof PostLaunchActionsDeploymentType === "object");
assert(typeof RemoteSourceActionInvocationStatus === "object");
assert(typeof RemoteSourceActionJobStatus === "object");
assert(typeof ReplicationConfigurationDataPlaneRouting === "object");
assert(typeof ReplicationConfigurationDefaultLargeStagingDiskType === "object");
assert(typeof ReplicationConfigurationEbsEncryption === "object");
assert(typeof ReplicationConfigurationReplicatedDiskStagingDiskType === "object");
assert(typeof ReplicationType === "object");
assert(typeof SecurityGroupMappingStrategy === "object");
assert(typeof SourceEnvironment === "object");
assert(typeof SsmDocumentType === "object");
assert(typeof SsmParameterStoreParameterType === "object");
assert(typeof StorageType === "object");
assert(typeof TargetDeployment === "object");
assert(typeof TargetInstanceTypeRightSizingMethod === "object");
assert(typeof TargetNetworkTopology === "object");
assert(typeof ValidationExceptionReason === "object");
assert(typeof VolumeType === "object");
assert(typeof VpcProvisioningStrategy === "object");
assert(typeof WaveHealthStatus === "object");
assert(typeof WaveProgressStatus === "object");
// errors
assert(AccessDeniedException.prototype instanceof MgnServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof MgnServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof MgnServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof MgnServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof MgnServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof MgnServiceException);
assert(typeof ThrottlingException$ === "object");
assert(UninitializedAccountException.prototype instanceof MgnServiceException);
assert(typeof UninitializedAccountException$ === "object");
assert(ValidationException.prototype instanceof MgnServiceException);
assert(typeof ValidationException$ === "object");
assert(MgnServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateDescribeJobLogItems === "function");
assert(typeof paginateDescribeJobs === "function");
assert(typeof paginateDescribeLaunchConfigurationTemplates === "function");
assert(typeof paginateDescribeReplicationConfigurationTemplates === "function");
assert(typeof paginateDescribeSourceServers === "function");
assert(typeof paginateDescribeVcenterClients === "function");
assert(typeof paginateListApplications === "function");
assert(typeof paginateListConnectors === "function");
assert(typeof paginateListExportErrors === "function");
assert(typeof paginateListExports === "function");
assert(typeof paginateListImportErrors === "function");
assert(typeof paginateListImportFileEnrichments === "function");
assert(typeof paginateListImports === "function");
assert(typeof paginateListManagedAccounts === "function");
assert(typeof paginateListNetworkMigrationAnalyses === "function");
assert(typeof paginateListNetworkMigrationAnalysisResults === "function");
assert(typeof paginateListNetworkMigrationCodeGenerationSegments === "function");
assert(typeof paginateListNetworkMigrationCodeGenerations === "function");
assert(typeof paginateListNetworkMigrationDefinitions === "function");
assert(typeof paginateListNetworkMigrationDeployedStacks === "function");
assert(typeof paginateListNetworkMigrationDeployments === "function");
assert(typeof paginateListNetworkMigrationExecutions === "function");
assert(typeof paginateListNetworkMigrationInsights === "function");
assert(typeof paginateListNetworkMigrationMapperSegmentConstructs === "function");
assert(typeof paginateListNetworkMigrationMapperSegments === "function");
assert(typeof paginateListNetworkMigrationMappingUpdates === "function");
assert(typeof paginateListNetworkMigrationMappings === "function");
assert(typeof paginateListRemoteSourceActionInvocationResults === "function");
assert(typeof paginateListRemoteSourceActionInvocations === "function");
assert(typeof paginateListRemoteSourceActionJobs === "function");
assert(typeof paginateListRemoteSourceActions === "function");
assert(typeof paginateListSourceServerActions === "function");
assert(typeof paginateListTemplateActions === "function");
assert(typeof paginateListWaves === "function");
console.log(`Mgn index test passed.`);
