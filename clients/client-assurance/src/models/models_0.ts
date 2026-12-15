// smithy-typescript generated code
import type {
  ActivityAggregationLevel,
  AggregationLevel,
  AssessmentFilterName,
  AssessmentMode,
  AssessmentOutcomePeriod,
  AssessmentOutcomeStat,
  AssessmentPhase,
  AssessmentReportContentType,
  AssessmentStatus,
  AssessmentTrigger,
  ChatAuthor,
  CommentFilterName,
  ComplianceStatus,
  ConnectionFilterName,
  ConnectionItemKind,
  ConnectionStatus,
  ConnectionType,
  ControlType,
  CoverageStatus,
  EnabledFrameworkFilterName,
  EnvironmentScope,
  EnvironmentStatus,
  EvidenceFilterName,
  EvidencePurpose,
  EvidenceStatus,
  ExportFailureReason,
  ExportStatus,
  FrameworkType,
  InvitationStatus,
  JournalRecordType,
  LinkMode,
  LinkSource,
  PrincipalType,
  ReleaseStatus,
  RequirementComplianceStatus,
  ResourceAccessType,
  ResourceActivitiesFilterName,
  ResourceActivitiesQueryStatus,
  ScopeType,
  StatusOverrideType,
  TaskFilterName,
  TaskPriority,
  TaskStatus,
  WorkflowType,
} from "./enums";

/**
 * @public
 */
export interface AcceptInvitationInput {
  /**
   * <p>The ARN of the environment that sent the invitation. At most one active or pending invitation exists for a given account and environment at a time.</p>
   * @public
   */
  environmentArn: string | undefined;
}

/**
 * @public
 */
export interface AcceptInvitationOutput {
  /**
   * <p>The lifecycle state of the invitation. ACTIVE when the connection is live.</p>
   * @public
   */
  status: InvitationStatus | undefined;
}

/**
 * <p>The scored outcome of one member account in an organization assessment. Use it to find the accounts that need remediation.</p>
 * @public
 */
export interface AccountOutcome {
  /**
   * <p>The AWS account the outcome belongs to.</p>
   * @public
   */
  accountId?: string | undefined;

  /**
   * <p>The per-account compliance score.</p>
   * @public
   */
  outcomePercentage?: number | undefined;

  /**
   * <p>A summary of the findings.</p>
   * @public
   */
  findingsSummary?: string | undefined;
}

/**
 * <p>Shows how many calls the agent made to one API action of one AWS service, and how many of those calls succeeded and failed.</p>
 * @public
 */
export interface ActionCallDetail {
  /**
   * <p>The endpoint name of the AWS service, such as <code>dynamodb.amazonaws.com</code>.</p>
   * @public
   */
  service: string | undefined;

  /**
   * <p>The name of the API action, such as <code>PutItem</code>.</p>
   * @public
   */
  api: string | undefined;

  /**
   * <p>The number of calls to the API action that succeeded.</p>
   * @public
   */
  successCount: number | undefined;

  /**
   * <p>The number of calls to the API action that failed.</p>
   * @public
   */
  failureCount: number | undefined;
}

/**
 * <p>Summary view of an annotation returned in list results.</p>
 * @public
 */
export interface AnnotationSummary {
  /**
   * <p>The name of the governance environment the annotation belongs to.</p>
   * @public
   */
  environment: string | undefined;

  /**
   * <p>The identifier of the evidence the annotation applies to.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The version number of the evidence the annotation applies to.</p>
   * @public
   */
  evidenceVersion: number | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the assessment.</p>
   * @public
   */
  assessmentId: string | undefined;
}

/**
 * <p>One <code>ListAssessments</code> filter criterion.</p> <p>A result matches if it equals any of the values you give for one attribute, and must match every attribute you name. Repeating an attribute name combines its value lists.</p>
 * @public
 */
export interface AssessmentFilter {
  /**
   * <p>The assessment attribute to match on.</p>
   * @public
   */
  name: AssessmentFilterName | undefined;

  /**
   * <p>The values to match the attribute against, compared for exact equality.</p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * <p>A single journal or audit record produced during an assessment run.</p>
 * @public
 */
export interface AssessmentJournalRecord {
  /**
   * <p>The unique identifier of the journal record.</p>
   * @public
   */
  recordId: string | undefined;

  /**
   * <p>The kind of journal record.</p>
   * @public
   */
  recordType?: JournalRecordType | undefined;

  /**
   * <p>The assessment phase the record belongs to.</p>
   * @public
   */
  phase?: AssessmentPhase | undefined;

  /**
   * <p>The timestamp when the record was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The payload of the journal record.</p>
   * @public
   */
  content?: string | undefined;

  /**
   * <p>The identifier of the agent invocation that produced the record.</p>
   * @public
   */
  invocationId?: string | undefined;
}

/**
 * <p>A compliance score in a time bucket.</p>
 * @public
 */
export interface AssessmentOutcomeEntry {
  /**
   * <p>The control this score is for. Absent at FRAMEWORK level, where the score spans the framework rather than any one control.</p>
   * @public
   */
  controlId?: string | undefined;

  /**
   * <p>The compliance score, from 0 to 100.</p>
   * @public
   */
  outcomePercentage?: number | undefined;
}

/**
 * <p>The compliance scores for one time bucket.</p>
 * @public
 */
export interface AssessmentOutcomeDataPoint {
  /**
   * <p>The start of the bucket that the point covers. When the response is the most recent score, this is the time of the assessment that produced the score.</p>
   * @public
   */
  timestamp: Date | undefined;

  /**
   * <p>The scores in the bucket. At <code>FRAMEWORK</code> aggregation, this list contains one entry with no <code>controlId</code>. At <code>CONTROL</code> aggregation, it contains one entry for each control that has a score in the bucket, in ascending order of control ID. The list is never empty.</p>
   * @public
   */
  outcomes: AssessmentOutcomeEntry[] | undefined;
}

/**
 * <p>Summary view of an assessment in list results.</p>
 * @public
 */
export interface AssessmentSummary {
  /**
   * <p>The identifier of the assessment.</p>
   * @public
   */
  assessmentId: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The canonical state of the assessment.</p>
   * @public
   */
  status?: AssessmentStatus | undefined;

  /**
   * <p>The numeric percentage score of the assessment outcome.</p>
   * @public
   */
  outcomePercentage?: number | undefined;

  /**
   * <p>The timestamp when the assessment was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the assessment was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>The event that started the assessment: <code>SCHEDULE</code>, <code>DETECTED_CHANGE</code>, or <code>USER_ACTION</code>. This field is empty for assessments that ran before this value was available, or if the value isn't available for your account.</p>
   * @public
   */
  trigger?: AssessmentTrigger | undefined;
}

/**
 * <p>A scope entry for permission set assignment.</p>
 * @public
 */
export interface AssignmentScope {
  /**
   * <p>The type of the scope entry. Only PROJECT is accepted; to assign across the whole environment, omit scopes rather than sending ENVIRONMENT.</p>
   * @public
   */
  type: ScopeType | undefined;

  /**
   * <p>The identifier of the scoped resource.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface AssignPermissionSetInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The type of principal the permission set is assigned to.</p>
   * @public
   */
  principalType: PrincipalType | undefined;

  /**
   * <p>The unique identifier of the principal the permission set is assigned to.</p>
   * @public
   */
  principalId: string | undefined;

  /**
   * <p>The identifier of the permission set.</p>
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * <p>The scopes the assignment applies to.</p>
   * @public
   */
  scopes?: AssignmentScope[] | undefined;
}

/**
 * @public
 */
export interface AssignPermissionSetOutput {
  /**
   * <p>The unique identifiers of the permission set assignments.</p>
   * @public
   */
  assignmentIds: string[] | undefined;
}

/**
 * <p>Identifying key for a single comment in a batch request (within the environment and project named in the request).</p>
 * @public
 */
export interface CommentKey {
  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The unique identifier of the comment.</p>
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface BatchGetCommentInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The comments to retrieve, 1 to 100 per request. Keys must be unique within a request.</p>
   * @public
   */
  keys: CommentKey[] | undefined;
}

/**
 * <p>Full comment structure returned in responses.</p>
 * @public
 */
export interface Comment {
  /**
   * <p>The name of the governance environment the comment belongs to.</p>
   * @public
   */
  environment: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the task.</p>
   * @public
   */
  taskId?: string | undefined;

  /**
   * <p>The unique identifier of the comment.</p>
   * @public
   */
  commentId: string | undefined;

  /**
   * <p>The free-text content of the comment.</p>
   * @public
   */
  content: string | undefined;

  /**
   * <p>The identity of the principal who added the comment.</p>
   * @public
   */
  addedBy?: string | undefined;

  /**
   * <p>The timestamp when the comment was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when the comment was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>A requested comment that the operation could not return, along with the reason.</p>
 * @public
 */
export interface BatchGetCommentError {
  /**
   * <p>The identifier of the comment that the operation could not retrieve.</p>
   * @public
   */
  key: CommentKey | undefined;

  /**
   * <p>The error code. Known values: NOT_FOUND, ACCESS_DENIED, THROTTLED, INTERNAL_ERROR.</p>
   * @public
   */
  code: string | undefined;

  /**
   * <p>A human-readable explanation of why the operation could not return this comment. Intended for display and logging; match on <code>code</code> for programmatic handling.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface BatchGetCommentOutput {
  /**
   * <p>The list of comments.</p>
   * @public
   */
  comments: Comment[] | undefined;

  /**
   * <p>The entries for requested comments that the operation could not return. Empty when the operation returned all of them; a request in which every comment failed still succeeds.</p>
   * @public
   */
  errors: BatchGetCommentError[] | undefined;
}

/**
 * <p>Identifying key for a single control in a batch request (within the environment named in the request).</p>
 * @public
 */
export interface ControlKey {
  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;
}

/**
 * @public
 */
export interface BatchGetControlInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The controls to retrieve, 1 to 100 per request. Keys must be unique within a request.</p>
   * @public
   */
  keys: ControlKey[] | undefined;
}

/**
 * <p>A single check within a leaf control, scored independently during an assessment. For document-based controls, the description defines what the evaluation looks for. Findings, assessment results, and remediation tasks reference the requirement by <code>id</code>.</p>
 * @public
 */
export interface Requirement {
  /**
   * <p>The unique identifier of the requirement.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>A description of the requirement.</p>
   * @public
   */
  description: string | undefined;
}

/**
 * <p>A leaf control within a framework version, with its full attributes including its requirements. To retrieve the attributes of the control group it belongs to, use <code>GetControlGroup</code>. To retrieve the other controls in that group, use <code>ListControls</code>.</p>
 * @public
 */
export interface Control {
  /**
   * <p>The type of the control.</p>
   * @public
   */
  type: ControlType | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework?: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId?: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * <p>The parent group ID (for example, "A.2" for control "A.2.2").</p>
   * @public
   */
  groupId?: string | undefined;

  /**
   * <p>The human-readable title of the control.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>A description of the control.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The individual checks an assessment scores for this control. Absent when the control has none.</p>
   * @public
   */
  requirements?: Requirement[] | undefined;

  /**
   * <p>The technical control intents classify how an assessment evaluates this leaf control. Leaf controls only.</p>
   * @public
   */
  controlIntents?: string[] | undefined;

  /**
   * <p>How AWS Assurance evaluates the control. Applies only to leaf controls. Valid values:</p> <ul> <li> <p> <code>automated-scan</code> – Evaluates the configuration of your AWS resources.</p> </li> <li> <p> <code>document</code> – Evaluates the evidence documents that you provide.</p> </li> <li> <p> <code>hybrid</code> – Evaluates both resource configuration and evidence documents.</p> </li> </ul>
   * @public
   */
  workflowType?: WorkflowType | undefined;

  /**
   * <p>The lifecycle status of the control.</p>
   * @public
   */
  status?: ReleaseStatus | undefined;

  /**
   * <p>The time when you created the control. The response includes it only for controls in custom frameworks.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The time when the control was last modified. Returned for controls in custom frameworks only.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * <p>A requested control that the operation could not return, along with the reason.</p>
 * @public
 */
export interface BatchGetControlError {
  /**
   * <p>The identifier of the control that the operation could not retrieve.</p>
   * @public
   */
  key: ControlKey | undefined;

  /**
   * <p>The error code. Known values: NOT_FOUND, ACCESS_DENIED, THROTTLED, INTERNAL_ERROR.</p>
   * @public
   */
  code: string | undefined;

  /**
   * <p>A human-readable explanation of why the operation could not return this control. Intended for display and logging; match on <code>code</code> for programmatic handling.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface BatchGetControlOutput {
  /**
   * <p>The controls that were successfully retrieved.</p>
   * @public
   */
  controls: Control[] | undefined;

  /**
   * <p>The entries for requested controls that the operation could not return. Empty when the operation returned all of them; a request in which every control failed still succeeds.</p>
   * @public
   */
  errors: BatchGetControlError[] | undefined;
}

/**
 * <p>Identifying key for a single task in a batch request (within the environment and project named in the request).</p>
 * @public
 */
export interface TaskKey {
  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the task.</p>
   * @public
   */
  taskId: string | undefined;
}

/**
 * @public
 */
export interface BatchGetTaskInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The tasks to retrieve, 1 to 100 per request. Keys must be unique within a request.</p>
   * @public
   */
  keys: TaskKey[] | undefined;
}

/**
 * <p>A requested task that the operation could not return, along with the reason.</p>
 * @public
 */
export interface BatchGetTaskError {
  /**
   * <p>The identifier of the task that the operation could not retrieve.</p>
   * @public
   */
  key: TaskKey | undefined;

  /**
   * <p>The error code. Known values: NOT_FOUND, ACCESS_DENIED, THROTTLED, INTERNAL_ERROR.</p>
   * @public
   */
  code: string | undefined;

  /**
   * <p>A human-readable explanation of why the operation could not return this task. Intended for display and logging; match on <code>code</code> for programmatic handling.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * <p>Full task structure returned in responses.</p>
 * @public
 */
export interface Task {
  /**
   * <p>The name of the governance environment the task belongs to.</p>
   * @public
   */
  environment: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the task.</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>The human-readable title of the task.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>A description of the task.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The current lifecycle state of the task.</p>
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * <p>The identity of the principal who created the task.</p>
   * @public
   */
  createdBy?: string | undefined;

  /**
   * <p>The deadline for the task.</p>
   * @public
   */
  dueAt?: Date | undefined;

  /**
   * <p>The relative priority of the item.</p>
   * @public
   */
  priority?: TaskPriority | undefined;

  /**
   * <p>The timestamp when the task was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when the task was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface BatchGetTaskOutput {
  /**
   * <p>The list of tasks.</p>
   * @public
   */
  tasks: Task[] | undefined;

  /**
   * <p>The entries for requested tasks that the operation could not return. Empty when the operation returned all of them; a request in which every task failed still succeeds.</p>
   * @public
   */
  errors: BatchGetTaskError[] | undefined;
}

/**
 * @public
 */
export interface ChatInput {
  /**
   * <p>The chat message to send to the AWS Assurance agent.</p>
   * @public
   */
  message: string | undefined;

  /**
   * <p>The session to continue. Pass the <code>sessionId</code> returned by a previous <code>Chat</code> call to continue that session. If you omit it, AWS Assurance starts a new session. If the session doesn't exist or has expired, the operation returns <code>ResourceNotFoundException</code>. If the format isn't valid, the operation returns <code>ValidationException</code>.</p>
   * @public
   */
  sessionId?: string | undefined;

  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The sequence number of the last message you received. If the service detects a more recent sequence number, the request fails with <code>ConflictException</code>, indicating a concurrent update.</p>
   * @public
   */
  expectedSequenceNumber?: number | undefined;
}

/**
 * <p>A partial streamed chunk of assistant output.</p>
 * @public
 */
export interface ChatChunkEvent {
  /**
   * <p>The chunk text content.</p>
   * @public
   */
  message?: string | undefined;
}

/**
 * <p>Event carrying an error that occurred mid-stream.</p>
 * @public
 */
export interface ChatErrorEvent {
  /**
   * <p>The error message text.</p>
   * @public
   */
  message?: string | undefined;
}

/**
 * <p>Event marking completion of the assistant response.</p>
 * @public
 */
export interface ChatResponseEvent {}

/**
 * <p>Event emitted when the agent calls a tool.</p>
 * @public
 */
export interface ChatToolCallEvent {
  /**
   * <p>The tool call message content.</p>
   * @public
   */
  message?: string | undefined;

  /**
   * <p>A human-readable description of the tool invocation.</p>
   * @public
   */
  eventDescription?: string | undefined;
}

/**
 * <p>Streaming union of chat events emitted during a session.</p>
 * @public
 */
export type ChatEventStream =
  | ChatEventStream.ChunkMember
  | ChatEventStream.ErrorMember
  | ChatEventStream.ResponseMember
  | ChatEventStream.ToolCallMember
  | ChatEventStream.$UnknownMember;

/**
 * @public
 */
export namespace ChatEventStream {
  /**
   * <p>A partial streamed text chunk of the assistant response.</p>
   * @public
   */
  export interface ChunkMember {
    chunk: ChatChunkEvent;
    toolCall?: never;
    response?: never;
    error?: never;
    $unknown?: never;
  }

  /**
   * <p>An event indicating the agent invoked a tool.</p>
   * @public
   */
  export interface ToolCallMember {
    chunk?: never;
    toolCall: ChatToolCallEvent;
    response?: never;
    error?: never;
    $unknown?: never;
  }

  /**
   * <p>An event marking the end of the assistant response. Receiving this event confirms that the stream completed successfully rather than being dropped.</p>
   * @public
   */
  export interface ResponseMember {
    chunk?: never;
    toolCall?: never;
    response: ChatResponseEvent;
    error?: never;
    $unknown?: never;
  }

  /**
   * <p>An error event in the stream. The stream carries this event when an error occurs after the response has started; otherwise the operation returns a standard exception.</p>
   * @public
   */
  export interface ErrorMember {
    chunk?: never;
    toolCall?: never;
    response?: never;
    error: ChatErrorEvent;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    chunk?: never;
    toolCall?: never;
    response?: never;
    error?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    chunk: (value: ChatChunkEvent) => T;
    toolCall: (value: ChatToolCallEvent) => T;
    response: (value: ChatResponseEvent) => T;
    error: (value: ChatErrorEvent) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface ChatOutput {
  /**
   * <p>The stream of chat events returned by the agent.</p>
   * @public
   */
  eventStream: AsyncIterable<ChatEventStream> | undefined;

  /**
   * <p>The ID of the session. If you omitted <code>sessionId</code> in the request, use this value to continue the session in subsequent calls.</p>
   * @public
   */
  sessionId: string | undefined;

  /**
   * <p>The updated sequence number for this session. Pass this value as <code>expectedSequenceNumber</code> on your next call.</p>
   * @public
   */
  sequenceNumber: number | undefined;
}

/**
 * @public
 */
export interface CreateCommentInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the task to scope the comment to. Optional.</p>
   * @public
   */
  taskId?: string | undefined;

  /**
   * <p>The free-text content of the comment.</p>
   * @public
   */
  content?: string | undefined;
}

/**
 * @public
 */
export interface CreateCommentOutput {
  /**
   * <p>The unique identifier of the comment.</p>
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface CreateControlInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the parent control group.</p>
   * @public
   */
  parentControlId: string | undefined;

  /**
   * <p>The display name for the control.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>A description of the control.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The individual checks an assessment scores for this control. Assign each one an <code>id</code> that findings, assessment results, and remediation tasks reference.</p>
   * @public
   */
  requirements?: Requirement[] | undefined;

  /**
   * <p>The ordering key that determines the display sequence within the framework.</p>
   * @public
   */
  displayOrder?: number | undefined;

  /**
   * <p>The technical control intents that classify how an assessment evaluates this leaf control. Supplying at least one intent makes the control eligible for automated scanning. Leaf controls only.</p>
   * @public
   */
  controlIntents?: string[] | undefined;

  /**
   * <p>The optional evaluation workflow type. When omitted and controlIntents are present, the service defaults this to automated-scan. Leaf controls only.</p>
   * @public
   */
  workflowType?: WorkflowType | undefined;
}

/**
 * @public
 */
export interface CreateControlOutput {}

/**
 * @public
 */
export interface CreateControlGroupInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control group ID (for example, "A.1").</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The display name for the control group.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>A description of the control group.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The ordering key that determines the display sequence within the framework.</p>
   * @public
   */
  displayOrder?: number | undefined;
}

/**
 * @public
 */
export interface CreateControlGroupOutput {}

/**
 * <p>Identity store configuration you provide when creating or updating an environment. AWS Assurance creates and manages the IAM Identity Center application on your behalf.</p>
 * @public
 */
export interface IdentityStoreConfig {
  /**
   * <p>The ARN of your IAM Identity Center instance.</p>
   * @public
   */
  instanceArn: string | undefined;

  /**
   * <p>The IAM role assumed through Trusted Identity Propagation to issue temporary credentials for IAM Identity Center users. Trust policy must allow the AWS Assurance service principal to sts:AssumeRole and sts:SetContext.</p>
   * @public
   */
  identityCenterRole: string | undefined;
}

/**
 * <p>A key-value tag.</p>
 * @public
 */
export interface Tag {
  /**
   * <p>The tag key.</p>
   * @public
   */
  key: string | undefined;

  /**
   * <p>The tag value.</p>
   * @public
   */
  value: string | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentInput {
  /**
   * <p>The name of the environment.</p>
   * @public
   */
  environmentName: string | undefined;

  /**
   * <p>A description of the environment.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The optional custom domain prefix for the environment portal URL. The prefix must be unique within the AWS Region. If you don't specify a prefix, AWS Assurance uses the environment ID. You can't change the prefix after you create the environment.</p>
   * @public
   */
  domainPrefix?: string | undefined;

  /**
   * <p>The AWS Identity and Access Management (IAM) role that AWS Assurance assumes to issue temporary credentials to operators who use your application. You must specify this role to support operator sessions. The role's trust policy must allow the AWS Assurance service principal to call <code>sts:AssumeRole</code>.</p>
   * @public
   */
  operatorRole?: string | undefined;

  /**
   * <p>The identity store configuration.</p>
   * @public
   */
  identityStore?: IdentityStoreConfig | undefined;

  /**
   * <p>The ARN of an optional AWS KMS key that encrypts evidence. The AWS Assurance service role must have <code>kms:Decrypt</code> and <code>kms:GenerateDataKey</code> permissions on this key.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * <p>The AWS Regions to evaluate across. When empty or omitted, the environment evaluates all generally available Regions in the partition. Applies to all accounts in scope.</p>
   * @public
   */
  regions?: string[] | undefined;

  /**
   * <p>The set of AWS accounts that the new environment evaluates. If you omit the scope, AWS Assurance uses <code>SINGLE_ACCOUNT</code>. Valid values:</p> <ul> <li> <p> <code>ORGANIZATION</code> – Evaluates the member accounts in your organization in AWS Organizations. Call this operation from the management account or a delegated administrator account, with trusted access for AWS Assurance turned on.</p> </li> <li> <p> <code>SINGLE_ACCOUNT</code> – Evaluates only the account where you create the environment.</p> </li> </ul>
   * @public
   */
  environmentScope?: EnvironmentScope | undefined;

  /**
   * <p>The organizational units to scope the organization environment's evaluation to. Only valid when the environment scope is ORGANIZATION. When omitted, the entire organization is in scope. Must contain at least one OU when provided. Accounts in nested OUs under a listed OU are included.</p>
   * @public
   */
  organizationalUnitIds?: string[] | undefined;

  /**
   * <p>The tags attached to the resource, as key-value pairs.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentOutput {
  /**
   * <p>The ARN of the newly created governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;
}

/**
 * <p>The GitHub account to connect.</p>
 * @public
 */
export interface GitHubConnectionConfig {
  /**
   * <p>The name of the GitHub organization or user account to connect. You can omit it for the first connection to an account. Specify it if another environment already installed the AWS Assurance app on the account.</p>
   * @public
   */
  account?: string | undefined;
}

/**
 * <p>The Amazon S3 location that a connection reads evidence from.</p>
 * @public
 */
export interface S3ConnectionConfig {
  /**
   * <p>The S3 URI of the bucket or prefix, for example <code>s3://amzn-s3-demo-bucket/compliance/</code>. The bucket must be in the same AWS Region as the governance environment.</p>
   * @public
   */
  sourceUri: string | undefined;

  /**
   * <p>The ID of the AWS account that must own the bucket. Required for a bucket in another account. AWS Assurance sends this value with each request to the bucket, and the request fails if a different account owns the bucket.</p>
   * @public
   */
  expectedBucketOwner?: string | undefined;
}

/**
 * <p>The Microsoft Entra tenant and the SharePoint Online sites to connect.</p>
 * @public
 */
export interface SharePointConnectionConfig {
  /**
   * <p>The ID of the Microsoft Entra tenant, in globally unique identifier (GUID) format. If you specify it, your administrator approves access in one visit to Microsoft. If you omit it, your administrator approves access in two visits.</p>
   * @public
   */
  tenantId?: string | undefined;

  /**
   * <p>The URLs of the SharePoint sites that the connection can read, from 1 to 50. Ask a SharePoint administrator to grant the AWS Assurance application read access to each site. The connection can't discover which sites your administrator granted, so list each one here.</p>
   * @public
   */
  sites: string[] | undefined;
}

/**
 * <p>Specifies the evidence source of a connection. Set exactly one member.</p>
 * @public
 */
export type ConnectionProviderConfig =
  | ConnectionProviderConfig.GithubMember
  | ConnectionProviderConfig.S3Member
  | ConnectionProviderConfig.SharepointMember
  | ConnectionProviderConfig.$UnknownMember;

/**
 * @public
 */
export namespace ConnectionProviderConfig {
  /**
   * <p>An Amazon S3 bucket, or a prefix within a bucket.</p>
   * @public
   */
  export interface S3Member {
    s3: S3ConnectionConfig;
    github?: never;
    sharepoint?: never;
    $unknown?: never;
  }

  /**
   * <p>A GitHub organization or user account.</p>
   * @public
   */
  export interface GithubMember {
    s3?: never;
    github: GitHubConnectionConfig;
    sharepoint?: never;
    $unknown?: never;
  }

  /**
   * <p>A SharePoint Online tenant and the sites to read.</p>
   * @public
   */
  export interface SharepointMember {
    s3?: never;
    github?: never;
    sharepoint: SharePointConnectionConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3?: never;
    github?: never;
    sharepoint?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3: (value: S3ConnectionConfig) => T;
    github: (value: GitHubConnectionConfig) => T;
    sharepoint: (value: SharePointConnectionConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateEnvironmentConnectionInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The evidence source to connect. Set exactly one member.</p>
   * @public
   */
  providerConfig: ConnectionProviderConfig | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentConnectionOutput {
  /**
   * <p>The status of the connection. To get the other attributes of the connection, call <code>ListEnvironmentConnections</code>.</p>
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * <p>The URL to open in a browser to approve access at GitHub or Microsoft. The response includes this URL only for a <code>github</code> or <code>sharepoint</code> connection with a status of <code>PENDING</code>. The connection becomes <code>ACTIVE</code> after you approve access.</p> <p>The response includes this URL only once. If you lose it, call <code>CreateEnvironmentConnection</code> again.</p>
   * @public
   */
  authorizationUrl?: string | undefined;
}

/**
 * @public
 */
export interface CreateFrameworkInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the framework. The name must not start with <code>AWS:</code>.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version that you assign to the framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The human-readable title of the framework.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>A description of the framework.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * <p>Contains details about a compliance framework, including its name, version, type (MANAGED or CUSTOM), status, and the environment it belongs to.</p>
 * @public
 */
export interface Framework {
  /**
   * <p>The type of the compliance framework.</p>
   * @public
   */
  type: FrameworkType | undefined;

  /**
   * <p>The name of the framework. Names that begin with <code>AWS:</code> are reserved for AWS managed frameworks.</p>
   * @public
   */
  frameworkName?: string | undefined;

  /**
   * <p>The governance environment the framework belongs to. Present for CUSTOM frameworks.</p>
   * @public
   */
  environment?: string | undefined;

  /**
   * <p>The version that you assigned to the framework.</p>
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * <p>The human-readable title of the framework.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The optional description of the framework.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The lifecycle status of the framework.</p>
   * @public
   */
  status?: ReleaseStatus | undefined;

  /**
   * <p>The timestamp when the framework was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when the framework was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface CreateFrameworkOutput {
  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: Framework | undefined;
}

/**
 * @public
 */
export interface CreateInvitationInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The ID of the invited AWS account.</p>
   * @public
   */
  inviteeAccountId: string | undefined;
}

/**
 * @public
 */
export interface CreateInvitationOutput {
  /**
   * <p>The lifecycle state of the created invitation. PENDING for a freshly created invitation. If an active invitation already exists for the same environment and account, the operation returns the current state (for example, ACTIVE) unchanged.</p>
   * @public
   */
  status: InvitationStatus | undefined;

  /**
   * <p>The time when the invitation expires if not accepted.</p>
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface CreatePermissionSetInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the permission set.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the permission set.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The permissions granted by the permission set.</p>
   * @public
   */
  permissions: string[] | undefined;
}

/**
 * @public
 */
export interface CreatePermissionSetOutput {
  /**
   * <p>The identifier of the newly created permission set.</p>
   * @public
   */
  permissionSetId: string | undefined;
}

/**
 * @public
 */
export interface CreateProjectInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The filters that determine which resources are in scope.</p>
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateProjectOutput {
  /**
   * <p>The name of the project.</p>
   * @public
   */
  project?: string | undefined;

  /**
   * <p>The filters that determine which resources are in scope.</p>
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteCommentInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The unique identifier of the comment.</p>
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface DeleteCommentOutput {}

/**
 * @public
 */
export interface DeleteControlInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;
}

/**
 * @public
 */
export interface DeleteControlOutput {}

/**
 * @public
 */
export interface DeleteControlGroupInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;
}

/**
 * @public
 */
export interface DeleteControlGroupOutput {}

/**
 * @public
 */
export interface DeleteEnvironmentInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentOutput {}

/**
 * <p>Identifies a GitHub connection by the account that it reads.</p>
 * @public
 */
export interface GitHubConnectionKey {
  /**
   * <p>The name of the GitHub organization or user account. This is the <code>github.account</code> value in <code>ListEnvironmentConnections</code>.</p>
   * @public
   */
  account: string | undefined;
}

/**
 * <p>Identifies an Amazon S3 connection.</p>
 * @public
 */
export interface S3ConnectionKey {
  /**
   * <p>The Amazon S3 URI of the connection. To find it, call <code>ListEnvironmentConnections</code> and read <code>s3.sourceUri</code>.</p>
   * @public
   */
  sourceUri: string | undefined;
}

/**
 * <p>Identifies a SharePoint connection by its Microsoft Entra tenant.</p>
 * @public
 */
export interface SharePointConnectionKey {
  /**
   * <p>The ID of the Microsoft Entra tenant. This is the <code>sharepoint.tenantId</code> value in <code>ListEnvironmentConnections</code>.</p>
   * @public
   */
  tenantId: string | undefined;
}

/**
 * <p>Identifies a connection by the source that it connects to. Exactly one member is set.</p>
 * @public
 */
export type ConnectionProviderKey =
  | ConnectionProviderKey.GithubMember
  | ConnectionProviderKey.S3Member
  | ConnectionProviderKey.SharepointMember
  | ConnectionProviderKey.$UnknownMember;

/**
 * @public
 */
export namespace ConnectionProviderKey {
  /**
   * <p>An Amazon S3 connection, identified by its source URI.</p>
   * @public
   */
  export interface S3Member {
    s3: S3ConnectionKey;
    github?: never;
    sharepoint?: never;
    $unknown?: never;
  }

  /**
   * <p>The account of a GitHub connection.</p>
   * @public
   */
  export interface GithubMember {
    s3?: never;
    github: GitHubConnectionKey;
    sharepoint?: never;
    $unknown?: never;
  }

  /**
   * <p>The tenant of a SharePoint connection.</p>
   * @public
   */
  export interface SharepointMember {
    s3?: never;
    github?: never;
    sharepoint: SharePointConnectionKey;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    s3?: never;
    github?: never;
    sharepoint?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    s3: (value: S3ConnectionKey) => T;
    github: (value: GitHubConnectionKey) => T;
    sharepoint: (value: SharePointConnectionKey) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface DeleteEnvironmentConnectionInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The ID of the GitHub or SharePoint connection to delete, as returned by <code>ListEnvironmentConnections</code>. An Amazon S3 connection has no ID. To delete one, use <code>providerConfig</code>.</p> <p>Specify either <code>connectionId</code> or <code>providerConfig</code>, but not both.</p>
   * @public
   */
  connectionId?: string | undefined;

  /**
   * <p>The connection to delete, identified by the source that it connects to.</p>
   * @public
   */
  providerConfig?: ConnectionProviderKey | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentConnectionOutput {}

/**
 * @public
 */
export interface DeleteEvidenceInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The unique identifier of the evidence item.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface DeleteEvidenceOutput {}

/**
 * @public
 */
export interface DeleteFrameworkInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;
}

/**
 * @public
 */
export interface DeleteFrameworkOutput {}

/**
 * @public
 */
export interface DeleteInvitationInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The invited or connected account whose invitation or connection to delete.</p>
   * @public
   */
  inviteeAccountId: string | undefined;
}

/**
 * @public
 */
export interface DeleteInvitationOutput {}

/**
 * @public
 */
export interface DeletePermissionSetInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The identifier of the permission set.</p>
   * @public
   */
  permissionSetId: string | undefined;
}

/**
 * @public
 */
export interface DeletePermissionSetOutput {}

/**
 * @public
 */
export interface DeleteProjectInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface DeleteProjectOutput {
  /**
   * <p>A human-readable confirmation message describing the deletion result.</p>
   * @public
   */
  message?: string | undefined;
}

/**
 * @public
 */
export interface DeregisterOrganizationDelegatedAdminInput {
  /**
   * <p>The 12-digit AWS account ID of the delegated administrator to deregister. Must currently be registered as a delegated administrator for AWS Assurance in the caller's organization.</p>
   * @public
   */
  accountId: string | undefined;
}

/**
 * @public
 */
export interface DeregisterOrganizationDelegatedAdminOutput {
  /**
   * <p>The account ID that was deregistered.</p>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p>The ID of the organization that AWS Assurance removed the delegated administrator from.</p>
   * @public
   */
  organizationId: string | undefined;
}

/**
 * @public
 */
export interface DisableFrameworkInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface DisableFrameworkOutput {
  /**
   * <p>The name of the governance environment the framework belongs to.</p>
   * @public
   */
  environment: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The name of the project that the framework was disabled for.</p>
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface EnableFrameworkInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * <p>The way that assessments run for the framework. The default is <code>SCHEDULED</code>.</p> <ul> <li> <p> <code>CONTINUOUS</code> – Runs assessments when a relevant change occurs.</p> </li> <li> <p> <code>SCHEDULED</code> – Runs assessments on a recurring schedule.</p> </li> </ul>
   * @public
   */
  assessmentMode?: AssessmentMode | undefined;
}

/**
 * @public
 */
export interface EnableFrameworkOutput {
  /**
   * <p>The name of the governance environment the framework belongs to.</p>
   * @public
   */
  environment: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The type of the compliance framework.</p>
   * @public
   */
  type: FrameworkType | undefined;

  /**
   * <p>The way that assessments run for the framework. This field is empty if assessment modes aren't available for your account.</p>
   * @public
   */
  assessmentMode?: AssessmentMode | undefined;
}

/**
 * @public
 */
export interface GetAnnotationInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the assessment.</p>
   * @public
   */
  assessmentId: string | undefined;

  /**
   * <p>The identifier of the evidence the annotation applies to.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The version number of the evidence the annotation applies to.</p>
   * @public
   */
  evidenceVersion: number | undefined;
}

/**
 * @public
 */
export interface GetAnnotationOutput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the assessment.</p>
   * @public
   */
  assessmentId: string | undefined;

  /**
   * <p>The identifier of the evidence the annotation applies to.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The version number of the evidence the annotation applies to.</p>
   * @public
   */
  evidenceVersion: number | undefined;

  /**
   * <p>The free-text reviewer note attached to the evidence.</p>
   * @public
   */
  notes?: string | undefined;

  /**
   * <p>The timestamp when the annotation was created.</p>
   * @public
   */
  createdAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetAssessmentInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The identifier of the assessment.</p>
   * @public
   */
  assessmentId: string | undefined;
}

/**
 * <p>A summary of a multi-account assessment across an organization.</p> <p>While the assessment is in progress, only <code>totalAccounts</code> and <code>evaluatedAccounts</code> are populated. When the assessment finishes, the remaining members are populated and <code>evaluatedAccounts</code> equals <code>totalAccounts</code>.</p> <p>Not present for single-account assessments.</p>
 * @public
 */
export interface OrganizationSummary {
  /**
   * <p>The total number of member accounts included in the assessment.</p>
   * @public
   */
  totalAccounts?: number | undefined;

  /**
   * <p>The number of evaluated member accounts, whether they completed or failed. Together with <code>totalAccounts</code>, this value shows assessment progress. Equals <code>totalAccounts</code> when the assessment finalizes.</p>
   * @public
   */
  evaluatedAccounts?: number | undefined;

  /**
   * <p>The accounts whose score was exactly 100.</p>
   * @public
   */
  passedCount?: number | undefined;

  /**
   * <p>The accounts whose score was exactly 0.</p>
   * @public
   */
  failedCount?: number | undefined;

  /**
   * <p>The accounts scoring strictly between 0 and 100.</p>
   * @public
   */
  partiallyPassedCount?: number | undefined;

  /**
   * <p>The accounts excluded from the score because the control did not apply (no in-scope resources).</p>
   * @public
   */
  notApplicableCount?: number | undefined;

  /**
   * <p>The accounts for which the assessment run failed before producing an outcome. These accounts are excluded from the score.</p>
   * @public
   */
  failedRunCount?: number | undefined;

  /**
   * <p>The lowest-scoring accounts, ascending by score, at most 5.</p>
   * @public
   */
  lowestScoringAccounts?: AccountOutcome[] | undefined;
}

/**
 * @public
 */
export interface GetAssessmentOutput {
  /**
   * <p>The identifier of the assessment.</p>
   * @public
   */
  assessmentId: string | undefined;

  /**
   * <p>The name of the governance environment the assessment belongs to.</p>
   * @public
   */
  environment: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The canonical state of the assessment.</p>
   * @public
   */
  status: AssessmentStatus | undefined;

  /**
   * <p>The detailed result of the assessment.</p>
   * @public
   */
  result?: string | undefined;

  /**
   * <p>The numeric percentage score of the assessment outcome.</p>
   * @public
   */
  outcomePercentage?: number | undefined;

  /**
   * <p>The optional user-provided context or guidance for the assessment evaluation.</p>
   * @public
   */
  context?: string | undefined;

  /**
   * <p>The timestamp when the assessment was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the assessment was last updated.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>A summary of the assessment across an organization. While the assessment is IN_PROGRESS, <code>totalAccounts</code> and <code>evaluatedAccounts</code> report progress; the full summary is available once the assessment finalizes. Omitted for single-account assessments.</p>
   * @public
   */
  organizationSummary?: OrganizationSummary | undefined;

  /**
   * <p>The event that started the assessment. The <code>trigger</code> field of the <code>StartAssessment</code> event in your AWS CloudTrail logs has the same value.</p> <ul> <li> <p> <code>SCHEDULE</code> – The framework's assessment schedule.</p> </li> <li> <p> <code>DETECTED_CHANGE</code> – A relevant change to your resources.</p> </li> <li> <p> <code>USER_ACTION</code> – A <code>StartAssessment</code> call.</p> </li> </ul> <p>This field is empty for assessments that ran before this value was available, or if the value isn't available for your account.</p>
   * @public
   */
  trigger?: AssessmentTrigger | undefined;
}

/**
 * <p>Input for <code>GetAssessmentReportContent</code>.</p>
 * @public
 */
export interface GetAssessmentReportContentInput {
  /**
   * <p>The ARN of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project the export belongs to.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The identifier of an export that has the status <code>COMPLETED</code>.</p>
   * @public
   */
  exportId: string | undefined;
}

/**
 * <p>Output of <code>GetAssessmentReportContent</code>: the prepared report.</p>
 * @public
 */
export interface GetAssessmentReportContentOutput {
  /**
   * <p>The report file.</p>
   * @public
   */
  content: Uint8Array | undefined;

  /**
   * <p>The media type of the report. The only value is <code>PDF</code>.</p>
   * @public
   */
  contentType: AssessmentReportContentType | undefined;
}

/**
 * <p>Input for <code>GetAssessmentReportExport</code>.</p>
 * @public
 */
export interface GetAssessmentReportExportInput {
  /**
   * <p>The ARN of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project the export belongs to.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The identifier of the export.</p>
   * @public
   */
  exportId: string | undefined;
}

/**
 * <p>Output of <code>GetAssessmentReportExport</code>: the state of one export.</p>
 * @public
 */
export interface GetAssessmentReportExportOutput {
  /**
   * <p>The identifier of the export.</p>
   * @public
   */
  exportId: string | undefined;

  /**
   * <p>The status of the export. The status is one of the following values:</p> <ul> <li> <p> <code>QUEUED</code> – The export is waiting to start.</p> </li> <li> <p> <code>IN_PROGRESS</code> – AWS Assurance is preparing the report.</p> </li> <li> <p> <code>COMPLETED</code> – The report is ready. Call <code>GetAssessmentReportContent</code> to get it.</p> </li> <li> <p> <code>FAILED</code> – AWS Assurance couldn't prepare the report. <code>failureReason</code> and <code>failureMessage</code> describe the failure.</p> </li> </ul>
   * @public
   */
  status: ExportStatus | undefined;

  /**
   * <p>The name of the framework the report covers.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The time when the export started.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time when the export status last changed.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The control that the report covers. This field is absent when the report covers the whole framework.</p>
   * @public
   */
  controlIds?: string[] | undefined;

  /**
   * <p>The reason that the export failed. This field is present only when <code>status</code> is <code>FAILED</code>. The reason is one of the following values:</p> <ul> <li> <p> <code>ENCRYPTED_CONTENT_UNREADABLE</code> – AWS Assurance couldn't decrypt content that the report needs. Restore access to the environment's AWS KMS key, and then start a new export.</p> </li> <li> <p> <code>SYSTEM_ERROR</code> – AWS Assurance couldn't prepare the report. Start a new export to try again.</p> </li> </ul>
   * @public
   */
  failureReason?: ExportFailureReason | undefined;

  /**
   * <p>A description of the failure. This field is present only when <code>status</code> is <code>FAILED</code>.</p>
   * @public
   */
  failureMessage?: string | undefined;
}

/**
 * @public
 */
export interface GetChatMessagesInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The identifier of the chat session.</p>
   * @public
   */
  sessionId: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A single message in a chat session.</p>
 * @public
 */
export interface ChatMessage {
  /**
   * <p>The principal that authored the message.</p>
   * @public
   */
  author: ChatAuthor | undefined;

  /**
   * <p>The message text content.</p>
   * @public
   */
  content: string | undefined;

  /**
   * <p>The timestamp when the message was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The position of this message in the session's sequence.</p>
   * @public
   */
  sequenceNumber: number | undefined;
}

/**
 * @public
 */
export interface GetChatMessagesOutput {
  /**
   * <p>The list of chat messages in chronological order.</p>
   * @public
   */
  messages: ChatMessage[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetCommentInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The unique identifier of the comment.</p>
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface GetCommentOutput {
  /**
   * <p>The comment.</p>
   * @public
   */
  comment: Comment | undefined;
}

/**
 * @public
 */
export interface GetControlInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;
}

/**
 * @public
 */
export interface GetControlOutput {
  /**
   * <p>The control.</p>
   * @public
   */
  control: Control | undefined;
}

/**
 * @public
 */
export interface GetControlGroupInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;
}

/**
 * <p>A control group's own attributes, without its child leaf controls. To retrieve the leaf controls within a group, use <code>ListControls</code> with the group's <code>controlId</code>.</p>
 * @public
 */
export interface ControlGroup {
  /**
   * <p>The type of the control group.</p>
   * @public
   */
  type: ControlType | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework?: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId?: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * <p>The human-readable title of the control group.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>A description of the control group.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The lifecycle status of the control group.</p>
   * @public
   */
  status?: ReleaseStatus | undefined;
}

/**
 * @public
 */
export interface GetControlGroupOutput {
  /**
   * <p>The control group.</p>
   * @public
   */
  controlGroup: ControlGroup | undefined;
}

/**
 * <p>Input for <code>GetControlStatus</code>.</p>
 * @public
 */
export interface GetControlStatusInput {
  /**
   * <p>The Amazon Resource Name (ARN) of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The identifier of the control. The control must exist in the framework version.</p>
   * @public
   */
  controlId: string | undefined;
}

/**
 * <p>A decision declared on a control or requirement in a project, with its justification and attribution.</p>
 * @public
 */
export interface StatusOverride {
  /**
   * <p>The decision.</p>
   * @public
   */
  type: StatusOverrideType | undefined;

  /**
   * <p>The justification supplied with the decision.</p>
   * @public
   */
  justification: string | undefined;

  /**
   * <p>The principal who declared the decision. If you sign in through AWS IAM Identity Center, this is your user identifier. Otherwise, it's the ARN of the AWS Identity and Access Management (IAM) principal that you used to make the request.</p>
   * @public
   */
  declaredBy: string | undefined;

  /**
   * <p>The time when the decision was declared. AWS Assurance sets this value and updates it each time you declare the decision again.</p>
   * @public
   */
  declaredAt: Date | undefined;
}

/**
 * <p>The effective status of a single requirement of a control in a project.</p>
 * @public
 */
export interface RequirementStatus {
  /**
   * <p>The unique identifier of the requirement.</p>
   * @public
   */
  requirementId: string | undefined;

  /**
   * <p>A description of the requirement.</p>
   * @public
   */
  description: string | undefined;

  /**
   * <p>The effective outcome of the requirement. The outcome is <code>not_applicable</code> when the requirement or its control is declared not applicable, or when the most recent assessment determined that the requirement doesn't apply. It's <code>unable_to_assess</code> when no assessment produced an outcome for the requirement.</p>
   * @public
   */
  status: RequirementComplianceStatus | undefined;

  /**
   * <p>The decision declared directly on this requirement. Absent when no decision is declared on the requirement, including when the requirement is not applicable only because its control is declared not applicable.</p>
   * @public
   */
  statusOverride?: StatusOverride | undefined;

  /**
   * <p>The evaluator's explanation of the outcome from the most recent assessment.</p>
   * @public
   */
  rationale?: string | undefined;

  /**
   * <p>The identifier of the remediation task for this requirement in the project, when one exists. The task can be in any state, including <code>CANCELLED</code>.</p>
   * @public
   */
  taskId?: string | undefined;
}

/**
 * <p>Output of <code>GetControlStatus</code>: the effective status of one control in a project.</p>
 * @public
 */
export interface GetControlStatusOutput {
  /**
   * <p>The identifier of the control.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the control group that contains the control. Absent when the control isn't in a control group.</p>
   * @public
   */
  controlGroupId?: string | undefined;

  /**
   * <p>The effective compliance status of the control. Valid values:</p> <ul> <li> <p> <code>COMPLIANT</code> or <code>NEEDS_ATTENTION</code> – Based on the compliance percentage that the most recent assessment calculated.</p> </li> <li> <p> <code>NOT_APPLICABLE</code> – The control, or every one of its requirements, is not applicable to the project.</p> </li> <li> <p> <code>NOT_ASSESSED</code> – The most recent assessment hasn't finished, ended in an error, or found no outcome for any applicable requirement.</p> </li> </ul>
   * @public
   */
  status: ComplianceStatus | undefined;

  /**
   * <p>The compliance percentage that the most recent assessment of the control calculated. A decision that you declare after that assessment doesn't change this value. The next assessment calculates a new percentage. Absent when <code>status</code> is <code>NOT_ASSESSED</code> or <code>NOT_APPLICABLE</code>.</p>
   * @public
   */
  outcomePercentage?: number | undefined;

  /**
   * <p>The number of the control's requirements that apply to the project.</p>
   * @public
   */
  applicableRequirementCount: number | undefined;

  /**
   * <p>The number of the control's requirements whose status is <code>not_applicable</code>. The count includes requirements that you declare not applicable, directly or through the control. It also includes requirements that the assessment determines don't apply.</p>
   * @public
   */
  excludedRequirementCount: number | undefined;

  /**
   * <p>The decision declared on the control itself. Absent when no decision is declared on the control. Decisions on individual requirements are returned in <code>requirementStatuses</code>.</p>
   * @public
   */
  statusOverride?: StatusOverride | undefined;

  /**
   * <p>The identifier of the most recent assessment of the control in the project. Absent if no assessment has run for the control.</p>
   * @public
   */
  lastAssessmentId?: string | undefined;

  /**
   * <p>The time when the most recent assessment of the control was last updated.</p>
   * @public
   */
  lastAssessedAt?: Date | undefined;

  /**
   * <p>The state of the most recent assessment of the control.</p>
   * @public
   */
  lastAssessmentStatus?: AssessmentStatus | undefined;

  /**
   * <p>The effective status of each of the control's requirements, including requirements that are not applicable.</p>
   * @public
   */
  requirementStatuses: RequirementStatus[] | undefined;
}

/**
 * <p>The criteria used to identify the environment. Provide exactly one of <code>environmentArn</code> or <code>domain</code>.</p>
 * @public
 */
export type EnvironmentLookup =
  | EnvironmentLookup.DomainMember
  | EnvironmentLookup.EnvironmentArnMember
  | EnvironmentLookup.$UnknownMember;

/**
 * @public
 */
export namespace EnvironmentLookup {
  /**
   * <p>Specifies lookup by environment ARN.</p>
   * @public
   */
  export interface EnvironmentArnMember {
    environmentArn: string;
    domain?: never;
    $unknown?: never;
  }

  /**
   * <p>Specifies lookup by domain prefix or UUID.</p>
   * @public
   */
  export interface DomainMember {
    environmentArn?: never;
    domain: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    environmentArn?: never;
    domain?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    environmentArn: (value: string) => T;
    domain: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetEnvironmentInput {
  /**
   * <p>The lookup criteria used to resolve the item.</p>
   * @public
   */
  lookup: EnvironmentLookup | undefined;
}

/**
 * <p>Identity store information returned in responses, includes the service-created application ARN.</p>
 * @public
 */
export interface IdentityStoreInfo {
  /**
   * <p>The IAM Identity Center application ARN—created and managed by AWS Assurance.</p>
   * @public
   */
  applicationArn?: string | undefined;

  /**
   * <p>The ARN of your IAM Identity Center instance, as provided at create or update time.</p>
   * @public
   */
  instanceArn?: string | undefined;

  /**
   * <p>The AWS Region of the IAM Identity Center instance.</p>
   * @public
   */
  region?: string | undefined;

  /**
   * <p>The IAM role assumed through Trusted Identity Propagation to issue temporary credentials for IAM Identity Center users.</p>
   * @public
   */
  identityCenterRole?: string | undefined;
}

/**
 * <p>Contains details about a governance environment, including its configuration, connected identity store, service role, evaluation scope, and lifecycle status.</p>
 * @public
 */
export interface Environment {
  /**
   * <p>The unique identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  environmentName?: string | undefined;

  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>A description of the environment.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The identity store configuration.</p>
   * @public
   */
  identityStore?: IdentityStoreInfo | undefined;

  /**
   * <p>The optional custom domain prefix for the environment portal URL. The prefix must be unique within the AWS Region. If you don't specify a prefix, AWS Assurance uses the environment ID. You can't change the prefix after you create the environment.</p>
   * @public
   */
  domainPrefix?: string | undefined;

  /**
   * <p>The IAM role AWS Assurance assumes to discover and evaluate the account's resources. Not set for ORGANIZATION environments, which always use the AWS Assurance service-linked role (AWSServiceRoleForAssurance) in each member account.</p>
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * <p>The IAM role assumed to issue temporary credentials for operator application users (both IAM and IAM Identity Center flows). Trust policy must allow the AWS Assurance service principal to sts:AssumeRole.</p>
   * @public
   */
  operatorRole?: string | undefined;

  /**
   * <p>The ARN of a customer managed AWS KMS key used to encrypt evidence at rest. When set, the service encrypts new evidence uploads using this key.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * <p>The current lifecycle state of the environment.</p>
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * <p>The AWS Regions in scope for evaluation. When empty or omitted, the environment evaluates all generally available Regions in the partition. Applies to all accounts.</p>
   * @public
   */
  regions?: string[] | undefined;

  /**
   * <p>The set of AWS accounts this environment evaluates (read-only).</p>
   * @public
   */
  environmentScope?: EnvironmentScope | undefined;

  /**
   * <p>The organizational units this environment's evaluation is scoped to. Only present on organization environments. When absent, the entire organization is in scope. Accounts in nested OUs under a listed OU are included.</p>
   * @public
   */
  organizationalUnitIds?: string[] | undefined;

  /**
   * <p>The evidence bucket location. Read-only. To configure evidence sources, use <code>CreateEnvironmentConnection</code>.</p>
   * @public
   */
  evidenceLocation?: string | undefined;

  /**
   * <p>The tags attached to the resource, as key-value pairs.</p>
   * @public
   */
  tags?: Tag[] | undefined;

  /**
   * <p>The timestamp when the environment was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when the environment was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentOutput {
  /**
   * <p>The governance environment that was retrieved.</p>
   * @public
   */
  environment: Environment | undefined;
}

/**
 * @public
 */
export interface GetEvidenceInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The unique identifier of the evidence item.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>Specifies the version. Omit to get the latest version.</p>
   * @public
   */
  evidenceVersion?: number | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;
}

/**
 * <p>A control that an evidence item is linked to, and how the link was created.</p>
 * @public
 */
export interface ControlReferenceDetail {
  /**
   * <p>The framework identifier.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The framework version.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier within the framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The source of the link. The value is one of the following:</p> <ul> <li> <p> <code>AUTO</code> – AWS Assurance added the link based on the evidence content.</p> </li> <li> <p> <code>MANUAL</code> – You added the link.</p> </li> </ul>
   * @public
   */
  linkSource?: LinkSource | undefined;
}

/**
 * @public
 */
export interface GetEvidenceOutput {
  /**
   * <p>The unique identifier of the evidence item.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The version number of the evidence.</p>
   * @public
   */
  version: number | undefined;

  /**
   * <p>The human-readable title of the evidence.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>The optional description of the evidence.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The timestamp when the evidence was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when the evidence was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>The lifecycle status of the evidence.</p>
   * @public
   */
  status?: EvidenceStatus | undefined;

  /**
   * <p>The checksum of the evidence content. Uploaded and Amazon S3 evidence use SHA-256. GitHub evidence uses SHA-1, because GitHub reports content hashes only in SHA-1.</p>
   * @public
   */
  checksum?: string | undefined;

  /**
   * <p>The external reference URI if this is reference-based evidence.</p>
   * @public
   */
  reference?: string | undefined;

  /**
   * <p>The controls this evidence is linked to.</p>
   * @public
   */
  linkedControls?: ControlReferenceDetail[] | undefined;

  /**
   * <p>The principal that supplied this evidence.</p>
   * @public
   */
  uploadedBy?: string | undefined;

  /**
   * <p>The auto-linking mode in effect for the evidence. AWS Assurance sets it when you add the evidence, or sets it to <code>AUTO</code> when you start a new analysis with <code>UpdateEvidence</code>.</p>
   * @public
   */
  linkMode?: LinkMode | undefined;

  /**
   * <p>What the evidence is for. AWS Assurance sets the purpose when you add the evidence.</p>
   * @public
   */
  purpose?: EvidencePurpose | undefined;

  /**
   * <p>The time when the most recent automatic linking analysis of this evidence version started. For the result, see <code>status</code>. This field is absent if no analysis of this version has started.</p>
   * @public
   */
  lastAutoAnalysisStartedAt?: Date | undefined;
}

/**
 * <p>Input for <code>GetEvidenceContent</code>.</p>
 * @public
 */
export interface GetEvidenceContentInput {
  /**
   * <p>The Amazon Resource Name (ARN) of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The unique identifier of the evidence item.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The version of the evidence to get. To get the latest version, omit this parameter.</p>
   * @public
   */
  evidenceVersion?: number | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;
}

/**
 * <p>Output of <code>GetEvidenceContent</code>: the content of one evidence version.</p>
 * @public
 */
export interface GetEvidenceContentOutput {
  /**
   * <p>The evidence file content.</p>
   * @public
   */
  content: Uint8Array | undefined;

  /**
   * <p>The MIME type of the content.</p>
   * @public
   */
  contentType: string | undefined;

  /**
   * <p>The title of the evidence.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>The checksum of the evidence content. Uploaded and Amazon S3 evidence use SHA-256. GitHub evidence uses SHA-1, because GitHub reports content hashes only in SHA-1.</p>
   * @public
   */
  checksum?: string | undefined;

  /**
   * <p>The version number of the evidence that the content belongs to.</p>
   * @public
   */
  version: number | undefined;
}

/**
 * @public
 */
export interface GetFrameworkInput {
  /**
   * <p>The framework name.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The framework version.</p>
   * @public
   */
  frameworkVersion: string | undefined;
}

/**
 * @public
 */
export interface GetFrameworkOutput {
  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: Framework | undefined;
}

/**
 * @public
 */
export interface GetInvitationInput {
  /**
   * <p>The ARN of the environment the invitation is for.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The AWS account ID of the invited account. Supply this value when you are the environment owner reading a specific invitee's invitation. Omit it when you are the invited account reading your own invitation for the environment.</p>
   * @public
   */
  inviteeAccountId?: string | undefined;
}

/**
 * @public
 */
export interface GetInvitationOutput {
  /**
   * <p>The ARN of the environment that extended the invitation to you. Use this value to identify the environment or owner account inviting you.</p>
   * @public
   */
  environmentArn?: string | undefined;

  /**
   * <p>The ID of the invited AWS account.</p>
   * @public
   */
  inviteeAccountId: string | undefined;

  /**
   * <p>The current lifecycle state of the invitation.</p>
   * @public
   */
  status: InvitationStatus | undefined;

  /**
   * <p>The ARN of the role that AWS Assurance assumes in the invitee account. Present only when status is ACTIVE.</p>
   * @public
   */
  roleArn?: string | undefined;

  /**
   * <p>The time when you created the invitation. If you called <code>CreateInvitation</code> again after the invitation was rejected, revoked, or expired, this is the time of your most recent call.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The time when the invitation expires if not accepted.</p>
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * <p>The time when the invitation last changed state (accept, reject, or revoke).</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetPermissionSetInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The identifier of the permission set.</p>
   * @public
   */
  permissionSetId: string | undefined;
}

/**
 * <p>Full detail of a permission set.</p>
 * @public
 */
export interface PermissionSetDetail {
  /**
   * <p>The identifier of the permission set.</p>
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * <p>The name of the permission set.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the permission set.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The permissions granted by the permission set.</p>
   * @public
   */
  permissions: string[] | undefined;

  /**
   * <p>The timestamp when the permission set was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The timestamp when the permission set was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetPermissionSetOutput {
  /**
   * <p>The permission set.</p>
   * @public
   */
  permissionSet: PermissionSetDetail | undefined;
}

/**
 * @public
 */
export interface GetProjectInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface GetProjectOutput {
  /**
   * <p>The name of the project.</p>
   * @public
   */
  project?: string | undefined;

  /**
   * <p>The filters that determine which resources are in scope.</p>
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface GetResourceActivitiesQueryResultsInput {
  /**
   * <p>The ARN of the environment that the query ran in.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project that the query ran in.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The ID of the query, as returned by <code>StartResourceActivitiesQuery</code>.</p>
   * @public
   */
  queryId: string | undefined;

  /**
   * <p>The pagination token returned by a previous request for the same <code>queryId</code>. Use it to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of results to return on one page. The default is 50. If more results are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * <p>Shows how many calls the agent made to one AWS resource, the kind of access, and how many of those calls succeeded and failed.</p>
 * @public
 */
export interface ResourceCallDetail {
  /**
   * <p>The AWS CloudFormation resource type of the resource, such as <code>AWS::DynamoDB::Table</code>. The response omits this field when the type isn't known.</p>
   * @public
   */
  resourceType?: string | undefined;

  /**
   * <p>The ARN of the resource.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The kind of access that the agent had to the resource. Valid values:</p> <ul> <li> <p> <code>READ</code> – The agent only read the resource.</p> </li> <li> <p> <code>WRITE</code> – The agent made at least one call that changed the resource.</p> </li> </ul>
   * @public
   */
  accessType: ResourceAccessType | undefined;

  /**
   * <p>The number of calls to the resource that succeeded.</p>
   * @public
   */
  successCount: number | undefined;

  /**
   * <p>The number of calls to the resource that failed.</p>
   * @public
   */
  failureCount: number | undefined;
}

/**
 * <p>An agent session on Amazon Bedrock AgentCore Runtime.</p>
 * @public
 */
export interface SessionDetail {
  /**
   * <p>The ID of the session, as reported by Amazon Bedrock AgentCore Runtime.</p>
   * @public
   */
  sessionId: string | undefined;
}

/**
 * <p>One query result. The field that's set shows how the result is grouped.</p>
 * @public
 */
export type ResourceActivitiesEntry =
  | ResourceActivitiesEntry.ActionDetailMember
  | ResourceActivitiesEntry.ResourceDetailMember
  | ResourceActivitiesEntry.SessionDetailMember
  | ResourceActivitiesEntry.$UnknownMember;

/**
 * @public
 */
export namespace ResourceActivitiesEntry {
  /**
   * <p>The calls that the agent made to one API action.</p>
   * @public
   */
  export interface ActionDetailMember {
    actionDetail: ActionCallDetail;
    resourceDetail?: never;
    sessionDetail?: never;
    $unknown?: never;
  }

  /**
   * <p>The calls that the agent made to one resource.</p>
   * @public
   */
  export interface ResourceDetailMember {
    actionDetail?: never;
    resourceDetail: ResourceCallDetail;
    sessionDetail?: never;
    $unknown?: never;
  }

  /**
   * <p>An agent session in the time range of the query.</p>
   * @public
   */
  export interface SessionDetailMember {
    actionDetail?: never;
    resourceDetail?: never;
    sessionDetail: SessionDetail;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    actionDetail?: never;
    resourceDetail?: never;
    sessionDetail?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    actionDetail: (value: ActionCallDetail) => T;
    resourceDetail: (value: ResourceCallDetail) => T;
    sessionDetail: (value: SessionDetail) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetResourceActivitiesQueryResultsOutput {
  /**
   * <p>The status of the query. Valid values:</p> <ul> <li> <p> <code>COMPLETE</code> – The query finished, and the results are available.</p> </li> <li> <p> <code>EXPIRED</code> – The query and its results are no longer available. Start a new query.</p> </li> <li> <p> <code>FAILED</code> – The query failed, and no results are available.</p> </li> <li> <p> <code>RUNNING</code> – The query is still running. Call the operation again later.</p> </li> </ul>
   * @public
   */
  status: ResourceActivitiesQueryStatus | undefined;

  /**
   * <p>A page of query results. The response includes this field only when <code>status</code> is <code>COMPLETE</code> and the query found activity.</p>
   * @public
   */
  entries?: ResourceActivitiesEntry[] | undefined;

  /**
   * <p>The pagination token for the next page of results. The response includes this field only when <code>status</code> is <code>COMPLETE</code> and more results are available.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetTaskInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the task.</p>
   * @public
   */
  taskId: string | undefined;
}

/**
 * @public
 */
export interface GetTaskOutput {
  /**
   * <p>The task.</p>
   * @public
   */
  task: Task | undefined;
}

/**
 * @public
 */
export interface ListAssessmentAnnotationsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project the assessment belongs to.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The assessment whose annotations are listed.</p>
   * @public
   */
  assessmentId: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssessmentAnnotationsOutput {
  /**
   * <p>The list of annotation summaries returned by the request.</p>
   * @public
   */
  annotations: AnnotationSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssessmentJournalRecordsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the assessment.</p>
   * @public
   */
  assessmentId: string | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAssessmentJournalRecordsOutput {
  /**
   * <p>The list of assessment journal records.</p>
   * @public
   */
  records: AssessmentJournalRecord[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Input for <code>ListAssessmentOutcomes</code>.</p>
 * @public
 */
export interface ListAssessmentOutcomesInput {
  /**
   * <p>The ARN of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project the request is scoped to.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>Narrows the series to one control's score over time. Omit for the whole framework's score over time.</p>
   * @public
   */
  controlId?: string | undefined;

  /**
   * <p>Use this parameter to narrow the series to one resource. Specify the resource identifier that <code>ListDiscoveredResources</code> returns, which is its ARN if one exists, or its AWS Config resource type and resource ID (separated by a slash) otherwise. If you omit this parameter, the series reports the score for the whole project.</p>
   * @public
   */
  resourceIdentifier?: string | undefined;

  /**
   * <p>The level of the scores in each point. Specify one of the following values:</p> <ul> <li> <p> <code>FRAMEWORK</code> – One score for the framework. This is the default.</p> </li> <li> <p> <code>CONTROL</code> – One score for each control that has a score in the bucket. The controls can differ from one point to the next. Specify a window with <code>startTime</code> and <code>endTime</code>, or use the <code>MAX</code>, <code>MIN</code>, or <code>AVG</code> statistic.</p> </li> </ul> <p>You can specify this parameter only together with <code>resourceIdentifier</code>, and not together with <code>controlId</code>.</p>
   * @public
   */
  aggregationLevel?: AggregationLevel | undefined;

  /**
   * <p>The start of the window, inclusive, in UTC. The default is 7 days before <code>endTime</code>. To get the most recent score instead of a series, omit both <code>startTime</code> and <code>endTime</code>.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The end of the window, exclusive, in UTC. The default is the time of the request. <code>endTime</code> must be later than <code>startTime</code>. To get the most recent score instead of a series, omit both <code>startTime</code> and <code>endTime</code>.</p>
   * @public
   */
  endTime?: Date | undefined;

  /**
   * <p>The width of each time bucket. Valid values are <code>ONE_HOUR</code> and <code>ONE_DAY</code>. The default is <code>ONE_DAY</code>. This parameter has no effect when the response is the most recent score.</p>
   * @public
   */
  period?: AssessmentOutcomePeriod | undefined;

  /**
   * <p>How AWS Assurance combines the scores of the assessments in a bucket. Specify one of the following values:</p> <ul> <li> <p> <code>LAST</code> – The score of the most recent assessment in the bucket. If that assessment has no score, the bucket is left out. This is the default.</p> </li> <li> <p> <code>MAX</code> – The highest score in the bucket.</p> </li> <li> <p> <code>MIN</code> – The lowest score in the bucket.</p> </li> <li> <p> <code>AVG</code> – The average score in the bucket. Each assessment counts once, so assessments that run more often carry more weight.</p> </li> </ul> <p>At <code>CONTROL</code> aggregation, the statistic is applied to each control separately.</p>
   * @public
   */
  statistic?: AssessmentOutcomeStat | undefined;

  /**
   * <p>The maximum number of points to return on one page. If you omit it, the operation uses its default page size.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token for the next page of results, from a previous response.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Output of <code>ListAssessmentOutcomes</code>.</p>
 * @public
 */
export interface ListAssessmentOutcomesOutput {
  /**
   * <p>The points in the window, newest first. Buckets that have no score aren't included.</p>
   * @public
   */
  assessmentOutcomes: AssessmentOutcomeDataPoint[] | undefined;

  /**
   * <p>The token to pass to get the next page of results. Absent on the last page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssessmentsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project to list assessments for. Each request is scoped to one project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The response filter criteria. Optional. See <code>AssessmentFilterName</code> for the filterable attributes. A result must match every attribute you name, and matches if it equals any of the values you give for that attribute. Omitting <code>filters</code> returns every assessment in the project.</p> <p>Each criterion is matched against response attributes for exact equality. Criteria are independent, so <code>control-id</code> is valid without <code>framework</code>.</p>
   * @public
   */
  filters?: AssessmentFilter[] | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssessmentsOutput {
  /**
   * <p>The list of assessment summaries.</p>
   * @public
   */
  assessments: AssessmentSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChatSessionsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary of a chat session in list results.</p>
 * @public
 */
export interface ChatSessionSummary {
  /**
   * <p>The identifier of the chat session.</p>
   * @public
   */
  sessionId: string | undefined;

  /**
   * <p>The timestamp of the most recent message in the session.</p>
   * @public
   */
  lastMessageAt: Date | undefined;

  /**
   * <p>The current sequence number for the session.</p>
   * @public
   */
  sequenceNumber: number | undefined;
}

/**
 * @public
 */
export interface ListChatSessionsOutput {
  /**
   * <p>The list of chat session summaries.</p>
   * @public
   */
  sessions: ChatSessionSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>One <code>ListComments</code> filter criterion.</p> <p>A result matches if it equals any of the values you give for one attribute, and must match every attribute you name. Repeating an attribute name combines its value lists.</p>
 * @public
 */
export interface CommentFilter {
  /**
   * <p>The comment attribute to match on.</p>
   * @public
   */
  name: CommentFilterName | undefined;

  /**
   * <p>The values to match the attribute against, compared for exact equality.</p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListCommentsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The response filter criteria. Optional. See <code>CommentFilterName</code> for the filterable attributes. A result must match every attribute you name, and matches if it equals any of the values you give for that attribute. Omitting <code>filters</code> returns every comment in the control.</p>
   * @public
   */
  filters?: CommentFilter[] | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains a summary of a comment, without its content or author.</p>
 * @public
 */
export interface CommentSummary {
  /**
   * <p>The name of the governance environment the comment belongs to.</p>
   * @public
   */
  environment: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the task.</p>
   * @public
   */
  taskId?: string | undefined;

  /**
   * <p>The unique identifier of the comment.</p>
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface ListCommentsOutput {
  /**
   * <p>The list of comments.</p>
   * @public
   */
  comments: CommentSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListConnectionItemsInput {
  /**
   * <p>The Amazon Resource Name (ARN) of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The ID of the GitHub or SharePoint connection to browse, as returned by <code>ListEnvironmentConnections</code>. An Amazon S3 connection has no ID. To browse one, use <code>providerConfig</code>.</p> <p>Specify either <code>connectionId</code> or <code>providerConfig</code>, but not both.</p>
   * @public
   */
  connectionId?: string | undefined;

  /**
   * <p>The connection to browse, identified by what it connects to.</p>
   * @public
   */
  providerConfig?: ConnectionProviderKey | undefined;

  /**
   * <p>The ID of the item whose contents you want to list. To list the top level, omit this parameter.</p>
   * @public
   */
  parentId?: string | undefined;

  /**
   * <p>The maximum number of items to return on one page. If you omit it, the operation uses its default page size.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The token for the next page of results, from a previous response.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>An item that a connection can access, such as a folder or a file.</p>
 * @public
 */
export interface ConnectionItem {
  /**
   * <p>The identifier of the item. To list the contents of the item, pass this value as <code>parentId</code>. This doesn't apply to a <code>FILE</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The type of item. Valid values:</p> <ul> <li> <p> <code>FILE</code> – A document that you can link as evidence.</p> </li> <li> <p> <code>FOLDER</code> – A folder that contains other items.</p> </li> <li> <p> <code>LIBRARY</code> – A SharePoint document library.</p> </li> <li> <p> <code>REPOSITORY</code> – A GitHub repository.</p> </li> <li> <p> <code>SITE</code> – A SharePoint site.</p> </li> </ul>
   * @public
   */
  kind: ConnectionItemKind | undefined;

  /**
   * <p>The display name of the item.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The URL of the item. This field is present for a <code>FILE</code>. To add the file as evidence, pass this value as <code>reference</code> to <code>PutEvidence</code>.</p>
   * @public
   */
  url?: string | undefined;

  /**
   * <p>The size of the item in bytes. This field is present for a <code>FILE</code>.</p>
   * @public
   */
  sizeBytes?: number | undefined;

  /**
   * <p>The time when the provider last recorded a change to the item. This field is present for a <code>FILE</code>.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListConnectionItemsOutput {
  /**
   * <p>The items at the requested level.</p>
   * @public
   */
  items: ConnectionItem[] | undefined;

  /**
   * <p>The token to pass to get the next page of results. Absent on the last page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListControlGroupsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary view of a control group, without its child controls. Use ListControls with the group's controlId to retrieve the controls within a group.</p>
 * @public
 */
export interface ControlGroupSummary {
  /**
   * <p>The type of the control group.</p>
   * @public
   */
  type: ControlType | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework?: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * <p>The human-readable title of the control group.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>A description of the control group.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The lifecycle status of the control group.</p>
   * @public
   */
  status?: ReleaseStatus | undefined;
}

/**
 * @public
 */
export interface ListControlGroupsOutput {
  /**
   * <p>The control groups in the framework version, for this page of results.</p>
   * @public
   */
  controlGroups: ControlGroupSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListControlResourcesInput {
  /**
   * <p>The Amazon Resource Name (ARN) of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The identifier of the control.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>Optional project scope. When provided, only resources that match the project's resource filters are considered. When omitted, all of the environment's resources are considered.</p>
   * @public
   */
  project?: string | undefined;

  /**
   * <p>The maximum number of results to return on one page. The default is 50. If more results are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A resource that is in scope for an environment, project, or control, as returned by <code>ListDiscoveredResources</code> and <code>ListControlResources</code>.</p>
 * @public
 */
export interface DiscoveredResource {
  /**
   * <p>The identifier (typically the ARN) of the resource.</p>
   * @public
   */
  resourceIdentifier: string | undefined;

  /**
   * <p>The resource type, in lowercase <code>service:type</code> form (for example, <code>s3:bucket</code>). This is the form that <code>resourcetype:</code> filters use.</p>
   * @public
   */
  resourceType: string | undefined;

  /**
   * <p>The AWS account the resource belongs to.</p>
   * @public
   */
  accountId?: string | undefined;

  /**
   * <p>The AWS Region that the resource is in. The value is <code>global</code> for global resources such as IAM.</p>
   * @public
   */
  region?: string | undefined;
}

/**
 * @public
 */
export interface ListControlResourcesOutput {
  /**
   * <p>The discovered resources that are in scope for the control.</p>
   * @public
   */
  resources: DiscoveredResource[] | undefined;

  /**
   * <p>The pagination token for the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListControlsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control group whose controls the operation returns.</p>
   * @public
   */
  controlGroupId: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A summary of a leaf control returned by <code>ListControls</code>, including identity and display attributes. To retrieve requirements and control intents, use <code>GetControl</code> or <code>BatchGetControl</code>.</p>
 * @public
 */
export interface ControlSummary {
  /**
   * <p>The type of the control.</p>
   * @public
   */
  type: ControlType | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId?: string | undefined;

  /**
   * <p>The human-readable title of the control.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>A description of the control.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>How AWS Assurance evaluates the control. Applies only to leaf controls. Valid values:</p> <ul> <li> <p> <code>automated-scan</code> – Evaluates the configuration of your AWS resources.</p> </li> <li> <p> <code>document</code> – Evaluates the evidence documents that you provide.</p> </li> <li> <p> <code>hybrid</code> – Evaluates both resource configuration and evidence documents.</p> </li> </ul>
   * @public
   */
  workflowType?: WorkflowType | undefined;

  /**
   * <p>The lifecycle status of the control.</p>
   * @public
   */
  status?: ReleaseStatus | undefined;
}

/**
 * @public
 */
export interface ListControlsOutput {
  /**
   * <p>The leaf controls in the requested control group, for this page of results.</p>
   * @public
   */
  controls: ControlSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDiscoveredResourcesInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project?: string | undefined;

  /**
   * <p>The AWS account whose resources the operation returns. When set, the operation returns only resources owned by this account.</p>
   * @public
   */
  accountId?: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDiscoveredResourcesOutput {
  /**
   * <p>The resources for this page of results.</p>
   * @public
   */
  resourceIdentifiers: DiscoveredResource[] | undefined;

  /**
   * <p>Specifies whether the environment's resource inventory has finished loading. When the value is absent, treat it as <code>COMPLETE</code>. Valid values:</p> <ul> <li> <p> <code>COMPLETE</code> – The inventory has finished loading.</p> </li> <li> <p> <code>PARTIAL</code> – The inventory is still loading after the environment was created, so the list can be missing resources that a later call returns.</p> </li> </ul>
   * @public
   */
  coverage?: CoverageStatus | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>One <code>ListEnabledFrameworks</code> filter criterion.</p> <p>A result matches if it equals any of the values you give for one attribute, and must match every attribute you name. Repeating an attribute name combines its value lists.</p>
 * @public
 */
export interface EnabledFrameworkFilter {
  /**
   * <p>The enabled-framework attribute to match on.</p>
   * @public
   */
  name: EnabledFrameworkFilterName | undefined;

  /**
   * <p>The values to match the attribute against, compared for exact equality.</p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListEnabledFrameworksInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project to list enabled frameworks for. Each request is scoped to one project.</p>
   * @public
   */
  project?: string | undefined;

  /**
   * <p>The response filter criteria. Optional. See <code>EnabledFrameworkFilterName</code> for the filterable attributes. A result must match every attribute you name, and matches if it equals any of the values you give for that attribute. Omitting <code>filters</code> returns every enabled framework in the environment.</p> <p>A criterion whose value matches nothing returns an empty page.</p> <p>When you supply a single-valued <code>project</code> criterion alongside the <code>project</code> parameter, both values must match. If they differ, the response is empty.</p>
   * @public
   */
  filters?: EnabledFrameworkFilter[] | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary of an enabled framework record.</p>
 * @public
 */
export interface EnabledFrameworkSummary {
  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework?: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * <p>The way that assessments run for the framework. This field is empty if assessment modes aren't available for your account.</p>
   * @public
   */
  assessmentMode?: AssessmentMode | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project?: string | undefined;

  /**
   * <p>The type of the compliance framework.</p>
   * @public
   */
  type?: FrameworkType | undefined;

  /**
   * <p>The timestamp when the framework was enabled.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when the enablement was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListEnabledFrameworksOutput {
  /**
   * <p>The compliance frameworks that are enabled.</p>
   * @public
   */
  enabledFrameworks: EnabledFrameworkSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A filter criterion for <code>ListEnvironmentConnections</code>.</p>
 * @public
 */
export interface ConnectionFilter {
  /**
   * <p>The connection attribute to match. The only valid value is <code>connection-type</code>, which matches the provider type of the connection, such as <code>s3</code>.</p>
   * @public
   */
  name: ConnectionFilterName | undefined;

  /**
   * <p>The values to match the attribute against. A connection matches if its attribute equals any of the values.</p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentConnectionsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The criteria to filter connections by. Criteria for different attributes are combined with AND, and values within one criterion are combined with OR. If you omit this parameter, the response includes every connection in the environment.</p>
   * @public
   */
  filters?: ConnectionFilter[] | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>The GitHub account that a connection reads.</p>
 * @public
 */
export interface GitHubConnectionDetails {
  /**
   * <p>The name of the GitHub organization or user account that has the AWS Assurance app installed.</p>
   * @public
   */
  account: string | undefined;
}

/**
 * <p>Contains the source URI and, optionally, the expected bucket owner for an Amazon S3 connection.</p>
 * @public
 */
export interface S3ConnectionDetails {
  /**
   * <p>The Amazon S3 URI of the connection. To delete the connection, pass this value to <code>DeleteEnvironmentConnection</code> in <code>providerConfig.s3.sourceUri</code>.</p>
   * @public
   */
  sourceUri: string | undefined;

  /**
   * <p>The ID of the AWS account that must own the bucket. Absent if the connection doesn't specify an expected bucket owner.</p>
   * @public
   */
  expectedBucketOwner?: string | undefined;
}

/**
 * <p>The Microsoft Entra tenant and SharePoint Online sites that a connection reads.</p>
 * @public
 */
export interface SharePointConnectionDetails {
  /**
   * <p>The ID of the Microsoft Entra tenant that the administrator approved access in.</p>
   * @public
   */
  tenantId: string | undefined;

  /**
   * <p>A site URL that the connection resolved. This field is empty if the connection didn't resolve a site URL.</p>
   * @public
   */
  siteUrl?: string | undefined;

  /**
   * <p>The URLs of the SharePoint sites that the connection can read.</p>
   * @public
   */
  sites?: string[] | undefined;
}

/**
 * <p>Summary view of a single environment connection.</p>
 * @public
 */
export interface EnvironmentConnectionSummary {
  /**
   * <p>The type of provider for the connection.</p>
   * @public
   */
  connectionType: ConnectionType | undefined;

  /**
   * <p>The current lifecycle state of the environment connection.</p>
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * <p>The ID of the connection. Pass it as <code>connectionId</code> to <code>ListConnectionItems</code>, <code>PutEvidence</code>, and <code>DeleteEnvironmentConnection</code>. An environment can have more than one connection to the same provider, and this ID identifies one of them.</p> <p>An Amazon S3 connection doesn't have this value. To identify an Amazon S3 connection, use <code>s3.sourceUri</code>.</p>
   * @public
   */
  connectionId?: string | undefined;

  /**
   * <p>The configuration of an Amazon S3 connection. Present when <code>connectionType</code> is <code>s3</code>.</p>
   * @public
   */
  s3?: S3ConnectionDetails | undefined;

  /**
   * <p>The configuration of a GitHub connection. The summary includes this field when <code>connectionType</code> is <code>github</code>.</p>
   * @public
   */
  github?: GitHubConnectionDetails | undefined;

  /**
   * <p>The configuration of a SharePoint connection. The summary includes this field when <code>connectionType</code> is <code>sharepoint</code>.</p>
   * @public
   */
  sharepoint?: SharePointConnectionDetails | undefined;

  /**
   * <p>The timestamp when the connection was created.</p>
   * @public
   */
  createdAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentConnectionsOutput {
  /**
   * <p>The connections in the environment that match the filters, for this page of results.</p>
   * @public
   */
  items: EnvironmentConnectionSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsInput {
  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary of a governance environment, containing only limited information.</p>
 * @public
 */
export interface EnvironmentSummary {
  /**
   * <p>The unique identifier of the environment.</p>
   * @public
   */
  environmentId: string | undefined;

  /**
   * <p>The name of the environment.</p>
   * @public
   */
  environmentName: string | undefined;

  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The current lifecycle state of the environment.</p>
   * @public
   */
  status: EnvironmentStatus | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsOutput {
  /**
   * <p>The list of environments.</p>
   * @public
   */
  environments: EnvironmentSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>One <code>ListEvidence</code> filter criterion.</p> <p>A result matches if it equals any of the values you give for one attribute, and must match every attribute you name. Repeating an attribute name combines its value lists.</p>
 * @public
 */
export interface EvidenceFilter {
  /**
   * <p>The evidence attribute to match on.</p>
   * @public
   */
  name: EvidenceFilterName | undefined;

  /**
   * <p>The values to match the attribute against, compared for exact equality.</p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListEvidenceInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The project to list evidence for. Each request is scoped to one project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The response filter criteria. Optional. See <code>EvidenceFilterName</code> for the filterable attributes. A result must match every attribute you name, and matches if it equals any of the values you give for that attribute. Omitting <code>filters</code> returns every evidence item in scope.</p> <p>The <code>framework</code>, <code>framework-version</code>, and <code>control-id</code> filters match an evidence item when one of its linked controls matches all of them.</p>
   * @public
   */
  filters?: EvidenceFilter[] | undefined;
}

/**
 * <p>Summary view of an evidence item in list results.</p>
 * @public
 */
export interface EvidenceSummary {
  /**
   * <p>The unique identifier of the evidence item.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The version number of the evidence.</p>
   * @public
   */
  version: number | undefined;

  /**
   * <p>The human-readable title of the evidence.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project?: string | undefined;

  /**
   * <p>The timestamp when the evidence was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The timestamp when the evidence was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>The current status of the evidence item.</p>
   * @public
   */
  status?: EvidenceStatus | undefined;

  /**
   * <p>The controls this evidence is linked to.</p>
   * @public
   */
  linkedControls?: ControlReferenceDetail[] | undefined;

  /**
   * <p>The principal that supplied this evidence.</p>
   * @public
   */
  uploadedBy?: string | undefined;

  /**
   * <p>The environment connection type used to read this reference evidence. Absent for direct uploads.</p>
   * @public
   */
  connectionType?: ConnectionType | undefined;

  /**
   * <p>The auto-linking mode in effect for the evidence. AWS Assurance sets it when you add the evidence, or sets it to <code>AUTO</code> when you start a new analysis with <code>UpdateEvidence</code>.</p>
   * @public
   */
  linkMode?: LinkMode | undefined;

  /**
   * <p>What the evidence is for. AWS Assurance sets the purpose when you add the evidence.</p>
   * @public
   */
  purpose?: EvidencePurpose | undefined;

  /**
   * <p>The time when the most recent automatic linking analysis of this evidence version started. For the result, see <code>status</code>. This field is absent if no analysis of this version has started.</p>
   * @public
   */
  lastAutoAnalysisStartedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListEvidenceOutput {
  /**
   * <p>The list of evidence summaries returned.</p>
   * @public
   */
  evidence: EvidenceSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEvidenceAnnotationsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project scope for the annotation list. Each request is scoped to one project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The identifier of the evidence whose annotations are listed.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The version number of the evidence whose annotations are listed. Required. The operation returns annotations for exactly one version. To retrieve annotations across all versions, call <code>ListEvidence</code> to get the available versions, then call this operation once for each version.</p>
   * @public
   */
  evidenceVersion: number | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEvidenceAnnotationsOutput {
  /**
   * <p>The list of annotation summaries returned by the request.</p>
   * @public
   */
  annotations: AnnotationSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFrameworksInput {
  /**
   * <p>The optional filter. Values are MANAGED, CUSTOM, or omit for both.</p>
   * @public
   */
  type?: FrameworkType | undefined;

  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary of a framework resource.</p>
 * @public
 */
export interface FrameworkSummary {
  /**
   * <p>The type of the compliance framework.</p>
   * @public
   */
  type: FrameworkType | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework?: string | undefined;

  /**
   * <p>The name of the governance environment the framework belongs to.</p>
   * @public
   */
  environment?: string | undefined;

  /**
   * <p>The framework version.</p>
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * <p>The human-readable title of the framework.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The lifecycle status of the framework.</p>
   * @public
   */
  status?: ReleaseStatus | undefined;
}

/**
 * @public
 */
export interface ListFrameworksOutput {
  /**
   * <p>The list of compliance frameworks.</p>
   * @public
   */
  frameworks: FrameworkSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInboundInvitationsInput {
  /**
   * <p>The lifecycle state to filter results by. When specified, the operation returns only invitations in this state.</p>
   * @public
   */
  status?: InvitationStatus | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A summary of an inbound invitation as returned by <code>ListInboundInvitations</code>. Because the operation returns only your own invitations, the invitee account ID is omitted.</p>
 * @public
 */
export interface InboundInvitationSummary {
  /**
   * <p>The full ARN of the environment that extended the invitation to you.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The current lifecycle state of the invitation.</p>
   * @public
   */
  status: InvitationStatus | undefined;

  /**
   * <p>The time when the invitation expires if not accepted. Present only while the invitation is PENDING.</p>
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListInboundInvitationsOutput {
  /**
   * <p>The invitations addressed to your account, for this page of results.</p>
   * @public
   */
  invitationSummaries: InboundInvitationSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOutboundInvitationsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The lifecycle state to filter results by. When specified, the operation returns only invitations in this state.</p>
   * @public
   */
  status?: InvitationStatus | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A summary view of an invitation returned in list responses. Additional fields (such as <code>roleArn</code> and <code>updatedAt</code>) are available through <code>GetInvitation</code>.</p>
 * @public
 */
export interface InvitationSummary {
  /**
   * <p>The ID of the invited AWS account.</p>
   * @public
   */
  inviteeAccountId: string | undefined;

  /**
   * <p>The current lifecycle state of the invitation.</p>
   * @public
   */
  status: InvitationStatus | undefined;

  /**
   * <p>The time when the invitation expires if not accepted. Present only while the invitation is PENDING.</p>
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListOutboundInvitationsOutput {
  /**
   * <p>The invitations extended from the environment, for this page of results.</p>
   * @public
   */
  invitationSummaries: InvitationSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPermissionSetAssignmentsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A permission set assignment record.</p>
 * @public
 */
export interface PermissionSetAssignment {
  /**
   * <p>The unique identifier of the permission set assignment.</p>
   * @public
   */
  assignmentId: string | undefined;

  /**
   * <p>The type of principal the permission set is assigned to.</p>
   * @public
   */
  principalType: PrincipalType | undefined;

  /**
   * <p>The unique identifier of the principal the permission set is assigned to.</p>
   * @public
   */
  principalId: string | undefined;

  /**
   * <p>The identifier of the permission set.</p>
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * <p>The type of the assignment scope. ENVIRONMENT for an environment-wide assignment, PROJECT when the assignment is scoped to the project named by scopeId.</p>
   * @public
   */
  scopeType?: ScopeType | undefined;

  /**
   * <p>The identifier of the scoped resource. Omitted for environment-wide assignments.</p>
   * @public
   */
  scopeId?: string | undefined;

  /**
   * <p>The timestamp when the assignment was created.</p>
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPermissionSetAssignmentsOutput {
  /**
   * <p>The list of permission set assignments.</p>
   * @public
   */
  assignments: PermissionSetAssignment[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPermissionSetsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary of a permission set for list operations.</p>
 * @public
 */
export interface PermissionSetSummary {
  /**
   * <p>The identifier of the permission set.</p>
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * <p>The name of the permission set.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The number of permissions in the permission set.</p>
   * @public
   */
  permissionCount: number | undefined;
}

/**
 * @public
 */
export interface ListPermissionSetsOutput {
  /**
   * <p>The list of permission sets.</p>
   * @public
   */
  permissionSets: PermissionSetSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListProjectsInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary of a project.</p>
 * @public
 */
export interface ProjectSummary {
  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface ListProjectsOutput {
  /**
   * <p>The list of projects.</p>
   * @public
   */
  projects?: ProjectSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * <p>The tags attached to the resource, as key-value pairs.</p>
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface ListTaskHistoryInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the task.</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Entry in task history.</p>
 * @public
 */
export interface TaskHistoryEntry {
  /**
   * <p>The comment.</p>
   * @public
   */
  comment: string | undefined;

  /**
   * <p>The identity of the principal who made this historical change.</p>
   * @public
   */
  modifiedBy: string | undefined;

  /**
   * <p>The timestamp when this historical change was made.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListTaskHistoryOutput {
  /**
   * <p>The list of task history entries returned.</p>
   * @public
   */
  history: TaskHistoryEntry[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A single <code>ListTasks</code> filter criterion. Values within one criterion are combined with OR; criteria naming different attributes are combined with AND. Repeating an attribute name unions its value lists. Every criterion matches on exact equality.</p>
 * @public
 */
export interface TaskFilter {
  /**
   * <p>The task attribute to match on.</p>
   * @public
   */
  name: TaskFilterName | undefined;

  /**
   * <p>The values to match the attribute against, compared for exact equality.</p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListTasksInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project to list tasks for. Each request is scoped to one project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The response filter criteria. Optional. See <code>TaskFilterName</code> for the filterable attributes. A result must match every attribute you name, and matches if it equals any of the values you give for that attribute. Omitting <code>filters</code> returns every task in the project.</p> <p>A single-valued criterion for <code>framework</code>, <code>framework-version</code>, or <code>control-id</code> narrows the results when every broader component is also supplied. When a broader component is absent, the criterion is applied to the returned results.</p> <p>An <code>assessment-id</code> criterion returns the task history for that assessment. It accepts one value and requires single-valued <code>framework</code>, <code>framework-version</code>, and <code>control-id</code> criteria alongside it.</p>
   * @public
   */
  filters?: TaskFilter[] | undefined;

  /**
   * <p>The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are available, use the <code>nextToken</code> value from the response to get the next page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Contains a summary of a task.</p>
 * @public
 */
export interface TaskSummary {
  /**
   * <p>The name of the governance environment the task belongs to.</p>
   * @public
   */
  environment: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the task.</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>The human-readable title of the task.</p>
   * @public
   */
  title: string | undefined;

  /**
   * <p>The current lifecycle state of the task.</p>
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * <p>The identity of the principal who created the task.</p>
   * @public
   */
  createdBy?: string | undefined;

  /**
   * <p>The assessment whose task history this task was reached through. Present when the request selected an assessment.</p>
   * @public
   */
  assessmentId?: string | undefined;

  /**
   * <p>The deadline for the task.</p>
   * @public
   */
  dueAt?: Date | undefined;

  /**
   * <p>The relative priority of the item.</p>
   * @public
   */
  priority?: TaskPriority | undefined;
}

/**
 * @public
 */
export interface ListTasksOutput {
  /**
   * <p>The list of tasks.</p>
   * @public
   */
  tasks: TaskSummary[] | undefined;

  /**
   * <p>The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no more results to return.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface PublishFrameworkInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;
}

/**
 * @public
 */
export interface PublishFrameworkOutput {
  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: Framework | undefined;
}

/**
 * <p>Input for <code>PutControlStatusOverride</code>.</p>
 * @public
 */
export interface PutControlStatusOverrideInput {
  /**
   * <p>The Amazon Resource Name (ARN) of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The identifier of the control. The control must exist in the framework version.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of a requirement of the control. Specify it to declare or remove a decision on that requirement only. Omit it to apply the decision to the whole control. If the requirement doesn't belong to the control, AWS Assurance returns a <code>ValidationException</code>.</p>
   * @public
   */
  requirementId?: string | undefined;

  /**
   * <p>The decision to declare. Specify one of the following values:</p> <ul> <li> <p> <code>NOT_APPLICABLE</code> – Excludes the control or requirement from the project's outcome. Requires a <code>justification</code>. If a decision already exists, the new justification replaces it, and AWS Assurance updates <code>declaredBy</code> and <code>declaredAt</code>.</p> </li> <li> <p> <code>NONE</code> – Removes the current decision on the specified control or requirement. If you remove the decision on a control, the decisions on its individual requirements stay in place. A requirement stays not applicable while its control is not applicable.</p> </li> </ul>
   * @public
   */
  type: StatusOverrideType | undefined;

  /**
   * <p>The reason that the control or requirement doesn't apply to the project. AWS Assurance keeps it as evidence for the decision. Required when <code>type</code> is <code>NOT_APPLICABLE</code>, and must contain 1–1,024 characters that aren't all whitespace. Omit it when <code>type</code> is <code>NONE</code>.</p>
   * @public
   */
  justification?: string | undefined;
}

/**
 * <p>Output of <code>PutControlStatusOverride</code>.</p>
 * @public
 */
export interface PutControlStatusOverrideOutput {
  /**
   * <p>The decision that now applies to the specified control or requirement. Absent when <code>type</code> is <code>NONE</code>.</p>
   * @public
   */
  statusOverride?: StatusOverride | undefined;
}

/**
 * <p>Reference to a specific control within a framework version.</p>
 * @public
 */
export interface ControlReference {
  /**
   * <p>The framework identifier.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The framework version.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier within the framework.</p>
   * @public
   */
  controlId: string | undefined;
}

/**
 * <p>Input for <code>PutEvidence</code>.</p>
 * @public
 */
export interface PutEvidenceInput {
  /**
   * <p>The Amazon Resource Name (ARN) of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The file content. Required for a direct upload. You can't specify both <code>content</code> and <code>reference</code>.</p>
   * @public
   */
  content?: Uint8Array | undefined;

  /**
   * <p>The title of the evidence. When you create new evidence, AWS Assurance derives the evidence ID from the title, in the form <code>assurance://\{sanitized-title\}</code>.</p> <p>Required when you specify <code>content</code>. Optional when you specify <code>reference</code>. If you omit it, AWS Assurance uses the name of the referenced document.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The optional description of the evidence.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The ID of existing evidence. Specify it to add a new version of that evidence. Omit it to create new evidence.</p>
   * @public
   */
  evidenceId?: string | undefined;

  /**
   * <p>The declared Multipurpose Internet Mail Extensions (MIME) type of the file, for example <code>application/pdf</code>. AWS Assurance checks the declared type against the actual file content. For the list of registered types, see <a href="https://www.iana.org/assignments/media-types/media-types.xhtml">Media Types</a> on the IANA website.</p>
   * @public
   */
  contentMIMEType?: string | undefined;

  /**
   * <p>Project scope for the evidence.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>A link to the document. You can't specify both <code>reference</code> and <code>content</code>. Supported formats:</p> <ul> <li> <p>For a file in GitHub, a link in the form https://github.com/\{owner\}/\{repo\}/blob/\{ref\}/\{path\}.</p> </li> <li> <p>For a document in SharePoint, any link to the document in the form https://\{tenant\}.sharepoint.com/\{path\}, including a sharing link.</p> </li> <li> <p>For an object in Amazon S3, a URI in the form s3://\{bucket\}/\{key\}. The bucket must be the evidence bucket configured for the environment.</p> </li> </ul>
   * @public
   */
  reference?: string | undefined;

  /**
   * <p>The ID of the connection to read <code>reference</code> through, as returned by <code>ListEnvironmentConnections</code>. Each new version of the document uses this connection too.</p> <p>Use this parameter only with <code>reference</code>.</p> <p>If you omit this parameter, the operation uses the single connection that can read the document. If the environment has more than one connection to the same provider, specify this parameter.</p>
   * @public
   */
  connectionId?: string | undefined;

  /**
   * <p>The controls to link the evidence to when you add it. You can specify control links only when <code>purpose</code> is <code>CONTROL_EVIDENCE</code>.</p>
   * @public
   */
  controlReferences?: ControlReference[] | undefined;

  /**
   * <p>Specifies whether AWS Assurance analyzes the evidence and links it to relevant controls. A link shows that the evidence is relevant to a control, not that you meet the control. An assessment determines whether you meet the control. Specify one of the following values:</p> <ul> <li> <p> <code>AUTO</code> – AWS Assurance analyzes the evidence and adds control links.</p> </li> <li> <p> <code>MANUAL</code> – AWS Assurance doesn't analyze the evidence. You add control links yourself.</p> </li> </ul> <p>Automatic linking is available only to some accounts during the preview. If you omit this parameter, the default is <code>AUTO</code> for those accounts and <code>MANUAL</code> for all other accounts. Evidence whose <code>purpose</code> isn't <code>CONTROL_EVIDENCE</code> always has the mode <code>DISABLED</code>, which means that it can't be linked to controls. You can't specify <code>AUTO</code> for that evidence.</p>
   * @public
   */
  linkMode?: LinkMode | undefined;

  /**
   * <p>What the evidence is for. Specify one of the following values:</p> <ul> <li> <p> <code>CONTROL_EVIDENCE</code> – Evidence that supports controls.</p> </li> <li> <p> <code>FRAMEWORK_SOURCE</code> – The document that you create a custom framework from. AWS Assurance never links this evidence to controls.</p> </li> </ul> <p>You can't specify <code>SCAN_EVIDENCE</code>. If you omit this parameter, a new version keeps the purpose of the existing evidence, and new evidence uses <code>CONTROL_EVIDENCE</code>. You can't change the purpose in a new version.</p>
   * @public
   */
  purpose?: EvidencePurpose | undefined;
}

/**
 * <p>Output of <code>PutEvidence</code>: the evidence item and its version.</p>
 * @public
 */
export interface PutEvidenceOutput {
  /**
   * <p>The unique identifier of the evidence item.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The version number of the evidence.</p>
   * @public
   */
  version: number | undefined;
}

/**
 * @public
 */
export interface RegisterOrganizationDelegatedAdminInput {
  /**
   * <p>The 12-digit AWS account ID of the member account to register as the delegated administrator. The account must be an active member of the caller's organization.</p>
   * @public
   */
  accountId: string | undefined;
}

/**
 * @public
 */
export interface RegisterOrganizationDelegatedAdminOutput {
  /**
   * <p>The account ID that was registered as delegated administrator.</p>
   * @public
   */
  accountId: string | undefined;

  /**
   * <p>The ID of the organization in which AWS Assurance registered the delegated administrator.</p>
   * @public
   */
  organizationId: string | undefined;
}

/**
 * @public
 */
export interface RejectInvitationInput {
  /**
   * <p>The ARN of the environment that sent the invitation.</p>
   * @public
   */
  environmentArn: string | undefined;
}

/**
 * @public
 */
export interface RejectInvitationOutput {}

/**
 * @public
 */
export interface RevokePermissionSetInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The unique identifier of the permission set assignment.</p>
   * @public
   */
  assignmentId: string | undefined;
}

/**
 * @public
 */
export interface RevokePermissionSetOutput {}

/**
 * @public
 */
export interface StartAssessmentInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId?: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The optional user-provided context or guidance for the assessment evaluation.</p>
   * @public
   */
  context?: string | undefined;
}

/**
 * @public
 */
export interface StartAssessmentOutput {
  /**
   * <p>The identifier of the newly started assessment.</p>
   * @public
   */
  assessmentId?: string | undefined;
}

/**
 * <p>Input for <code>StartAssessmentReportExport</code>.</p>
 * @public
 */
export interface StartAssessmentReportExportInput {
  /**
   * <p>The ARN of the environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project the request is scoped to.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the framework to report on.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control to include in the report. To report on the whole framework, omit this parameter.</p>
   * @public
   */
  controlIds?: string[] | undefined;
}

/**
 * <p>Output of <code>StartAssessmentReportExport</code>.</p>
 * @public
 */
export interface StartAssessmentReportExportOutput {
  /**
   * <p>The identifier of the export. Use it to check the export status and to get the report.</p>
   * @public
   */
  exportId: string | undefined;
}

/**
 * <p>A filter for the results of a resource activities query.</p>
 * @public
 */
export interface ResourceActivitiesFilter {
  /**
   * <p>The field to filter on. The only supported value is <code>sessionId</code>.</p>
   * @public
   */
  name: ResourceActivitiesFilterName | undefined;

  /**
   * <p>The values to match exactly. A result matches the filter if it matches any of these values.</p>
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface StartResourceActivitiesQueryInput {
  /**
   * <p>The ARN of the environment to query in.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The project to query in.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The ARN of the agent runtime whose activity to query. The agent runtime must be in your AWS account.</p>
   * @public
   */
  actorArn: string | undefined;

  /**
   * <p>The start of the time range to query, inclusive. The default is 24 hours before the request.</p>
   * @public
   */
  startTime?: Date | undefined;

  /**
   * <p>The end of the time range to query, exclusive. The default is the time of the request.</p>
   * @public
   */
  endTime?: Date | undefined;

  /**
   * <p>The ways to group the results. By default, the results include every grouping. Valid values:</p> <ul> <li> <p> <code>ACTION</code> – Call counts for each AWS service and API action.</p> </li> <li> <p> <code>RESOURCE</code> – Call counts for each resource.</p> </li> <li> <p> <code>SESSION</code> – The agent sessions in the time range.</p> </li> </ul>
   * @public
   */
  aggregationLevels?: ActivityAggregationLevel[] | undefined;

  /**
   * <p>The filters to apply to the results. A result must match every filter. Within one filter, a result must match at least one of the values. If you don't specify any filters, the query returns all activity in the time range.</p>
   * @public
   */
  filters?: ResourceActivitiesFilter[] | undefined;
}

/**
 * @public
 */
export interface StartResourceActivitiesQueryOutput {
  /**
   * <p>The ID of the query. Pass it to <code>GetResourceActivitiesQueryResults</code> to get the status and results of the query. The ID doesn't give access to the results.</p>
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tags attached to the resource, as key-value pairs.</p>
   * @public
   */
  tags: Tag[] | undefined;
}

/**
 * @public
 */
export interface TagResourceOutput {}

/**
 * @public
 */
export interface UntagResourceInput {
  /**
   * <p>The Amazon Resource Name (ARN) of the resource.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The keys of the tags to remove from the resource.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceOutput {}

/**
 * @public
 */
export interface UpdateCommentInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The unique identifier of the comment.</p>
   * @public
   */
  commentId: string | undefined;

  /**
   * <p>The replacement free-text content of the comment.</p>
   * @public
   */
  content?: string | undefined;
}

/**
 * @public
 */
export interface UpdateCommentOutput {}

/**
 * @public
 */
export interface UpdateControlInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the parent control group.</p>
   * @public
   */
  parentControlId?: string | undefined;

  /**
   * <p>The new display name for the control. Omit to leave it unchanged.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The new description for the control. Omit to leave it unchanged.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The replacement set of requirements. Supplying this replaces the control's existing requirements in full; omit to leave them unchanged.</p>
   * @public
   */
  requirements?: Requirement[] | undefined;

  /**
   * <p>The ordering key that determines the display sequence within the framework.</p>
   * @public
   */
  displayOrder?: number | undefined;

  /**
   * <p>The technical control intents that classify how an assessment evaluates this leaf control. Supplying at least one intent makes the control eligible for automated scanning. Leaf controls only.</p>
   * @public
   */
  controlIntents?: string[] | undefined;

  /**
   * <p>The optional evaluation workflow type. When omitted and controlIntents are present, the service defaults this to automated-scan. Leaf controls only.</p>
   * @public
   */
  workflowType?: WorkflowType | undefined;
}

/**
 * @public
 */
export interface UpdateControlOutput {}

/**
 * @public
 */
export interface UpdateControlGroupInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The new display name for the control group. Omit to leave it unchanged.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The new description for the control group. Omit to leave it unchanged.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The ordering key that determines the display sequence within the framework.</p>
   * @public
   */
  displayOrder?: number | undefined;
}

/**
 * @public
 */
export interface UpdateControlGroupOutput {}

/**
 * <p>Updates the identity store configuration. Provide a new configuration or set <code>disabled</code> to remove the current configuration.</p>
 * @public
 */
export type IdentityStoreUpdate =
  | IdentityStoreUpdate.ConfigMember
  | IdentityStoreUpdate.DisabledMember
  | IdentityStoreUpdate.$UnknownMember;

/**
 * @public
 */
export namespace IdentityStoreUpdate {
  /**
   * <p>The new identity store configuration to apply.</p>
   * @public
   */
  export interface ConfigMember {
    config: IdentityStoreConfig;
    disabled?: never;
    $unknown?: never;
  }

  /**
   * <p>Specifies whether to disable or remove identity store configuration.</p>
   * @public
   */
  export interface DisabledMember {
    config?: never;
    disabled: boolean;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    config?: never;
    disabled?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    config: (value: IdentityStoreConfig) => T;
    disabled: (value: boolean) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Updates the organizational unit scope for the environment. Provide a replacement OU list or set <code>cleared</code> to evaluate the entire organization.</p>
 * @public
 */
export type OrganizationalUnitIdsUpdate =
  | OrganizationalUnitIdsUpdate.ClearedMember
  | OrganizationalUnitIdsUpdate.OrganizationalUnitIdsMember
  | OrganizationalUnitIdsUpdate.$UnknownMember;

/**
 * @public
 */
export namespace OrganizationalUnitIdsUpdate {
  /**
   * <p>The replacement list of organizational units. Accounts in nested organizational units under a listed organizational unit are included.</p>
   * @public
   */
  export interface OrganizationalUnitIdsMember {
    organizationalUnitIds: string[];
    cleared?: never;
    $unknown?: never;
  }

  /**
   * <p>Specifies whether to clear OU scoping and evaluate the entire organization.</p>
   * @public
   */
  export interface ClearedMember {
    organizationalUnitIds?: never;
    cleared: boolean;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    organizationalUnitIds?: never;
    cleared?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    organizationalUnitIds: (value: string[]) => T;
    cleared: (value: boolean) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface UpdateEnvironmentInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>A description of the environment.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The update to the identity store configuration. You can provide a new configuration or disable the identity store.</p>
   * @public
   */
  identityStore?: IdentityStoreUpdate | undefined;

  /**
   * <p>The IAM role that AWS Assurance assumes to issue temporary credentials to operators who use your application. The role's trust policy must allow the AWS Assurance service principal to call <code>sts:AssumeRole</code>.</p>
   * @public
   */
  operatorRole?: string | undefined;

  /**
   * <p>The ARN of the AWS KMS key that encrypts evidence. To change the key, specify a new ARN. To remove the key, specify an empty string.</p>
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * <p>The AWS Regions to evaluate across. Replaces existing list. Send empty list to revert to all generally available Regions in the partition.</p>
   * @public
   */
  regions?: string[] | undefined;

  /**
   * <p>The set of AWS accounts this environment evaluates.</p> <p>ORGANIZATION: convert the environment into an organization environment. Only valid when the environment is owned by the organization's management account and AWS Organizations trusted access for AWS Assurance is enabled; you must be in that organization. Idempotent when the scope is already ORGANIZATION.</p> <p>SINGLE_ACCOUNT: revert the environment to evaluating only its own account. This operation is idempotent when the scope is already SINGLE_ACCOUNT. After this change, the environment no longer evaluates organization member accounts.</p> <p>null or omitted: leaves the environment's scope unchanged.</p>
   * @public
   */
  environmentScope?: EnvironmentScope | undefined;

  /**
   * <p>The replacement organizational unit scope for the environment. Provide a replacement list of organizational units, or set cleared to evaluate the entire organization. Only valid on an organization environment, or together with a scope change to ORGANIZATION. Null or omitted leaves organizational unit scoping unchanged.</p>
   * @public
   */
  organizationalUnitIds?: OrganizationalUnitIdsUpdate | undefined;
}

/**
 * @public
 */
export interface UpdateEnvironmentOutput {}

/**
 * @public
 */
export interface UpdateEvidenceInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The unique identifier of the evidence item.</p>
   * @public
   */
  evidenceId: string | undefined;

  /**
   * <p>The optional new title.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The optional new description.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The control links to add.</p>
   * @public
   */
  addControlReferenceLinks?: ControlReference[] | undefined;

  /**
   * <p>The control links to remove. AWS Assurance doesn't suggest removed links again.</p>
   * @public
   */
  removeControlReferenceLinks?: ControlReference[] | undefined;

  /**
   * <p>Controls whether AWS Assurance analyzes the latest version of the evidence again and suggests new control links. Specify one of the following values:</p> <ul> <li> <p> <code>AUTO</code> – Starts an analysis. The analysis only adds links. It keeps existing links, and it doesn't suggest links that you removed.</p> </li> <li> <p> <code>MANUAL</code> – Doesn't run an analysis. This is the default if you omit this parameter.</p> </li> </ul> <p>You can't specify <code>DISABLED</code>. If an analysis that started less than 10 minutes ago is still running, AWS Assurance returns a <code>ConflictException</code>. Other changes in the same request might already be applied, so it's safe to retry.</p>
   * @public
   */
  linkMode?: LinkMode | undefined;
}

/**
 * @public
 */
export interface UpdateEvidenceOutput {}

/**
 * @public
 */
export interface UpdateFrameworkInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The human-readable title of the framework.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>A description of the framework.</p>
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFrameworkOutput {
  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: Framework | undefined;
}

/**
 * @public
 */
export interface UpdatePermissionSetInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The identifier of the permission set.</p>
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * <p>The name of the permission set.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A description of the permission set.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The permissions granted by the permission set.</p>
   * @public
   */
  permissions?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdatePermissionSetOutput {}

/**
 * @public
 */
export interface UpdateProjectInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The filters that determine which resources are in scope.</p>
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateProjectOutput {
  /**
   * <p>The name of the project.</p>
   * @public
   */
  project?: string | undefined;

  /**
   * <p>The filters that determine which resources are in scope.</p>
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateTaskInput {
  /**
   * <p>The ARN of this governance environment.</p>
   * @public
   */
  environmentArn: string | undefined;

  /**
   * <p>The name of the project.</p>
   * @public
   */
  project: string | undefined;

  /**
   * <p>The name of the compliance framework.</p>
   * @public
   */
  framework: string | undefined;

  /**
   * <p>The version of the compliance framework.</p>
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * <p>The control identifier. Optional. If omitted, the operation applies to the full framework.</p>
   * @public
   */
  controlId: string | undefined;

  /**
   * <p>The identifier of the assessment.</p>
   * @public
   */
  assessmentId?: string | undefined;

  /**
   * <p>The identifier of the task.</p>
   * @public
   */
  taskId: string | undefined;

  /**
   * <p>The lifecycle state to set on the task.</p>
   * @public
   */
  status?: TaskStatus | undefined;

  /**
   * <p>The new deadline for the task.</p>
   * @public
   */
  dueAt?: Date | undefined;

  /**
   * <p>The relative priority of the item.</p>
   * @public
   */
  priority?: TaskPriority | undefined;
}

/**
 * @public
 */
export interface UpdateTaskOutput {
  /**
   * <p>The remediation task after the update, including its status, priority and due date.</p>
   * @public
   */
  task: Task | undefined;
}
