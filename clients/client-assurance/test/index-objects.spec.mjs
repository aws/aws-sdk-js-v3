import {
  AcceptInvitation$,
  AcceptInvitationCommand,
  AcceptInvitationInput$,
  AcceptInvitationOutput$,
  AccessDeniedException,
  AccessDeniedException$,
  AccountOutcome$,
  ActionCallDetail$,
  ActivityAggregationLevel,
  AggregationLevel,
  AnnotationSummary$,
  AssessmentFilter$,
  AssessmentFilterName,
  AssessmentJournalRecord$,
  AssessmentMode,
  AssessmentOutcomeDataPoint$,
  AssessmentOutcomeEntry$,
  AssessmentOutcomePeriod,
  AssessmentOutcomeStat,
  AssessmentPhase,
  AssessmentReportContentType,
  AssessmentStatus,
  AssessmentSummary$,
  AssessmentTrigger,
  AssignmentScope$,
  AssignPermissionSet$,
  AssignPermissionSetCommand,
  AssignPermissionSetInput$,
  AssignPermissionSetOutput$,
  Assurance,
  AssuranceClient,
  AssuranceServiceException,
  BatchGetComment$,
  BatchGetCommentCommand,
  BatchGetCommentError$,
  BatchGetCommentInput$,
  BatchGetCommentOutput$,
  BatchGetControl$,
  BatchGetControlCommand,
  BatchGetControlError$,
  BatchGetControlInput$,
  BatchGetControlOutput$,
  BatchGetTask$,
  BatchGetTaskCommand,
  BatchGetTaskError$,
  BatchGetTaskInput$,
  BatchGetTaskOutput$,
  Chat$,
  ChatAuthor,
  ChatChunkEvent$,
  ChatCommand,
  ChatErrorEvent$,
  ChatEventStream$,
  ChatInput$,
  ChatMessage$,
  ChatOutput$,
  ChatResponseEvent$,
  ChatSessionSummary$,
  ChatToolCallEvent$,
  Comment$,
  CommentFilter$,
  CommentFilterName,
  CommentKey$,
  CommentSummary$,
  ComplianceStatus,
  ConflictException,
  ConflictException$,
  ConnectionFilter$,
  ConnectionFilterName,
  ConnectionItem$,
  ConnectionItemKind,
  ConnectionProviderConfig$,
  ConnectionProviderKey$,
  ConnectionStatus,
  ConnectionType,
  Control$,
  ControlGroup$,
  ControlGroupSummary$,
  ControlKey$,
  ControlReference$,
  ControlReferenceDetail$,
  ControlSummary$,
  ControlType,
  CoverageStatus,
  CreateComment$,
  CreateCommentCommand,
  CreateCommentInput$,
  CreateCommentOutput$,
  CreateControl$,
  CreateControlCommand,
  CreateControlGroup$,
  CreateControlGroupCommand,
  CreateControlGroupInput$,
  CreateControlGroupOutput$,
  CreateControlInput$,
  CreateControlOutput$,
  CreateEnvironment$,
  CreateEnvironmentCommand,
  CreateEnvironmentConnection$,
  CreateEnvironmentConnectionCommand,
  CreateEnvironmentConnectionInput$,
  CreateEnvironmentConnectionOutput$,
  CreateEnvironmentInput$,
  CreateEnvironmentOutput$,
  CreateFramework$,
  CreateFrameworkCommand,
  CreateFrameworkInput$,
  CreateFrameworkOutput$,
  CreateInvitation$,
  CreateInvitationCommand,
  CreateInvitationInput$,
  CreateInvitationOutput$,
  CreatePermissionSet$,
  CreatePermissionSetCommand,
  CreatePermissionSetInput$,
  CreatePermissionSetOutput$,
  CreateProject$,
  CreateProjectCommand,
  CreateProjectInput$,
  CreateProjectOutput$,
  DeleteComment$,
  DeleteCommentCommand,
  DeleteCommentInput$,
  DeleteCommentOutput$,
  DeleteControl$,
  DeleteControlCommand,
  DeleteControlGroup$,
  DeleteControlGroupCommand,
  DeleteControlGroupInput$,
  DeleteControlGroupOutput$,
  DeleteControlInput$,
  DeleteControlOutput$,
  DeleteEnvironment$,
  DeleteEnvironmentCommand,
  DeleteEnvironmentConnection$,
  DeleteEnvironmentConnectionCommand,
  DeleteEnvironmentConnectionInput$,
  DeleteEnvironmentConnectionOutput$,
  DeleteEnvironmentInput$,
  DeleteEnvironmentOutput$,
  DeleteEvidence$,
  DeleteEvidenceCommand,
  DeleteEvidenceInput$,
  DeleteEvidenceOutput$,
  DeleteFramework$,
  DeleteFrameworkCommand,
  DeleteFrameworkInput$,
  DeleteFrameworkOutput$,
  DeleteInvitation$,
  DeleteInvitationCommand,
  DeleteInvitationInput$,
  DeleteInvitationOutput$,
  DeletePermissionSet$,
  DeletePermissionSetCommand,
  DeletePermissionSetInput$,
  DeletePermissionSetOutput$,
  DeleteProject$,
  DeleteProjectCommand,
  DeleteProjectInput$,
  DeleteProjectOutput$,
  DeregisterOrganizationDelegatedAdmin$,
  DeregisterOrganizationDelegatedAdminCommand,
  DeregisterOrganizationDelegatedAdminInput$,
  DeregisterOrganizationDelegatedAdminOutput$,
  DisableFramework$,
  DisableFrameworkCommand,
  DisableFrameworkInput$,
  DisableFrameworkOutput$,
  DiscoveredResource$,
  EnabledFrameworkFilter$,
  EnabledFrameworkFilterName,
  EnabledFrameworkSummary$,
  EnableFramework$,
  EnableFrameworkCommand,
  EnableFrameworkInput$,
  EnableFrameworkOutput$,
  Environment$,
  EnvironmentConnectionSummary$,
  EnvironmentLookup$,
  EnvironmentScope,
  EnvironmentStatus,
  EnvironmentSummary$,
  EvidenceFilter$,
  EvidenceFilterName,
  EvidencePurpose,
  EvidenceStatus,
  EvidenceSummary$,
  ExportFailureReason,
  ExportStatus,
  Framework$,
  FrameworkSummary$,
  FrameworkType,
  GetAnnotation$,
  GetAnnotationCommand,
  GetAnnotationInput$,
  GetAnnotationOutput$,
  GetAssessment$,
  GetAssessmentCommand,
  GetAssessmentInput$,
  GetAssessmentOutput$,
  GetAssessmentReportContent$,
  GetAssessmentReportContentCommand,
  GetAssessmentReportContentInput$,
  GetAssessmentReportContentOutput$,
  GetAssessmentReportExport$,
  GetAssessmentReportExportCommand,
  GetAssessmentReportExportInput$,
  GetAssessmentReportExportOutput$,
  GetChatMessages$,
  GetChatMessagesCommand,
  GetChatMessagesInput$,
  GetChatMessagesOutput$,
  GetComment$,
  GetCommentCommand,
  GetCommentInput$,
  GetCommentOutput$,
  GetControl$,
  GetControlCommand,
  GetControlGroup$,
  GetControlGroupCommand,
  GetControlGroupInput$,
  GetControlGroupOutput$,
  GetControlInput$,
  GetControlOutput$,
  GetControlStatus$,
  GetControlStatusCommand,
  GetControlStatusInput$,
  GetControlStatusOutput$,
  GetEnvironment$,
  GetEnvironmentCommand,
  GetEnvironmentInput$,
  GetEnvironmentOutput$,
  GetEvidence$,
  GetEvidenceCommand,
  GetEvidenceContent$,
  GetEvidenceContentCommand,
  GetEvidenceContentInput$,
  GetEvidenceContentOutput$,
  GetEvidenceInput$,
  GetEvidenceOutput$,
  GetFramework$,
  GetFrameworkCommand,
  GetFrameworkInput$,
  GetFrameworkOutput$,
  GetInvitation$,
  GetInvitationCommand,
  GetInvitationInput$,
  GetInvitationOutput$,
  GetPermissionSet$,
  GetPermissionSetCommand,
  GetPermissionSetInput$,
  GetPermissionSetOutput$,
  GetProject$,
  GetProjectCommand,
  GetProjectInput$,
  GetProjectOutput$,
  GetResourceActivitiesQueryResults$,
  GetResourceActivitiesQueryResultsCommand,
  GetResourceActivitiesQueryResultsInput$,
  GetResourceActivitiesQueryResultsOutput$,
  GetTask$,
  GetTaskCommand,
  GetTaskInput$,
  GetTaskOutput$,
  GitHubConnectionConfig$,
  GitHubConnectionDetails$,
  GitHubConnectionKey$,
  IdentityStoreConfig$,
  IdentityStoreInfo$,
  IdentityStoreUpdate$,
  InboundInvitationSummary$,
  IntegrityException,
  IntegrityException$,
  InternalServerException,
  InternalServerException$,
  InvitationStatus,
  InvitationSummary$,
  JournalRecordType,
  LinkMode,
  LinkSource,
  ListAssessmentAnnotations$,
  ListAssessmentAnnotationsCommand,
  ListAssessmentAnnotationsInput$,
  ListAssessmentAnnotationsOutput$,
  ListAssessmentJournalRecords$,
  ListAssessmentJournalRecordsCommand,
  ListAssessmentJournalRecordsInput$,
  ListAssessmentJournalRecordsOutput$,
  ListAssessmentOutcomes$,
  ListAssessmentOutcomesCommand,
  ListAssessmentOutcomesInput$,
  ListAssessmentOutcomesOutput$,
  ListAssessments$,
  ListAssessmentsCommand,
  ListAssessmentsInput$,
  ListAssessmentsOutput$,
  ListChatSessions$,
  ListChatSessionsCommand,
  ListChatSessionsInput$,
  ListChatSessionsOutput$,
  ListComments$,
  ListCommentsCommand,
  ListCommentsInput$,
  ListCommentsOutput$,
  ListConnectionItems$,
  ListConnectionItemsCommand,
  ListConnectionItemsInput$,
  ListConnectionItemsOutput$,
  ListControlGroups$,
  ListControlGroupsCommand,
  ListControlGroupsInput$,
  ListControlGroupsOutput$,
  ListControlResources$,
  ListControlResourcesCommand,
  ListControlResourcesInput$,
  ListControlResourcesOutput$,
  ListControls$,
  ListControlsCommand,
  ListControlsInput$,
  ListControlsOutput$,
  ListDiscoveredResources$,
  ListDiscoveredResourcesCommand,
  ListDiscoveredResourcesInput$,
  ListDiscoveredResourcesOutput$,
  ListEnabledFrameworks$,
  ListEnabledFrameworksCommand,
  ListEnabledFrameworksInput$,
  ListEnabledFrameworksOutput$,
  ListEnvironmentConnections$,
  ListEnvironmentConnectionsCommand,
  ListEnvironmentConnectionsInput$,
  ListEnvironmentConnectionsOutput$,
  ListEnvironments$,
  ListEnvironmentsCommand,
  ListEnvironmentsInput$,
  ListEnvironmentsOutput$,
  ListEvidence$,
  ListEvidenceAnnotations$,
  ListEvidenceAnnotationsCommand,
  ListEvidenceAnnotationsInput$,
  ListEvidenceAnnotationsOutput$,
  ListEvidenceCommand,
  ListEvidenceInput$,
  ListEvidenceOutput$,
  ListFrameworks$,
  ListFrameworksCommand,
  ListFrameworksInput$,
  ListFrameworksOutput$,
  ListInboundInvitations$,
  ListInboundInvitationsCommand,
  ListInboundInvitationsInput$,
  ListInboundInvitationsOutput$,
  ListOutboundInvitations$,
  ListOutboundInvitationsCommand,
  ListOutboundInvitationsInput$,
  ListOutboundInvitationsOutput$,
  ListPermissionSetAssignments$,
  ListPermissionSetAssignmentsCommand,
  ListPermissionSetAssignmentsInput$,
  ListPermissionSetAssignmentsOutput$,
  ListPermissionSets$,
  ListPermissionSetsCommand,
  ListPermissionSetsInput$,
  ListPermissionSetsOutput$,
  ListProjects$,
  ListProjectsCommand,
  ListProjectsInput$,
  ListProjectsOutput$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceInput$,
  ListTagsForResourceOutput$,
  ListTaskHistory$,
  ListTaskHistoryCommand,
  ListTaskHistoryInput$,
  ListTaskHistoryOutput$,
  ListTasks$,
  ListTasksCommand,
  ListTasksInput$,
  ListTasksOutput$,
  OrganizationalUnitIdsUpdate$,
  OrganizationSummary$,
  paginateGetChatMessages,
  paginateGetResourceActivitiesQueryResults,
  paginateListAssessmentAnnotations,
  paginateListAssessmentJournalRecords,
  paginateListAssessmentOutcomes,
  paginateListAssessments,
  paginateListChatSessions,
  paginateListComments,
  paginateListConnectionItems,
  paginateListControlGroups,
  paginateListControlResources,
  paginateListControls,
  paginateListDiscoveredResources,
  paginateListEnabledFrameworks,
  paginateListEnvironmentConnections,
  paginateListEnvironments,
  paginateListEvidence,
  paginateListEvidenceAnnotations,
  paginateListFrameworks,
  paginateListInboundInvitations,
  paginateListOutboundInvitations,
  paginateListPermissionSetAssignments,
  paginateListPermissionSets,
  paginateListProjects,
  paginateListTaskHistory,
  paginateListTasks,
  PermissionSetAssignment$,
  PermissionSetDetail$,
  PermissionSetSummary$,
  PrincipalType,
  ProjectSummary$,
  PublishFramework$,
  PublishFrameworkCommand,
  PublishFrameworkInput$,
  PublishFrameworkOutput$,
  PutControlStatusOverride$,
  PutControlStatusOverrideCommand,
  PutControlStatusOverrideInput$,
  PutControlStatusOverrideOutput$,
  PutEvidence$,
  PutEvidenceCommand,
  PutEvidenceInput$,
  PutEvidenceOutput$,
  RegisterOrganizationDelegatedAdmin$,
  RegisterOrganizationDelegatedAdminCommand,
  RegisterOrganizationDelegatedAdminInput$,
  RegisterOrganizationDelegatedAdminOutput$,
  RejectInvitation$,
  RejectInvitationCommand,
  RejectInvitationInput$,
  RejectInvitationOutput$,
  ReleaseStatus,
  Requirement$,
  RequirementComplianceStatus,
  RequirementStatus$,
  ResourceAccessType,
  ResourceActivitiesEntry$,
  ResourceActivitiesFilter$,
  ResourceActivitiesFilterName,
  ResourceActivitiesQueryStatus,
  ResourceCallDetail$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  RevokePermissionSet$,
  RevokePermissionSetCommand,
  RevokePermissionSetInput$,
  RevokePermissionSetOutput$,
  S3ConnectionConfig$,
  S3ConnectionDetails$,
  S3ConnectionKey$,
  ScopeType,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SessionDetail$,
  SharePointConnectionConfig$,
  SharePointConnectionDetails$,
  SharePointConnectionKey$,
  StartAssessment$,
  StartAssessmentCommand,
  StartAssessmentInput$,
  StartAssessmentOutput$,
  StartAssessmentReportExport$,
  StartAssessmentReportExportCommand,
  StartAssessmentReportExportInput$,
  StartAssessmentReportExportOutput$,
  StartResourceActivitiesQuery$,
  StartResourceActivitiesQueryCommand,
  StartResourceActivitiesQueryInput$,
  StartResourceActivitiesQueryOutput$,
  StatusOverride$,
  StatusOverrideType,
  Tag$,
  TagResource$,
  TagResourceCommand,
  TagResourceInput$,
  TagResourceOutput$,
  Task$,
  TaskFilter$,
  TaskFilterName,
  TaskHistoryEntry$,
  TaskKey$,
  TaskPriority,
  TaskStatus,
  TaskSummary$,
  ThrottlingException,
  ThrottlingException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceInput$,
  UntagResourceOutput$,
  UpdateComment$,
  UpdateCommentCommand,
  UpdateCommentInput$,
  UpdateCommentOutput$,
  UpdateControl$,
  UpdateControlCommand,
  UpdateControlGroup$,
  UpdateControlGroupCommand,
  UpdateControlGroupInput$,
  UpdateControlGroupOutput$,
  UpdateControlInput$,
  UpdateControlOutput$,
  UpdateEnvironment$,
  UpdateEnvironmentCommand,
  UpdateEnvironmentInput$,
  UpdateEnvironmentOutput$,
  UpdateEvidence$,
  UpdateEvidenceCommand,
  UpdateEvidenceInput$,
  UpdateEvidenceOutput$,
  UpdateFramework$,
  UpdateFrameworkCommand,
  UpdateFrameworkInput$,
  UpdateFrameworkOutput$,
  UpdatePermissionSet$,
  UpdatePermissionSetCommand,
  UpdatePermissionSetInput$,
  UpdatePermissionSetOutput$,
  UpdateProject$,
  UpdateProjectCommand,
  UpdateProjectInput$,
  UpdateProjectOutput$,
  UpdateTask$,
  UpdateTaskCommand,
  UpdateTaskInput$,
  UpdateTaskOutput$,
  ValidationException,
  ValidationException$,
  WorkflowType,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof AssuranceClient === "function");
assert(typeof Assurance === "function");
// commands
assert(typeof AcceptInvitationCommand === "function");
assert(typeof AcceptInvitation$ === "object");
assert(typeof AssignPermissionSetCommand === "function");
assert(typeof AssignPermissionSet$ === "object");
assert(typeof BatchGetCommentCommand === "function");
assert(typeof BatchGetComment$ === "object");
assert(typeof BatchGetControlCommand === "function");
assert(typeof BatchGetControl$ === "object");
assert(typeof BatchGetTaskCommand === "function");
assert(typeof BatchGetTask$ === "object");
assert(typeof ChatCommand === "function");
assert(typeof Chat$ === "object");
assert(typeof CreateCommentCommand === "function");
assert(typeof CreateComment$ === "object");
assert(typeof CreateControlCommand === "function");
assert(typeof CreateControl$ === "object");
assert(typeof CreateControlGroupCommand === "function");
assert(typeof CreateControlGroup$ === "object");
assert(typeof CreateEnvironmentCommand === "function");
assert(typeof CreateEnvironment$ === "object");
assert(typeof CreateEnvironmentConnectionCommand === "function");
assert(typeof CreateEnvironmentConnection$ === "object");
assert(typeof CreateFrameworkCommand === "function");
assert(typeof CreateFramework$ === "object");
assert(typeof CreateInvitationCommand === "function");
assert(typeof CreateInvitation$ === "object");
assert(typeof CreatePermissionSetCommand === "function");
assert(typeof CreatePermissionSet$ === "object");
assert(typeof CreateProjectCommand === "function");
assert(typeof CreateProject$ === "object");
assert(typeof DeleteCommentCommand === "function");
assert(typeof DeleteComment$ === "object");
assert(typeof DeleteControlCommand === "function");
assert(typeof DeleteControl$ === "object");
assert(typeof DeleteControlGroupCommand === "function");
assert(typeof DeleteControlGroup$ === "object");
assert(typeof DeleteEnvironmentCommand === "function");
assert(typeof DeleteEnvironment$ === "object");
assert(typeof DeleteEnvironmentConnectionCommand === "function");
assert(typeof DeleteEnvironmentConnection$ === "object");
assert(typeof DeleteEvidenceCommand === "function");
assert(typeof DeleteEvidence$ === "object");
assert(typeof DeleteFrameworkCommand === "function");
assert(typeof DeleteFramework$ === "object");
assert(typeof DeleteInvitationCommand === "function");
assert(typeof DeleteInvitation$ === "object");
assert(typeof DeletePermissionSetCommand === "function");
assert(typeof DeletePermissionSet$ === "object");
assert(typeof DeleteProjectCommand === "function");
assert(typeof DeleteProject$ === "object");
assert(typeof DeregisterOrganizationDelegatedAdminCommand === "function");
assert(typeof DeregisterOrganizationDelegatedAdmin$ === "object");
assert(typeof DisableFrameworkCommand === "function");
assert(typeof DisableFramework$ === "object");
assert(typeof EnableFrameworkCommand === "function");
assert(typeof EnableFramework$ === "object");
assert(typeof GetAnnotationCommand === "function");
assert(typeof GetAnnotation$ === "object");
assert(typeof GetAssessmentCommand === "function");
assert(typeof GetAssessment$ === "object");
assert(typeof GetAssessmentReportContentCommand === "function");
assert(typeof GetAssessmentReportContent$ === "object");
assert(typeof GetAssessmentReportExportCommand === "function");
assert(typeof GetAssessmentReportExport$ === "object");
assert(typeof GetChatMessagesCommand === "function");
assert(typeof GetChatMessages$ === "object");
assert(typeof GetCommentCommand === "function");
assert(typeof GetComment$ === "object");
assert(typeof GetControlCommand === "function");
assert(typeof GetControl$ === "object");
assert(typeof GetControlGroupCommand === "function");
assert(typeof GetControlGroup$ === "object");
assert(typeof GetControlStatusCommand === "function");
assert(typeof GetControlStatus$ === "object");
assert(typeof GetEnvironmentCommand === "function");
assert(typeof GetEnvironment$ === "object");
assert(typeof GetEvidenceCommand === "function");
assert(typeof GetEvidence$ === "object");
assert(typeof GetEvidenceContentCommand === "function");
assert(typeof GetEvidenceContent$ === "object");
assert(typeof GetFrameworkCommand === "function");
assert(typeof GetFramework$ === "object");
assert(typeof GetInvitationCommand === "function");
assert(typeof GetInvitation$ === "object");
assert(typeof GetPermissionSetCommand === "function");
assert(typeof GetPermissionSet$ === "object");
assert(typeof GetProjectCommand === "function");
assert(typeof GetProject$ === "object");
assert(typeof GetResourceActivitiesQueryResultsCommand === "function");
assert(typeof GetResourceActivitiesQueryResults$ === "object");
assert(typeof GetTaskCommand === "function");
assert(typeof GetTask$ === "object");
assert(typeof ListAssessmentAnnotationsCommand === "function");
assert(typeof ListAssessmentAnnotations$ === "object");
assert(typeof ListAssessmentJournalRecordsCommand === "function");
assert(typeof ListAssessmentJournalRecords$ === "object");
assert(typeof ListAssessmentOutcomesCommand === "function");
assert(typeof ListAssessmentOutcomes$ === "object");
assert(typeof ListAssessmentsCommand === "function");
assert(typeof ListAssessments$ === "object");
assert(typeof ListChatSessionsCommand === "function");
assert(typeof ListChatSessions$ === "object");
assert(typeof ListCommentsCommand === "function");
assert(typeof ListComments$ === "object");
assert(typeof ListConnectionItemsCommand === "function");
assert(typeof ListConnectionItems$ === "object");
assert(typeof ListControlGroupsCommand === "function");
assert(typeof ListControlGroups$ === "object");
assert(typeof ListControlResourcesCommand === "function");
assert(typeof ListControlResources$ === "object");
assert(typeof ListControlsCommand === "function");
assert(typeof ListControls$ === "object");
assert(typeof ListDiscoveredResourcesCommand === "function");
assert(typeof ListDiscoveredResources$ === "object");
assert(typeof ListEnabledFrameworksCommand === "function");
assert(typeof ListEnabledFrameworks$ === "object");
assert(typeof ListEnvironmentConnectionsCommand === "function");
assert(typeof ListEnvironmentConnections$ === "object");
assert(typeof ListEnvironmentsCommand === "function");
assert(typeof ListEnvironments$ === "object");
assert(typeof ListEvidenceCommand === "function");
assert(typeof ListEvidence$ === "object");
assert(typeof ListEvidenceAnnotationsCommand === "function");
assert(typeof ListEvidenceAnnotations$ === "object");
assert(typeof ListFrameworksCommand === "function");
assert(typeof ListFrameworks$ === "object");
assert(typeof ListInboundInvitationsCommand === "function");
assert(typeof ListInboundInvitations$ === "object");
assert(typeof ListOutboundInvitationsCommand === "function");
assert(typeof ListOutboundInvitations$ === "object");
assert(typeof ListPermissionSetAssignmentsCommand === "function");
assert(typeof ListPermissionSetAssignments$ === "object");
assert(typeof ListPermissionSetsCommand === "function");
assert(typeof ListPermissionSets$ === "object");
assert(typeof ListProjectsCommand === "function");
assert(typeof ListProjects$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof ListTaskHistoryCommand === "function");
assert(typeof ListTaskHistory$ === "object");
assert(typeof ListTasksCommand === "function");
assert(typeof ListTasks$ === "object");
assert(typeof PublishFrameworkCommand === "function");
assert(typeof PublishFramework$ === "object");
assert(typeof PutControlStatusOverrideCommand === "function");
assert(typeof PutControlStatusOverride$ === "object");
assert(typeof PutEvidenceCommand === "function");
assert(typeof PutEvidence$ === "object");
assert(typeof RegisterOrganizationDelegatedAdminCommand === "function");
assert(typeof RegisterOrganizationDelegatedAdmin$ === "object");
assert(typeof RejectInvitationCommand === "function");
assert(typeof RejectInvitation$ === "object");
assert(typeof RevokePermissionSetCommand === "function");
assert(typeof RevokePermissionSet$ === "object");
assert(typeof StartAssessmentCommand === "function");
assert(typeof StartAssessment$ === "object");
assert(typeof StartAssessmentReportExportCommand === "function");
assert(typeof StartAssessmentReportExport$ === "object");
assert(typeof StartResourceActivitiesQueryCommand === "function");
assert(typeof StartResourceActivitiesQuery$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateCommentCommand === "function");
assert(typeof UpdateComment$ === "object");
assert(typeof UpdateControlCommand === "function");
assert(typeof UpdateControl$ === "object");
assert(typeof UpdateControlGroupCommand === "function");
assert(typeof UpdateControlGroup$ === "object");
assert(typeof UpdateEnvironmentCommand === "function");
assert(typeof UpdateEnvironment$ === "object");
assert(typeof UpdateEvidenceCommand === "function");
assert(typeof UpdateEvidence$ === "object");
assert(typeof UpdateFrameworkCommand === "function");
assert(typeof UpdateFramework$ === "object");
assert(typeof UpdatePermissionSetCommand === "function");
assert(typeof UpdatePermissionSet$ === "object");
assert(typeof UpdateProjectCommand === "function");
assert(typeof UpdateProject$ === "object");
assert(typeof UpdateTaskCommand === "function");
assert(typeof UpdateTask$ === "object");
// structural schemas
assert(typeof AcceptInvitationInput$ === "object");
assert(typeof AcceptInvitationOutput$ === "object");
assert(typeof AccountOutcome$ === "object");
assert(typeof ActionCallDetail$ === "object");
assert(typeof AnnotationSummary$ === "object");
assert(typeof AssessmentFilter$ === "object");
assert(typeof AssessmentJournalRecord$ === "object");
assert(typeof AssessmentOutcomeDataPoint$ === "object");
assert(typeof AssessmentOutcomeEntry$ === "object");
assert(typeof AssessmentSummary$ === "object");
assert(typeof AssignmentScope$ === "object");
assert(typeof AssignPermissionSetInput$ === "object");
assert(typeof AssignPermissionSetOutput$ === "object");
assert(typeof BatchGetCommentError$ === "object");
assert(typeof BatchGetCommentInput$ === "object");
assert(typeof BatchGetCommentOutput$ === "object");
assert(typeof BatchGetControlError$ === "object");
assert(typeof BatchGetControlInput$ === "object");
assert(typeof BatchGetControlOutput$ === "object");
assert(typeof BatchGetTaskError$ === "object");
assert(typeof BatchGetTaskInput$ === "object");
assert(typeof BatchGetTaskOutput$ === "object");
assert(typeof ChatChunkEvent$ === "object");
assert(typeof ChatErrorEvent$ === "object");
assert(typeof ChatEventStream$ === "object");
assert(typeof ChatInput$ === "object");
assert(typeof ChatMessage$ === "object");
assert(typeof ChatOutput$ === "object");
assert(typeof ChatResponseEvent$ === "object");
assert(typeof ChatSessionSummary$ === "object");
assert(typeof ChatToolCallEvent$ === "object");
assert(typeof Comment$ === "object");
assert(typeof CommentFilter$ === "object");
assert(typeof CommentKey$ === "object");
assert(typeof CommentSummary$ === "object");
assert(typeof ConnectionFilter$ === "object");
assert(typeof ConnectionItem$ === "object");
assert(typeof ConnectionProviderConfig$ === "object");
assert(typeof ConnectionProviderKey$ === "object");
assert(typeof Control$ === "object");
assert(typeof ControlGroup$ === "object");
assert(typeof ControlGroupSummary$ === "object");
assert(typeof ControlKey$ === "object");
assert(typeof ControlReference$ === "object");
assert(typeof ControlReferenceDetail$ === "object");
assert(typeof ControlSummary$ === "object");
assert(typeof CreateCommentInput$ === "object");
assert(typeof CreateCommentOutput$ === "object");
assert(typeof CreateControlGroupInput$ === "object");
assert(typeof CreateControlGroupOutput$ === "object");
assert(typeof CreateControlInput$ === "object");
assert(typeof CreateControlOutput$ === "object");
assert(typeof CreateEnvironmentConnectionInput$ === "object");
assert(typeof CreateEnvironmentConnectionOutput$ === "object");
assert(typeof CreateEnvironmentInput$ === "object");
assert(typeof CreateEnvironmentOutput$ === "object");
assert(typeof CreateFrameworkInput$ === "object");
assert(typeof CreateFrameworkOutput$ === "object");
assert(typeof CreateInvitationInput$ === "object");
assert(typeof CreateInvitationOutput$ === "object");
assert(typeof CreatePermissionSetInput$ === "object");
assert(typeof CreatePermissionSetOutput$ === "object");
assert(typeof CreateProjectInput$ === "object");
assert(typeof CreateProjectOutput$ === "object");
assert(typeof DeleteCommentInput$ === "object");
assert(typeof DeleteCommentOutput$ === "object");
assert(typeof DeleteControlGroupInput$ === "object");
assert(typeof DeleteControlGroupOutput$ === "object");
assert(typeof DeleteControlInput$ === "object");
assert(typeof DeleteControlOutput$ === "object");
assert(typeof DeleteEnvironmentConnectionInput$ === "object");
assert(typeof DeleteEnvironmentConnectionOutput$ === "object");
assert(typeof DeleteEnvironmentInput$ === "object");
assert(typeof DeleteEnvironmentOutput$ === "object");
assert(typeof DeleteEvidenceInput$ === "object");
assert(typeof DeleteEvidenceOutput$ === "object");
assert(typeof DeleteFrameworkInput$ === "object");
assert(typeof DeleteFrameworkOutput$ === "object");
assert(typeof DeleteInvitationInput$ === "object");
assert(typeof DeleteInvitationOutput$ === "object");
assert(typeof DeletePermissionSetInput$ === "object");
assert(typeof DeletePermissionSetOutput$ === "object");
assert(typeof DeleteProjectInput$ === "object");
assert(typeof DeleteProjectOutput$ === "object");
assert(typeof DeregisterOrganizationDelegatedAdminInput$ === "object");
assert(typeof DeregisterOrganizationDelegatedAdminOutput$ === "object");
assert(typeof DisableFrameworkInput$ === "object");
assert(typeof DisableFrameworkOutput$ === "object");
assert(typeof DiscoveredResource$ === "object");
assert(typeof EnabledFrameworkFilter$ === "object");
assert(typeof EnabledFrameworkSummary$ === "object");
assert(typeof EnableFrameworkInput$ === "object");
assert(typeof EnableFrameworkOutput$ === "object");
assert(typeof Environment$ === "object");
assert(typeof EnvironmentConnectionSummary$ === "object");
assert(typeof EnvironmentLookup$ === "object");
assert(typeof EnvironmentSummary$ === "object");
assert(typeof EvidenceFilter$ === "object");
assert(typeof EvidenceSummary$ === "object");
assert(typeof Framework$ === "object");
assert(typeof FrameworkSummary$ === "object");
assert(typeof GetAnnotationInput$ === "object");
assert(typeof GetAnnotationOutput$ === "object");
assert(typeof GetAssessmentInput$ === "object");
assert(typeof GetAssessmentOutput$ === "object");
assert(typeof GetAssessmentReportContentInput$ === "object");
assert(typeof GetAssessmentReportContentOutput$ === "object");
assert(typeof GetAssessmentReportExportInput$ === "object");
assert(typeof GetAssessmentReportExportOutput$ === "object");
assert(typeof GetChatMessagesInput$ === "object");
assert(typeof GetChatMessagesOutput$ === "object");
assert(typeof GetCommentInput$ === "object");
assert(typeof GetCommentOutput$ === "object");
assert(typeof GetControlGroupInput$ === "object");
assert(typeof GetControlGroupOutput$ === "object");
assert(typeof GetControlInput$ === "object");
assert(typeof GetControlOutput$ === "object");
assert(typeof GetControlStatusInput$ === "object");
assert(typeof GetControlStatusOutput$ === "object");
assert(typeof GetEnvironmentInput$ === "object");
assert(typeof GetEnvironmentOutput$ === "object");
assert(typeof GetEvidenceContentInput$ === "object");
assert(typeof GetEvidenceContentOutput$ === "object");
assert(typeof GetEvidenceInput$ === "object");
assert(typeof GetEvidenceOutput$ === "object");
assert(typeof GetFrameworkInput$ === "object");
assert(typeof GetFrameworkOutput$ === "object");
assert(typeof GetInvitationInput$ === "object");
assert(typeof GetInvitationOutput$ === "object");
assert(typeof GetPermissionSetInput$ === "object");
assert(typeof GetPermissionSetOutput$ === "object");
assert(typeof GetProjectInput$ === "object");
assert(typeof GetProjectOutput$ === "object");
assert(typeof GetResourceActivitiesQueryResultsInput$ === "object");
assert(typeof GetResourceActivitiesQueryResultsOutput$ === "object");
assert(typeof GetTaskInput$ === "object");
assert(typeof GetTaskOutput$ === "object");
assert(typeof GitHubConnectionConfig$ === "object");
assert(typeof GitHubConnectionDetails$ === "object");
assert(typeof GitHubConnectionKey$ === "object");
assert(typeof IdentityStoreConfig$ === "object");
assert(typeof IdentityStoreInfo$ === "object");
assert(typeof IdentityStoreUpdate$ === "object");
assert(typeof InboundInvitationSummary$ === "object");
assert(typeof InvitationSummary$ === "object");
assert(typeof ListAssessmentAnnotationsInput$ === "object");
assert(typeof ListAssessmentAnnotationsOutput$ === "object");
assert(typeof ListAssessmentJournalRecordsInput$ === "object");
assert(typeof ListAssessmentJournalRecordsOutput$ === "object");
assert(typeof ListAssessmentOutcomesInput$ === "object");
assert(typeof ListAssessmentOutcomesOutput$ === "object");
assert(typeof ListAssessmentsInput$ === "object");
assert(typeof ListAssessmentsOutput$ === "object");
assert(typeof ListChatSessionsInput$ === "object");
assert(typeof ListChatSessionsOutput$ === "object");
assert(typeof ListCommentsInput$ === "object");
assert(typeof ListCommentsOutput$ === "object");
assert(typeof ListConnectionItemsInput$ === "object");
assert(typeof ListConnectionItemsOutput$ === "object");
assert(typeof ListControlGroupsInput$ === "object");
assert(typeof ListControlGroupsOutput$ === "object");
assert(typeof ListControlResourcesInput$ === "object");
assert(typeof ListControlResourcesOutput$ === "object");
assert(typeof ListControlsInput$ === "object");
assert(typeof ListControlsOutput$ === "object");
assert(typeof ListDiscoveredResourcesInput$ === "object");
assert(typeof ListDiscoveredResourcesOutput$ === "object");
assert(typeof ListEnabledFrameworksInput$ === "object");
assert(typeof ListEnabledFrameworksOutput$ === "object");
assert(typeof ListEnvironmentConnectionsInput$ === "object");
assert(typeof ListEnvironmentConnectionsOutput$ === "object");
assert(typeof ListEnvironmentsInput$ === "object");
assert(typeof ListEnvironmentsOutput$ === "object");
assert(typeof ListEvidenceAnnotationsInput$ === "object");
assert(typeof ListEvidenceAnnotationsOutput$ === "object");
assert(typeof ListEvidenceInput$ === "object");
assert(typeof ListEvidenceOutput$ === "object");
assert(typeof ListFrameworksInput$ === "object");
assert(typeof ListFrameworksOutput$ === "object");
assert(typeof ListInboundInvitationsInput$ === "object");
assert(typeof ListInboundInvitationsOutput$ === "object");
assert(typeof ListOutboundInvitationsInput$ === "object");
assert(typeof ListOutboundInvitationsOutput$ === "object");
assert(typeof ListPermissionSetAssignmentsInput$ === "object");
assert(typeof ListPermissionSetAssignmentsOutput$ === "object");
assert(typeof ListPermissionSetsInput$ === "object");
assert(typeof ListPermissionSetsOutput$ === "object");
assert(typeof ListProjectsInput$ === "object");
assert(typeof ListProjectsOutput$ === "object");
assert(typeof ListTagsForResourceInput$ === "object");
assert(typeof ListTagsForResourceOutput$ === "object");
assert(typeof ListTaskHistoryInput$ === "object");
assert(typeof ListTaskHistoryOutput$ === "object");
assert(typeof ListTasksInput$ === "object");
assert(typeof ListTasksOutput$ === "object");
assert(typeof OrganizationalUnitIdsUpdate$ === "object");
assert(typeof OrganizationSummary$ === "object");
assert(typeof PermissionSetAssignment$ === "object");
assert(typeof PermissionSetDetail$ === "object");
assert(typeof PermissionSetSummary$ === "object");
assert(typeof ProjectSummary$ === "object");
assert(typeof PublishFrameworkInput$ === "object");
assert(typeof PublishFrameworkOutput$ === "object");
assert(typeof PutControlStatusOverrideInput$ === "object");
assert(typeof PutControlStatusOverrideOutput$ === "object");
assert(typeof PutEvidenceInput$ === "object");
assert(typeof PutEvidenceOutput$ === "object");
assert(typeof RegisterOrganizationDelegatedAdminInput$ === "object");
assert(typeof RegisterOrganizationDelegatedAdminOutput$ === "object");
assert(typeof RejectInvitationInput$ === "object");
assert(typeof RejectInvitationOutput$ === "object");
assert(typeof Requirement$ === "object");
assert(typeof RequirementStatus$ === "object");
assert(typeof ResourceActivitiesEntry$ === "object");
assert(typeof ResourceActivitiesFilter$ === "object");
assert(typeof ResourceCallDetail$ === "object");
assert(typeof RevokePermissionSetInput$ === "object");
assert(typeof RevokePermissionSetOutput$ === "object");
assert(typeof S3ConnectionConfig$ === "object");
assert(typeof S3ConnectionDetails$ === "object");
assert(typeof S3ConnectionKey$ === "object");
assert(typeof SessionDetail$ === "object");
assert(typeof SharePointConnectionConfig$ === "object");
assert(typeof SharePointConnectionDetails$ === "object");
assert(typeof SharePointConnectionKey$ === "object");
assert(typeof StartAssessmentInput$ === "object");
assert(typeof StartAssessmentOutput$ === "object");
assert(typeof StartAssessmentReportExportInput$ === "object");
assert(typeof StartAssessmentReportExportOutput$ === "object");
assert(typeof StartResourceActivitiesQueryInput$ === "object");
assert(typeof StartResourceActivitiesQueryOutput$ === "object");
assert(typeof StatusOverride$ === "object");
assert(typeof Tag$ === "object");
assert(typeof TagResourceInput$ === "object");
assert(typeof TagResourceOutput$ === "object");
assert(typeof Task$ === "object");
assert(typeof TaskFilter$ === "object");
assert(typeof TaskHistoryEntry$ === "object");
assert(typeof TaskKey$ === "object");
assert(typeof TaskSummary$ === "object");
assert(typeof UntagResourceInput$ === "object");
assert(typeof UntagResourceOutput$ === "object");
assert(typeof UpdateCommentInput$ === "object");
assert(typeof UpdateCommentOutput$ === "object");
assert(typeof UpdateControlGroupInput$ === "object");
assert(typeof UpdateControlGroupOutput$ === "object");
assert(typeof UpdateControlInput$ === "object");
assert(typeof UpdateControlOutput$ === "object");
assert(typeof UpdateEnvironmentInput$ === "object");
assert(typeof UpdateEnvironmentOutput$ === "object");
assert(typeof UpdateEvidenceInput$ === "object");
assert(typeof UpdateEvidenceOutput$ === "object");
assert(typeof UpdateFrameworkInput$ === "object");
assert(typeof UpdateFrameworkOutput$ === "object");
assert(typeof UpdatePermissionSetInput$ === "object");
assert(typeof UpdatePermissionSetOutput$ === "object");
assert(typeof UpdateProjectInput$ === "object");
assert(typeof UpdateProjectOutput$ === "object");
assert(typeof UpdateTaskInput$ === "object");
assert(typeof UpdateTaskOutput$ === "object");
// enums
assert(typeof ActivityAggregationLevel === "object");
assert(typeof AggregationLevel === "object");
assert(typeof AssessmentFilterName === "object");
assert(typeof AssessmentMode === "object");
assert(typeof AssessmentOutcomePeriod === "object");
assert(typeof AssessmentOutcomeStat === "object");
assert(typeof AssessmentPhase === "object");
assert(typeof AssessmentReportContentType === "object");
assert(typeof AssessmentStatus === "object");
assert(typeof AssessmentTrigger === "object");
assert(typeof ChatAuthor === "object");
assert(typeof CommentFilterName === "object");
assert(typeof ComplianceStatus === "object");
assert(typeof ConnectionFilterName === "object");
assert(typeof ConnectionItemKind === "object");
assert(typeof ConnectionStatus === "object");
assert(typeof ConnectionType === "object");
assert(typeof ControlType === "object");
assert(typeof CoverageStatus === "object");
assert(typeof EnabledFrameworkFilterName === "object");
assert(typeof EnvironmentScope === "object");
assert(typeof EnvironmentStatus === "object");
assert(typeof EvidenceFilterName === "object");
assert(typeof EvidencePurpose === "object");
assert(typeof EvidenceStatus === "object");
assert(typeof ExportFailureReason === "object");
assert(typeof ExportStatus === "object");
assert(typeof FrameworkType === "object");
assert(typeof InvitationStatus === "object");
assert(typeof JournalRecordType === "object");
assert(typeof LinkMode === "object");
assert(typeof LinkSource === "object");
assert(typeof PrincipalType === "object");
assert(typeof ReleaseStatus === "object");
assert(typeof RequirementComplianceStatus === "object");
assert(typeof ResourceAccessType === "object");
assert(typeof ResourceActivitiesFilterName === "object");
assert(typeof ResourceActivitiesQueryStatus === "object");
assert(typeof ScopeType === "object");
assert(typeof StatusOverrideType === "object");
assert(typeof TaskFilterName === "object");
assert(typeof TaskPriority === "object");
assert(typeof TaskStatus === "object");
assert(typeof WorkflowType === "object");
// errors
assert(AccessDeniedException.prototype instanceof AssuranceServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof AssuranceServiceException);
assert(typeof ConflictException$ === "object");
assert(IntegrityException.prototype instanceof AssuranceServiceException);
assert(typeof IntegrityException$ === "object");
assert(InternalServerException.prototype instanceof AssuranceServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof AssuranceServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof AssuranceServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof AssuranceServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof AssuranceServiceException);
assert(typeof ValidationException$ === "object");
assert(AssuranceServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateGetChatMessages === "function");
assert(typeof paginateGetResourceActivitiesQueryResults === "function");
assert(typeof paginateListAssessmentAnnotations === "function");
assert(typeof paginateListAssessmentJournalRecords === "function");
assert(typeof paginateListAssessmentOutcomes === "function");
assert(typeof paginateListAssessments === "function");
assert(typeof paginateListChatSessions === "function");
assert(typeof paginateListComments === "function");
assert(typeof paginateListConnectionItems === "function");
assert(typeof paginateListControlGroups === "function");
assert(typeof paginateListControlResources === "function");
assert(typeof paginateListControls === "function");
assert(typeof paginateListDiscoveredResources === "function");
assert(typeof paginateListEnabledFrameworks === "function");
assert(typeof paginateListEnvironmentConnections === "function");
assert(typeof paginateListEnvironments === "function");
assert(typeof paginateListEvidence === "function");
assert(typeof paginateListEvidenceAnnotations === "function");
assert(typeof paginateListFrameworks === "function");
assert(typeof paginateListInboundInvitations === "function");
assert(typeof paginateListOutboundInvitations === "function");
assert(typeof paginateListPermissionSetAssignments === "function");
assert(typeof paginateListPermissionSets === "function");
assert(typeof paginateListProjects === "function");
assert(typeof paginateListTaskHistory === "function");
assert(typeof paginateListTasks === "function");
console.log(`Assurance index test passed.`);
