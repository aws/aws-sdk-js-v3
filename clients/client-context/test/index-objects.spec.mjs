import {
  AcceptCurationProposal$,
  AcceptCurationProposalCommand,
  AcceptCurationProposalRequest$,
  AcceptCurationProposalResponse$,
  AccessConfig$,
  AccessControl,
  AccessControlConfig$,
  AccessControlEntry$,
  AccessDeniedException,
  AccessDeniedException$,
  AccessEffect,
  Activity,
  AgentContextStatus,
  AgentContextSummary$,
  AgenticRetrieve$,
  AgenticRetrieveAction$,
  AgenticRetrieveCommand,
  AgenticRetrieveFailure$,
  AgenticRetrieveRequest$,
  AgenticRetrieveResponse$,
  AgenticRetrieveResponseEvent$,
  AgenticRetrieveResultEvent$,
  AgenticRetrieveSourceRetriever$,
  AgenticRetrieveStep,
  AgenticRetrieveStepStatus,
  AgenticRetrieveStream$,
  AgenticRetrieveStreamCommand,
  AgenticRetrieveStreamOutput$,
  AgenticRetrieveStreamRequest$,
  AgenticRetrieveStreamResponse$,
  AgenticRetrieveTraceEvent$,
  AgenticRetrieveTraceEventAttributes$,
  AgenticRetrieveWarning$,
  AnalysisConfiguration$,
  AnyValue$,
  AssociateCurationPolicy$,
  AssociateCurationPolicyCommand,
  AssociateCurationPolicyRequest$,
  AssociateCurationPolicyResponse$,
  AuthorizationRequired$,
  CancelOntologyInduction$,
  CancelOntologyInductionCommand,
  CancelOntologyInductionRequest$,
  CancelOntologyInductionResponse$,
  CancelTask$,
  CancelTaskCommand,
  CancelTaskRequest$,
  CancelTaskResponse$,
  ChangeSetOperation$,
  ChangeSetReference$,
  ChangeSetStatus,
  ChangeSetSummary$,
  Citation$,
  ConflictException,
  ConflictException$,
  ConnectionFailure$,
  ConnectionFailureCode,
  ConnectionMapping$,
  ConnectionStatus,
  ConnectionSummary$,
  ConnectionType,
  Context,
  ContextAgentTracesStatus,
  ContextClient,
  ContextServiceException,
  CreateAgentContext$,
  CreateAgentContextCommand,
  CreateAgentContextRequest$,
  CreateAgentContextResponse$,
  CreateChangeSet$,
  CreateChangeSetCommand,
  CreateChangeSetRequest$,
  CreateChangeSetResponse$,
  CreateConnection$,
  CreateConnectionCommand,
  CreateConnectionRequest$,
  CreateConnectionResponse$,
  CreateCurationPolicy$,
  CreateCurationPolicyCommand,
  CreateCurationPolicyRequest$,
  CreateCurationPolicyResponse$,
  CreateCurationPolicyVersion$,
  CreateCurationPolicyVersionCommand,
  CreateCurationPolicyVersionRequest$,
  CreateCurationPolicyVersionResponse$,
  CreateOntology$,
  CreateOntologyCommand,
  CreateOntologyRequest$,
  CreateOntologyResponse$,
  CurationPolicyStatus,
  CurationPolicyStatusFilter,
  CurationPolicySummary$,
  CurationProposalStatus,
  CurationProposalSummary$,
  DataFilter$,
  DataSourceLocation$,
  DataSourceReference$,
  DataSourceScope$,
  DeleteAgentContext$,
  DeleteAgentContextCommand,
  DeleteAgentContextRequest$,
  DeleteAgentContextResponse$,
  DeleteConnection$,
  DeleteConnectionCommand,
  DeleteConnectionRequest$,
  DeleteConnectionResponse$,
  DeleteCurationPolicy$,
  DeleteCurationPolicyCommand,
  DeleteCurationPolicyRequest$,
  DeleteCurationPolicyResponse$,
  DeleteOntology$,
  DeleteOntologyCommand,
  DeleteOntologyInduction$,
  DeleteOntologyInductionCommand,
  DeleteOntologyInductionRequest$,
  DeleteOntologyInductionResponse$,
  DeleteOntologyRequest$,
  DeleteOntologyResponse$,
  DeleteOperation$,
  DeleteResourcePolicy$,
  DeleteResourcePolicyCommand,
  DeleteResourcePolicyRequest$,
  DeleteResourcePolicyResponse$,
  DeletionMode,
  DisassociateCurationPolicy$,
  DisassociateCurationPolicyCommand,
  DisassociateCurationPolicyRequest$,
  DisassociateCurationPolicyResponse$,
  DocumentContentType,
  EdgeIdentifier$,
  EmitTrace,
  EncryptionConfig$,
  EncryptionMode,
  Entity$,
  EntityResolutionConfig$,
  EntityResolutionStatus,
  EntityType,
  ExecuteSql$,
  ExecuteSqlCommand,
  ExecuteSqlRequest$,
  ExecuteSqlResponse$,
  Filter$,
  FilterAttribute$,
  FilterValue$,
  GetAgentContext$,
  GetAgentContextCommand,
  GetAgentContextRequest$,
  GetAgentContextResponse$,
  GetChangeSet$,
  GetChangeSetCommand,
  GetChangeSetRequest$,
  GetChangeSetResponse$,
  GetConnection$,
  GetConnectionCommand,
  GetConnectionRequest$,
  GetConnectionResponse$,
  GetCurationPolicy$,
  GetCurationPolicyCommand,
  GetCurationPolicyRequest$,
  GetCurationPolicyResponse$,
  GetCurationProposal$,
  GetCurationProposalCommand,
  GetCurationProposalRequest$,
  GetCurationProposalResponse$,
  GetOntology$,
  GetOntologyCommand,
  GetOntologyInduction$,
  GetOntologyInductionCommand,
  GetOntologyInductionRequest$,
  GetOntologyInductionResponse$,
  GetOntologyRequest$,
  GetOntologyResponse$,
  GetResourcePolicy$,
  GetResourcePolicyCommand,
  GetResourcePolicyRequest$,
  GetResourcePolicyResponse$,
  GetTask$,
  GetTaskCommand,
  GetTaskRequest$,
  GetTaskResponse$,
  GlueConnectionMapping$,
  IamRoleAccess$,
  ImportDataDictionaryTaskConfiguration$,
  ImportDataDictionaryTaskSummary$,
  ImportOntologyTaskConfiguration$,
  ImportOntologyTaskSummary$,
  ImportVerifiedQueriesTaskConfiguration$,
  ImportVerifiedQueriesTaskSummary$,
  IngestionConfig$,
  InputDocument$,
  InternalServerException,
  InternalServerException$,
  ListAgentContexts$,
  ListAgentContextsCommand,
  ListAgentContextsRequest$,
  ListAgentContextsResponse$,
  ListChangeSetOperations$,
  ListChangeSetOperationsCommand,
  ListChangeSetOperationsRequest$,
  ListChangeSetOperationsResponse$,
  ListChangeSets$,
  ListChangeSetsCommand,
  ListChangeSetsRequest$,
  ListChangeSetsResponse$,
  ListConnections$,
  ListConnectionsCommand,
  ListConnectionsRequest$,
  ListConnectionsResponse$,
  ListCurationPolicies$,
  ListCurationPoliciesCommand,
  ListCurationPoliciesRequest$,
  ListCurationPoliciesResponse$,
  ListCurationProposals$,
  ListCurationProposalsCommand,
  ListCurationProposalsRequest$,
  ListCurationProposalsResponse$,
  ListOntologies$,
  ListOntologiesCommand,
  ListOntologiesRequest$,
  ListOntologiesResponse$,
  ListOntologyInductions$,
  ListOntologyInductionsCommand,
  ListOntologyInductionsRequest$,
  ListOntologyInductionsResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  ListTasks$,
  ListTasksCommand,
  ListTasksRequest$,
  ListTasksResponse$,
  Message$,
  MessageRole,
  NeighborNode$,
  OntologyInductionDocument$,
  OntologyInductionDocumentContentType,
  OntologyInductionDocumentSummary$,
  OntologyInductionFailure$,
  OntologyInductionInputConfig$,
  OntologyInductionInputConfigSummary$,
  OntologyInductionStatus,
  OntologyInductionSummary$,
  OntologyMapping$,
  OntologyReference$,
  OntologyReferenceSummary$,
  OntologySourceFormat,
  OntologyStatus,
  OntologySummary$,
  OntologyValidationIssue$,
  paginateListAgentContexts,
  paginateListChangeSetOperations,
  paginateListChangeSets,
  paginateListConnections,
  paginateListCurationPolicies,
  paginateListCurationProposals,
  paginateListOntologies,
  paginateListOntologyInductions,
  paginateListTasks,
  paginateSearchAgentContext,
  paginateTraverseAgentContext,
  PathEdge$,
  PathSegment$,
  PrincipalType,
  PutOperation$,
  PutResourcePolicy$,
  PutResourcePolicyCommand,
  PutResourcePolicyRequest$,
  PutResourcePolicyResponse$,
  PutTrace$,
  PutTraceCommand,
  PutTraceRequest$,
  PutTraceResponse$,
  Reference$,
  RejectCurationProposal$,
  RejectCurationProposalCommand,
  RejectCurationProposalRequest$,
  RejectCurationProposalResponse$,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceSelector$,
  ResourceSubStatus,
  ResourceType,
  RetrievalConfiguration$,
  RetrievedContext$,
  RetrievedContextContent$,
  RetrievedContextEntityType,
  SearchAgentContext$,
  SearchAgentContextCommand,
  SearchAgentContextRequest$,
  SearchAgentContextResponse$,
  SearchAgentContextResultEntity$,
  SearchAgentContextType,
  SearchFilter$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SqlColumnMetadata$,
  SqlDataQuery$,
  SqlQuery$,
  SqlRow$,
  SqlTableReference$,
  SqlType,
  SqlValue$,
  StartOntologyInduction$,
  StartOntologyInductionCommand,
  StartOntologyInductionRequest$,
  StartOntologyInductionResponse$,
  StartTask$,
  StartTaskCommand,
  StartTaskRequest$,
  StartTaskResponse$,
  StatusReason$,
  StatusReasonCode,
  StreamRetrievalConfiguration$,
  SyncFrequency,
  SyncSchedule$,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  TagResourceResponse$,
  TaskDocument$,
  TaskInputConfiguration$,
  TaskInputConfigurationSummary$,
  TaskOutput$,
  TaskStatistics$,
  TaskStatus,
  TaskStatusReasonCode,
  TaskSummary$,
  TaskType,
  ThrottlingException,
  ThrottlingException$,
  TraceAnalysisConfig$,
  TraceAnalysisStatus,
  TraceFormat,
  TraversalDirection,
  TraversalStrategy$,
  TraverseAgentContext$,
  TraverseAgentContextCommand,
  TraverseAgentContextRequest$,
  TraverseAgentContextResponse$,
  TriggeringPolicy$,
  TrustedIdentitySource$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UntagResourceResponse$,
  UpdateAgentContext$,
  UpdateAgentContextCommand,
  UpdateAgentContextRequest$,
  UpdateAgentContextResponse$,
  UpdateChangeSet$,
  UpdateChangeSetCommand,
  UpdateChangeSetRequest$,
  UpdateChangeSetResponse$,
  UpdateConnection$,
  UpdateConnectionCommand,
  UpdateConnectionRequest$,
  UpdateConnectionResponse$,
  UpdateCurationPolicy$,
  UpdateCurationPolicyCommand,
  UpdateCurationPolicyRequest$,
  UpdateCurationPolicyResponse$,
  UpdateOperation$,
  ValidationException,
  ValidationException$,
  ValidationExceptionField$,
  ValidationExceptionReason,
  WorkforceSignInConfig$,
  WorkforceSignInStatus,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof ContextClient === "function");
assert(typeof Context === "function");
// commands
assert(typeof AcceptCurationProposalCommand === "function");
assert(typeof AcceptCurationProposal$ === "object");
assert(typeof AgenticRetrieveCommand === "function");
assert(typeof AgenticRetrieve$ === "object");
assert(typeof AgenticRetrieveStreamCommand === "function");
assert(typeof AgenticRetrieveStream$ === "object");
assert(typeof AssociateCurationPolicyCommand === "function");
assert(typeof AssociateCurationPolicy$ === "object");
assert(typeof CancelOntologyInductionCommand === "function");
assert(typeof CancelOntologyInduction$ === "object");
assert(typeof CancelTaskCommand === "function");
assert(typeof CancelTask$ === "object");
assert(typeof CreateAgentContextCommand === "function");
assert(typeof CreateAgentContext$ === "object");
assert(typeof CreateChangeSetCommand === "function");
assert(typeof CreateChangeSet$ === "object");
assert(typeof CreateConnectionCommand === "function");
assert(typeof CreateConnection$ === "object");
assert(typeof CreateCurationPolicyCommand === "function");
assert(typeof CreateCurationPolicy$ === "object");
assert(typeof CreateCurationPolicyVersionCommand === "function");
assert(typeof CreateCurationPolicyVersion$ === "object");
assert(typeof CreateOntologyCommand === "function");
assert(typeof CreateOntology$ === "object");
assert(typeof DeleteAgentContextCommand === "function");
assert(typeof DeleteAgentContext$ === "object");
assert(typeof DeleteConnectionCommand === "function");
assert(typeof DeleteConnection$ === "object");
assert(typeof DeleteCurationPolicyCommand === "function");
assert(typeof DeleteCurationPolicy$ === "object");
assert(typeof DeleteOntologyCommand === "function");
assert(typeof DeleteOntology$ === "object");
assert(typeof DeleteOntologyInductionCommand === "function");
assert(typeof DeleteOntologyInduction$ === "object");
assert(typeof DeleteResourcePolicyCommand === "function");
assert(typeof DeleteResourcePolicy$ === "object");
assert(typeof DisassociateCurationPolicyCommand === "function");
assert(typeof DisassociateCurationPolicy$ === "object");
assert(typeof ExecuteSqlCommand === "function");
assert(typeof ExecuteSql$ === "object");
assert(typeof GetAgentContextCommand === "function");
assert(typeof GetAgentContext$ === "object");
assert(typeof GetChangeSetCommand === "function");
assert(typeof GetChangeSet$ === "object");
assert(typeof GetConnectionCommand === "function");
assert(typeof GetConnection$ === "object");
assert(typeof GetCurationPolicyCommand === "function");
assert(typeof GetCurationPolicy$ === "object");
assert(typeof GetCurationProposalCommand === "function");
assert(typeof GetCurationProposal$ === "object");
assert(typeof GetOntologyCommand === "function");
assert(typeof GetOntology$ === "object");
assert(typeof GetOntologyInductionCommand === "function");
assert(typeof GetOntologyInduction$ === "object");
assert(typeof GetResourcePolicyCommand === "function");
assert(typeof GetResourcePolicy$ === "object");
assert(typeof GetTaskCommand === "function");
assert(typeof GetTask$ === "object");
assert(typeof ListAgentContextsCommand === "function");
assert(typeof ListAgentContexts$ === "object");
assert(typeof ListChangeSetOperationsCommand === "function");
assert(typeof ListChangeSetOperations$ === "object");
assert(typeof ListChangeSetsCommand === "function");
assert(typeof ListChangeSets$ === "object");
assert(typeof ListConnectionsCommand === "function");
assert(typeof ListConnections$ === "object");
assert(typeof ListCurationPoliciesCommand === "function");
assert(typeof ListCurationPolicies$ === "object");
assert(typeof ListCurationProposalsCommand === "function");
assert(typeof ListCurationProposals$ === "object");
assert(typeof ListOntologiesCommand === "function");
assert(typeof ListOntologies$ === "object");
assert(typeof ListOntologyInductionsCommand === "function");
assert(typeof ListOntologyInductions$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof ListTasksCommand === "function");
assert(typeof ListTasks$ === "object");
assert(typeof PutResourcePolicyCommand === "function");
assert(typeof PutResourcePolicy$ === "object");
assert(typeof PutTraceCommand === "function");
assert(typeof PutTrace$ === "object");
assert(typeof RejectCurationProposalCommand === "function");
assert(typeof RejectCurationProposal$ === "object");
assert(typeof SearchAgentContextCommand === "function");
assert(typeof SearchAgentContext$ === "object");
assert(typeof StartOntologyInductionCommand === "function");
assert(typeof StartOntologyInduction$ === "object");
assert(typeof StartTaskCommand === "function");
assert(typeof StartTask$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof TraverseAgentContextCommand === "function");
assert(typeof TraverseAgentContext$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateAgentContextCommand === "function");
assert(typeof UpdateAgentContext$ === "object");
assert(typeof UpdateChangeSetCommand === "function");
assert(typeof UpdateChangeSet$ === "object");
assert(typeof UpdateConnectionCommand === "function");
assert(typeof UpdateConnection$ === "object");
assert(typeof UpdateCurationPolicyCommand === "function");
assert(typeof UpdateCurationPolicy$ === "object");
// structural schemas
assert(typeof AcceptCurationProposalRequest$ === "object");
assert(typeof AcceptCurationProposalResponse$ === "object");
assert(typeof AccessConfig$ === "object");
assert(typeof AccessControlConfig$ === "object");
assert(typeof AccessControlEntry$ === "object");
assert(typeof AgentContextSummary$ === "object");
assert(typeof AgenticRetrieveAction$ === "object");
assert(typeof AgenticRetrieveFailure$ === "object");
assert(typeof AgenticRetrieveRequest$ === "object");
assert(typeof AgenticRetrieveResponse$ === "object");
assert(typeof AgenticRetrieveResponseEvent$ === "object");
assert(typeof AgenticRetrieveResultEvent$ === "object");
assert(typeof AgenticRetrieveSourceRetriever$ === "object");
assert(typeof AgenticRetrieveStreamOutput$ === "object");
assert(typeof AgenticRetrieveStreamRequest$ === "object");
assert(typeof AgenticRetrieveStreamResponse$ === "object");
assert(typeof AgenticRetrieveTraceEvent$ === "object");
assert(typeof AgenticRetrieveTraceEventAttributes$ === "object");
assert(typeof AgenticRetrieveWarning$ === "object");
assert(typeof AnalysisConfiguration$ === "object");
assert(typeof AnyValue$ === "object");
assert(typeof AssociateCurationPolicyRequest$ === "object");
assert(typeof AssociateCurationPolicyResponse$ === "object");
assert(typeof AuthorizationRequired$ === "object");
assert(typeof CancelOntologyInductionRequest$ === "object");
assert(typeof CancelOntologyInductionResponse$ === "object");
assert(typeof CancelTaskRequest$ === "object");
assert(typeof CancelTaskResponse$ === "object");
assert(typeof ChangeSetOperation$ === "object");
assert(typeof ChangeSetReference$ === "object");
assert(typeof ChangeSetSummary$ === "object");
assert(typeof Citation$ === "object");
assert(typeof ConnectionFailure$ === "object");
assert(typeof ConnectionMapping$ === "object");
assert(typeof ConnectionSummary$ === "object");
assert(typeof CreateAgentContextRequest$ === "object");
assert(typeof CreateAgentContextResponse$ === "object");
assert(typeof CreateChangeSetRequest$ === "object");
assert(typeof CreateChangeSetResponse$ === "object");
assert(typeof CreateConnectionRequest$ === "object");
assert(typeof CreateConnectionResponse$ === "object");
assert(typeof CreateCurationPolicyRequest$ === "object");
assert(typeof CreateCurationPolicyResponse$ === "object");
assert(typeof CreateCurationPolicyVersionRequest$ === "object");
assert(typeof CreateCurationPolicyVersionResponse$ === "object");
assert(typeof CreateOntologyRequest$ === "object");
assert(typeof CreateOntologyResponse$ === "object");
assert(typeof CurationPolicySummary$ === "object");
assert(typeof CurationProposalSummary$ === "object");
assert(typeof DataFilter$ === "object");
assert(typeof DataSourceLocation$ === "object");
assert(typeof DataSourceReference$ === "object");
assert(typeof DataSourceScope$ === "object");
assert(typeof DeleteAgentContextRequest$ === "object");
assert(typeof DeleteAgentContextResponse$ === "object");
assert(typeof DeleteConnectionRequest$ === "object");
assert(typeof DeleteConnectionResponse$ === "object");
assert(typeof DeleteCurationPolicyRequest$ === "object");
assert(typeof DeleteCurationPolicyResponse$ === "object");
assert(typeof DeleteOntologyInductionRequest$ === "object");
assert(typeof DeleteOntologyInductionResponse$ === "object");
assert(typeof DeleteOntologyRequest$ === "object");
assert(typeof DeleteOntologyResponse$ === "object");
assert(typeof DeleteOperation$ === "object");
assert(typeof DeleteResourcePolicyRequest$ === "object");
assert(typeof DeleteResourcePolicyResponse$ === "object");
assert(typeof DisassociateCurationPolicyRequest$ === "object");
assert(typeof DisassociateCurationPolicyResponse$ === "object");
assert(typeof EdgeIdentifier$ === "object");
assert(typeof EncryptionConfig$ === "object");
assert(typeof Entity$ === "object");
assert(typeof EntityResolutionConfig$ === "object");
assert(typeof ExecuteSqlRequest$ === "object");
assert(typeof ExecuteSqlResponse$ === "object");
assert(typeof Filter$ === "object");
assert(typeof FilterAttribute$ === "object");
assert(typeof FilterValue$ === "object");
assert(typeof GetAgentContextRequest$ === "object");
assert(typeof GetAgentContextResponse$ === "object");
assert(typeof GetChangeSetRequest$ === "object");
assert(typeof GetChangeSetResponse$ === "object");
assert(typeof GetConnectionRequest$ === "object");
assert(typeof GetConnectionResponse$ === "object");
assert(typeof GetCurationPolicyRequest$ === "object");
assert(typeof GetCurationPolicyResponse$ === "object");
assert(typeof GetCurationProposalRequest$ === "object");
assert(typeof GetCurationProposalResponse$ === "object");
assert(typeof GetOntologyInductionRequest$ === "object");
assert(typeof GetOntologyInductionResponse$ === "object");
assert(typeof GetOntologyRequest$ === "object");
assert(typeof GetOntologyResponse$ === "object");
assert(typeof GetResourcePolicyRequest$ === "object");
assert(typeof GetResourcePolicyResponse$ === "object");
assert(typeof GetTaskRequest$ === "object");
assert(typeof GetTaskResponse$ === "object");
assert(typeof GlueConnectionMapping$ === "object");
assert(typeof IamRoleAccess$ === "object");
assert(typeof ImportDataDictionaryTaskConfiguration$ === "object");
assert(typeof ImportDataDictionaryTaskSummary$ === "object");
assert(typeof ImportOntologyTaskConfiguration$ === "object");
assert(typeof ImportOntologyTaskSummary$ === "object");
assert(typeof ImportVerifiedQueriesTaskConfiguration$ === "object");
assert(typeof ImportVerifiedQueriesTaskSummary$ === "object");
assert(typeof IngestionConfig$ === "object");
assert(typeof InputDocument$ === "object");
assert(typeof ListAgentContextsRequest$ === "object");
assert(typeof ListAgentContextsResponse$ === "object");
assert(typeof ListChangeSetOperationsRequest$ === "object");
assert(typeof ListChangeSetOperationsResponse$ === "object");
assert(typeof ListChangeSetsRequest$ === "object");
assert(typeof ListChangeSetsResponse$ === "object");
assert(typeof ListConnectionsRequest$ === "object");
assert(typeof ListConnectionsResponse$ === "object");
assert(typeof ListCurationPoliciesRequest$ === "object");
assert(typeof ListCurationPoliciesResponse$ === "object");
assert(typeof ListCurationProposalsRequest$ === "object");
assert(typeof ListCurationProposalsResponse$ === "object");
assert(typeof ListOntologiesRequest$ === "object");
assert(typeof ListOntologiesResponse$ === "object");
assert(typeof ListOntologyInductionsRequest$ === "object");
assert(typeof ListOntologyInductionsResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof ListTasksRequest$ === "object");
assert(typeof ListTasksResponse$ === "object");
assert(typeof Message$ === "object");
assert(typeof NeighborNode$ === "object");
assert(typeof OntologyInductionDocument$ === "object");
assert(typeof OntologyInductionDocumentSummary$ === "object");
assert(typeof OntologyInductionFailure$ === "object");
assert(typeof OntologyInductionInputConfig$ === "object");
assert(typeof OntologyInductionInputConfigSummary$ === "object");
assert(typeof OntologyInductionSummary$ === "object");
assert(typeof OntologyMapping$ === "object");
assert(typeof OntologyReference$ === "object");
assert(typeof OntologyReferenceSummary$ === "object");
assert(typeof OntologySummary$ === "object");
assert(typeof OntologyValidationIssue$ === "object");
assert(typeof PathEdge$ === "object");
assert(typeof PathSegment$ === "object");
assert(typeof PutOperation$ === "object");
assert(typeof PutResourcePolicyRequest$ === "object");
assert(typeof PutResourcePolicyResponse$ === "object");
assert(typeof PutTraceRequest$ === "object");
assert(typeof PutTraceResponse$ === "object");
assert(typeof Reference$ === "object");
assert(typeof RejectCurationProposalRequest$ === "object");
assert(typeof RejectCurationProposalResponse$ === "object");
assert(typeof ResourceSelector$ === "object");
assert(typeof RetrievalConfiguration$ === "object");
assert(typeof RetrievedContext$ === "object");
assert(typeof RetrievedContextContent$ === "object");
assert(typeof SearchAgentContextRequest$ === "object");
assert(typeof SearchAgentContextResponse$ === "object");
assert(typeof SearchAgentContextResultEntity$ === "object");
assert(typeof SearchFilter$ === "object");
assert(typeof SqlColumnMetadata$ === "object");
assert(typeof SqlDataQuery$ === "object");
assert(typeof SqlQuery$ === "object");
assert(typeof SqlRow$ === "object");
assert(typeof SqlTableReference$ === "object");
assert(typeof SqlValue$ === "object");
assert(typeof StartOntologyInductionRequest$ === "object");
assert(typeof StartOntologyInductionResponse$ === "object");
assert(typeof StartTaskRequest$ === "object");
assert(typeof StartTaskResponse$ === "object");
assert(typeof StatusReason$ === "object");
assert(typeof StreamRetrievalConfiguration$ === "object");
assert(typeof SyncSchedule$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof TagResourceResponse$ === "object");
assert(typeof TaskDocument$ === "object");
assert(typeof TaskInputConfiguration$ === "object");
assert(typeof TaskInputConfigurationSummary$ === "object");
assert(typeof TaskOutput$ === "object");
assert(typeof TaskStatistics$ === "object");
assert(typeof TaskSummary$ === "object");
assert(typeof TraceAnalysisConfig$ === "object");
assert(typeof TraversalStrategy$ === "object");
assert(typeof TraverseAgentContextRequest$ === "object");
assert(typeof TraverseAgentContextResponse$ === "object");
assert(typeof TriggeringPolicy$ === "object");
assert(typeof TrustedIdentitySource$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UntagResourceResponse$ === "object");
assert(typeof UpdateAgentContextRequest$ === "object");
assert(typeof UpdateAgentContextResponse$ === "object");
assert(typeof UpdateChangeSetRequest$ === "object");
assert(typeof UpdateChangeSetResponse$ === "object");
assert(typeof UpdateConnectionRequest$ === "object");
assert(typeof UpdateConnectionResponse$ === "object");
assert(typeof UpdateCurationPolicyRequest$ === "object");
assert(typeof UpdateCurationPolicyResponse$ === "object");
assert(typeof UpdateOperation$ === "object");
assert(typeof ValidationExceptionField$ === "object");
assert(typeof WorkforceSignInConfig$ === "object");
// enums
assert(typeof AccessControl === "object");
assert(typeof AccessEffect === "object");
assert(typeof Activity === "object");
assert(typeof AgentContextStatus === "object");
assert(typeof AgenticRetrieveStep === "object");
assert(typeof AgenticRetrieveStepStatus === "object");
assert(typeof ChangeSetStatus === "object");
assert(typeof ConnectionFailureCode === "object");
assert(typeof ConnectionStatus === "object");
assert(typeof ConnectionType === "object");
assert(typeof ContextAgentTracesStatus === "object");
assert(typeof CurationPolicyStatus === "object");
assert(typeof CurationPolicyStatusFilter === "object");
assert(typeof CurationProposalStatus === "object");
assert(typeof DeletionMode === "object");
assert(typeof DocumentContentType === "object");
assert(typeof EmitTrace === "object");
assert(typeof EncryptionMode === "object");
assert(typeof EntityResolutionStatus === "object");
assert(typeof EntityType === "object");
assert(typeof MessageRole === "object");
assert(typeof OntologyInductionDocumentContentType === "object");
assert(typeof OntologyInductionStatus === "object");
assert(typeof OntologySourceFormat === "object");
assert(typeof OntologyStatus === "object");
assert(typeof PrincipalType === "object");
assert(typeof ResourceSubStatus === "object");
assert(typeof ResourceType === "object");
assert(typeof RetrievedContextEntityType === "object");
assert(typeof SearchAgentContextType === "object");
assert(typeof SqlType === "object");
assert(typeof StatusReasonCode === "object");
assert(typeof SyncFrequency === "object");
assert(typeof TaskStatus === "object");
assert(typeof TaskStatusReasonCode === "object");
assert(typeof TaskType === "object");
assert(typeof TraceAnalysisStatus === "object");
assert(typeof TraceFormat === "object");
assert(typeof TraversalDirection === "object");
assert(typeof ValidationExceptionReason === "object");
assert(typeof WorkforceSignInStatus === "object");
// errors
assert(AccessDeniedException.prototype instanceof ContextServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof ContextServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof ContextServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof ContextServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof ContextServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof ContextServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof ContextServiceException);
assert(typeof ValidationException$ === "object");
assert(ContextServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateListAgentContexts === "function");
assert(typeof paginateListChangeSetOperations === "function");
assert(typeof paginateListChangeSets === "function");
assert(typeof paginateListConnections === "function");
assert(typeof paginateListCurationPolicies === "function");
assert(typeof paginateListCurationProposals === "function");
assert(typeof paginateListOntologies === "function");
assert(typeof paginateListOntologyInductions === "function");
assert(typeof paginateListTasks === "function");
assert(typeof paginateSearchAgentContext === "function");
assert(typeof paginateTraverseAgentContext === "function");
console.log(`Context index test passed.`);
