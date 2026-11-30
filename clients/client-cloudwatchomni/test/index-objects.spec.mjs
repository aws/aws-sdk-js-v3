import {
  AccessDeniedException,
  AccessDeniedException$,
  AccessGrant$,
  AccessGrantPermission,
  AccessGrantPrincipal$,
  AccessGrantPrincipalAttribute$,
  AccessGrantPrincipalType,
  AccessGrantSummary$,
  AccessGrantType,
  AccessProfile$,
  AccessProfileSummary$,
  AccessProfileType,
  AgentCoreEvaluationRole$,
  AgentCoreEvaluationRoleConfiguration$,
  AgentCoreRuntimeDefinition$,
  AgentCoreRuntimeTarget$,
  Alert$,
  AlertCondition$,
  AlertEvaluation$,
  AlertFilterCriteria$,
  AlertRuleQuery$,
  AlertSortField,
  AlertSortOrder,
  AlertState,
  AlertStateData$,
  AlertStateInfo$,
  AlertSummary$,
  Anomaly$,
  AnomalySignalType,
  ApiKeyCredential$,
  AssumeStatus,
  AuthType,
  AutoInvestigationEntry$,
  AwsCredentials$,
  BatchEvaluationProgress$,
  BatchGetOmniSloReport$,
  BatchGetOmniSloReportCommand,
  BatchGetOmniSloReportInput$,
  BatchGetOmniSloReportOutput$,
  CaseCriterion$,
  CaseEvaluatorResult$,
  CaseExecutionStatus,
  CaseStatus,
  CaseStatusReason,
  CaseTurn$,
  CaseWriteResult$,
  CloudWatchOmni,
  CloudWatchOmniClient,
  CloudWatchOmniServiceException,
  Comparator,
  CompleteExperimentRun$,
  CompleteExperimentRunCommand,
  CompleteExperimentRunInput$,
  CompleteExperimentRunOutput$,
  ConflictException,
  ConflictException$,
  ContributorSummary$,
  ControlBound$,
  ControlSource$,
  CreateAccessGrant$,
  CreateAccessGrantCommand,
  CreateAccessGrantInput$,
  CreateAccessGrantOutput$,
  CreateAccessProfile$,
  CreateAccessProfileCommand,
  CreateAccessProfileInput$,
  CreateAccessProfileOutput$,
  CreateAlert$,
  CreateAlertCommand,
  CreateAlertInput$,
  CreateAlertOutput$,
  CreateDomain$,
  CreateDomainAccessGrantForOrganization$,
  CreateDomainAccessGrantForOrganizationCommand,
  CreateDomainAccessGrantForOrganizationInput$,
  CreateDomainAccessGrantForOrganizationOutput$,
  CreateDomainCommand,
  CreateDomainForOrganization$,
  CreateDomainForOrganizationCommand,
  CreateDomainForOrganizationInput$,
  CreateDomainForOrganizationOutput$,
  CreateDomainInput$,
  CreateDomainOutput$,
  CreateExperiment$,
  CreateExperimentCommand,
  CreateExperimentInput$,
  CreateExperimentOutput$,
  CreateIntegration$,
  CreateIntegrationCommand,
  CreateIntegrationInput$,
  CreateIntegrationOutput$,
  CreateLookup$,
  CreateLookupCommand,
  CreateLookupRequest$,
  CreateLookupResponse$,
  CreateOmniDashboard$,
  CreateOmniDashboardCommand,
  CreateOmniDashboardInput$,
  CreateOmniDashboardOutput$,
  CreateOmniSlo$,
  CreateOmniSloCommand,
  CreateOmniSloInput$,
  CreateOmniSloOutput$,
  CreateOneTimeDeepLinkCode$,
  CreateOneTimeDeepLinkCodeCommand,
  CreateOneTimeDeepLinkCodeInput$,
  CreateOneTimeDeepLinkCodeOutput$,
  CreateProvisioningRolesForOrganization$,
  CreateProvisioningRolesForOrganizationCommand,
  CreateProvisioningRolesForOrganizationInput$,
  CreateProvisioningRolesForOrganizationOutput$,
  CreateSpace$,
  CreateSpaceCommand,
  CreateSpaceInput$,
  CreateSpaceOutput$,
  CreateView$,
  CreateViewCommand,
  CreateViewRequest$,
  CreateViewResponse$,
  CustomTarget$,
  DataAccessTarget$,
  DatasetExperimentConfig$,
  DatasetIntegrationRole$,
  DatasetSourceType,
  DeleteAccessGrant$,
  DeleteAccessGrantCommand,
  DeleteAccessGrantInput$,
  DeleteAccessGrantOutput$,
  DeleteAccessProfile$,
  DeleteAccessProfileCommand,
  DeleteAccessProfileInput$,
  DeleteAccessProfileOutput$,
  DeleteAlert$,
  DeleteAlertCommand,
  DeleteAlertInput$,
  DeleteAlertOutput$,
  DeleteDomain$,
  DeleteDomainAccessGrantForOrganization$,
  DeleteDomainAccessGrantForOrganizationCommand,
  DeleteDomainAccessGrantForOrganizationInput$,
  DeleteDomainAccessGrantForOrganizationOutput$,
  DeleteDomainCommand,
  DeleteDomainForOrganization$,
  DeleteDomainForOrganizationCommand,
  DeleteDomainForOrganizationInput$,
  DeleteDomainForOrganizationOutput$,
  DeleteDomainInput$,
  DeleteDomainOutput$,
  DeleteExperiment$,
  DeleteExperimentCommand,
  DeleteExperimentInput$,
  DeleteExperimentOutput$,
  DeleteExperimentRun$,
  DeleteExperimentRunCommand,
  DeleteExperimentRunInput$,
  DeleteExperimentRunOutput$,
  DeleteIntegration$,
  DeleteIntegrationCommand,
  DeleteIntegrationInput$,
  DeleteIntegrationOutput$,
  DeleteLookup$,
  DeleteLookupCommand,
  DeleteLookupRequest$,
  DeleteLookupResponse$,
  DeleteOmniDashboard$,
  DeleteOmniDashboardCommand,
  DeleteOmniDashboardInput$,
  DeleteOmniDashboardOutput$,
  DeleteOmniSlo$,
  DeleteOmniSloCommand,
  DeleteOmniSloInput$,
  DeleteOmniSloOutput$,
  DeleteSpace$,
  DeleteSpaceCommand,
  DeleteSpaceInput$,
  DeleteSpaceOutput$,
  DeleteView$,
  DeleteViewCommand,
  DeleteViewRequest$,
  DeleteViewResponse$,
  DeltaMode,
  Domain$,
  DomainStatus,
  DomainSummary$,
  Edge$,
  EdgeFilters$,
  EdgeProperties$,
  EdgeTrafficStats$,
  EdgeType,
  EncryptionConfiguration$,
  EncryptionStrategy,
  EvaluatorCount$,
  EvaluatorCriterion$,
  EvaluatorMetric$,
  EvaluatorRef$,
  Evidence$,
  EvidenceDetails$,
  EvidenceMeasurement$,
  ExperimentCaseResult$,
  ExperimentCaseSummary$,
  ExperimentConfig$,
  ExperimentDetails$,
  ExperimentEvaluator$,
  ExperimentProducer$,
  ExperimentRule$,
  ExperimentRunDataset$,
  ExperimentRunDetails$,
  ExperimentRunSource,
  ExperimentRunStatus,
  ExperimentRunStatusReason,
  ExperimentRunSummary$,
  ExperimentSummary$,
  ExperimentTarget$,
  ExperimentType,
  Field$,
  GateBound$,
  GetAccessGrant$,
  GetAccessGrantCommand,
  GetAccessGrantInput$,
  GetAccessGrantOutput$,
  GetAccessProfile$,
  GetAccessProfileCommand,
  GetAccessProfileInput$,
  GetAccessProfileOutput$,
  GetAlert$,
  GetAlertCommand,
  GetAlertInput$,
  GetAlertOutput$,
  GetContextGraph$,
  GetContextGraphCommand,
  GetContextGraphInput$,
  GetContextGraphOutput$,
  GetDomain$,
  GetDomainAccessGrantForOrganization$,
  GetDomainAccessGrantForOrganizationCommand,
  GetDomainAccessGrantForOrganizationInput$,
  GetDomainAccessGrantForOrganizationOutput$,
  GetDomainCommand,
  GetDomainForOrganization$,
  GetDomainForOrganizationCommand,
  GetDomainForOrganizationInput$,
  GetDomainForOrganizationOutput$,
  GetDomainInput$,
  GetDomainOutput$,
  GetExperiment$,
  GetExperimentCommand,
  GetExperimentInput$,
  GetExperimentOutput$,
  GetExperimentRun$,
  GetExperimentRunCommand,
  GetExperimentRunInput$,
  GetExperimentRunOutput$,
  GetIntegration$,
  GetIntegrationCommand,
  GetIntegrationInput$,
  GetIntegrationOutput$,
  GetIntelligenceConfiguration$,
  GetIntelligenceConfigurationCommand,
  GetIntelligenceConfigurationInput$,
  GetIntelligenceConfigurationOutput$,
  GetLookup$,
  GetLookupCommand,
  GetLookupData$,
  GetLookupDataCommand,
  GetLookupDataRequest$,
  GetLookupDataResponse$,
  GetLookupRequest$,
  GetLookupResponse$,
  GetOmniDashboard$,
  GetOmniDashboardCommand,
  GetOmniDashboardInput$,
  GetOmniDashboardOutput$,
  GetOmniSlo$,
  GetOmniSloCommand,
  GetOmniSloInput$,
  GetOmniSloOutput$,
  GetSpace$,
  GetSpaceCommand,
  GetSpaceCredentialsForOrganization$,
  GetSpaceCredentialsForOrganizationCommand,
  GetSpaceCredentialsForOrganizationInput$,
  GetSpaceCredentialsForOrganizationOutput$,
  GetSpaceDataAccess$,
  GetSpaceDataAccessCommand,
  GetSpaceDataAccessInput$,
  GetSpaceDataAccessOutput$,
  GetSpaceInput$,
  GetSpaceOutput$,
  GetTelemetryQueryResults$,
  GetTelemetryQueryResultsCommand,
  GetTelemetryQueryResultsRequest$,
  GetTelemetryQueryResultsResponse$,
  GetView$,
  GetViewCommand,
  GetViewRequest$,
  GetViewResponse$,
  HttpsEndpointDefinition$,
  HttpsEndpointTarget$,
  IdentityCenterConfiguration$,
  IdentityCenterCrossRegionConfiguration$,
  IdentityProvider,
  IdentityProviderConfiguration$,
  Integration$,
  IntegrationCredential$,
  IntegrationIdentifier$,
  IntegrationStatus,
  IntegrationType,
  IntelligenceNotificationFilter$,
  IntelligenceNotificationTarget$,
  IntelligenceNotificationTargetEntry$,
  IntelligenceNotificationTargetType,
  IntelligenceTimeRange$,
  InternalServerException,
  InternalServerException$,
  KeyFilter$,
  LatestPassedFilter$,
  ListAccessGrants$,
  ListAccessGrantsCommand,
  ListAccessGrantsInput$,
  ListAccessGrantsOutput$,
  ListAccessProfiles$,
  ListAccessProfilesCommand,
  ListAccessProfilesInput$,
  ListAccessProfilesOutput$,
  ListAlerts$,
  ListAlertsCommand,
  ListAlertsInput$,
  ListAlertsOutput$,
  ListAnomalies$,
  ListAnomaliesCommand,
  ListAnomaliesInput$,
  ListAnomaliesOutput$,
  ListDomainAccessGrantsForOrganization$,
  ListDomainAccessGrantsForOrganizationCommand,
  ListDomainAccessGrantsForOrganizationInput$,
  ListDomainAccessGrantsForOrganizationOutput$,
  ListDomains$,
  ListDomainsCommand,
  ListDomainsInput$,
  ListDomainsOutput$,
  ListExperimentRuns$,
  ListExperimentRunsCommand,
  ListExperimentRunsInput$,
  ListExperimentRunsOutput$,
  ListExperiments$,
  ListExperimentsCommand,
  ListExperimentsInput$,
  ListExperimentsOutput$,
  ListIntegrations$,
  ListIntegrationsCommand,
  ListIntegrationsInput$,
  ListIntegrationsOutput$,
  ListLookups$,
  ListLookupsCommand,
  ListLookupsRequest$,
  ListLookupsResponse$,
  ListObservations$,
  ListObservationsCommand,
  ListObservationsInput$,
  ListObservationsOutput$,
  ListOmniDashboards$,
  ListOmniDashboardsCommand,
  ListOmniDashboardsInput$,
  ListOmniDashboardsOutput$,
  ListOmniSlos$,
  ListOmniSlosCommand,
  ListOmniSlosInput$,
  ListOmniSlosOutput$,
  ListSpaces$,
  ListSpacesCommand,
  ListSpacesForOrganization$,
  ListSpacesForOrganizationCommand,
  ListSpacesForOrganizationInput$,
  ListSpacesForOrganizationOutput$,
  ListSpacesInput$,
  ListSpacesOutput$,
  ListTelemetryFields$,
  ListTelemetryFieldsCommand,
  ListTelemetryFieldsRequest$,
  ListTelemetryFieldsResponse$,
  ListTelemetryQuerySessions$,
  ListTelemetryQuerySessionsCommand,
  ListTelemetryQuerySessionsRequest$,
  ListTelemetryQuerySessionsResponse$,
  ListViews$,
  ListViewsCommand,
  ListViewsRequest$,
  ListViewsResponse$,
  LogEvidenceDetails$,
  LogMetadata$,
  LookupSummary$,
  Metadata$,
  MetricAggregationTemporality,
  MetricCountDrop$,
  MetricEvidenceDetails$,
  MetricMetadata$,
  MetricMonotonicity,
  MetricSemantics$,
  MetricSignalLoss$,
  MetricSignalOnset$,
  NoData$,
  Node$,
  NodeCategory,
  NodeFilters$,
  NodeProperties$,
  NodeSemantics$,
  NodeType,
  NotificationRule$,
  NotificationStatus,
  NotificationTarget$,
  NotificationTargetType,
  NotificationTrigger$,
  OAuthClientCredential$,
  OAuthCodeCredential$,
  Observation$,
  ObservationFilters$,
  ObservationNode$,
  ObservationSeverity,
  ObservationStatus,
  OmniDashboard$,
  OmniDashboardSummary$,
  OmniSlo$,
  OmniSloSummary$,
  OrganizationAccessGrant$,
  OrganizationAccessGrantPrincipal$,
  OrganizationAccessGrantSummary$,
  OrganizationCredentialType,
  OrganizationDomain$,
  OrganizationGrantPermission,
  OrganizationGrantPrincipalType,
  paginateGetContextGraph,
  paginateGetTelemetryQueryResults,
  paginateListAccessGrants,
  paginateListAccessProfiles,
  paginateListAlerts,
  paginateListAnomalies,
  paginateListDomainAccessGrantsForOrganization,
  paginateListDomains,
  paginateListExperimentRuns,
  paginateListExperiments,
  paginateListIntegrations,
  paginateListLookups,
  paginateListObservations,
  paginateListOmniDashboards,
  paginateListOmniSlos,
  paginateListSpaces,
  paginateListSpacesForOrganization,
  paginateListTelemetryFields,
  paginateListTelemetryQuerySessions,
  paginateListViews,
  paginateSearchPrincipals,
  PartialResults$,
  PolicyTooLargeException,
  PolicyTooLargeException$,
  PrincipalSearchResult$,
  PrincipalType,
  ProducerKind,
  ProfileMetadata$,
  ProvisioningRole$,
  PutExperimentRunResults$,
  PutExperimentRunResultsCommand,
  PutExperimentRunResultsInput$,
  PutExperimentRunResultsOutput$,
  PutIntelligenceConfiguration$,
  PutIntelligenceConfigurationCommand,
  PutIntelligenceConfigurationInput$,
  PutIntelligenceConfigurationOutput$,
  QueryLanguage,
  QueryStatistics$,
  QueryStatus,
  RatingScale,
  RelatedChange$,
  RelatedChangeType,
  ReportedRunInfo$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceScope$,
  RowScope$,
  RowScopeOperator,
  Rule$,
  RuleSource,
  RuleThreshold$,
  RunGate$,
  RunMetric$,
  RunRole,
  RunTraceStats$,
  Scope,
  ScopedActions$,
  ScoreDirection,
  ScoringError$,
  ScoringErrorCode,
  SearchPrincipals$,
  SearchPrincipalsCommand,
  SearchPrincipalsInput$,
  SearchPrincipalsOutput$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SessionSummary$,
  Severity,
  Signal,
  SignalType,
  Sli$,
  SliEvents$,
  SliPeriodCondition$,
  SliPeriods$,
  SloAlertCondition$,
  SloBudgetUnit,
  SloBurnRateCondition$,
  SloCalendarUnit,
  SloCalendarWindow$,
  SloErrorBudget$,
  SloErrorBudgetCondition$,
  SloFilterCriteria$,
  SloObjective$,
  SloReport$,
  SloReportBurnRate$,
  SloReportBurnRateInput$,
  SloReportError$,
  SloReportErrorCode,
  SloReportState$,
  SloRollingWindow$,
  SloRule$,
  SloServiceAttributes$,
  SloSortField,
  SloSortOrder,
  SloState,
  SloStateInfo$,
  SloStateTransitionMeasurement$,
  SloTimeWindow$,
  SloWeekDay,
  Source,
  Space$,
  SpaceCredentialRequestContext$,
  SpaceDataAccessRole$,
  SpaceDataAccessRoleConfiguration$,
  SpaceDataAccessRoleManagedPolicy,
  SpaceIdentityCenterConfiguration$,
  SpaceStatus,
  SpaceSummary$,
  StartExperimentRun$,
  StartExperimentRunCommand,
  StartExperimentRunInput$,
  StartExperimentRunOutput$,
  StartTelemetryQuery$,
  StartTelemetryQueryCommand,
  StartTelemetryQueryRequest$,
  StartTelemetryQueryResponse$,
  StartTelemetryQuerySession$,
  StartTelemetryQuerySessionCommand,
  StartTelemetryQuerySessionRequest$,
  StartTelemetryQuerySessionResponse$,
  StopExperimentRun$,
  StopExperimentRunCommand,
  StopExperimentRunInput$,
  StopExperimentRunOutput$,
  StopTelemetryQuery$,
  StopTelemetryQueryCommand,
  StopTelemetryQueryRequest$,
  StopTelemetryQueryResponse$,
  StopTelemetryQuerySession$,
  StopTelemetryQuerySessionCommand,
  StopTelemetryQuerySessionRequest$,
  StopTelemetryQuerySessionResponse$,
  SubmitFeedback$,
  SubmitFeedbackCommand,
  SubmitFeedbackInput$,
  SubmitFeedbackOutput$,
  TargetConfig$,
  TargetDefinition$,
  TelemetryRule$,
  TelemetrySample$,
  TelemetryType,
  ThresholdMode,
  ThrottlingException,
  ThrottlingException$,
  TopContributor$,
  TraceAttributeName,
  TraceAttributeStats$,
  TraceAttributeValue$,
  TraceEvidenceDetails$,
  TraceMetadata$,
  TraceMetricName,
  TraceMetricStats$,
  TraceStatsStatus,
  TraceStatsStatusReason,
  TruncatedField,
  UpdateAccessProfile$,
  UpdateAccessProfileCommand,
  UpdateAccessProfileInput$,
  UpdateAccessProfileOutput$,
  UpdateAlert$,
  UpdateAlertCommand,
  UpdateAlertInput$,
  UpdateAlertOutput$,
  UpdateDomain$,
  UpdateDomainCommand,
  UpdateDomainForOrganization$,
  UpdateDomainForOrganizationCommand,
  UpdateDomainForOrganizationInput$,
  UpdateDomainForOrganizationOutput$,
  UpdateDomainInput$,
  UpdateDomainOutput$,
  UpdateExperiment$,
  UpdateExperimentCommand,
  UpdateExperimentInput$,
  UpdateExperimentOutput$,
  UpdateIntegration$,
  UpdateIntegrationCommand,
  UpdateIntegrationInput$,
  UpdateIntegrationOutput$,
  UpdateLookup$,
  UpdateLookupCommand,
  UpdateLookupRequest$,
  UpdateLookupResponse$,
  UpdateOmniDashboard$,
  UpdateOmniDashboardCommand,
  UpdateOmniDashboardInput$,
  UpdateOmniDashboardOutput$,
  UpdateOmniSlo$,
  UpdateOmniSloCommand,
  UpdateOmniSloInput$,
  UpdateOmniSloOutput$,
  UpdateSpace$,
  UpdateSpaceCommand,
  UpdateSpaceInput$,
  UpdateSpaceOutput$,
  UpdateView$,
  UpdateViewCommand,
  UpdateViewRequest$,
  UpdateViewResponse$,
  ValidationException,
  ValidationException$,
  Verdict,
  VerdictCheck$,
  VerdictReasonCode,
  ViewSummary$,
  ViewType,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof CloudWatchOmniClient === "function");
assert(typeof CloudWatchOmni === "function");
// commands
assert(typeof BatchGetOmniSloReportCommand === "function");
assert(typeof BatchGetOmniSloReport$ === "object");
assert(typeof CompleteExperimentRunCommand === "function");
assert(typeof CompleteExperimentRun$ === "object");
assert(typeof CreateAccessGrantCommand === "function");
assert(typeof CreateAccessGrant$ === "object");
assert(typeof CreateAccessProfileCommand === "function");
assert(typeof CreateAccessProfile$ === "object");
assert(typeof CreateAlertCommand === "function");
assert(typeof CreateAlert$ === "object");
assert(typeof CreateDomainCommand === "function");
assert(typeof CreateDomain$ === "object");
assert(typeof CreateDomainAccessGrantForOrganizationCommand === "function");
assert(typeof CreateDomainAccessGrantForOrganization$ === "object");
assert(typeof CreateDomainForOrganizationCommand === "function");
assert(typeof CreateDomainForOrganization$ === "object");
assert(typeof CreateExperimentCommand === "function");
assert(typeof CreateExperiment$ === "object");
assert(typeof CreateIntegrationCommand === "function");
assert(typeof CreateIntegration$ === "object");
assert(typeof CreateLookupCommand === "function");
assert(typeof CreateLookup$ === "object");
assert(typeof CreateOmniDashboardCommand === "function");
assert(typeof CreateOmniDashboard$ === "object");
assert(typeof CreateOmniSloCommand === "function");
assert(typeof CreateOmniSlo$ === "object");
assert(typeof CreateOneTimeDeepLinkCodeCommand === "function");
assert(typeof CreateOneTimeDeepLinkCode$ === "object");
assert(typeof CreateProvisioningRolesForOrganizationCommand === "function");
assert(typeof CreateProvisioningRolesForOrganization$ === "object");
assert(typeof CreateSpaceCommand === "function");
assert(typeof CreateSpace$ === "object");
assert(typeof CreateViewCommand === "function");
assert(typeof CreateView$ === "object");
assert(typeof DeleteAccessGrantCommand === "function");
assert(typeof DeleteAccessGrant$ === "object");
assert(typeof DeleteAccessProfileCommand === "function");
assert(typeof DeleteAccessProfile$ === "object");
assert(typeof DeleteAlertCommand === "function");
assert(typeof DeleteAlert$ === "object");
assert(typeof DeleteDomainCommand === "function");
assert(typeof DeleteDomain$ === "object");
assert(typeof DeleteDomainAccessGrantForOrganizationCommand === "function");
assert(typeof DeleteDomainAccessGrantForOrganization$ === "object");
assert(typeof DeleteDomainForOrganizationCommand === "function");
assert(typeof DeleteDomainForOrganization$ === "object");
assert(typeof DeleteExperimentCommand === "function");
assert(typeof DeleteExperiment$ === "object");
assert(typeof DeleteExperimentRunCommand === "function");
assert(typeof DeleteExperimentRun$ === "object");
assert(typeof DeleteIntegrationCommand === "function");
assert(typeof DeleteIntegration$ === "object");
assert(typeof DeleteLookupCommand === "function");
assert(typeof DeleteLookup$ === "object");
assert(typeof DeleteOmniDashboardCommand === "function");
assert(typeof DeleteOmniDashboard$ === "object");
assert(typeof DeleteOmniSloCommand === "function");
assert(typeof DeleteOmniSlo$ === "object");
assert(typeof DeleteSpaceCommand === "function");
assert(typeof DeleteSpace$ === "object");
assert(typeof DeleteViewCommand === "function");
assert(typeof DeleteView$ === "object");
assert(typeof GetAccessGrantCommand === "function");
assert(typeof GetAccessGrant$ === "object");
assert(typeof GetAccessProfileCommand === "function");
assert(typeof GetAccessProfile$ === "object");
assert(typeof GetAlertCommand === "function");
assert(typeof GetAlert$ === "object");
assert(typeof GetContextGraphCommand === "function");
assert(typeof GetContextGraph$ === "object");
assert(typeof GetDomainCommand === "function");
assert(typeof GetDomain$ === "object");
assert(typeof GetDomainAccessGrantForOrganizationCommand === "function");
assert(typeof GetDomainAccessGrantForOrganization$ === "object");
assert(typeof GetDomainForOrganizationCommand === "function");
assert(typeof GetDomainForOrganization$ === "object");
assert(typeof GetExperimentCommand === "function");
assert(typeof GetExperiment$ === "object");
assert(typeof GetExperimentRunCommand === "function");
assert(typeof GetExperimentRun$ === "object");
assert(typeof GetIntegrationCommand === "function");
assert(typeof GetIntegration$ === "object");
assert(typeof GetIntelligenceConfigurationCommand === "function");
assert(typeof GetIntelligenceConfiguration$ === "object");
assert(typeof GetLookupCommand === "function");
assert(typeof GetLookup$ === "object");
assert(typeof GetLookupDataCommand === "function");
assert(typeof GetLookupData$ === "object");
assert(typeof GetOmniDashboardCommand === "function");
assert(typeof GetOmniDashboard$ === "object");
assert(typeof GetOmniSloCommand === "function");
assert(typeof GetOmniSlo$ === "object");
assert(typeof GetSpaceCommand === "function");
assert(typeof GetSpace$ === "object");
assert(typeof GetSpaceCredentialsForOrganizationCommand === "function");
assert(typeof GetSpaceCredentialsForOrganization$ === "object");
assert(typeof GetSpaceDataAccessCommand === "function");
assert(typeof GetSpaceDataAccess$ === "object");
assert(typeof GetTelemetryQueryResultsCommand === "function");
assert(typeof GetTelemetryQueryResults$ === "object");
assert(typeof GetViewCommand === "function");
assert(typeof GetView$ === "object");
assert(typeof ListAccessGrantsCommand === "function");
assert(typeof ListAccessGrants$ === "object");
assert(typeof ListAccessProfilesCommand === "function");
assert(typeof ListAccessProfiles$ === "object");
assert(typeof ListAlertsCommand === "function");
assert(typeof ListAlerts$ === "object");
assert(typeof ListAnomaliesCommand === "function");
assert(typeof ListAnomalies$ === "object");
assert(typeof ListDomainAccessGrantsForOrganizationCommand === "function");
assert(typeof ListDomainAccessGrantsForOrganization$ === "object");
assert(typeof ListDomainsCommand === "function");
assert(typeof ListDomains$ === "object");
assert(typeof ListExperimentRunsCommand === "function");
assert(typeof ListExperimentRuns$ === "object");
assert(typeof ListExperimentsCommand === "function");
assert(typeof ListExperiments$ === "object");
assert(typeof ListIntegrationsCommand === "function");
assert(typeof ListIntegrations$ === "object");
assert(typeof ListLookupsCommand === "function");
assert(typeof ListLookups$ === "object");
assert(typeof ListObservationsCommand === "function");
assert(typeof ListObservations$ === "object");
assert(typeof ListOmniDashboardsCommand === "function");
assert(typeof ListOmniDashboards$ === "object");
assert(typeof ListOmniSlosCommand === "function");
assert(typeof ListOmniSlos$ === "object");
assert(typeof ListSpacesCommand === "function");
assert(typeof ListSpaces$ === "object");
assert(typeof ListSpacesForOrganizationCommand === "function");
assert(typeof ListSpacesForOrganization$ === "object");
assert(typeof ListTelemetryFieldsCommand === "function");
assert(typeof ListTelemetryFields$ === "object");
assert(typeof ListTelemetryQuerySessionsCommand === "function");
assert(typeof ListTelemetryQuerySessions$ === "object");
assert(typeof ListViewsCommand === "function");
assert(typeof ListViews$ === "object");
assert(typeof PutExperimentRunResultsCommand === "function");
assert(typeof PutExperimentRunResults$ === "object");
assert(typeof PutIntelligenceConfigurationCommand === "function");
assert(typeof PutIntelligenceConfiguration$ === "object");
assert(typeof SearchPrincipalsCommand === "function");
assert(typeof SearchPrincipals$ === "object");
assert(typeof StartExperimentRunCommand === "function");
assert(typeof StartExperimentRun$ === "object");
assert(typeof StartTelemetryQueryCommand === "function");
assert(typeof StartTelemetryQuery$ === "object");
assert(typeof StartTelemetryQuerySessionCommand === "function");
assert(typeof StartTelemetryQuerySession$ === "object");
assert(typeof StopExperimentRunCommand === "function");
assert(typeof StopExperimentRun$ === "object");
assert(typeof StopTelemetryQueryCommand === "function");
assert(typeof StopTelemetryQuery$ === "object");
assert(typeof StopTelemetryQuerySessionCommand === "function");
assert(typeof StopTelemetryQuerySession$ === "object");
assert(typeof SubmitFeedbackCommand === "function");
assert(typeof SubmitFeedback$ === "object");
assert(typeof UpdateAccessProfileCommand === "function");
assert(typeof UpdateAccessProfile$ === "object");
assert(typeof UpdateAlertCommand === "function");
assert(typeof UpdateAlert$ === "object");
assert(typeof UpdateDomainCommand === "function");
assert(typeof UpdateDomain$ === "object");
assert(typeof UpdateDomainForOrganizationCommand === "function");
assert(typeof UpdateDomainForOrganization$ === "object");
assert(typeof UpdateExperimentCommand === "function");
assert(typeof UpdateExperiment$ === "object");
assert(typeof UpdateIntegrationCommand === "function");
assert(typeof UpdateIntegration$ === "object");
assert(typeof UpdateLookupCommand === "function");
assert(typeof UpdateLookup$ === "object");
assert(typeof UpdateOmniDashboardCommand === "function");
assert(typeof UpdateOmniDashboard$ === "object");
assert(typeof UpdateOmniSloCommand === "function");
assert(typeof UpdateOmniSlo$ === "object");
assert(typeof UpdateSpaceCommand === "function");
assert(typeof UpdateSpace$ === "object");
assert(typeof UpdateViewCommand === "function");
assert(typeof UpdateView$ === "object");
// structural schemas
assert(typeof AccessGrant$ === "object");
assert(typeof AccessGrantPrincipal$ === "object");
assert(typeof AccessGrantPrincipalAttribute$ === "object");
assert(typeof AccessGrantSummary$ === "object");
assert(typeof AccessProfile$ === "object");
assert(typeof AccessProfileSummary$ === "object");
assert(typeof AgentCoreEvaluationRole$ === "object");
assert(typeof AgentCoreEvaluationRoleConfiguration$ === "object");
assert(typeof AgentCoreRuntimeDefinition$ === "object");
assert(typeof AgentCoreRuntimeTarget$ === "object");
assert(typeof Alert$ === "object");
assert(typeof AlertCondition$ === "object");
assert(typeof AlertEvaluation$ === "object");
assert(typeof AlertFilterCriteria$ === "object");
assert(typeof AlertRuleQuery$ === "object");
assert(typeof AlertStateData$ === "object");
assert(typeof AlertStateInfo$ === "object");
assert(typeof AlertSummary$ === "object");
assert(typeof Anomaly$ === "object");
assert(typeof ApiKeyCredential$ === "object");
assert(typeof AutoInvestigationEntry$ === "object");
assert(typeof AwsCredentials$ === "object");
assert(typeof BatchEvaluationProgress$ === "object");
assert(typeof BatchGetOmniSloReportInput$ === "object");
assert(typeof BatchGetOmniSloReportOutput$ === "object");
assert(typeof CaseCriterion$ === "object");
assert(typeof CaseEvaluatorResult$ === "object");
assert(typeof CaseTurn$ === "object");
assert(typeof CaseWriteResult$ === "object");
assert(typeof CompleteExperimentRunInput$ === "object");
assert(typeof CompleteExperimentRunOutput$ === "object");
assert(typeof ContributorSummary$ === "object");
assert(typeof ControlBound$ === "object");
assert(typeof ControlSource$ === "object");
assert(typeof CreateAccessGrantInput$ === "object");
assert(typeof CreateAccessGrantOutput$ === "object");
assert(typeof CreateAccessProfileInput$ === "object");
assert(typeof CreateAccessProfileOutput$ === "object");
assert(typeof CreateAlertInput$ === "object");
assert(typeof CreateAlertOutput$ === "object");
assert(typeof CreateDomainAccessGrantForOrganizationInput$ === "object");
assert(typeof CreateDomainAccessGrantForOrganizationOutput$ === "object");
assert(typeof CreateDomainForOrganizationInput$ === "object");
assert(typeof CreateDomainForOrganizationOutput$ === "object");
assert(typeof CreateDomainInput$ === "object");
assert(typeof CreateDomainOutput$ === "object");
assert(typeof CreateExperimentInput$ === "object");
assert(typeof CreateExperimentOutput$ === "object");
assert(typeof CreateIntegrationInput$ === "object");
assert(typeof CreateIntegrationOutput$ === "object");
assert(typeof CreateLookupRequest$ === "object");
assert(typeof CreateLookupResponse$ === "object");
assert(typeof CreateOmniDashboardInput$ === "object");
assert(typeof CreateOmniDashboardOutput$ === "object");
assert(typeof CreateOmniSloInput$ === "object");
assert(typeof CreateOmniSloOutput$ === "object");
assert(typeof CreateOneTimeDeepLinkCodeInput$ === "object");
assert(typeof CreateOneTimeDeepLinkCodeOutput$ === "object");
assert(typeof CreateProvisioningRolesForOrganizationInput$ === "object");
assert(typeof CreateProvisioningRolesForOrganizationOutput$ === "object");
assert(typeof CreateSpaceInput$ === "object");
assert(typeof CreateSpaceOutput$ === "object");
assert(typeof CreateViewRequest$ === "object");
assert(typeof CreateViewResponse$ === "object");
assert(typeof CustomTarget$ === "object");
assert(typeof DataAccessTarget$ === "object");
assert(typeof DatasetExperimentConfig$ === "object");
assert(typeof DatasetIntegrationRole$ === "object");
assert(typeof DeleteAccessGrantInput$ === "object");
assert(typeof DeleteAccessGrantOutput$ === "object");
assert(typeof DeleteAccessProfileInput$ === "object");
assert(typeof DeleteAccessProfileOutput$ === "object");
assert(typeof DeleteAlertInput$ === "object");
assert(typeof DeleteAlertOutput$ === "object");
assert(typeof DeleteDomainAccessGrantForOrganizationInput$ === "object");
assert(typeof DeleteDomainAccessGrantForOrganizationOutput$ === "object");
assert(typeof DeleteDomainForOrganizationInput$ === "object");
assert(typeof DeleteDomainForOrganizationOutput$ === "object");
assert(typeof DeleteDomainInput$ === "object");
assert(typeof DeleteDomainOutput$ === "object");
assert(typeof DeleteExperimentInput$ === "object");
assert(typeof DeleteExperimentOutput$ === "object");
assert(typeof DeleteExperimentRunInput$ === "object");
assert(typeof DeleteExperimentRunOutput$ === "object");
assert(typeof DeleteIntegrationInput$ === "object");
assert(typeof DeleteIntegrationOutput$ === "object");
assert(typeof DeleteLookupRequest$ === "object");
assert(typeof DeleteLookupResponse$ === "object");
assert(typeof DeleteOmniDashboardInput$ === "object");
assert(typeof DeleteOmniDashboardOutput$ === "object");
assert(typeof DeleteOmniSloInput$ === "object");
assert(typeof DeleteOmniSloOutput$ === "object");
assert(typeof DeleteSpaceInput$ === "object");
assert(typeof DeleteSpaceOutput$ === "object");
assert(typeof DeleteViewRequest$ === "object");
assert(typeof DeleteViewResponse$ === "object");
assert(typeof Domain$ === "object");
assert(typeof DomainSummary$ === "object");
assert(typeof Edge$ === "object");
assert(typeof EdgeFilters$ === "object");
assert(typeof EdgeProperties$ === "object");
assert(typeof EdgeTrafficStats$ === "object");
assert(typeof EncryptionConfiguration$ === "object");
assert(typeof EvaluatorCount$ === "object");
assert(typeof EvaluatorCriterion$ === "object");
assert(typeof EvaluatorMetric$ === "object");
assert(typeof EvaluatorRef$ === "object");
assert(typeof Evidence$ === "object");
assert(typeof EvidenceDetails$ === "object");
assert(typeof EvidenceMeasurement$ === "object");
assert(typeof ExperimentCaseResult$ === "object");
assert(typeof ExperimentCaseSummary$ === "object");
assert(typeof ExperimentConfig$ === "object");
assert(typeof ExperimentDetails$ === "object");
assert(typeof ExperimentEvaluator$ === "object");
assert(typeof ExperimentProducer$ === "object");
assert(typeof ExperimentRule$ === "object");
assert(typeof ExperimentRunDataset$ === "object");
assert(typeof ExperimentRunDetails$ === "object");
assert(typeof ExperimentRunSummary$ === "object");
assert(typeof ExperimentSummary$ === "object");
assert(typeof ExperimentTarget$ === "object");
assert(typeof Field$ === "object");
assert(typeof GateBound$ === "object");
assert(typeof GetAccessGrantInput$ === "object");
assert(typeof GetAccessGrantOutput$ === "object");
assert(typeof GetAccessProfileInput$ === "object");
assert(typeof GetAccessProfileOutput$ === "object");
assert(typeof GetAlertInput$ === "object");
assert(typeof GetAlertOutput$ === "object");
assert(typeof GetContextGraphInput$ === "object");
assert(typeof GetContextGraphOutput$ === "object");
assert(typeof GetDomainAccessGrantForOrganizationInput$ === "object");
assert(typeof GetDomainAccessGrantForOrganizationOutput$ === "object");
assert(typeof GetDomainForOrganizationInput$ === "object");
assert(typeof GetDomainForOrganizationOutput$ === "object");
assert(typeof GetDomainInput$ === "object");
assert(typeof GetDomainOutput$ === "object");
assert(typeof GetExperimentInput$ === "object");
assert(typeof GetExperimentOutput$ === "object");
assert(typeof GetExperimentRunInput$ === "object");
assert(typeof GetExperimentRunOutput$ === "object");
assert(typeof GetIntegrationInput$ === "object");
assert(typeof GetIntegrationOutput$ === "object");
assert(typeof GetIntelligenceConfigurationInput$ === "object");
assert(typeof GetIntelligenceConfigurationOutput$ === "object");
assert(typeof GetLookupDataRequest$ === "object");
assert(typeof GetLookupDataResponse$ === "object");
assert(typeof GetLookupRequest$ === "object");
assert(typeof GetLookupResponse$ === "object");
assert(typeof GetOmniDashboardInput$ === "object");
assert(typeof GetOmniDashboardOutput$ === "object");
assert(typeof GetOmniSloInput$ === "object");
assert(typeof GetOmniSloOutput$ === "object");
assert(typeof GetSpaceCredentialsForOrganizationInput$ === "object");
assert(typeof GetSpaceCredentialsForOrganizationOutput$ === "object");
assert(typeof GetSpaceDataAccessInput$ === "object");
assert(typeof GetSpaceDataAccessOutput$ === "object");
assert(typeof GetSpaceInput$ === "object");
assert(typeof GetSpaceOutput$ === "object");
assert(typeof GetTelemetryQueryResultsRequest$ === "object");
assert(typeof GetTelemetryQueryResultsResponse$ === "object");
assert(typeof GetViewRequest$ === "object");
assert(typeof GetViewResponse$ === "object");
assert(typeof HttpsEndpointDefinition$ === "object");
assert(typeof HttpsEndpointTarget$ === "object");
assert(typeof IdentityCenterConfiguration$ === "object");
assert(typeof IdentityCenterCrossRegionConfiguration$ === "object");
assert(typeof IdentityProviderConfiguration$ === "object");
assert(typeof Integration$ === "object");
assert(typeof IntegrationCredential$ === "object");
assert(typeof IntegrationIdentifier$ === "object");
assert(typeof IntelligenceNotificationFilter$ === "object");
assert(typeof IntelligenceNotificationTarget$ === "object");
assert(typeof IntelligenceNotificationTargetEntry$ === "object");
assert(typeof IntelligenceTimeRange$ === "object");
assert(typeof KeyFilter$ === "object");
assert(typeof LatestPassedFilter$ === "object");
assert(typeof ListAccessGrantsInput$ === "object");
assert(typeof ListAccessGrantsOutput$ === "object");
assert(typeof ListAccessProfilesInput$ === "object");
assert(typeof ListAccessProfilesOutput$ === "object");
assert(typeof ListAlertsInput$ === "object");
assert(typeof ListAlertsOutput$ === "object");
assert(typeof ListAnomaliesInput$ === "object");
assert(typeof ListAnomaliesOutput$ === "object");
assert(typeof ListDomainAccessGrantsForOrganizationInput$ === "object");
assert(typeof ListDomainAccessGrantsForOrganizationOutput$ === "object");
assert(typeof ListDomainsInput$ === "object");
assert(typeof ListDomainsOutput$ === "object");
assert(typeof ListExperimentRunsInput$ === "object");
assert(typeof ListExperimentRunsOutput$ === "object");
assert(typeof ListExperimentsInput$ === "object");
assert(typeof ListExperimentsOutput$ === "object");
assert(typeof ListIntegrationsInput$ === "object");
assert(typeof ListIntegrationsOutput$ === "object");
assert(typeof ListLookupsRequest$ === "object");
assert(typeof ListLookupsResponse$ === "object");
assert(typeof ListObservationsInput$ === "object");
assert(typeof ListObservationsOutput$ === "object");
assert(typeof ListOmniDashboardsInput$ === "object");
assert(typeof ListOmniDashboardsOutput$ === "object");
assert(typeof ListOmniSlosInput$ === "object");
assert(typeof ListOmniSlosOutput$ === "object");
assert(typeof ListSpacesForOrganizationInput$ === "object");
assert(typeof ListSpacesForOrganizationOutput$ === "object");
assert(typeof ListSpacesInput$ === "object");
assert(typeof ListSpacesOutput$ === "object");
assert(typeof ListTelemetryFieldsRequest$ === "object");
assert(typeof ListTelemetryFieldsResponse$ === "object");
assert(typeof ListTelemetryQuerySessionsRequest$ === "object");
assert(typeof ListTelemetryQuerySessionsResponse$ === "object");
assert(typeof ListViewsRequest$ === "object");
assert(typeof ListViewsResponse$ === "object");
assert(typeof LogEvidenceDetails$ === "object");
assert(typeof LogMetadata$ === "object");
assert(typeof LookupSummary$ === "object");
assert(typeof Metadata$ === "object");
assert(typeof MetricCountDrop$ === "object");
assert(typeof MetricEvidenceDetails$ === "object");
assert(typeof MetricMetadata$ === "object");
assert(typeof MetricSemantics$ === "object");
assert(typeof MetricSignalLoss$ === "object");
assert(typeof MetricSignalOnset$ === "object");
assert(typeof NoData$ === "object");
assert(typeof Node$ === "object");
assert(typeof NodeFilters$ === "object");
assert(typeof NodeProperties$ === "object");
assert(typeof NodeSemantics$ === "object");
assert(typeof NotificationRule$ === "object");
assert(typeof NotificationTarget$ === "object");
assert(typeof NotificationTrigger$ === "object");
assert(typeof OAuthClientCredential$ === "object");
assert(typeof OAuthCodeCredential$ === "object");
assert(typeof Observation$ === "object");
assert(typeof ObservationFilters$ === "object");
assert(typeof ObservationNode$ === "object");
assert(typeof OmniDashboard$ === "object");
assert(typeof OmniDashboardSummary$ === "object");
assert(typeof OmniSlo$ === "object");
assert(typeof OmniSloSummary$ === "object");
assert(typeof OrganizationAccessGrant$ === "object");
assert(typeof OrganizationAccessGrantPrincipal$ === "object");
assert(typeof OrganizationAccessGrantSummary$ === "object");
assert(typeof OrganizationDomain$ === "object");
assert(typeof PartialResults$ === "object");
assert(typeof PrincipalSearchResult$ === "object");
assert(typeof ProfileMetadata$ === "object");
assert(typeof ProvisioningRole$ === "object");
assert(typeof PutExperimentRunResultsInput$ === "object");
assert(typeof PutExperimentRunResultsOutput$ === "object");
assert(typeof PutIntelligenceConfigurationInput$ === "object");
assert(typeof PutIntelligenceConfigurationOutput$ === "object");
assert(typeof QueryStatistics$ === "object");
assert(typeof RelatedChange$ === "object");
assert(typeof ReportedRunInfo$ === "object");
assert(typeof ResourceScope$ === "object");
assert(typeof RowScope$ === "object");
assert(typeof Rule$ === "object");
assert(typeof RuleThreshold$ === "object");
assert(typeof RunGate$ === "object");
assert(typeof RunMetric$ === "object");
assert(typeof RunTraceStats$ === "object");
assert(typeof ScopedActions$ === "object");
assert(typeof ScoringError$ === "object");
assert(typeof SearchPrincipalsInput$ === "object");
assert(typeof SearchPrincipalsOutput$ === "object");
assert(typeof SessionSummary$ === "object");
assert(typeof Sli$ === "object");
assert(typeof SliEvents$ === "object");
assert(typeof SliPeriodCondition$ === "object");
assert(typeof SliPeriods$ === "object");
assert(typeof SloAlertCondition$ === "object");
assert(typeof SloBurnRateCondition$ === "object");
assert(typeof SloCalendarWindow$ === "object");
assert(typeof SloErrorBudget$ === "object");
assert(typeof SloErrorBudgetCondition$ === "object");
assert(typeof SloFilterCriteria$ === "object");
assert(typeof SloObjective$ === "object");
assert(typeof SloReport$ === "object");
assert(typeof SloReportBurnRate$ === "object");
assert(typeof SloReportBurnRateInput$ === "object");
assert(typeof SloReportError$ === "object");
assert(typeof SloReportState$ === "object");
assert(typeof SloRollingWindow$ === "object");
assert(typeof SloRule$ === "object");
assert(typeof SloServiceAttributes$ === "object");
assert(typeof SloStateInfo$ === "object");
assert(typeof SloStateTransitionMeasurement$ === "object");
assert(typeof SloTimeWindow$ === "object");
assert(typeof Space$ === "object");
assert(typeof SpaceCredentialRequestContext$ === "object");
assert(typeof SpaceDataAccessRole$ === "object");
assert(typeof SpaceDataAccessRoleConfiguration$ === "object");
assert(typeof SpaceIdentityCenterConfiguration$ === "object");
assert(typeof SpaceSummary$ === "object");
assert(typeof StartExperimentRunInput$ === "object");
assert(typeof StartExperimentRunOutput$ === "object");
assert(typeof StartTelemetryQueryRequest$ === "object");
assert(typeof StartTelemetryQueryResponse$ === "object");
assert(typeof StartTelemetryQuerySessionRequest$ === "object");
assert(typeof StartTelemetryQuerySessionResponse$ === "object");
assert(typeof StopExperimentRunInput$ === "object");
assert(typeof StopExperimentRunOutput$ === "object");
assert(typeof StopTelemetryQueryRequest$ === "object");
assert(typeof StopTelemetryQueryResponse$ === "object");
assert(typeof StopTelemetryQuerySessionRequest$ === "object");
assert(typeof StopTelemetryQuerySessionResponse$ === "object");
assert(typeof SubmitFeedbackInput$ === "object");
assert(typeof SubmitFeedbackOutput$ === "object");
assert(typeof TargetConfig$ === "object");
assert(typeof TargetDefinition$ === "object");
assert(typeof TelemetryRule$ === "object");
assert(typeof TelemetrySample$ === "object");
assert(typeof TopContributor$ === "object");
assert(typeof TraceAttributeStats$ === "object");
assert(typeof TraceAttributeValue$ === "object");
assert(typeof TraceEvidenceDetails$ === "object");
assert(typeof TraceMetadata$ === "object");
assert(typeof TraceMetricStats$ === "object");
assert(typeof UpdateAccessProfileInput$ === "object");
assert(typeof UpdateAccessProfileOutput$ === "object");
assert(typeof UpdateAlertInput$ === "object");
assert(typeof UpdateAlertOutput$ === "object");
assert(typeof UpdateDomainForOrganizationInput$ === "object");
assert(typeof UpdateDomainForOrganizationOutput$ === "object");
assert(typeof UpdateDomainInput$ === "object");
assert(typeof UpdateDomainOutput$ === "object");
assert(typeof UpdateExperimentInput$ === "object");
assert(typeof UpdateExperimentOutput$ === "object");
assert(typeof UpdateIntegrationInput$ === "object");
assert(typeof UpdateIntegrationOutput$ === "object");
assert(typeof UpdateLookupRequest$ === "object");
assert(typeof UpdateLookupResponse$ === "object");
assert(typeof UpdateOmniDashboardInput$ === "object");
assert(typeof UpdateOmniDashboardOutput$ === "object");
assert(typeof UpdateOmniSloInput$ === "object");
assert(typeof UpdateOmniSloOutput$ === "object");
assert(typeof UpdateSpaceInput$ === "object");
assert(typeof UpdateSpaceOutput$ === "object");
assert(typeof UpdateViewRequest$ === "object");
assert(typeof UpdateViewResponse$ === "object");
assert(typeof VerdictCheck$ === "object");
assert(typeof ViewSummary$ === "object");
// enums
assert(typeof AccessGrantPermission === "object");
assert(typeof AccessGrantPrincipalType === "object");
assert(typeof AccessGrantType === "object");
assert(typeof AccessProfileType === "object");
assert(typeof AlertSortField === "object");
assert(typeof AlertSortOrder === "object");
assert(typeof AlertState === "object");
assert(typeof AnomalySignalType === "object");
assert(typeof AssumeStatus === "object");
assert(typeof AuthType === "object");
assert(typeof CaseExecutionStatus === "object");
assert(typeof CaseStatus === "object");
assert(typeof CaseStatusReason === "object");
assert(typeof Comparator === "object");
assert(typeof DatasetSourceType === "object");
assert(typeof DeltaMode === "object");
assert(typeof DomainStatus === "object");
assert(typeof EdgeType === "object");
assert(typeof EncryptionStrategy === "object");
assert(typeof ExperimentRunSource === "object");
assert(typeof ExperimentRunStatus === "object");
assert(typeof ExperimentRunStatusReason === "object");
assert(typeof ExperimentType === "object");
assert(typeof IdentityProvider === "object");
assert(typeof IntegrationStatus === "object");
assert(typeof IntegrationType === "object");
assert(typeof IntelligenceNotificationTargetType === "object");
assert(typeof MetricAggregationTemporality === "object");
assert(typeof MetricMonotonicity === "object");
assert(typeof NodeCategory === "object");
assert(typeof NodeType === "object");
assert(typeof NotificationStatus === "object");
assert(typeof NotificationTargetType === "object");
assert(typeof ObservationSeverity === "object");
assert(typeof ObservationStatus === "object");
assert(typeof OrganizationCredentialType === "object");
assert(typeof OrganizationGrantPermission === "object");
assert(typeof OrganizationGrantPrincipalType === "object");
assert(typeof PrincipalType === "object");
assert(typeof ProducerKind === "object");
assert(typeof QueryLanguage === "object");
assert(typeof QueryStatus === "object");
assert(typeof RatingScale === "object");
assert(typeof RelatedChangeType === "object");
assert(typeof RowScopeOperator === "object");
assert(typeof RuleSource === "object");
assert(typeof RunRole === "object");
assert(typeof Scope === "object");
assert(typeof ScoreDirection === "object");
assert(typeof ScoringErrorCode === "object");
assert(typeof Severity === "object");
assert(typeof Signal === "object");
assert(typeof SignalType === "object");
assert(typeof SloBudgetUnit === "object");
assert(typeof SloCalendarUnit === "object");
assert(typeof SloReportErrorCode === "object");
assert(typeof SloSortField === "object");
assert(typeof SloSortOrder === "object");
assert(typeof SloState === "object");
assert(typeof SloWeekDay === "object");
assert(typeof Source === "object");
assert(typeof SpaceDataAccessRoleManagedPolicy === "object");
assert(typeof SpaceStatus === "object");
assert(typeof TelemetryType === "object");
assert(typeof ThresholdMode === "object");
assert(typeof TraceAttributeName === "object");
assert(typeof TraceMetricName === "object");
assert(typeof TraceStatsStatus === "object");
assert(typeof TraceStatsStatusReason === "object");
assert(typeof TruncatedField === "object");
assert(typeof Verdict === "object");
assert(typeof VerdictReasonCode === "object");
assert(typeof ViewType === "object");
// errors
assert(AccessDeniedException.prototype instanceof CloudWatchOmniServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof CloudWatchOmniServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof CloudWatchOmniServiceException);
assert(typeof InternalServerException$ === "object");
assert(PolicyTooLargeException.prototype instanceof CloudWatchOmniServiceException);
assert(typeof PolicyTooLargeException$ === "object");
assert(ResourceNotFoundException.prototype instanceof CloudWatchOmniServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof CloudWatchOmniServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof CloudWatchOmniServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof CloudWatchOmniServiceException);
assert(typeof ValidationException$ === "object");
assert(CloudWatchOmniServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateGetContextGraph === "function");
assert(typeof paginateGetTelemetryQueryResults === "function");
assert(typeof paginateListAccessGrants === "function");
assert(typeof paginateListAccessProfiles === "function");
assert(typeof paginateListAlerts === "function");
assert(typeof paginateListAnomalies === "function");
assert(typeof paginateListDomainAccessGrantsForOrganization === "function");
assert(typeof paginateListDomains === "function");
assert(typeof paginateListExperimentRuns === "function");
assert(typeof paginateListExperiments === "function");
assert(typeof paginateListIntegrations === "function");
assert(typeof paginateListLookups === "function");
assert(typeof paginateListObservations === "function");
assert(typeof paginateListOmniDashboards === "function");
assert(typeof paginateListOmniSlos === "function");
assert(typeof paginateListSpaces === "function");
assert(typeof paginateListSpacesForOrganization === "function");
assert(typeof paginateListTelemetryFields === "function");
assert(typeof paginateListTelemetryQuerySessions === "function");
assert(typeof paginateListViews === "function");
assert(typeof paginateSearchPrincipals === "function");
console.log(`CloudWatchOmni index test passed.`);
