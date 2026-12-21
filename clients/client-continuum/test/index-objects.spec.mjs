import {
  AccessDeniedException,
  AccessDeniedException$,
  AffectedPackage$,
  ArtifactHttpMethod,
  AssociateCollector$,
  AssociateCollectorCommand,
  AssociateCollectorInput$,
  AssociateCollectorOutput$,
  AssociatedCollector$,
  AssociatedEnvironment$,
  BatchDeletePentests$,
  BatchDeletePentestsCommand,
  BatchDeletePentestsInput$,
  BatchDeletePentestsOutput$,
  BatchGetPentestFindings$,
  BatchGetPentestFindingsCommand,
  BatchGetPentestFindingsInput$,
  BatchGetPentestFindingsOutput$,
  BatchGetPentestJobs$,
  BatchGetPentestJobsCommand,
  BatchGetPentestJobsInput$,
  BatchGetPentestJobsOutput$,
  BatchGetPentestJobTasks$,
  BatchGetPentestJobTasksCommand,
  BatchGetPentestJobTasksInput$,
  BatchGetPentestJobTasksOutput$,
  BatchGetPentests$,
  BatchGetPentestsCommand,
  BatchGetPentestsInput$,
  BatchGetPentestsOutput$,
  BatchGetPentestThreatModelRuns$,
  BatchGetPentestThreatModelRunsCommand,
  BatchGetPentestThreatModelRunsInput$,
  BatchGetPentestThreatModelRunsOutput$,
  BatchGetPentestThreats$,
  BatchGetPentestThreatsCommand,
  BatchGetPentestThreatsInput$,
  BatchGetPentestThreatsOutput$,
  BatchGetTargetDomains$,
  BatchGetTargetDomainsCommand,
  BatchGetTargetDomainsInput$,
  BatchGetTargetDomainsOutput$,
  CodeConfigurationDetails$,
  CodeScanData$,
  CodeScanSummary$,
  CodeSourceRepository$,
  CodeSourceRepositoryProvider,
  CollectorDetails$,
  CollectorStatus,
  CollectorSummary$,
  CollectorType,
  Condition$,
  ConditionValue$,
  ConflictException,
  ConflictException$,
  Continuum,
  ContinuumClient,
  ContinuumServiceException,
  CreateCodeConfiguration$,
  CreateCodeFinding$,
  CreateCodeFindingCommand,
  CreateCodeFindingInput$,
  CreateCodeFindingOutput$,
  CreateCodeScan$,
  CreateCodeScanCommand,
  CreateCodeScanInput$,
  CreateCodeScanOutput$,
  CreateCollector$,
  CreateCollectorCommand,
  CreateCollectorInput$,
  CreateCollectorOutput$,
  CreateEnvironment$,
  CreateEnvironmentCommand,
  CreateEnvironmentConfiguration$,
  CreateEnvironmentInput$,
  CreateEnvironmentOutput$,
  CreateIntegration$,
  CreateIntegrationCommand,
  CreateIntegrationInput$,
  CreateIntegrationOutput$,
  CreatePackageDecision$,
  CreatePackageDecisionCommand,
  CreatePackageDecisionRequest$,
  CreatePackageDecisionResponse$,
  CreatePentest$,
  CreatePentestCommand,
  CreatePentestInput$,
  CreatePentestOutput$,
  CreateSupplyChainPolicy$,
  CreateSupplyChainPolicyCommand,
  CreateSupplyChainPolicyException$,
  CreateSupplyChainPolicyExceptionCommand,
  CreateSupplyChainPolicyExceptionRequest$,
  CreateSupplyChainPolicyExceptionResponse$,
  CreateSupplyChainPolicyRequest$,
  CreateSupplyChainPolicyResponse$,
  CreateTargetDomain$,
  CreateTargetDomainCommand,
  CreateTargetDomainInput$,
  CreateTargetDomainOutput$,
  DecisionEvidence$,
  DecisionReason,
  DeleteCollector$,
  DeleteCollectorCommand,
  DeleteCollectorInput$,
  DeleteEnvironment$,
  DeleteEnvironmentCommand,
  DeleteEnvironmentInput$,
  DeleteIntegration$,
  DeleteIntegrationCommand,
  DeleteIntegrationInput$,
  DeletePentestFailure$,
  DeleteSupplyChainPolicy$,
  DeleteSupplyChainPolicyCommand,
  DeleteSupplyChainPolicyException$,
  DeleteSupplyChainPolicyExceptionCommand,
  DeleteSupplyChainPolicyExceptionRequest$,
  DeleteSupplyChainPolicyRequest$,
  DeleteTargetDomain$,
  DeleteTargetDomainCommand,
  DeleteTargetDomainInput$,
  DeleteTargetDomainOutput$,
  DeliveredChangeRequest$,
  DeliveredChangeRequestState,
  DeliveryReason,
  DeliveryStatus,
  DenyWhen$,
  DestinationTarget$,
  DisassociateCollector$,
  DisassociateCollectorCommand,
  DisassociateCollectorInput$,
  DomainVerificationMethod,
  EnforcementMode,
  EnvironmentConfiguration$,
  EnvironmentConfigurationDetails$,
  EnvironmentListEntry$,
  EnvironmentNetworkConfiguration$,
  EnvironmentRepositorySource$,
  EnvironmentS3IntegrationSource$,
  EnvironmentSourceConfiguration$,
  EnvironmentStatus,
  ExceptionStatus,
  ExploitabilityVerdict,
  ExploitEffect,
  FindingBlockingReason,
  FindingComplianceCheck$,
  FindingDiscardReason,
  FindingEvidence$,
  FindingLocation$,
  FindingOcsfClass,
  FindingPosture$,
  FindingResource$,
  FindingSeverityAdjustment,
  FindingSeverityId,
  FindingStatus,
  FindingSummary$,
  FindingType,
  FindingValidation$,
  FindingVerdict,
  FindingVulnerability$,
  FlowVerdict$,
  FlowVerdictValue,
  FocusMode,
  GetCodeFinding$,
  GetCodeFindingCommand,
  GetCodeFindingInput$,
  GetCodeFindingOutput$,
  GetCodeIssue$,
  GetCodeIssueArtifact$,
  GetCodeIssueArtifactCommand,
  GetCodeIssueArtifactInput$,
  GetCodeIssueArtifactOutput$,
  GetCodeIssueCommand,
  GetCodeIssueInput$,
  GetCodeIssueOutput$,
  GetCodeScan$,
  GetCodeScanCommand,
  GetCodeScanInput$,
  GetCodeScanOutput$,
  GetCollector$,
  GetCollectorCommand,
  GetCollectorDataAccessAuthorization$,
  GetCollectorDataAccessAuthorizationCommand,
  GetCollectorDataAccessAuthorizationInput$,
  GetCollectorDataAccessAuthorizationOutput$,
  GetCollectorInput$,
  GetCollectorOutput$,
  GetEnvironment$,
  GetEnvironmentCommand,
  GetEnvironmentInput$,
  GetEnvironmentOutput$,
  GetIntegration$,
  GetIntegrationCommand,
  GetIntegrationInput$,
  GetIntegrationOutput$,
  GetPackageDecision$,
  GetPackageDecisionCommand,
  GetPackageDecisionRequest$,
  GetPackageDecisionResponse$,
  GetResourcePolicy$,
  GetResourcePolicyCommand,
  GetResourcePolicyInput$,
  GetResourcePolicyOutput$,
  GetSupplyChainManagedPolicy$,
  GetSupplyChainManagedPolicyCommand,
  GetSupplyChainManagedPolicyRequest$,
  GetSupplyChainManagedPolicyResponse$,
  GetSupplyChainPolicy$,
  GetSupplyChainPolicyCommand,
  GetSupplyChainPolicyException$,
  GetSupplyChainPolicyExceptionCommand,
  GetSupplyChainPolicyExceptionRequest$,
  GetSupplyChainPolicyExceptionResponse$,
  GetSupplyChainPolicyRequest$,
  GetSupplyChainPolicyResponse$,
  GetVulnerability$,
  GetVulnerabilityCommand,
  GetVulnerabilityRequest$,
  GetVulnerabilityResponse$,
  GitHubAuthorizationConfiguration$,
  GitHubConfiguration$,
  GitHubDetails$,
  GitHubTarget$,
  GitLabConfiguration$,
  GitLabDetails$,
  GitLabTarget$,
  GitLabTargetType,
  GitLabTokenRotation,
  InspectorSeverity,
  IntegrationAuthorizationProviderType,
  IntegrationSummary$,
  IntegrationType,
  InternalServerException,
  InternalServerException$,
  IssueArtifactBody$,
  IssueArtifactItem$,
  IssueArtifactProducerSummary$,
  IssueArtifactType,
  IssueBudget$,
  IssueEvidenceAvailability,
  IssuePatchDelivery$,
  IssuePatchDeliveryStatus,
  IssuePhase,
  IssueSeverity,
  IssueStatus,
  IssueStatusReason,
  IssueSummary$,
  KubernetesClusterRoleConfiguration$,
  KubernetesClusterRoleUpdate$,
  ListAssociatedCollectors$,
  ListAssociatedCollectorsCommand,
  ListAssociatedCollectorsInput$,
  ListAssociatedCollectorsOutput$,
  ListAssociatedEnvironments$,
  ListAssociatedEnvironmentsCommand,
  ListAssociatedEnvironmentsInput$,
  ListAssociatedEnvironmentsOutput$,
  ListCodeFindings$,
  ListCodeFindingsCommand,
  ListCodeFindingsInput$,
  ListCodeFindingsOutput$,
  ListCodeIssueArtifacts$,
  ListCodeIssueArtifactsCommand,
  ListCodeIssueArtifactsInput$,
  ListCodeIssueArtifactsOutput$,
  ListCodeIssues$,
  ListCodeIssuesCommand,
  ListCodeIssuesInput$,
  ListCodeIssuesOutput$,
  ListCodeScans$,
  ListCodeScansCommand,
  ListCodeScansInput$,
  ListCodeScansOutput$,
  ListCollectors$,
  ListCollectorsCommand,
  ListCollectorsInput$,
  ListCollectorsOutput$,
  ListDecisionEvidence$,
  ListDecisionEvidenceCommand,
  ListDecisionEvidenceRequest$,
  ListDecisionEvidenceResponse$,
  ListEnvironments$,
  ListEnvironmentsCommand,
  ListEnvironmentsInput$,
  ListEnvironmentsOutput$,
  ListIntegrations$,
  ListIntegrationsCommand,
  ListIntegrationsInput$,
  ListIntegrationsOutput$,
  ListPackageDecisions$,
  ListPackageDecisionsCommand,
  ListPackageDecisionsRequest$,
  ListPackageDecisionsResponse$,
  ListPentestActorMessages$,
  ListPentestActorMessagesCommand,
  ListPentestActorMessagesInput$,
  ListPentestActorMessagesOutput$,
  ListPentestDiscoveredEndpoints$,
  ListPentestDiscoveredEndpointsCommand,
  ListPentestDiscoveredEndpointsInput$,
  ListPentestDiscoveredEndpointsOutput$,
  ListPentestFindings$,
  ListPentestFindingsCommand,
  ListPentestFindingsInput$,
  ListPentestFindingsOutput$,
  ListPentestIntegratedResources$,
  ListPentestIntegratedResourcesCommand,
  ListPentestIntegratedResourcesInput$,
  ListPentestIntegratedResourcesOutput$,
  ListPentestJobs$,
  ListPentestJobsCommand,
  ListPentestJobsInput$,
  ListPentestJobsOutput$,
  ListPentestJobTasks$,
  ListPentestJobTasksCommand,
  ListPentestJobTasksInput$,
  ListPentestJobTasksOutput$,
  ListPentests$,
  ListPentestsCommand,
  ListPentestsInput$,
  ListPentestsOutput$,
  ListPentestThreatModelRuns$,
  ListPentestThreatModelRunsCommand,
  ListPentestThreatModelRunsInput$,
  ListPentestThreatModelRunsOutput$,
  ListPentestThreats$,
  ListPentestThreatsCommand,
  ListPentestThreatsInput$,
  ListPentestThreatsOutput$,
  ListSupplyChainPolicies$,
  ListSupplyChainPoliciesCommand,
  ListSupplyChainPoliciesRequest$,
  ListSupplyChainPoliciesResponse$,
  ListSupplyChainPolicyExceptions$,
  ListSupplyChainPolicyExceptionsCommand,
  ListSupplyChainPolicyExceptionsRequest$,
  ListSupplyChainPolicyExceptionsResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceInput$,
  ListTagsForResourceOutput$,
  ListTargetDomains$,
  ListTargetDomainsCommand,
  ListTargetDomainsInput$,
  ListTargetDomainsOutput$,
  ManagedPolicySummary$,
  MandatoryBaselineEvidence$,
  NotPursuedReason,
  OAuthCodeChallengeMethod,
  Operator,
  PackageAction,
  PackageDecisionSummary$,
  PackageIdentity$,
  paginateListAssociatedCollectors,
  paginateListAssociatedEnvironments,
  paginateListCodeFindings,
  paginateListCodeIssueArtifacts,
  paginateListCodeIssues,
  paginateListCodeScans,
  paginateListDecisionEvidence,
  paginateListEnvironments,
  paginateListIntegrations,
  paginateListPackageDecisions,
  paginateListPentestActorMessages,
  paginateListPentestDiscoveredEndpoints,
  paginateListPentestFindings,
  paginateListPentestIntegratedResources,
  paginateListPentestJobs,
  paginateListPentestJobTasks,
  paginateListPentests,
  paginateListPentestThreatModelRuns,
  paginateListPentestThreats,
  paginateListSupplyChainPolicies,
  paginateListSupplyChainPolicyExceptions,
  paginateListTargetDomains,
  PatchBody$,
  PatchCreationPolicy,
  PatchDelivery$,
  PatchFormat,
  Pentest$,
  PentestActor$,
  PentestActorMessage$,
  PentestAssets$,
  PentestAuthentication$,
  PentestAuthenticationProviderType,
  PentestAwsResources$,
  PentestCaCertificateSource$,
  PentestCategory$,
  PentestCleanUpStrategy,
  PentestClientCertificate$,
  PentestCloudWatchLog$,
  PentestCodeRemediationJobStatus,
  PentestCodeRemediationStrategy,
  PentestCodeRemediationTask$,
  PentestCodeRemediationTaskDetails$,
  PentestCodeRemediationTaskStatus,
  PentestConfidenceLevel,
  PentestConfigurationDetails$,
  PentestConfigurationInput$,
  PentestContextType,
  PentestCustomHeader$,
  PentestDiscoveredEndpoint$,
  PentestDocumentInfo$,
  PentestEndpoint$,
  PentestErrorCode,
  PentestErrorInformation$,
  PentestExecutionContext$,
  PentestFinding$,
  PentestFindingStatus,
  PentestFindingSummary$,
  PentestFindingValidationStatus,
  PentestGitHubRepositoryMetadata$,
  PentestGitHubRepositoryResource$,
  PentestGitHubResourceCapabilities$,
  PentestGitLabRepositoryMetadata$,
  PentestGitLabRepositoryResource$,
  PentestGitLabResourceCapabilities$,
  PentestIntegratedRepository$,
  PentestIntegratedResource$,
  PentestIntegratedResourceInputItem$,
  PentestIntegratedResourceMetadata$,
  PentestIntegratedResourceSummary$,
  PentestJob$,
  PentestJobStatus,
  PentestJobSummary$,
  PentestJobType,
  PentestLogLocation$,
  PentestLogType,
  PentestNetworkTrafficConfig$,
  PentestNetworkTrafficRule$,
  PentestNetworkTrafficRuleEffect,
  PentestNetworkTrafficRuleType,
  PentestProviderResourceCapabilities$,
  PentestRepositoryAccessType,
  PentestResourceType,
  PentestRiskLevel,
  PentestRiskType,
  PentestSkillType,
  PentestSourceCodeRepository$,
  PentestStep$,
  PentestStepName,
  PentestStepStatus,
  PentestSummary$,
  PentestTask$,
  PentestTaskExecutionStatus,
  PentestTaskSummary$,
  PentestThreat$,
  PentestThreatActor,
  PentestThreatAnchorShape$,
  PentestThreatEvidenceShape$,
  PentestThreatModelingStrategy,
  PentestThreatModelRun$,
  PentestThreatModelRunSummary$,
  PentestThreatSeverity,
  PentestThreatStatus,
  PentestThreatSummary$,
  PentestTrustedCaCertificate$,
  PentestVerificationScript$,
  PentestVerificationScriptEnvVar$,
  PentestVpc$,
  PentestVpcConfig$,
  PerFindingResult$,
  PolicyEnforcementMode,
  PolicyExceptionEvidence$,
  PolicyExceptionSummary$,
  PolicyListEntry$,
  PolicyRuleMatchEvidence$,
  PolicySummary$,
  PrevalidationSignal$,
  PrevalidationSignalsBody$,
  ProviderConfiguration$,
  ProviderDetails$,
  PutResourcePolicy$,
  PutResourcePolicyCommand,
  PutResourcePolicyInput$,
  PutResourcePolicyOutput$,
  ReasoningStep$,
  RemediationProposalBody$,
  RemoveKubernetesClusterRole$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  Rule$,
  S3Configuration$,
  S3Details$,
  S3Target$,
  ScanFailureStage,
  ScanOrigin,
  ScanStatus,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  Signal,
  SignalAccessLevel,
  SignalAccessPrecondition$,
  SignalAttackerGains,
  SignalAttackerGainsDimension$,
  SignalBand,
  SignalBasis,
  SignalBlastRadius,
  SignalBlastRadiusDimension$,
  SignalComputation$,
  SignalConfidenceReasoning$,
  SignalDimension,
  SignalExploitability$,
  SignalImpactDimensions$,
  SignalPrecondition$,
  SignalPreconditions$,
  SignalStrength,
  SignalTargetValue,
  SignalTargetValueDimension$,
  StartIntegrationAuthorization$,
  StartIntegrationAuthorizationCommand,
  StartIntegrationAuthorizationInput$,
  StartIntegrationAuthorizationOutput$,
  StartPentestCodeRemediation$,
  StartPentestCodeRemediationCommand,
  StartPentestCodeRemediationInput$,
  StartPentestCodeRemediationOutput$,
  StartPentestJob$,
  StartPentestJobCommand,
  StartPentestJobInput$,
  StartPentestJobOutput$,
  StartPentestThreatModelRun$,
  StartPentestThreatModelRunCommand,
  StartPentestThreatModelRunInput$,
  StartPentestThreatModelRunOutput$,
  StopPentestJob$,
  StopPentestJobCommand,
  StopPentestJobInput$,
  StopPentestJobOutput$,
  StopPentestThreatModelRun$,
  StopPentestThreatModelRunCommand,
  StopPentestThreatModelRunInput$,
  StopPentestThreatModelRunOutput$,
  StrideCategory,
  SupplyChainPolicy$,
  SupplyChainPolicyException$,
  SupplyChainPolicyType,
  TagResource$,
  TagResourceCommand,
  TagResourceInput$,
  TagResourceOutput$,
  TargetDomain$,
  TargetDomainDnsRecordType,
  TargetDomainDnsVerification$,
  TargetDomainHttpVerification$,
  TargetDomainStatus,
  TargetDomainSummary$,
  TargetDomainVerificationDetails$,
  ThrottlingException,
  ThrottlingException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceInput$,
  UntagResourceOutput$,
  UpdateCodeConfiguration$,
  UpdateCollector$,
  UpdateCollectorCommand,
  UpdateCollectorInput$,
  UpdateCollectorOutput$,
  UpdateEnvironment$,
  UpdateEnvironmentCommand,
  UpdateEnvironmentConfiguration$,
  UpdateEnvironmentInput$,
  UpdateEnvironmentOutput$,
  UpdateIntegration$,
  UpdateIntegrationCommand,
  UpdateIntegrationInput$,
  UpdateIntegrationOutput$,
  UpdatePentest$,
  UpdatePentestCommand,
  UpdatePentestFinding$,
  UpdatePentestFindingCommand,
  UpdatePentestFindingInput$,
  UpdatePentestFindingOutput$,
  UpdatePentestInput$,
  UpdatePentestIntegratedResources$,
  UpdatePentestIntegratedResourcesCommand,
  UpdatePentestIntegratedResourcesInput$,
  UpdatePentestIntegratedResourcesOutput$,
  UpdatePentestOutput$,
  UpdateProviderConfiguration$,
  UpdateS3Configuration$,
  UpdateSupplyChainPolicy$,
  UpdateSupplyChainPolicyCommand,
  UpdateSupplyChainPolicyException$,
  UpdateSupplyChainPolicyExceptionCommand,
  UpdateSupplyChainPolicyExceptionRequest$,
  UpdateSupplyChainPolicyExceptionResponse$,
  UpdateSupplyChainPolicyRequest$,
  UpdateSupplyChainPolicyResponse$,
  UpdateTargetDomain$,
  UpdateTargetDomainCommand,
  UpdateTargetDomainInput$,
  UpdateTargetDomainOutput$,
  ValidationConfidenceTier,
  ValidationEvidenceBody$,
  ValidationException,
  ValidationException$,
  ValidationExceptionField$,
  ValidationExecutedProof$,
  ValidationExploitArtifact$,
  ValidationProofCode$,
  ValidationProofMaterial$,
  ValidationProofOutput$,
  ValidationProofResultChange,
  ValidationProofResultMaterial$,
  ValidationProofSetting$,
  ValidationSourceAnalysis$,
  ValidationSourceReference$,
  ValidationTerminalStatus,
  VerifyTargetDomain$,
  VerifyTargetDomainCommand,
  VerifyTargetDomainInput$,
  VerifyTargetDomainOutput$,
  VulnerabilityAnalysisState,
  VulnerabilitySeverity,
  waitForCodeScanSucceeded,
  waitUntilCodeScanSucceeded,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof ContinuumClient === "function");
assert(typeof Continuum === "function");
// commands
assert(typeof AssociateCollectorCommand === "function");
assert(typeof AssociateCollector$ === "object");
assert(typeof BatchDeletePentestsCommand === "function");
assert(typeof BatchDeletePentests$ === "object");
assert(typeof BatchGetPentestFindingsCommand === "function");
assert(typeof BatchGetPentestFindings$ === "object");
assert(typeof BatchGetPentestJobsCommand === "function");
assert(typeof BatchGetPentestJobs$ === "object");
assert(typeof BatchGetPentestJobTasksCommand === "function");
assert(typeof BatchGetPentestJobTasks$ === "object");
assert(typeof BatchGetPentestsCommand === "function");
assert(typeof BatchGetPentests$ === "object");
assert(typeof BatchGetPentestThreatModelRunsCommand === "function");
assert(typeof BatchGetPentestThreatModelRuns$ === "object");
assert(typeof BatchGetPentestThreatsCommand === "function");
assert(typeof BatchGetPentestThreats$ === "object");
assert(typeof BatchGetTargetDomainsCommand === "function");
assert(typeof BatchGetTargetDomains$ === "object");
assert(typeof CreateCodeFindingCommand === "function");
assert(typeof CreateCodeFinding$ === "object");
assert(typeof CreateCodeScanCommand === "function");
assert(typeof CreateCodeScan$ === "object");
assert(typeof CreateCollectorCommand === "function");
assert(typeof CreateCollector$ === "object");
assert(typeof CreateEnvironmentCommand === "function");
assert(typeof CreateEnvironment$ === "object");
assert(typeof CreateIntegrationCommand === "function");
assert(typeof CreateIntegration$ === "object");
assert(typeof CreatePackageDecisionCommand === "function");
assert(typeof CreatePackageDecision$ === "object");
assert(typeof CreatePentestCommand === "function");
assert(typeof CreatePentest$ === "object");
assert(typeof CreateSupplyChainPolicyCommand === "function");
assert(typeof CreateSupplyChainPolicy$ === "object");
assert(typeof CreateSupplyChainPolicyExceptionCommand === "function");
assert(typeof CreateSupplyChainPolicyException$ === "object");
assert(typeof CreateTargetDomainCommand === "function");
assert(typeof CreateTargetDomain$ === "object");
assert(typeof DeleteCollectorCommand === "function");
assert(typeof DeleteCollector$ === "object");
assert(typeof DeleteEnvironmentCommand === "function");
assert(typeof DeleteEnvironment$ === "object");
assert(typeof DeleteIntegrationCommand === "function");
assert(typeof DeleteIntegration$ === "object");
assert(typeof DeleteSupplyChainPolicyCommand === "function");
assert(typeof DeleteSupplyChainPolicy$ === "object");
assert(typeof DeleteSupplyChainPolicyExceptionCommand === "function");
assert(typeof DeleteSupplyChainPolicyException$ === "object");
assert(typeof DeleteTargetDomainCommand === "function");
assert(typeof DeleteTargetDomain$ === "object");
assert(typeof DisassociateCollectorCommand === "function");
assert(typeof DisassociateCollector$ === "object");
assert(typeof GetCodeFindingCommand === "function");
assert(typeof GetCodeFinding$ === "object");
assert(typeof GetCodeIssueCommand === "function");
assert(typeof GetCodeIssue$ === "object");
assert(typeof GetCodeIssueArtifactCommand === "function");
assert(typeof GetCodeIssueArtifact$ === "object");
assert(typeof GetCodeScanCommand === "function");
assert(typeof GetCodeScan$ === "object");
assert(typeof GetCollectorCommand === "function");
assert(typeof GetCollector$ === "object");
assert(typeof GetCollectorDataAccessAuthorizationCommand === "function");
assert(typeof GetCollectorDataAccessAuthorization$ === "object");
assert(typeof GetEnvironmentCommand === "function");
assert(typeof GetEnvironment$ === "object");
assert(typeof GetIntegrationCommand === "function");
assert(typeof GetIntegration$ === "object");
assert(typeof GetPackageDecisionCommand === "function");
assert(typeof GetPackageDecision$ === "object");
assert(typeof GetResourcePolicyCommand === "function");
assert(typeof GetResourcePolicy$ === "object");
assert(typeof GetSupplyChainManagedPolicyCommand === "function");
assert(typeof GetSupplyChainManagedPolicy$ === "object");
assert(typeof GetSupplyChainPolicyCommand === "function");
assert(typeof GetSupplyChainPolicy$ === "object");
assert(typeof GetSupplyChainPolicyExceptionCommand === "function");
assert(typeof GetSupplyChainPolicyException$ === "object");
assert(typeof GetVulnerabilityCommand === "function");
assert(typeof GetVulnerability$ === "object");
assert(typeof ListAssociatedCollectorsCommand === "function");
assert(typeof ListAssociatedCollectors$ === "object");
assert(typeof ListAssociatedEnvironmentsCommand === "function");
assert(typeof ListAssociatedEnvironments$ === "object");
assert(typeof ListCodeFindingsCommand === "function");
assert(typeof ListCodeFindings$ === "object");
assert(typeof ListCodeIssueArtifactsCommand === "function");
assert(typeof ListCodeIssueArtifacts$ === "object");
assert(typeof ListCodeIssuesCommand === "function");
assert(typeof ListCodeIssues$ === "object");
assert(typeof ListCodeScansCommand === "function");
assert(typeof ListCodeScans$ === "object");
assert(typeof ListCollectorsCommand === "function");
assert(typeof ListCollectors$ === "object");
assert(typeof ListDecisionEvidenceCommand === "function");
assert(typeof ListDecisionEvidence$ === "object");
assert(typeof ListEnvironmentsCommand === "function");
assert(typeof ListEnvironments$ === "object");
assert(typeof ListIntegrationsCommand === "function");
assert(typeof ListIntegrations$ === "object");
assert(typeof ListPackageDecisionsCommand === "function");
assert(typeof ListPackageDecisions$ === "object");
assert(typeof ListPentestActorMessagesCommand === "function");
assert(typeof ListPentestActorMessages$ === "object");
assert(typeof ListPentestDiscoveredEndpointsCommand === "function");
assert(typeof ListPentestDiscoveredEndpoints$ === "object");
assert(typeof ListPentestFindingsCommand === "function");
assert(typeof ListPentestFindings$ === "object");
assert(typeof ListPentestIntegratedResourcesCommand === "function");
assert(typeof ListPentestIntegratedResources$ === "object");
assert(typeof ListPentestJobsCommand === "function");
assert(typeof ListPentestJobs$ === "object");
assert(typeof ListPentestJobTasksCommand === "function");
assert(typeof ListPentestJobTasks$ === "object");
assert(typeof ListPentestsCommand === "function");
assert(typeof ListPentests$ === "object");
assert(typeof ListPentestThreatModelRunsCommand === "function");
assert(typeof ListPentestThreatModelRuns$ === "object");
assert(typeof ListPentestThreatsCommand === "function");
assert(typeof ListPentestThreats$ === "object");
assert(typeof ListSupplyChainPoliciesCommand === "function");
assert(typeof ListSupplyChainPolicies$ === "object");
assert(typeof ListSupplyChainPolicyExceptionsCommand === "function");
assert(typeof ListSupplyChainPolicyExceptions$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof ListTargetDomainsCommand === "function");
assert(typeof ListTargetDomains$ === "object");
assert(typeof PutResourcePolicyCommand === "function");
assert(typeof PutResourcePolicy$ === "object");
assert(typeof StartIntegrationAuthorizationCommand === "function");
assert(typeof StartIntegrationAuthorization$ === "object");
assert(typeof StartPentestCodeRemediationCommand === "function");
assert(typeof StartPentestCodeRemediation$ === "object");
assert(typeof StartPentestJobCommand === "function");
assert(typeof StartPentestJob$ === "object");
assert(typeof StartPentestThreatModelRunCommand === "function");
assert(typeof StartPentestThreatModelRun$ === "object");
assert(typeof StopPentestJobCommand === "function");
assert(typeof StopPentestJob$ === "object");
assert(typeof StopPentestThreatModelRunCommand === "function");
assert(typeof StopPentestThreatModelRun$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateCollectorCommand === "function");
assert(typeof UpdateCollector$ === "object");
assert(typeof UpdateEnvironmentCommand === "function");
assert(typeof UpdateEnvironment$ === "object");
assert(typeof UpdateIntegrationCommand === "function");
assert(typeof UpdateIntegration$ === "object");
assert(typeof UpdatePentestCommand === "function");
assert(typeof UpdatePentest$ === "object");
assert(typeof UpdatePentestFindingCommand === "function");
assert(typeof UpdatePentestFinding$ === "object");
assert(typeof UpdatePentestIntegratedResourcesCommand === "function");
assert(typeof UpdatePentestIntegratedResources$ === "object");
assert(typeof UpdateSupplyChainPolicyCommand === "function");
assert(typeof UpdateSupplyChainPolicy$ === "object");
assert(typeof UpdateSupplyChainPolicyExceptionCommand === "function");
assert(typeof UpdateSupplyChainPolicyException$ === "object");
assert(typeof UpdateTargetDomainCommand === "function");
assert(typeof UpdateTargetDomain$ === "object");
assert(typeof VerifyTargetDomainCommand === "function");
assert(typeof VerifyTargetDomain$ === "object");
// structural schemas
assert(typeof AffectedPackage$ === "object");
assert(typeof AssociateCollectorInput$ === "object");
assert(typeof AssociateCollectorOutput$ === "object");
assert(typeof AssociatedCollector$ === "object");
assert(typeof AssociatedEnvironment$ === "object");
assert(typeof BatchDeletePentestsInput$ === "object");
assert(typeof BatchDeletePentestsOutput$ === "object");
assert(typeof BatchGetPentestFindingsInput$ === "object");
assert(typeof BatchGetPentestFindingsOutput$ === "object");
assert(typeof BatchGetPentestJobsInput$ === "object");
assert(typeof BatchGetPentestJobsOutput$ === "object");
assert(typeof BatchGetPentestJobTasksInput$ === "object");
assert(typeof BatchGetPentestJobTasksOutput$ === "object");
assert(typeof BatchGetPentestsInput$ === "object");
assert(typeof BatchGetPentestsOutput$ === "object");
assert(typeof BatchGetPentestThreatModelRunsInput$ === "object");
assert(typeof BatchGetPentestThreatModelRunsOutput$ === "object");
assert(typeof BatchGetPentestThreatsInput$ === "object");
assert(typeof BatchGetPentestThreatsOutput$ === "object");
assert(typeof BatchGetTargetDomainsInput$ === "object");
assert(typeof BatchGetTargetDomainsOutput$ === "object");
assert(typeof CodeConfigurationDetails$ === "object");
assert(typeof CodeScanData$ === "object");
assert(typeof CodeScanSummary$ === "object");
assert(typeof CodeSourceRepository$ === "object");
assert(typeof CollectorDetails$ === "object");
assert(typeof CollectorSummary$ === "object");
assert(typeof Condition$ === "object");
assert(typeof ConditionValue$ === "object");
assert(typeof CreateCodeConfiguration$ === "object");
assert(typeof CreateCodeFindingInput$ === "object");
assert(typeof CreateCodeFindingOutput$ === "object");
assert(typeof CreateCodeScanInput$ === "object");
assert(typeof CreateCodeScanOutput$ === "object");
assert(typeof CreateCollectorInput$ === "object");
assert(typeof CreateCollectorOutput$ === "object");
assert(typeof CreateEnvironmentConfiguration$ === "object");
assert(typeof CreateEnvironmentInput$ === "object");
assert(typeof CreateEnvironmentOutput$ === "object");
assert(typeof CreateIntegrationInput$ === "object");
assert(typeof CreateIntegrationOutput$ === "object");
assert(typeof CreatePackageDecisionRequest$ === "object");
assert(typeof CreatePackageDecisionResponse$ === "object");
assert(typeof CreatePentestInput$ === "object");
assert(typeof CreatePentestOutput$ === "object");
assert(typeof CreateSupplyChainPolicyExceptionRequest$ === "object");
assert(typeof CreateSupplyChainPolicyExceptionResponse$ === "object");
assert(typeof CreateSupplyChainPolicyRequest$ === "object");
assert(typeof CreateSupplyChainPolicyResponse$ === "object");
assert(typeof CreateTargetDomainInput$ === "object");
assert(typeof CreateTargetDomainOutput$ === "object");
assert(typeof DecisionEvidence$ === "object");
assert(typeof DeleteCollectorInput$ === "object");
assert(typeof DeleteEnvironmentInput$ === "object");
assert(typeof DeleteIntegrationInput$ === "object");
assert(typeof DeletePentestFailure$ === "object");
assert(typeof DeleteSupplyChainPolicyExceptionRequest$ === "object");
assert(typeof DeleteSupplyChainPolicyRequest$ === "object");
assert(typeof DeleteTargetDomainInput$ === "object");
assert(typeof DeleteTargetDomainOutput$ === "object");
assert(typeof DeliveredChangeRequest$ === "object");
assert(typeof DenyWhen$ === "object");
assert(typeof DestinationTarget$ === "object");
assert(typeof DisassociateCollectorInput$ === "object");
assert(typeof EnvironmentConfiguration$ === "object");
assert(typeof EnvironmentConfigurationDetails$ === "object");
assert(typeof EnvironmentListEntry$ === "object");
assert(typeof EnvironmentNetworkConfiguration$ === "object");
assert(typeof EnvironmentRepositorySource$ === "object");
assert(typeof EnvironmentS3IntegrationSource$ === "object");
assert(typeof EnvironmentSourceConfiguration$ === "object");
assert(typeof FindingComplianceCheck$ === "object");
assert(typeof FindingEvidence$ === "object");
assert(typeof FindingLocation$ === "object");
assert(typeof FindingPosture$ === "object");
assert(typeof FindingResource$ === "object");
assert(typeof FindingSummary$ === "object");
assert(typeof FindingValidation$ === "object");
assert(typeof FindingVulnerability$ === "object");
assert(typeof FlowVerdict$ === "object");
assert(typeof GetCodeFindingInput$ === "object");
assert(typeof GetCodeFindingOutput$ === "object");
assert(typeof GetCodeIssueArtifactInput$ === "object");
assert(typeof GetCodeIssueArtifactOutput$ === "object");
assert(typeof GetCodeIssueInput$ === "object");
assert(typeof GetCodeIssueOutput$ === "object");
assert(typeof GetCodeScanInput$ === "object");
assert(typeof GetCodeScanOutput$ === "object");
assert(typeof GetCollectorDataAccessAuthorizationInput$ === "object");
assert(typeof GetCollectorDataAccessAuthorizationOutput$ === "object");
assert(typeof GetCollectorInput$ === "object");
assert(typeof GetCollectorOutput$ === "object");
assert(typeof GetEnvironmentInput$ === "object");
assert(typeof GetEnvironmentOutput$ === "object");
assert(typeof GetIntegrationInput$ === "object");
assert(typeof GetIntegrationOutput$ === "object");
assert(typeof GetPackageDecisionRequest$ === "object");
assert(typeof GetPackageDecisionResponse$ === "object");
assert(typeof GetResourcePolicyInput$ === "object");
assert(typeof GetResourcePolicyOutput$ === "object");
assert(typeof GetSupplyChainManagedPolicyRequest$ === "object");
assert(typeof GetSupplyChainManagedPolicyResponse$ === "object");
assert(typeof GetSupplyChainPolicyExceptionRequest$ === "object");
assert(typeof GetSupplyChainPolicyExceptionResponse$ === "object");
assert(typeof GetSupplyChainPolicyRequest$ === "object");
assert(typeof GetSupplyChainPolicyResponse$ === "object");
assert(typeof GetVulnerabilityRequest$ === "object");
assert(typeof GetVulnerabilityResponse$ === "object");
assert(typeof GitHubAuthorizationConfiguration$ === "object");
assert(typeof GitHubConfiguration$ === "object");
assert(typeof GitHubDetails$ === "object");
assert(typeof GitHubTarget$ === "object");
assert(typeof GitLabConfiguration$ === "object");
assert(typeof GitLabDetails$ === "object");
assert(typeof GitLabTarget$ === "object");
assert(typeof IntegrationSummary$ === "object");
assert(typeof IssueArtifactBody$ === "object");
assert(typeof IssueArtifactItem$ === "object");
assert(typeof IssueArtifactProducerSummary$ === "object");
assert(typeof IssueBudget$ === "object");
assert(typeof IssuePatchDelivery$ === "object");
assert(typeof IssueSummary$ === "object");
assert(typeof KubernetesClusterRoleConfiguration$ === "object");
assert(typeof KubernetesClusterRoleUpdate$ === "object");
assert(typeof ListAssociatedCollectorsInput$ === "object");
assert(typeof ListAssociatedCollectorsOutput$ === "object");
assert(typeof ListAssociatedEnvironmentsInput$ === "object");
assert(typeof ListAssociatedEnvironmentsOutput$ === "object");
assert(typeof ListCodeFindingsInput$ === "object");
assert(typeof ListCodeFindingsOutput$ === "object");
assert(typeof ListCodeIssueArtifactsInput$ === "object");
assert(typeof ListCodeIssueArtifactsOutput$ === "object");
assert(typeof ListCodeIssuesInput$ === "object");
assert(typeof ListCodeIssuesOutput$ === "object");
assert(typeof ListCodeScansInput$ === "object");
assert(typeof ListCodeScansOutput$ === "object");
assert(typeof ListCollectorsInput$ === "object");
assert(typeof ListCollectorsOutput$ === "object");
assert(typeof ListDecisionEvidenceRequest$ === "object");
assert(typeof ListDecisionEvidenceResponse$ === "object");
assert(typeof ListEnvironmentsInput$ === "object");
assert(typeof ListEnvironmentsOutput$ === "object");
assert(typeof ListIntegrationsInput$ === "object");
assert(typeof ListIntegrationsOutput$ === "object");
assert(typeof ListPackageDecisionsRequest$ === "object");
assert(typeof ListPackageDecisionsResponse$ === "object");
assert(typeof ListPentestActorMessagesInput$ === "object");
assert(typeof ListPentestActorMessagesOutput$ === "object");
assert(typeof ListPentestDiscoveredEndpointsInput$ === "object");
assert(typeof ListPentestDiscoveredEndpointsOutput$ === "object");
assert(typeof ListPentestFindingsInput$ === "object");
assert(typeof ListPentestFindingsOutput$ === "object");
assert(typeof ListPentestIntegratedResourcesInput$ === "object");
assert(typeof ListPentestIntegratedResourcesOutput$ === "object");
assert(typeof ListPentestJobsInput$ === "object");
assert(typeof ListPentestJobsOutput$ === "object");
assert(typeof ListPentestJobTasksInput$ === "object");
assert(typeof ListPentestJobTasksOutput$ === "object");
assert(typeof ListPentestsInput$ === "object");
assert(typeof ListPentestsOutput$ === "object");
assert(typeof ListPentestThreatModelRunsInput$ === "object");
assert(typeof ListPentestThreatModelRunsOutput$ === "object");
assert(typeof ListPentestThreatsInput$ === "object");
assert(typeof ListPentestThreatsOutput$ === "object");
assert(typeof ListSupplyChainPoliciesRequest$ === "object");
assert(typeof ListSupplyChainPoliciesResponse$ === "object");
assert(typeof ListSupplyChainPolicyExceptionsRequest$ === "object");
assert(typeof ListSupplyChainPolicyExceptionsResponse$ === "object");
assert(typeof ListTagsForResourceInput$ === "object");
assert(typeof ListTagsForResourceOutput$ === "object");
assert(typeof ListTargetDomainsInput$ === "object");
assert(typeof ListTargetDomainsOutput$ === "object");
assert(typeof ManagedPolicySummary$ === "object");
assert(typeof MandatoryBaselineEvidence$ === "object");
assert(typeof PackageDecisionSummary$ === "object");
assert(typeof PackageIdentity$ === "object");
assert(typeof PatchBody$ === "object");
assert(typeof PatchDelivery$ === "object");
assert(typeof Pentest$ === "object");
assert(typeof PentestActor$ === "object");
assert(typeof PentestActorMessage$ === "object");
assert(typeof PentestAssets$ === "object");
assert(typeof PentestAuthentication$ === "object");
assert(typeof PentestAwsResources$ === "object");
assert(typeof PentestCaCertificateSource$ === "object");
assert(typeof PentestCategory$ === "object");
assert(typeof PentestClientCertificate$ === "object");
assert(typeof PentestCloudWatchLog$ === "object");
assert(typeof PentestCodeRemediationTask$ === "object");
assert(typeof PentestCodeRemediationTaskDetails$ === "object");
assert(typeof PentestConfigurationDetails$ === "object");
assert(typeof PentestConfigurationInput$ === "object");
assert(typeof PentestCustomHeader$ === "object");
assert(typeof PentestDiscoveredEndpoint$ === "object");
assert(typeof PentestDocumentInfo$ === "object");
assert(typeof PentestEndpoint$ === "object");
assert(typeof PentestErrorInformation$ === "object");
assert(typeof PentestExecutionContext$ === "object");
assert(typeof PentestFinding$ === "object");
assert(typeof PentestFindingSummary$ === "object");
assert(typeof PentestGitHubRepositoryMetadata$ === "object");
assert(typeof PentestGitHubRepositoryResource$ === "object");
assert(typeof PentestGitHubResourceCapabilities$ === "object");
assert(typeof PentestGitLabRepositoryMetadata$ === "object");
assert(typeof PentestGitLabRepositoryResource$ === "object");
assert(typeof PentestGitLabResourceCapabilities$ === "object");
assert(typeof PentestIntegratedRepository$ === "object");
assert(typeof PentestIntegratedResource$ === "object");
assert(typeof PentestIntegratedResourceInputItem$ === "object");
assert(typeof PentestIntegratedResourceMetadata$ === "object");
assert(typeof PentestIntegratedResourceSummary$ === "object");
assert(typeof PentestJob$ === "object");
assert(typeof PentestJobSummary$ === "object");
assert(typeof PentestLogLocation$ === "object");
assert(typeof PentestNetworkTrafficConfig$ === "object");
assert(typeof PentestNetworkTrafficRule$ === "object");
assert(typeof PentestProviderResourceCapabilities$ === "object");
assert(typeof PentestSourceCodeRepository$ === "object");
assert(typeof PentestStep$ === "object");
assert(typeof PentestSummary$ === "object");
assert(typeof PentestTask$ === "object");
assert(typeof PentestTaskSummary$ === "object");
assert(typeof PentestThreat$ === "object");
assert(typeof PentestThreatAnchorShape$ === "object");
assert(typeof PentestThreatEvidenceShape$ === "object");
assert(typeof PentestThreatModelRun$ === "object");
assert(typeof PentestThreatModelRunSummary$ === "object");
assert(typeof PentestThreatSummary$ === "object");
assert(typeof PentestTrustedCaCertificate$ === "object");
assert(typeof PentestVerificationScript$ === "object");
assert(typeof PentestVerificationScriptEnvVar$ === "object");
assert(typeof PentestVpc$ === "object");
assert(typeof PentestVpcConfig$ === "object");
assert(typeof PerFindingResult$ === "object");
assert(typeof PolicyExceptionEvidence$ === "object");
assert(typeof PolicyExceptionSummary$ === "object");
assert(typeof PolicyListEntry$ === "object");
assert(typeof PolicyRuleMatchEvidence$ === "object");
assert(typeof PolicySummary$ === "object");
assert(typeof PrevalidationSignal$ === "object");
assert(typeof PrevalidationSignalsBody$ === "object");
assert(typeof ProviderConfiguration$ === "object");
assert(typeof ProviderDetails$ === "object");
assert(typeof PutResourcePolicyInput$ === "object");
assert(typeof PutResourcePolicyOutput$ === "object");
assert(typeof ReasoningStep$ === "object");
assert(typeof RemediationProposalBody$ === "object");
assert(typeof RemoveKubernetesClusterRole$ === "object");
assert(typeof Rule$ === "object");
assert(typeof S3Configuration$ === "object");
assert(typeof S3Details$ === "object");
assert(typeof S3Target$ === "object");
assert(typeof SignalAccessPrecondition$ === "object");
assert(typeof SignalAttackerGainsDimension$ === "object");
assert(typeof SignalBlastRadiusDimension$ === "object");
assert(typeof SignalComputation$ === "object");
assert(typeof SignalConfidenceReasoning$ === "object");
assert(typeof SignalExploitability$ === "object");
assert(typeof SignalImpactDimensions$ === "object");
assert(typeof SignalPrecondition$ === "object");
assert(typeof SignalPreconditions$ === "object");
assert(typeof SignalTargetValueDimension$ === "object");
assert(typeof StartIntegrationAuthorizationInput$ === "object");
assert(typeof StartIntegrationAuthorizationOutput$ === "object");
assert(typeof StartPentestCodeRemediationInput$ === "object");
assert(typeof StartPentestCodeRemediationOutput$ === "object");
assert(typeof StartPentestJobInput$ === "object");
assert(typeof StartPentestJobOutput$ === "object");
assert(typeof StartPentestThreatModelRunInput$ === "object");
assert(typeof StartPentestThreatModelRunOutput$ === "object");
assert(typeof StopPentestJobInput$ === "object");
assert(typeof StopPentestJobOutput$ === "object");
assert(typeof StopPentestThreatModelRunInput$ === "object");
assert(typeof StopPentestThreatModelRunOutput$ === "object");
assert(typeof SupplyChainPolicy$ === "object");
assert(typeof SupplyChainPolicyException$ === "object");
assert(typeof TagResourceInput$ === "object");
assert(typeof TagResourceOutput$ === "object");
assert(typeof TargetDomain$ === "object");
assert(typeof TargetDomainDnsVerification$ === "object");
assert(typeof TargetDomainHttpVerification$ === "object");
assert(typeof TargetDomainSummary$ === "object");
assert(typeof TargetDomainVerificationDetails$ === "object");
assert(typeof UntagResourceInput$ === "object");
assert(typeof UntagResourceOutput$ === "object");
assert(typeof UpdateCodeConfiguration$ === "object");
assert(typeof UpdateCollectorInput$ === "object");
assert(typeof UpdateCollectorOutput$ === "object");
assert(typeof UpdateEnvironmentConfiguration$ === "object");
assert(typeof UpdateEnvironmentInput$ === "object");
assert(typeof UpdateEnvironmentOutput$ === "object");
assert(typeof UpdateIntegrationInput$ === "object");
assert(typeof UpdateIntegrationOutput$ === "object");
assert(typeof UpdatePentestFindingInput$ === "object");
assert(typeof UpdatePentestFindingOutput$ === "object");
assert(typeof UpdatePentestInput$ === "object");
assert(typeof UpdatePentestIntegratedResourcesInput$ === "object");
assert(typeof UpdatePentestIntegratedResourcesOutput$ === "object");
assert(typeof UpdatePentestOutput$ === "object");
assert(typeof UpdateProviderConfiguration$ === "object");
assert(typeof UpdateS3Configuration$ === "object");
assert(typeof UpdateSupplyChainPolicyExceptionRequest$ === "object");
assert(typeof UpdateSupplyChainPolicyExceptionResponse$ === "object");
assert(typeof UpdateSupplyChainPolicyRequest$ === "object");
assert(typeof UpdateSupplyChainPolicyResponse$ === "object");
assert(typeof UpdateTargetDomainInput$ === "object");
assert(typeof UpdateTargetDomainOutput$ === "object");
assert(typeof ValidationEvidenceBody$ === "object");
assert(typeof ValidationExceptionField$ === "object");
assert(typeof ValidationExecutedProof$ === "object");
assert(typeof ValidationExploitArtifact$ === "object");
assert(typeof ValidationProofCode$ === "object");
assert(typeof ValidationProofMaterial$ === "object");
assert(typeof ValidationProofOutput$ === "object");
assert(typeof ValidationProofResultMaterial$ === "object");
assert(typeof ValidationProofSetting$ === "object");
assert(typeof ValidationSourceAnalysis$ === "object");
assert(typeof ValidationSourceReference$ === "object");
assert(typeof VerifyTargetDomainInput$ === "object");
assert(typeof VerifyTargetDomainOutput$ === "object");
// enums
assert(typeof ArtifactHttpMethod === "object");
assert(typeof CodeSourceRepositoryProvider === "object");
assert(typeof CollectorStatus === "object");
assert(typeof CollectorType === "object");
assert(typeof DecisionReason === "object");
assert(typeof DeliveredChangeRequestState === "object");
assert(typeof DeliveryReason === "object");
assert(typeof DeliveryStatus === "object");
assert(typeof DomainVerificationMethod === "object");
assert(typeof EnforcementMode === "object");
assert(typeof EnvironmentStatus === "object");
assert(typeof ExceptionStatus === "object");
assert(typeof ExploitabilityVerdict === "object");
assert(typeof ExploitEffect === "object");
assert(typeof FindingBlockingReason === "object");
assert(typeof FindingDiscardReason === "object");
assert(typeof FindingOcsfClass === "object");
assert(typeof FindingSeverityAdjustment === "object");
assert(typeof FindingSeverityId === "object");
assert(typeof FindingStatus === "object");
assert(typeof FindingType === "object");
assert(typeof FindingVerdict === "object");
assert(typeof FlowVerdictValue === "object");
assert(typeof FocusMode === "object");
assert(typeof GitLabTargetType === "object");
assert(typeof GitLabTokenRotation === "object");
assert(typeof InspectorSeverity === "object");
assert(typeof IntegrationAuthorizationProviderType === "object");
assert(typeof IntegrationType === "object");
assert(typeof IssueArtifactType === "object");
assert(typeof IssueEvidenceAvailability === "object");
assert(typeof IssuePatchDeliveryStatus === "object");
assert(typeof IssuePhase === "object");
assert(typeof IssueSeverity === "object");
assert(typeof IssueStatus === "object");
assert(typeof IssueStatusReason === "object");
assert(typeof NotPursuedReason === "object");
assert(typeof OAuthCodeChallengeMethod === "object");
assert(typeof Operator === "object");
assert(typeof PackageAction === "object");
assert(typeof PatchCreationPolicy === "object");
assert(typeof PatchFormat === "object");
assert(typeof PentestAuthenticationProviderType === "object");
assert(typeof PentestCleanUpStrategy === "object");
assert(typeof PentestCodeRemediationJobStatus === "object");
assert(typeof PentestCodeRemediationStrategy === "object");
assert(typeof PentestCodeRemediationTaskStatus === "object");
assert(typeof PentestConfidenceLevel === "object");
assert(typeof PentestContextType === "object");
assert(typeof PentestErrorCode === "object");
assert(typeof PentestFindingStatus === "object");
assert(typeof PentestFindingValidationStatus === "object");
assert(typeof PentestJobStatus === "object");
assert(typeof PentestJobType === "object");
assert(typeof PentestLogType === "object");
assert(typeof PentestNetworkTrafficRuleEffect === "object");
assert(typeof PentestNetworkTrafficRuleType === "object");
assert(typeof PentestRepositoryAccessType === "object");
assert(typeof PentestResourceType === "object");
assert(typeof PentestRiskLevel === "object");
assert(typeof PentestRiskType === "object");
assert(typeof PentestSkillType === "object");
assert(typeof PentestStepName === "object");
assert(typeof PentestStepStatus === "object");
assert(typeof PentestTaskExecutionStatus === "object");
assert(typeof PentestThreatActor === "object");
assert(typeof PentestThreatModelingStrategy === "object");
assert(typeof PentestThreatSeverity === "object");
assert(typeof PentestThreatStatus === "object");
assert(typeof PolicyEnforcementMode === "object");
assert(typeof ScanFailureStage === "object");
assert(typeof ScanOrigin === "object");
assert(typeof ScanStatus === "object");
assert(typeof Signal === "object");
assert(typeof SignalAccessLevel === "object");
assert(typeof SignalAttackerGains === "object");
assert(typeof SignalBand === "object");
assert(typeof SignalBasis === "object");
assert(typeof SignalBlastRadius === "object");
assert(typeof SignalDimension === "object");
assert(typeof SignalStrength === "object");
assert(typeof SignalTargetValue === "object");
assert(typeof StrideCategory === "object");
assert(typeof SupplyChainPolicyType === "object");
assert(typeof TargetDomainDnsRecordType === "object");
assert(typeof TargetDomainStatus === "object");
assert(typeof ValidationConfidenceTier === "object");
assert(typeof ValidationProofResultChange === "object");
assert(typeof ValidationTerminalStatus === "object");
assert(typeof VulnerabilityAnalysisState === "object");
assert(typeof VulnerabilitySeverity === "object");
// errors
assert(AccessDeniedException.prototype instanceof ContinuumServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof ContinuumServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof ContinuumServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof ContinuumServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof ContinuumServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof ContinuumServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof ContinuumServiceException);
assert(typeof ValidationException$ === "object");
assert(ContinuumServiceException.prototype instanceof Error);
// waiters
assert(typeof waitForCodeScanSucceeded === "function");
assert(typeof waitUntilCodeScanSucceeded === "function");
// paginators
assert(typeof paginateListAssociatedCollectors === "function");
assert(typeof paginateListAssociatedEnvironments === "function");
assert(typeof paginateListCodeFindings === "function");
assert(typeof paginateListCodeIssueArtifacts === "function");
assert(typeof paginateListCodeIssues === "function");
assert(typeof paginateListCodeScans === "function");
assert(typeof paginateListDecisionEvidence === "function");
assert(typeof paginateListEnvironments === "function");
assert(typeof paginateListIntegrations === "function");
assert(typeof paginateListPackageDecisions === "function");
assert(typeof paginateListPentestActorMessages === "function");
assert(typeof paginateListPentestDiscoveredEndpoints === "function");
assert(typeof paginateListPentestFindings === "function");
assert(typeof paginateListPentestIntegratedResources === "function");
assert(typeof paginateListPentestJobTasks === "function");
assert(typeof paginateListPentestJobs === "function");
assert(typeof paginateListPentestThreatModelRuns === "function");
assert(typeof paginateListPentestThreats === "function");
assert(typeof paginateListPentests === "function");
assert(typeof paginateListSupplyChainPolicies === "function");
assert(typeof paginateListSupplyChainPolicyExceptions === "function");
assert(typeof paginateListTargetDomains === "function");
console.log(`Continuum index test passed.`);
