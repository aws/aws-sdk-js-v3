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
   * The ARN of the environment that sent the invitation. At most one active or pending invitation exists for a given account and
   * environment at a time.
   *
   * @public
   */
  environmentArn: string | undefined;
}

/**
 * @public
 */
export interface AcceptInvitationOutput {
  /**
   * The lifecycle state of the invitation. ACTIVE when the connection is live.
   *
   * @public
   */
  status: InvitationStatus | undefined;
}

/**
 * The scored outcome of one member account in an organization assessment. Use it to find the accounts that need remediation.
 *
 * @public
 */
export interface AccountOutcome {
  /**
   * The AWS account the outcome belongs to.
   *
   * @public
   */
  accountId?: string | undefined;

  /**
   * The per-account compliance score.
   *
   * @public
   */
  outcomePercentage?: number | undefined;

  /**
   * A summary of the findings.
   *
   * @public
   */
  findingsSummary?: string | undefined;
}

/**
 * Shows how many calls the agent made to one API action of one AWS service, and how many of those calls succeeded and failed.
 *
 * @public
 */
export interface ActionCallDetail {
  /**
   * The endpoint name of the AWS service, such as `dynamodb.amazonaws.com`.
   *
   * @public
   */
  service: string | undefined;

  /**
   * The name of the API action, such as `PutItem`.
   *
   * @public
   */
  api: string | undefined;

  /**
   * The number of calls to the API action that succeeded.
   *
   * @public
   */
  successCount: number | undefined;

  /**
   * The number of calls to the API action that failed.
   *
   * @public
   */
  failureCount: number | undefined;
}

/**
 * Summary view of an annotation returned in list results.
 *
 * @public
 */
export interface AnnotationSummary {
  /**
   * The name of the governance environment the annotation belongs to.
   *
   * @public
   */
  environment: string | undefined;

  /**
   * The identifier of the evidence the annotation applies to.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The version number of the evidence the annotation applies to.
   *
   * @public
   */
  evidenceVersion: number | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the assessment.
   *
   * @public
   */
  assessmentId: string | undefined;
}

/**
 * One `ListAssessments` filter criterion.
 *
 * A result matches if it equals any of the values you give for one attribute, and must match every attribute you name. Repeating an
 * attribute name combines its value lists.
 *
 * @public
 */
export interface AssessmentFilter {
  /**
   * The assessment attribute to match on.
   *
   * @public
   */
  name: AssessmentFilterName | undefined;

  /**
   * The values to match the attribute against, compared for exact equality.
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * A single journal or audit record produced during an assessment run.
 *
 * @public
 */
export interface AssessmentJournalRecord {
  /**
   * The unique identifier of the journal record.
   *
   * @public
   */
  recordId: string | undefined;

  /**
   * The kind of journal record.
   *
   * @public
   */
  recordType?: JournalRecordType | undefined;

  /**
   * The assessment phase the record belongs to.
   *
   * @public
   */
  phase?: AssessmentPhase | undefined;

  /**
   * The timestamp when the record was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The payload of the journal record.
   *
   * @public
   */
  content?: string | undefined;

  /**
   * The identifier of the agent invocation that produced the record.
   *
   * @public
   */
  invocationId?: string | undefined;
}

/**
 * A compliance score in a time bucket.
 *
 * @public
 */
export interface AssessmentOutcomeEntry {
  /**
   * The control this score is for. Absent at FRAMEWORK level, where the score spans the framework rather than any one control.
   *
   * @public
   */
  controlId?: string | undefined;

  /**
   * The compliance score, from 0 to 100.
   *
   * @public
   */
  outcomePercentage?: number | undefined;
}

/**
 * The compliance scores for one time bucket.
 *
 * @public
 */
export interface AssessmentOutcomeDataPoint {
  /**
   * The start of the bucket that the point covers. When the response is the most recent score, this is the time of the assessment that
   * produced the score.
   *
   * @public
   */
  timestamp: Date | undefined;

  /**
   * The scores in the bucket. At `FRAMEWORK` aggregation, this list contains one entry with no `controlId`. At `CONTROL` aggregation, it
   * contains one entry for each control that has a score in the bucket, in ascending order of control ID. The list is never empty.
   *
   * @public
   */
  outcomes: AssessmentOutcomeEntry[] | undefined;
}

/**
 * Summary view of an assessment in list results.
 *
 * @public
 */
export interface AssessmentSummary {
  /**
   * The identifier of the assessment.
   *
   * @public
   */
  assessmentId: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The canonical state of the assessment.
   *
   * @public
   */
  status?: AssessmentStatus | undefined;

  /**
   * The numeric percentage score of the assessment outcome.
   *
   * @public
   */
  outcomePercentage?: number | undefined;

  /**
   * The timestamp when the assessment was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the assessment was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The event that started the assessment: `SCHEDULE`, `DETECTED_CHANGE`, or `USER_ACTION`. This field is empty for assessments that ran
   * before this value was available, or if the value isn't available for your account.
   *
   * @public
   */
  trigger?: AssessmentTrigger | undefined;
}

/**
 * A scope entry for permission set assignment.
 *
 * @public
 */
export interface AssignmentScope {
  /**
   * The type of the scope entry. Only PROJECT is accepted; to assign across the whole environment, omit scopes rather than sending
   * ENVIRONMENT.
   *
   * @public
   */
  type: ScopeType | undefined;

  /**
   * The identifier of the scoped resource.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface AssignPermissionSetInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The type of principal the permission set is assigned to.
   *
   * @public
   */
  principalType: PrincipalType | undefined;

  /**
   * The unique identifier of the principal the permission set is assigned to.
   *
   * @public
   */
  principalId: string | undefined;

  /**
   * The identifier of the permission set.
   *
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * The scopes the assignment applies to.
   *
   * @public
   */
  scopes?: AssignmentScope[] | undefined;
}

/**
 * @public
 */
export interface AssignPermissionSetOutput {
  /**
   * The unique identifiers of the permission set assignments.
   *
   * @public
   */
  assignmentIds: string[] | undefined;
}

/**
 * Identifying key for a single comment in a batch request (within the environment and project named in the request).
 *
 * @public
 */
export interface CommentKey {
  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The unique identifier of the comment.
   *
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface BatchGetCommentInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The comments to retrieve, 1 to 100 per request. Keys must be unique within a request.
   *
   * @public
   */
  keys: CommentKey[] | undefined;
}

/**
 * Full comment structure returned in responses.
 *
 * @public
 */
export interface Comment {
  /**
   * The name of the governance environment the comment belongs to.
   *
   * @public
   */
  environment: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the task.
   *
   * @public
   */
  taskId?: string | undefined;

  /**
   * The unique identifier of the comment.
   *
   * @public
   */
  commentId: string | undefined;

  /**
   * The free-text content of the comment.
   *
   * @public
   */
  content: string | undefined;

  /**
   * The identity of the principal who added the comment.
   *
   * @public
   */
  addedBy?: string | undefined;

  /**
   * The timestamp when the comment was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp when the comment was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * A requested comment that the operation could not return, along with the reason.
 *
 * @public
 */
export interface BatchGetCommentError {
  /**
   * The identifier of the comment that the operation could not retrieve.
   *
   * @public
   */
  key: CommentKey | undefined;

  /**
   * The error code. Known values: NOT_FOUND, ACCESS_DENIED, THROTTLED, INTERNAL_ERROR.
   *
   * @public
   */
  code: string | undefined;

  /**
   * A human-readable explanation of why the operation could not return this comment. Intended for display and logging; match on `code` for
   * programmatic handling.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface BatchGetCommentOutput {
  /**
   * The list of comments.
   *
   * @public
   */
  comments: Comment[] | undefined;

  /**
   * The entries for requested comments that the operation could not return. Empty when the operation returned all of them; a request in
   * which every comment failed still succeeds.
   *
   * @public
   */
  errors: BatchGetCommentError[] | undefined;
}

/**
 * Identifying key for a single control in a batch request (within the environment named in the request).
 *
 * @public
 */
export interface ControlKey {
  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;
}

/**
 * @public
 */
export interface BatchGetControlInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The controls to retrieve, 1 to 100 per request. Keys must be unique within a request.
   *
   * @public
   */
  keys: ControlKey[] | undefined;
}

/**
 * A single check within a leaf control, scored independently during an assessment. For document-based controls, the description defines
 * what the evaluation looks for. Findings, assessment results, and remediation tasks reference the requirement by `id`.
 *
 * @public
 */
export interface Requirement {
  /**
   * The unique identifier of the requirement.
   *
   * @public
   */
  id: string | undefined;

  /**
   * A description of the requirement.
   *
   * @public
   */
  description: string | undefined;
}

/**
 * A leaf control within a framework version, with its full attributes including its requirements. To retrieve the attributes of the
 * control group it belongs to, use `GetControlGroup`. To retrieve the other controls in that group, use `ListControls`.
 *
 * @public
 */
export interface Control {
  /**
   * The type of the control.
   *
   * @public
   */
  type: ControlType | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework?: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId?: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * The parent group ID (for example, "A.2" for control "A.2.2").
   *
   * @public
   */
  groupId?: string | undefined;

  /**
   * The human-readable title of the control.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * A description of the control.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The individual checks an assessment scores for this control. Absent when the control has none.
   *
   * @public
   */
  requirements?: Requirement[] | undefined;

  /**
   * The technical control intents classify how an assessment evaluates this leaf control. Leaf controls only.
   *
   * @public
   */
  controlIntents?: string[] | undefined;

  /**
   * How AWS Assurance evaluates the control. Applies only to leaf controls. Valid values:
   *
   * - `automated-scan` – Evaluates the configuration of your AWS resources.
   * - `document` – Evaluates the evidence documents that you provide.
   * - `hybrid` – Evaluates both resource configuration and evidence documents.
   *
   * @public
   */
  workflowType?: WorkflowType | undefined;

  /**
   * The lifecycle status of the control.
   *
   * @public
   */
  status?: ReleaseStatus | undefined;

  /**
   * The time when you created the control. The response includes it only for controls in custom frameworks.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The time when the control was last modified. Returned for controls in custom frameworks only.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * A requested control that the operation could not return, along with the reason.
 *
 * @public
 */
export interface BatchGetControlError {
  /**
   * The identifier of the control that the operation could not retrieve.
   *
   * @public
   */
  key: ControlKey | undefined;

  /**
   * The error code. Known values: NOT_FOUND, ACCESS_DENIED, THROTTLED, INTERNAL_ERROR.
   *
   * @public
   */
  code: string | undefined;

  /**
   * A human-readable explanation of why the operation could not return this control. Intended for display and logging; match on `code` for
   * programmatic handling.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * @public
 */
export interface BatchGetControlOutput {
  /**
   * The controls that were successfully retrieved.
   *
   * @public
   */
  controls: Control[] | undefined;

  /**
   * The entries for requested controls that the operation could not return. Empty when the operation returned all of them; a request in
   * which every control failed still succeeds.
   *
   * @public
   */
  errors: BatchGetControlError[] | undefined;
}

/**
 * Identifying key for a single task in a batch request (within the environment and project named in the request).
 *
 * @public
 */
export interface TaskKey {
  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the task.
   *
   * @public
   */
  taskId: string | undefined;
}

/**
 * @public
 */
export interface BatchGetTaskInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The tasks to retrieve, 1 to 100 per request. Keys must be unique within a request.
   *
   * @public
   */
  keys: TaskKey[] | undefined;
}

/**
 * A requested task that the operation could not return, along with the reason.
 *
 * @public
 */
export interface BatchGetTaskError {
  /**
   * The identifier of the task that the operation could not retrieve.
   *
   * @public
   */
  key: TaskKey | undefined;

  /**
   * The error code. Known values: NOT_FOUND, ACCESS_DENIED, THROTTLED, INTERNAL_ERROR.
   *
   * @public
   */
  code: string | undefined;

  /**
   * A human-readable explanation of why the operation could not return this task. Intended for display and logging; match on `code` for
   * programmatic handling.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * Full task structure returned in responses.
 *
 * @public
 */
export interface Task {
  /**
   * The name of the governance environment the task belongs to.
   *
   * @public
   */
  environment: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the task.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * The human-readable title of the task.
   *
   * @public
   */
  title: string | undefined;

  /**
   * A description of the task.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The current lifecycle state of the task.
   *
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * The identity of the principal who created the task.
   *
   * @public
   */
  createdBy?: string | undefined;

  /**
   * The deadline for the task.
   *
   * @public
   */
  dueAt?: Date | undefined;

  /**
   * The relative priority of the item.
   *
   * @public
   */
  priority?: TaskPriority | undefined;

  /**
   * The timestamp when the task was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp when the task was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface BatchGetTaskOutput {
  /**
   * The list of tasks.
   *
   * @public
   */
  tasks: Task[] | undefined;

  /**
   * The entries for requested tasks that the operation could not return. Empty when the operation returned all of them; a request in which
   * every task failed still succeeds.
   *
   * @public
   */
  errors: BatchGetTaskError[] | undefined;
}

/**
 * @public
 */
export interface ChatInput {
  /**
   * The chat message to send to the AWS Assurance agent.
   *
   * @public
   */
  message: string | undefined;

  /**
   * The session to continue. Pass the `sessionId` returned by a previous `Chat` call to continue that session. If you omit it, AWS
   * Assurance starts a new session. If the session doesn't exist or has expired, the operation returns `ResourceNotFoundException`. If the
   * format isn't valid, the operation returns `ValidationException`.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The sequence number of the last message you received. If the service detects a more recent sequence number, the request fails with
   * `ConflictException`, indicating a concurrent update.
   *
   * @public
   */
  expectedSequenceNumber?: number | undefined;
}

/**
 * A partial streamed chunk of assistant output.
 *
 * @public
 */
export interface ChatChunkEvent {
  /**
   * The chunk text content.
   *
   * @public
   */
  message?: string | undefined;
}

/**
 * Event carrying an error that occurred mid-stream.
 *
 * @public
 */
export interface ChatErrorEvent {
  /**
   * The error message text.
   *
   * @public
   */
  message?: string | undefined;
}

/**
 * Event marking completion of the assistant response.
 *
 * @public
 */
export interface ChatResponseEvent {}

/**
 * Event emitted when the agent calls a tool.
 *
 * @public
 */
export interface ChatToolCallEvent {
  /**
   * The tool call message content.
   *
   * @public
   */
  message?: string | undefined;

  /**
   * A human-readable description of the tool invocation.
   *
   * @public
   */
  eventDescription?: string | undefined;
}

/**
 * Streaming union of chat events emitted during a session.
 *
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
   * A partial streamed text chunk of the assistant response.
   *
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
   * An event indicating the agent invoked a tool.
   *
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
   * An event marking the end of the assistant response. Receiving this event confirms that the stream completed successfully rather than
   * being dropped.
   *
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
   * An error event in the stream. The stream carries this event when an error occurs after the response has started; otherwise the
   * operation returns a standard exception.
   *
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
   * The stream of chat events returned by the agent.
   *
   * @public
   */
  eventStream: AsyncIterable<ChatEventStream> | undefined;

  /**
   * The ID of the session. If you omitted `sessionId` in the request, use this value to continue the session in subsequent calls.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The updated sequence number for this session. Pass this value as `expectedSequenceNumber` on your next call.
   *
   * @public
   */
  sequenceNumber: number | undefined;
}

/**
 * @public
 */
export interface CreateCommentInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the task to scope the comment to. Optional.
   *
   * @public
   */
  taskId?: string | undefined;

  /**
   * The free-text content of the comment.
   *
   * @public
   */
  content?: string | undefined;
}

/**
 * @public
 */
export interface CreateCommentOutput {
  /**
   * The unique identifier of the comment.
   *
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface CreateControlInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the parent control group.
   *
   * @public
   */
  parentControlId: string | undefined;

  /**
   * The display name for the control.
   *
   * @public
   */
  title: string | undefined;

  /**
   * A description of the control.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The individual checks an assessment scores for this control. Assign each one an `id` that findings, assessment results, and remediation
   * tasks reference.
   *
   * @public
   */
  requirements?: Requirement[] | undefined;

  /**
   * The ordering key that determines the display sequence within the framework.
   *
   * @public
   */
  displayOrder?: number | undefined;

  /**
   * The technical control intents that classify how an assessment evaluates this leaf control. Supplying at least one intent makes the
   * control eligible for automated scanning. Leaf controls only.
   *
   * @public
   */
  controlIntents?: string[] | undefined;

  /**
   * The optional evaluation workflow type. When omitted and controlIntents are present, the service defaults this to automated-scan. Leaf
   * controls only.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control group ID (for example, "A.1").
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The display name for the control group.
   *
   * @public
   */
  title: string | undefined;

  /**
   * A description of the control group.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The ordering key that determines the display sequence within the framework.
   *
   * @public
   */
  displayOrder?: number | undefined;
}

/**
 * @public
 */
export interface CreateControlGroupOutput {}

/**
 * Identity store configuration you provide when creating or updating an environment. AWS Assurance creates and manages the IAM Identity
 * Center application on your behalf.
 *
 * @public
 */
export interface IdentityStoreConfig {
  /**
   * The ARN of your IAM Identity Center instance.
   *
   * @public
   */
  instanceArn: string | undefined;

  /**
   * The IAM role assumed through Trusted Identity Propagation to issue temporary credentials for IAM Identity Center users. Trust policy
   * must allow the AWS Assurance service principal to sts:AssumeRole and sts:SetContext.
   *
   * @public
   */
  identityCenterRole: string | undefined;
}

/**
 * A key-value tag.
 *
 * @public
 */
export interface Tag {
  /**
   * The tag key.
   *
   * @public
   */
  key: string | undefined;

  /**
   * The tag value.
   *
   * @public
   */
  value: string | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentInput {
  /**
   * The name of the environment.
   *
   * @public
   */
  environmentName: string | undefined;

  /**
   * A description of the environment.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The optional custom domain prefix for the environment portal URL. The prefix must be unique within the AWS Region. If you don't specify
   * a prefix, AWS Assurance uses the environment ID. You can't change the prefix after you create the environment.
   *
   * @public
   */
  domainPrefix?: string | undefined;

  /**
   * The AWS Identity and Access Management (IAM) role that AWS Assurance assumes to issue temporary credentials to operators who use your
   * application. You must specify this role to support operator sessions. The role's trust policy must allow the AWS Assurance service
   * principal to call `sts:AssumeRole`.
   *
   * @public
   */
  operatorRole?: string | undefined;

  /**
   * The identity store configuration.
   *
   * @public
   */
  identityStore?: IdentityStoreConfig | undefined;

  /**
   * The ARN of an optional AWS KMS key that encrypts evidence. The AWS Assurance service role must have `kms:Decrypt` and
   * `kms:GenerateDataKey` permissions on this key.
   *
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * The AWS Regions to evaluate across. When empty or omitted, the environment evaluates all generally available Regions in the partition.
   * Applies to all accounts in scope.
   *
   * @public
   */
  regions?: string[] | undefined;

  /**
   * The set of AWS accounts that the new environment evaluates. If you omit the scope, AWS Assurance uses `SINGLE_ACCOUNT`. Valid values:
   *
   * - `ORGANIZATION` – Evaluates the member accounts in your organization in AWS Organizations. Call this operation from the management
   *   account or a delegated administrator account, with trusted access for AWS Assurance turned on.
   * - `SINGLE_ACCOUNT` – Evaluates only the account where you create the environment.
   *
   * @public
   */
  environmentScope?: EnvironmentScope | undefined;

  /**
   * The organizational units to scope the organization environment's evaluation to. Only valid when the environment scope is ORGANIZATION.
   * When omitted, the entire organization is in scope. Must contain at least one OU when provided. Accounts in nested OUs under a listed OU
   * are included.
   *
   * @public
   */
  organizationalUnitIds?: string[] | undefined;

  /**
   * The tags attached to the resource, as key-value pairs.
   *
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentOutput {
  /**
   * The ARN of the newly created governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;
}

/**
 * The GitHub account to connect.
 *
 * @public
 */
export interface GitHubConnectionConfig {
  /**
   * The name of the GitHub organization or user account to connect. You can omit it for the first connection to an account. Specify it if
   * another environment already installed the AWS Assurance app on the account.
   *
   * @public
   */
  account?: string | undefined;
}

/**
 * The Amazon S3 location that a connection reads evidence from.
 *
 * @public
 */
export interface S3ConnectionConfig {
  /**
   * The S3 URI of the bucket or prefix, for example `s3://amzn-s3-demo-bucket/compliance/`. The bucket must be in the same AWS Region as
   * the governance environment.
   *
   * @public
   */
  sourceUri: string | undefined;

  /**
   * The ID of the AWS account that must own the bucket. Required for a bucket in another account. AWS Assurance sends this value with each
   * request to the bucket, and the request fails if a different account owns the bucket.
   *
   * @public
   */
  expectedBucketOwner?: string | undefined;
}

/**
 * The Microsoft Entra tenant and the SharePoint Online sites to connect.
 *
 * @public
 */
export interface SharePointConnectionConfig {
  /**
   * The ID of the Microsoft Entra tenant, in globally unique identifier (GUID) format. If you specify it, your administrator approves
   * access in one visit to Microsoft. If you omit it, your administrator approves access in two visits.
   *
   * @public
   */
  tenantId?: string | undefined;

  /**
   * The URLs of the SharePoint sites that the connection can read, from 1 to 50. Ask a SharePoint administrator to grant the AWS Assurance
   * application read access to each site. The connection can't discover which sites your administrator granted, so list each one here.
   *
   * @public
   */
  sites: string[] | undefined;
}

/**
 * Specifies the evidence source of a connection. Set exactly one member.
 *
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
   * An Amazon S3 bucket, or a prefix within a bucket.
   *
   * @public
   */
  export interface S3Member {
    s3: S3ConnectionConfig;
    github?: never;
    sharepoint?: never;
    $unknown?: never;
  }

  /**
   * A GitHub organization or user account.
   *
   * @public
   */
  export interface GithubMember {
    s3?: never;
    github: GitHubConnectionConfig;
    sharepoint?: never;
    $unknown?: never;
  }

  /**
   * A SharePoint Online tenant and the sites to read.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The evidence source to connect. Set exactly one member.
   *
   * @public
   */
  providerConfig: ConnectionProviderConfig | undefined;
}

/**
 * @public
 */
export interface CreateEnvironmentConnectionOutput {
  /**
   * The status of the connection. To get the other attributes of the connection, call `ListEnvironmentConnections`.
   *
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * The URL to open in a browser to approve access at GitHub or Microsoft. The response includes this URL only for a `github` or
   * `sharepoint` connection with a status of `PENDING`. The connection becomes `ACTIVE` after you approve access.
   *
   * The response includes this URL only once. If you lose it, call `CreateEnvironmentConnection` again.
   *
   * @public
   */
  authorizationUrl?: string | undefined;
}

/**
 * @public
 */
export interface CreateFrameworkInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the framework. The name must not start with `AWS:`.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version that you assign to the framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The human-readable title of the framework.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * A description of the framework.
   *
   * @public
   */
  description?: string | undefined;
}

/**
 * Contains details about a compliance framework, including its name, version, type (MANAGED or CUSTOM), status, and the environment it
 * belongs to.
 *
 * @public
 */
export interface Framework {
  /**
   * The type of the compliance framework.
   *
   * @public
   */
  type: FrameworkType | undefined;

  /**
   * The name of the framework. Names that begin with `AWS:` are reserved for AWS managed frameworks.
   *
   * @public
   */
  frameworkName?: string | undefined;

  /**
   * The governance environment the framework belongs to. Present for CUSTOM frameworks.
   *
   * @public
   */
  environment?: string | undefined;

  /**
   * The version that you assigned to the framework.
   *
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * The human-readable title of the framework.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The optional description of the framework.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The lifecycle status of the framework.
   *
   * @public
   */
  status?: ReleaseStatus | undefined;

  /**
   * The timestamp when the framework was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp when the framework was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface CreateFrameworkOutput {
  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: Framework | undefined;
}

/**
 * @public
 */
export interface CreateInvitationInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The ID of the invited AWS account.
   *
   * @public
   */
  inviteeAccountId: string | undefined;
}

/**
 * @public
 */
export interface CreateInvitationOutput {
  /**
   * The lifecycle state of the created invitation. PENDING for a freshly created invitation. If an active invitation already exists for the
   * same environment and account, the operation returns the current state (for example, ACTIVE) unchanged.
   *
   * @public
   */
  status: InvitationStatus | undefined;

  /**
   * The time when the invitation expires if not accepted.
   *
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface CreatePermissionSetInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the permission set.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A description of the permission set.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The permissions granted by the permission set.
   *
   * @public
   */
  permissions: string[] | undefined;
}

/**
 * @public
 */
export interface CreatePermissionSetOutput {
  /**
   * The identifier of the newly created permission set.
   *
   * @public
   */
  permissionSetId: string | undefined;
}

/**
 * @public
 */
export interface CreateProjectInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The filters that determine which resources are in scope.
   *
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface CreateProjectOutput {
  /**
   * The name of the project.
   *
   * @public
   */
  project?: string | undefined;

  /**
   * The filters that determine which resources are in scope.
   *
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface DeleteCommentInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The unique identifier of the comment.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;
}

/**
 * @public
 */
export interface DeleteEnvironmentOutput {}

/**
 * Identifies a GitHub connection by the account that it reads.
 *
 * @public
 */
export interface GitHubConnectionKey {
  /**
   * The name of the GitHub organization or user account. This is the `github.account` value in `ListEnvironmentConnections`.
   *
   * @public
   */
  account: string | undefined;
}

/**
 * Identifies an Amazon S3 connection.
 *
 * @public
 */
export interface S3ConnectionKey {
  /**
   * The Amazon S3 URI of the connection. To find it, call `ListEnvironmentConnections` and read `s3.sourceUri`.
   *
   * @public
   */
  sourceUri: string | undefined;
}

/**
 * Identifies a SharePoint connection by its Microsoft Entra tenant.
 *
 * @public
 */
export interface SharePointConnectionKey {
  /**
   * The ID of the Microsoft Entra tenant. This is the `sharepoint.tenantId` value in `ListEnvironmentConnections`.
   *
   * @public
   */
  tenantId: string | undefined;
}

/**
 * Identifies a connection by the source that it connects to. Exactly one member is set.
 *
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
   * An Amazon S3 connection, identified by its source URI.
   *
   * @public
   */
  export interface S3Member {
    s3: S3ConnectionKey;
    github?: never;
    sharepoint?: never;
    $unknown?: never;
  }

  /**
   * The account of a GitHub connection.
   *
   * @public
   */
  export interface GithubMember {
    s3?: never;
    github: GitHubConnectionKey;
    sharepoint?: never;
    $unknown?: never;
  }

  /**
   * The tenant of a SharePoint connection.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The ID of the GitHub or SharePoint connection to delete, as returned by `ListEnvironmentConnections`. An Amazon S3 connection has no
   * ID. To delete one, use `providerConfig`.
   *
   * Specify either `connectionId` or `providerConfig`, but not both.
   *
   * @public
   */
  connectionId?: string | undefined;

  /**
   * The connection to delete, identified by the source that it connects to.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The unique identifier of the evidence item.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The name of the project.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The invited or connected account whose invitation or connection to delete.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The identifier of the permission set.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface DeleteProjectOutput {
  /**
   * A human-readable confirmation message describing the deletion result.
   *
   * @public
   */
  message?: string | undefined;
}

/**
 * @public
 */
export interface DeregisterOrganizationDelegatedAdminInput {
  /**
   * The 12-digit AWS account ID of the delegated administrator to deregister. Must currently be registered as a delegated administrator for
   * AWS Assurance in the caller's organization.
   *
   * @public
   */
  accountId: string | undefined;
}

/**
 * @public
 */
export interface DeregisterOrganizationDelegatedAdminOutput {
  /**
   * The account ID that was deregistered.
   *
   * @public
   */
  accountId: string | undefined;

  /**
   * The ID of the organization that AWS Assurance removed the delegated administrator from.
   *
   * @public
   */
  organizationId: string | undefined;
}

/**
 * @public
 */
export interface DisableFrameworkInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface DisableFrameworkOutput {
  /**
   * The name of the governance environment the framework belongs to.
   *
   * @public
   */
  environment: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The name of the project that the framework was disabled for.
   *
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface EnableFrameworkInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * The way that assessments run for the framework. The default is `SCHEDULED`.
   *
   * - `CONTINUOUS` – Runs assessments when a relevant change occurs.
   * - `SCHEDULED` – Runs assessments on a recurring schedule.
   *
   * @public
   */
  assessmentMode?: AssessmentMode | undefined;
}

/**
 * @public
 */
export interface EnableFrameworkOutput {
  /**
   * The name of the governance environment the framework belongs to.
   *
   * @public
   */
  environment: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The type of the compliance framework.
   *
   * @public
   */
  type: FrameworkType | undefined;

  /**
   * The way that assessments run for the framework. This field is empty if assessment modes aren't available for your account.
   *
   * @public
   */
  assessmentMode?: AssessmentMode | undefined;
}

/**
 * @public
 */
export interface GetAnnotationInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the assessment.
   *
   * @public
   */
  assessmentId: string | undefined;

  /**
   * The identifier of the evidence the annotation applies to.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The version number of the evidence the annotation applies to.
   *
   * @public
   */
  evidenceVersion: number | undefined;
}

/**
 * @public
 */
export interface GetAnnotationOutput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the assessment.
   *
   * @public
   */
  assessmentId: string | undefined;

  /**
   * The identifier of the evidence the annotation applies to.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The version number of the evidence the annotation applies to.
   *
   * @public
   */
  evidenceVersion: number | undefined;

  /**
   * The free-text reviewer note attached to the evidence.
   *
   * @public
   */
  notes?: string | undefined;

  /**
   * The timestamp when the annotation was created.
   *
   * @public
   */
  createdAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetAssessmentInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The identifier of the assessment.
   *
   * @public
   */
  assessmentId: string | undefined;
}

/**
 * A summary of a multi-account assessment across an organization.
 *
 * While the assessment is in progress, only `totalAccounts` and `evaluatedAccounts` are populated. When the assessment finishes, the
 * remaining members are populated and `evaluatedAccounts` equals `totalAccounts`.
 *
 * Not present for single-account assessments.
 *
 * @public
 */
export interface OrganizationSummary {
  /**
   * The total number of member accounts included in the assessment.
   *
   * @public
   */
  totalAccounts?: number | undefined;

  /**
   * The number of evaluated member accounts, whether they completed or failed. Together with `totalAccounts`, this value shows assessment
   * progress. Equals `totalAccounts` when the assessment finalizes.
   *
   * @public
   */
  evaluatedAccounts?: number | undefined;

  /**
   * The accounts whose score was exactly 100.
   *
   * @public
   */
  passedCount?: number | undefined;

  /**
   * The accounts whose score was exactly 0.
   *
   * @public
   */
  failedCount?: number | undefined;

  /**
   * The accounts scoring strictly between 0 and 100.
   *
   * @public
   */
  partiallyPassedCount?: number | undefined;

  /**
   * The accounts excluded from the score because the control did not apply (no in-scope resources).
   *
   * @public
   */
  notApplicableCount?: number | undefined;

  /**
   * The accounts for which the assessment run failed before producing an outcome. These accounts are excluded from the score.
   *
   * @public
   */
  failedRunCount?: number | undefined;

  /**
   * The lowest-scoring accounts, ascending by score, at most 5.
   *
   * @public
   */
  lowestScoringAccounts?: AccountOutcome[] | undefined;
}

/**
 * @public
 */
export interface GetAssessmentOutput {
  /**
   * The identifier of the assessment.
   *
   * @public
   */
  assessmentId: string | undefined;

  /**
   * The name of the governance environment the assessment belongs to.
   *
   * @public
   */
  environment: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The canonical state of the assessment.
   *
   * @public
   */
  status: AssessmentStatus | undefined;

  /**
   * The detailed result of the assessment.
   *
   * @public
   */
  result?: string | undefined;

  /**
   * The numeric percentage score of the assessment outcome.
   *
   * @public
   */
  outcomePercentage?: number | undefined;

  /**
   * The optional user-provided context or guidance for the assessment evaluation.
   *
   * @public
   */
  context?: string | undefined;

  /**
   * The timestamp when the assessment was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the assessment was last updated.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * A summary of the assessment across an organization. While the assessment is IN_PROGRESS, `totalAccounts` and `evaluatedAccounts` report
   * progress; the full summary is available once the assessment finalizes. Omitted for single-account assessments.
   *
   * @public
   */
  organizationSummary?: OrganizationSummary | undefined;

  /**
   * The event that started the assessment. The `trigger` field of the `StartAssessment` event in your AWS CloudTrail logs has the same
   * value.
   *
   * - `SCHEDULE` – The framework's assessment schedule.
   * - `DETECTED_CHANGE` – A relevant change to your resources.
   * - `USER_ACTION` – A `StartAssessment` call.
   *
   * This field is empty for assessments that ran before this value was available, or if the value isn't available for your account.
   *
   * @public
   */
  trigger?: AssessmentTrigger | undefined;
}

/**
 * Input for `GetAssessmentReportContent`.
 *
 * @public
 */
export interface GetAssessmentReportContentInput {
  /**
   * The ARN of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project the export belongs to.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The identifier of an export that has the status `COMPLETED`.
   *
   * @public
   */
  exportId: string | undefined;
}

/**
 * Output of `GetAssessmentReportContent`: the prepared report.
 *
 * @public
 */
export interface GetAssessmentReportContentOutput {
  /**
   * The report file.
   *
   * @public
   */
  content: Uint8Array | undefined;

  /**
   * The media type of the report. The only value is `PDF`.
   *
   * @public
   */
  contentType: AssessmentReportContentType | undefined;
}

/**
 * Input for `GetAssessmentReportExport`.
 *
 * @public
 */
export interface GetAssessmentReportExportInput {
  /**
   * The ARN of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project the export belongs to.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The identifier of the export.
   *
   * @public
   */
  exportId: string | undefined;
}

/**
 * Output of `GetAssessmentReportExport`: the state of one export.
 *
 * @public
 */
export interface GetAssessmentReportExportOutput {
  /**
   * The identifier of the export.
   *
   * @public
   */
  exportId: string | undefined;

  /**
   * The status of the export. The status is one of the following values:
   *
   * - `QUEUED` – The export is waiting to start.
   * - `IN_PROGRESS` – AWS Assurance is preparing the report.
   * - `COMPLETED` – The report is ready. Call `GetAssessmentReportContent` to get it.
   * - `FAILED` – AWS Assurance couldn't prepare the report. `failureReason` and `failureMessage` describe the failure.
   *
   * @public
   */
  status: ExportStatus | undefined;

  /**
   * The name of the framework the report covers.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The time when the export started.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time when the export status last changed.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The control that the report covers. This field is absent when the report covers the whole framework.
   *
   * @public
   */
  controlIds?: string[] | undefined;

  /**
   * The reason that the export failed. This field is present only when `status` is `FAILED`. The reason is one of the following values:
   *
   * - `ENCRYPTED_CONTENT_UNREADABLE` – AWS Assurance couldn't decrypt content that the report needs. Restore access to the environment's
   *   AWS KMS key, and then start a new export.
   * - `SYSTEM_ERROR` – AWS Assurance couldn't prepare the report. Start a new export to try again.
   *
   * @public
   */
  failureReason?: ExportFailureReason | undefined;

  /**
   * A description of the failure. This field is present only when `status` is `FAILED`.
   *
   * @public
   */
  failureMessage?: string | undefined;
}

/**
 * @public
 */
export interface GetChatMessagesInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The identifier of the chat session.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A single message in a chat session.
 *
 * @public
 */
export interface ChatMessage {
  /**
   * The principal that authored the message.
   *
   * @public
   */
  author: ChatAuthor | undefined;

  /**
   * The message text content.
   *
   * @public
   */
  content: string | undefined;

  /**
   * The timestamp when the message was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The position of this message in the session's sequence.
   *
   * @public
   */
  sequenceNumber: number | undefined;
}

/**
 * @public
 */
export interface GetChatMessagesOutput {
  /**
   * The list of chat messages in chronological order.
   *
   * @public
   */
  messages: ChatMessage[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetCommentInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The unique identifier of the comment.
   *
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface GetCommentOutput {
  /**
   * The comment.
   *
   * @public
   */
  comment: Comment | undefined;
}

/**
 * @public
 */
export interface GetControlInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;
}

/**
 * @public
 */
export interface GetControlOutput {
  /**
   * The control.
   *
   * @public
   */
  control: Control | undefined;
}

/**
 * @public
 */
export interface GetControlGroupInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;
}

/**
 * A control group's own attributes, without its child leaf controls. To retrieve the leaf controls within a group, use `ListControls`
 * with the group's `controlId`.
 *
 * @public
 */
export interface ControlGroup {
  /**
   * The type of the control group.
   *
   * @public
   */
  type: ControlType | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework?: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId?: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * The human-readable title of the control group.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * A description of the control group.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The lifecycle status of the control group.
   *
   * @public
   */
  status?: ReleaseStatus | undefined;
}

/**
 * @public
 */
export interface GetControlGroupOutput {
  /**
   * The control group.
   *
   * @public
   */
  controlGroup: ControlGroup | undefined;
}

/**
 * Input for `GetControlStatus`.
 *
 * @public
 */
export interface GetControlStatusInput {
  /**
   * The Amazon Resource Name (ARN) of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The identifier of the control. The control must exist in the framework version.
   *
   * @public
   */
  controlId: string | undefined;
}

/**
 * A decision declared on a control or requirement in a project, with its justification and attribution.
 *
 * @public
 */
export interface StatusOverride {
  /**
   * The decision.
   *
   * @public
   */
  type: StatusOverrideType | undefined;

  /**
   * The justification supplied with the decision.
   *
   * @public
   */
  justification: string | undefined;

  /**
   * The principal who declared the decision. If you sign in through AWS IAM Identity Center, this is your user identifier. Otherwise, it's
   * the ARN of the AWS Identity and Access Management (IAM) principal that you used to make the request.
   *
   * @public
   */
  declaredBy: string | undefined;

  /**
   * The time when the decision was declared. AWS Assurance sets this value and updates it each time you declare the decision again.
   *
   * @public
   */
  declaredAt: Date | undefined;
}

/**
 * The effective status of a single requirement of a control in a project.
 *
 * @public
 */
export interface RequirementStatus {
  /**
   * The unique identifier of the requirement.
   *
   * @public
   */
  requirementId: string | undefined;

  /**
   * A description of the requirement.
   *
   * @public
   */
  description: string | undefined;

  /**
   * The effective outcome of the requirement. The outcome is `not_applicable` when the requirement or its control is declared not
   * applicable, or when the most recent assessment determined that the requirement doesn't apply. It's `unable_to_assess` when no
   * assessment produced an outcome for the requirement.
   *
   * @public
   */
  status: RequirementComplianceStatus | undefined;

  /**
   * The decision declared directly on this requirement. Absent when no decision is declared on the requirement, including when the
   * requirement is not applicable only because its control is declared not applicable.
   *
   * @public
   */
  statusOverride?: StatusOverride | undefined;

  /**
   * The evaluator's explanation of the outcome from the most recent assessment.
   *
   * @public
   */
  rationale?: string | undefined;

  /**
   * The identifier of the remediation task for this requirement in the project, when one exists. The task can be in any state, including
   * `CANCELLED`.
   *
   * @public
   */
  taskId?: string | undefined;
}

/**
 * Output of `GetControlStatus`: the effective status of one control in a project.
 *
 * @public
 */
export interface GetControlStatusOutput {
  /**
   * The identifier of the control.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the control group that contains the control. Absent when the control isn't in a control group.
   *
   * @public
   */
  controlGroupId?: string | undefined;

  /**
   * The effective compliance status of the control. Valid values:
   *
   * - `COMPLIANT` or `NEEDS_ATTENTION` – Based on the compliance percentage that the most recent assessment calculated.
   * - `NOT_APPLICABLE` – The control, or every one of its requirements, is not applicable to the project.
   * - `NOT_ASSESSED` – The most recent assessment hasn't finished, ended in an error, or found no outcome for any applicable requirement.
   *
   * @public
   */
  status: ComplianceStatus | undefined;

  /**
   * The compliance percentage that the most recent assessment of the control calculated. A decision that you declare after that assessment
   * doesn't change this value. The next assessment calculates a new percentage. Absent when `status` is `NOT_ASSESSED` or `NOT_APPLICABLE`.
   *
   * @public
   */
  outcomePercentage?: number | undefined;

  /**
   * The number of the control's requirements that apply to the project.
   *
   * @public
   */
  applicableRequirementCount: number | undefined;

  /**
   * The number of the control's requirements whose status is `not_applicable`. The count includes requirements that you declare not
   * applicable, directly or through the control. It also includes requirements that the assessment determines don't apply.
   *
   * @public
   */
  excludedRequirementCount: number | undefined;

  /**
   * The decision declared on the control itself. Absent when no decision is declared on the control. Decisions on individual requirements
   * are returned in `requirementStatuses`.
   *
   * @public
   */
  statusOverride?: StatusOverride | undefined;

  /**
   * The identifier of the most recent assessment of the control in the project. Absent if no assessment has run for the control.
   *
   * @public
   */
  lastAssessmentId?: string | undefined;

  /**
   * The time when the most recent assessment of the control was last updated.
   *
   * @public
   */
  lastAssessedAt?: Date | undefined;

  /**
   * The state of the most recent assessment of the control.
   *
   * @public
   */
  lastAssessmentStatus?: AssessmentStatus | undefined;

  /**
   * The effective status of each of the control's requirements, including requirements that are not applicable.
   *
   * @public
   */
  requirementStatuses: RequirementStatus[] | undefined;
}

/**
 * The criteria used to identify the environment. Provide exactly one of `environmentArn` or `domain`.
 *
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
   * Specifies lookup by environment ARN.
   *
   * @public
   */
  export interface EnvironmentArnMember {
    environmentArn: string;
    domain?: never;
    $unknown?: never;
  }

  /**
   * Specifies lookup by domain prefix or UUID.
   *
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
   * The lookup criteria used to resolve the item.
   *
   * @public
   */
  lookup: EnvironmentLookup | undefined;
}

/**
 * Identity store information returned in responses, includes the service-created application ARN.
 *
 * @public
 */
export interface IdentityStoreInfo {
  /**
   * The IAM Identity Center application ARN—created and managed by AWS Assurance.
   *
   * @public
   */
  applicationArn?: string | undefined;

  /**
   * The ARN of your IAM Identity Center instance, as provided at create or update time.
   *
   * @public
   */
  instanceArn?: string | undefined;

  /**
   * The AWS Region of the IAM Identity Center instance.
   *
   * @public
   */
  region?: string | undefined;

  /**
   * The IAM role assumed through Trusted Identity Propagation to issue temporary credentials for IAM Identity Center users.
   *
   * @public
   */
  identityCenterRole?: string | undefined;
}

/**
 * Contains details about a governance environment, including its configuration, connected identity store, service role, evaluation scope,
 * and lifecycle status.
 *
 * @public
 */
export interface Environment {
  /**
   * The unique identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  environmentName?: string | undefined;

  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * A description of the environment.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The identity store configuration.
   *
   * @public
   */
  identityStore?: IdentityStoreInfo | undefined;

  /**
   * The optional custom domain prefix for the environment portal URL. The prefix must be unique within the AWS Region. If you don't specify
   * a prefix, AWS Assurance uses the environment ID. You can't change the prefix after you create the environment.
   *
   * @public
   */
  domainPrefix?: string | undefined;

  /**
   * The IAM role AWS Assurance assumes to discover and evaluate the account's resources. Not set for ORGANIZATION environments, which
   * always use the AWS Assurance service-linked role (AWSServiceRoleForAssurance) in each member account.
   *
   * @public
   */
  serviceRole?: string | undefined;

  /**
   * The IAM role assumed to issue temporary credentials for operator application users (both IAM and IAM Identity Center flows). Trust
   * policy must allow the AWS Assurance service principal to sts:AssumeRole.
   *
   * @public
   */
  operatorRole?: string | undefined;

  /**
   * The ARN of a customer managed AWS KMS key used to encrypt evidence at rest. When set, the service encrypts new evidence uploads using
   * this key.
   *
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * The current lifecycle state of the environment.
   *
   * @public
   */
  status: EnvironmentStatus | undefined;

  /**
   * The AWS Regions in scope for evaluation. When empty or omitted, the environment evaluates all generally available Regions in the
   * partition. Applies to all accounts.
   *
   * @public
   */
  regions?: string[] | undefined;

  /**
   * The set of AWS accounts this environment evaluates (read-only).
   *
   * @public
   */
  environmentScope?: EnvironmentScope | undefined;

  /**
   * The organizational units this environment's evaluation is scoped to. Only present on organization environments. When absent, the entire
   * organization is in scope. Accounts in nested OUs under a listed OU are included.
   *
   * @public
   */
  organizationalUnitIds?: string[] | undefined;

  /**
   * The evidence bucket location. Read-only. To configure evidence sources, use `CreateEnvironmentConnection`.
   *
   * @public
   */
  evidenceLocation?: string | undefined;

  /**
   * The tags attached to the resource, as key-value pairs.
   *
   * @public
   */
  tags?: Tag[] | undefined;

  /**
   * The timestamp when the environment was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp when the environment was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetEnvironmentOutput {
  /**
   * The governance environment that was retrieved.
   *
   * @public
   */
  environment: Environment | undefined;
}

/**
 * @public
 */
export interface GetEvidenceInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The unique identifier of the evidence item.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * Specifies the version. Omit to get the latest version.
   *
   * @public
   */
  evidenceVersion?: number | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;
}

/**
 * A control that an evidence item is linked to, and how the link was created.
 *
 * @public
 */
export interface ControlReferenceDetail {
  /**
   * The framework identifier.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The framework version.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier within the framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The source of the link. The value is one of the following:
   *
   * - `AUTO` – AWS Assurance added the link based on the evidence content.
   * - `MANUAL` – You added the link.
   *
   * @public
   */
  linkSource?: LinkSource | undefined;
}

/**
 * @public
 */
export interface GetEvidenceOutput {
  /**
   * The unique identifier of the evidence item.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The version number of the evidence.
   *
   * @public
   */
  version: number | undefined;

  /**
   * The human-readable title of the evidence.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The optional description of the evidence.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The timestamp when the evidence was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp when the evidence was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The lifecycle status of the evidence.
   *
   * @public
   */
  status?: EvidenceStatus | undefined;

  /**
   * The checksum of the evidence content. Uploaded and Amazon S3 evidence use SHA-256. GitHub evidence uses SHA-1, because GitHub reports
   * content hashes only in SHA-1.
   *
   * @public
   */
  checksum?: string | undefined;

  /**
   * The external reference URI if this is reference-based evidence.
   *
   * @public
   */
  reference?: string | undefined;

  /**
   * The controls this evidence is linked to.
   *
   * @public
   */
  linkedControls?: ControlReferenceDetail[] | undefined;

  /**
   * The principal that supplied this evidence.
   *
   * @public
   */
  uploadedBy?: string | undefined;

  /**
   * The auto-linking mode in effect for the evidence. AWS Assurance sets it when you add the evidence, or sets it to `AUTO` when you start
   * a new analysis with `UpdateEvidence`.
   *
   * @public
   */
  linkMode?: LinkMode | undefined;

  /**
   * What the evidence is for. AWS Assurance sets the purpose when you add the evidence.
   *
   * @public
   */
  purpose?: EvidencePurpose | undefined;

  /**
   * The time when the most recent automatic linking analysis of this evidence version started. For the result, see `status`. This field is
   * absent if no analysis of this version has started.
   *
   * @public
   */
  lastAutoAnalysisStartedAt?: Date | undefined;
}

/**
 * Input for `GetEvidenceContent`.
 *
 * @public
 */
export interface GetEvidenceContentInput {
  /**
   * The Amazon Resource Name (ARN) of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The unique identifier of the evidence item.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The version of the evidence to get. To get the latest version, omit this parameter.
   *
   * @public
   */
  evidenceVersion?: number | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;
}

/**
 * Output of `GetEvidenceContent`: the content of one evidence version.
 *
 * @public
 */
export interface GetEvidenceContentOutput {
  /**
   * The evidence file content.
   *
   * @public
   */
  content: Uint8Array | undefined;

  /**
   * The MIME type of the content.
   *
   * @public
   */
  contentType: string | undefined;

  /**
   * The title of the evidence.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The checksum of the evidence content. Uploaded and Amazon S3 evidence use SHA-256. GitHub evidence uses SHA-1, because GitHub reports
   * content hashes only in SHA-1.
   *
   * @public
   */
  checksum?: string | undefined;

  /**
   * The version number of the evidence that the content belongs to.
   *
   * @public
   */
  version: number | undefined;
}

/**
 * @public
 */
export interface GetFrameworkInput {
  /**
   * The framework name.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The framework version.
   *
   * @public
   */
  frameworkVersion: string | undefined;
}

/**
 * @public
 */
export interface GetFrameworkOutput {
  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: Framework | undefined;
}

/**
 * @public
 */
export interface GetInvitationInput {
  /**
   * The ARN of the environment the invitation is for.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The AWS account ID of the invited account. Supply this value when you are the environment owner reading a specific invitee's
   * invitation. Omit it when you are the invited account reading your own invitation for the environment.
   *
   * @public
   */
  inviteeAccountId?: string | undefined;
}

/**
 * @public
 */
export interface GetInvitationOutput {
  /**
   * The ARN of the environment that extended the invitation to you. Use this value to identify the environment or owner account inviting
   * you.
   *
   * @public
   */
  environmentArn?: string | undefined;

  /**
   * The ID of the invited AWS account.
   *
   * @public
   */
  inviteeAccountId: string | undefined;

  /**
   * The current lifecycle state of the invitation.
   *
   * @public
   */
  status: InvitationStatus | undefined;

  /**
   * The ARN of the role that AWS Assurance assumes in the invitee account. Present only when status is ACTIVE.
   *
   * @public
   */
  roleArn?: string | undefined;

  /**
   * The time when you created the invitation. If you called `CreateInvitation` again after the invitation was rejected, revoked, or
   * expired, this is the time of your most recent call.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time when the invitation expires if not accepted.
   *
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * The time when the invitation last changed state (accept, reject, or revoke).
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetPermissionSetInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The identifier of the permission set.
   *
   * @public
   */
  permissionSetId: string | undefined;
}

/**
 * Full detail of a permission set.
 *
 * @public
 */
export interface PermissionSetDetail {
  /**
   * The identifier of the permission set.
   *
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * The name of the permission set.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A description of the permission set.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The permissions granted by the permission set.
   *
   * @public
   */
  permissions: string[] | undefined;

  /**
   * The timestamp when the permission set was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the permission set was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface GetPermissionSetOutput {
  /**
   * The permission set.
   *
   * @public
   */
  permissionSet: PermissionSetDetail | undefined;
}

/**
 * @public
 */
export interface GetProjectInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface GetProjectOutput {
  /**
   * The name of the project.
   *
   * @public
   */
  project?: string | undefined;

  /**
   * The filters that determine which resources are in scope.
   *
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface GetResourceActivitiesQueryResultsInput {
  /**
   * The ARN of the environment that the query ran in.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project that the query ran in.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The ID of the query, as returned by `StartResourceActivitiesQuery`.
   *
   * @public
   */
  queryId: string | undefined;

  /**
   * The pagination token returned by a previous request for the same `queryId`. Use it to retrieve the next page of results.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of results to return on one page. The default is 50. If more results are available, use the `nextToken` value from
   * the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Shows how many calls the agent made to one AWS resource, the kind of access, and how many of those calls succeeded and failed.
 *
 * @public
 */
export interface ResourceCallDetail {
  /**
   * The AWS CloudFormation resource type of the resource, such as `AWS::DynamoDB::Table`. The response omits this field when the type isn't
   * known.
   *
   * @public
   */
  resourceType?: string | undefined;

  /**
   * The ARN of the resource.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The kind of access that the agent had to the resource. Valid values:
   *
   * - `READ` – The agent only read the resource.
   * - `WRITE` – The agent made at least one call that changed the resource.
   *
   * @public
   */
  accessType: ResourceAccessType | undefined;

  /**
   * The number of calls to the resource that succeeded.
   *
   * @public
   */
  successCount: number | undefined;

  /**
   * The number of calls to the resource that failed.
   *
   * @public
   */
  failureCount: number | undefined;
}

/**
 * An agent session on Amazon Bedrock AgentCore Runtime.
 *
 * @public
 */
export interface SessionDetail {
  /**
   * The ID of the session, as reported by Amazon Bedrock AgentCore Runtime.
   *
   * @public
   */
  sessionId: string | undefined;
}

/**
 * One query result. The field that's set shows how the result is grouped.
 *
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
   * The calls that the agent made to one API action.
   *
   * @public
   */
  export interface ActionDetailMember {
    actionDetail: ActionCallDetail;
    resourceDetail?: never;
    sessionDetail?: never;
    $unknown?: never;
  }

  /**
   * The calls that the agent made to one resource.
   *
   * @public
   */
  export interface ResourceDetailMember {
    actionDetail?: never;
    resourceDetail: ResourceCallDetail;
    sessionDetail?: never;
    $unknown?: never;
  }

  /**
   * An agent session in the time range of the query.
   *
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
   * The status of the query. Valid values:
   *
   * - `COMPLETE` – The query finished, and the results are available.
   * - `EXPIRED` – The query and its results are no longer available. Start a new query.
   * - `FAILED` – The query failed, and no results are available.
   * - `RUNNING` – The query is still running. Call the operation again later.
   *
   * @public
   */
  status: ResourceActivitiesQueryStatus | undefined;

  /**
   * A page of query results. The response includes this field only when `status` is `COMPLETE` and the query found activity.
   *
   * @public
   */
  entries?: ResourceActivitiesEntry[] | undefined;

  /**
   * The pagination token for the next page of results. The response includes this field only when `status` is `COMPLETE` and more results
   * are available.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetTaskInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the task.
   *
   * @public
   */
  taskId: string | undefined;
}

/**
 * @public
 */
export interface GetTaskOutput {
  /**
   * The task.
   *
   * @public
   */
  task: Task | undefined;
}

/**
 * @public
 */
export interface ListAssessmentAnnotationsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project the assessment belongs to.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The assessment whose annotations are listed.
   *
   * @public
   */
  assessmentId: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssessmentAnnotationsOutput {
  /**
   * The list of annotation summaries returned by the request.
   *
   * @public
   */
  annotations: AnnotationSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssessmentJournalRecordsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the assessment.
   *
   * @public
   */
  assessmentId: string | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAssessmentJournalRecordsOutput {
  /**
   * The list of assessment journal records.
   *
   * @public
   */
  records: AssessmentJournalRecord[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for `ListAssessmentOutcomes`.
 *
 * @public
 */
export interface ListAssessmentOutcomesInput {
  /**
   * The ARN of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project the request is scoped to.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * Narrows the series to one control's score over time. Omit for the whole framework's score over time.
   *
   * @public
   */
  controlId?: string | undefined;

  /**
   * Use this parameter to narrow the series to one resource. Specify the resource identifier that `ListDiscoveredResources` returns, which
   * is its ARN if one exists, or its AWS Config resource type and resource ID (separated by a slash) otherwise. If you omit this parameter,
   * the series reports the score for the whole project.
   *
   * @public
   */
  resourceIdentifier?: string | undefined;

  /**
   * The level of the scores in each point. Specify one of the following values:
   *
   * - `FRAMEWORK` – One score for the framework. This is the default.
   * - `CONTROL` – One score for each control that has a score in the bucket. The controls can differ from one point to the next. Specify a
   *   window with `startTime` and `endTime`, or use the `MAX`, `MIN`, or `AVG` statistic.
   *
   * You can specify this parameter only together with `resourceIdentifier`, and not together with `controlId`.
   *
   * @public
   */
  aggregationLevel?: AggregationLevel | undefined;

  /**
   * The start of the window, inclusive, in UTC. The default is 7 days before `endTime`. To get the most recent score instead of a series,
   * omit both `startTime` and `endTime`.
   *
   * @public
   */
  startTime?: Date | undefined;

  /**
   * The end of the window, exclusive, in UTC. The default is the time of the request. `endTime` must be later than `startTime`. To get the
   * most recent score instead of a series, omit both `startTime` and `endTime`.
   *
   * @public
   */
  endTime?: Date | undefined;

  /**
   * The width of each time bucket. Valid values are `ONE_HOUR` and `ONE_DAY`. The default is `ONE_DAY`. This parameter has no effect when
   * the response is the most recent score.
   *
   * @public
   */
  period?: AssessmentOutcomePeriod | undefined;

  /**
   * How AWS Assurance combines the scores of the assessments in a bucket. Specify one of the following values:
   *
   * - `LAST` – The score of the most recent assessment in the bucket. If that assessment has no score, the bucket is left out. This is the
   *   default.
   * - `MAX` – The highest score in the bucket.
   * - `MIN` – The lowest score in the bucket.
   * - `AVG` – The average score in the bucket. Each assessment counts once, so assessments that run more often carry more weight.
   *
   * At `CONTROL` aggregation, the statistic is applied to each control separately.
   *
   * @public
   */
  statistic?: AssessmentOutcomeStat | undefined;

  /**
   * The maximum number of points to return on one page. If you omit it, the operation uses its default page size.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results, from a previous response.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Output of `ListAssessmentOutcomes`.
 *
 * @public
 */
export interface ListAssessmentOutcomesOutput {
  /**
   * The points in the window, newest first. Buckets that have no score aren't included.
   *
   * @public
   */
  assessmentOutcomes: AssessmentOutcomeDataPoint[] | undefined;

  /**
   * The token to pass to get the next page of results. Absent on the last page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssessmentsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project to list assessments for. Each request is scoped to one project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The response filter criteria. Optional. See `AssessmentFilterName` for the filterable attributes. A result must match every attribute
   * you name, and matches if it equals any of the values you give for that attribute. Omitting `filters` returns every assessment in the
   * project.
   *
   * Each criterion is matched against response attributes for exact equality. Criteria are independent, so `control-id` is valid without
   * `framework`.
   *
   * @public
   */
  filters?: AssessmentFilter[] | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAssessmentsOutput {
  /**
   * The list of assessment summaries.
   *
   * @public
   */
  assessments: AssessmentSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChatSessionsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary of a chat session in list results.
 *
 * @public
 */
export interface ChatSessionSummary {
  /**
   * The identifier of the chat session.
   *
   * @public
   */
  sessionId: string | undefined;

  /**
   * The timestamp of the most recent message in the session.
   *
   * @public
   */
  lastMessageAt: Date | undefined;

  /**
   * The current sequence number for the session.
   *
   * @public
   */
  sequenceNumber: number | undefined;
}

/**
 * @public
 */
export interface ListChatSessionsOutput {
  /**
   * The list of chat session summaries.
   *
   * @public
   */
  sessions: ChatSessionSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * One `ListComments` filter criterion.
 *
 * A result matches if it equals any of the values you give for one attribute, and must match every attribute you name. Repeating an
 * attribute name combines its value lists.
 *
 * @public
 */
export interface CommentFilter {
  /**
   * The comment attribute to match on.
   *
   * @public
   */
  name: CommentFilterName | undefined;

  /**
   * The values to match the attribute against, compared for exact equality.
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListCommentsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The response filter criteria. Optional. See `CommentFilterName` for the filterable attributes. A result must match every attribute you
   * name, and matches if it equals any of the values you give for that attribute. Omitting `filters` returns every comment in the control.
   *
   * @public
   */
  filters?: CommentFilter[] | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains a summary of a comment, without its content or author.
 *
 * @public
 */
export interface CommentSummary {
  /**
   * The name of the governance environment the comment belongs to.
   *
   * @public
   */
  environment: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the task.
   *
   * @public
   */
  taskId?: string | undefined;

  /**
   * The unique identifier of the comment.
   *
   * @public
   */
  commentId: string | undefined;
}

/**
 * @public
 */
export interface ListCommentsOutput {
  /**
   * The list of comments.
   *
   * @public
   */
  comments: CommentSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListConnectionItemsInput {
  /**
   * The Amazon Resource Name (ARN) of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The ID of the GitHub or SharePoint connection to browse, as returned by `ListEnvironmentConnections`. An Amazon S3 connection has no
   * ID. To browse one, use `providerConfig`.
   *
   * Specify either `connectionId` or `providerConfig`, but not both.
   *
   * @public
   */
  connectionId?: string | undefined;

  /**
   * The connection to browse, identified by what it connects to.
   *
   * @public
   */
  providerConfig?: ConnectionProviderKey | undefined;

  /**
   * The ID of the item whose contents you want to list. To list the top level, omit this parameter.
   *
   * @public
   */
  parentId?: string | undefined;

  /**
   * The maximum number of items to return on one page. If you omit it, the operation uses its default page size.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The token for the next page of results, from a previous response.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * An item that a connection can access, such as a folder or a file.
 *
 * @public
 */
export interface ConnectionItem {
  /**
   * The identifier of the item. To list the contents of the item, pass this value as `parentId`. This doesn't apply to a `FILE`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The type of item. Valid values:
   *
   * - `FILE` – A document that you can link as evidence.
   * - `FOLDER` – A folder that contains other items.
   * - `LIBRARY` – A SharePoint document library.
   * - `REPOSITORY` – A GitHub repository.
   * - `SITE` – A SharePoint site.
   *
   * @public
   */
  kind: ConnectionItemKind | undefined;

  /**
   * The display name of the item.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The URL of the item. This field is present for a `FILE`. To add the file as evidence, pass this value as `reference` to `PutEvidence`.
   *
   * @public
   */
  url?: string | undefined;

  /**
   * The size of the item in bytes. This field is present for a `FILE`.
   *
   * @public
   */
  sizeBytes?: number | undefined;

  /**
   * The time when the provider last recorded a change to the item. This field is present for a `FILE`.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListConnectionItemsOutput {
  /**
   * The items at the requested level.
   *
   * @public
   */
  items: ConnectionItem[] | undefined;

  /**
   * The token to pass to get the next page of results. Absent on the last page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListControlGroupsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary view of a control group, without its child controls. Use ListControls with the group's controlId to retrieve the controls
 * within a group.
 *
 * @public
 */
export interface ControlGroupSummary {
  /**
   * The type of the control group.
   *
   * @public
   */
  type: ControlType | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework?: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * The human-readable title of the control group.
   *
   * @public
   */
  title: string | undefined;

  /**
   * A description of the control group.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The lifecycle status of the control group.
   *
   * @public
   */
  status?: ReleaseStatus | undefined;
}

/**
 * @public
 */
export interface ListControlGroupsOutput {
  /**
   * The control groups in the framework version, for this page of results.
   *
   * @public
   */
  controlGroups: ControlGroupSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListControlResourcesInput {
  /**
   * The Amazon Resource Name (ARN) of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The identifier of the control.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * Optional project scope. When provided, only resources that match the project's resource filters are considered. When omitted, all of
   * the environment's resources are considered.
   *
   * @public
   */
  project?: string | undefined;

  /**
   * The maximum number of results to return on one page. The default is 50. If more results are available, use the `nextToken` value from
   * the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A resource that is in scope for an environment, project, or control, as returned by `ListDiscoveredResources` and
 * `ListControlResources`.
 *
 * @public
 */
export interface DiscoveredResource {
  /**
   * The identifier (typically the ARN) of the resource.
   *
   * @public
   */
  resourceIdentifier: string | undefined;

  /**
   * The resource type, in lowercase `service:type` form (for example, `s3:bucket`). This is the form that `resourcetype:` filters use.
   *
   * @public
   */
  resourceType: string | undefined;

  /**
   * The AWS account the resource belongs to.
   *
   * @public
   */
  accountId?: string | undefined;

  /**
   * The AWS Region that the resource is in. The value is `global` for global resources such as IAM.
   *
   * @public
   */
  region?: string | undefined;
}

/**
 * @public
 */
export interface ListControlResourcesOutput {
  /**
   * The discovered resources that are in scope for the control.
   *
   * @public
   */
  resources: DiscoveredResource[] | undefined;

  /**
   * The pagination token for the next page of results. If the value is null, there are no more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListControlsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control group whose controls the operation returns.
   *
   * @public
   */
  controlGroupId: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of a leaf control returned by `ListControls`, including identity and display attributes. To retrieve requirements and control
 * intents, use `GetControl` or `BatchGetControl`.
 *
 * @public
 */
export interface ControlSummary {
  /**
   * The type of the control.
   *
   * @public
   */
  type: ControlType | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId?: string | undefined;

  /**
   * The human-readable title of the control.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * A description of the control.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * How AWS Assurance evaluates the control. Applies only to leaf controls. Valid values:
   *
   * - `automated-scan` – Evaluates the configuration of your AWS resources.
   * - `document` – Evaluates the evidence documents that you provide.
   * - `hybrid` – Evaluates both resource configuration and evidence documents.
   *
   * @public
   */
  workflowType?: WorkflowType | undefined;

  /**
   * The lifecycle status of the control.
   *
   * @public
   */
  status?: ReleaseStatus | undefined;
}

/**
 * @public
 */
export interface ListControlsOutput {
  /**
   * The leaf controls in the requested control group, for this page of results.
   *
   * @public
   */
  controls: ControlSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDiscoveredResourcesInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project?: string | undefined;

  /**
   * The AWS account whose resources the operation returns. When set, the operation returns only resources owned by this account.
   *
   * @public
   */
  accountId?: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDiscoveredResourcesOutput {
  /**
   * The resources for this page of results.
   *
   * @public
   */
  resourceIdentifiers: DiscoveredResource[] | undefined;

  /**
   * Specifies whether the environment's resource inventory has finished loading. When the value is absent, treat it as `COMPLETE`. Valid
   * values:
   *
   * - `COMPLETE` – The inventory has finished loading.
   * - `PARTIAL` – The inventory is still loading after the environment was created, so the list can be missing resources that a later call
   *   returns.
   *
   * @public
   */
  coverage?: CoverageStatus | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * One `ListEnabledFrameworks` filter criterion.
 *
 * A result matches if it equals any of the values you give for one attribute, and must match every attribute you name. Repeating an
 * attribute name combines its value lists.
 *
 * @public
 */
export interface EnabledFrameworkFilter {
  /**
   * The enabled-framework attribute to match on.
   *
   * @public
   */
  name: EnabledFrameworkFilterName | undefined;

  /**
   * The values to match the attribute against, compared for exact equality.
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListEnabledFrameworksInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project to list enabled frameworks for. Each request is scoped to one project.
   *
   * @public
   */
  project?: string | undefined;

  /**
   * The response filter criteria. Optional. See `EnabledFrameworkFilterName` for the filterable attributes. A result must match every
   * attribute you name, and matches if it equals any of the values you give for that attribute. Omitting `filters` returns every enabled
   * framework in the environment.
   *
   * A criterion whose value matches nothing returns an empty page.
   *
   * When you supply a single-valued `project` criterion alongside the `project` parameter, both values must match. If they differ, the
   * response is empty.
   *
   * @public
   */
  filters?: EnabledFrameworkFilter[] | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary of an enabled framework record.
 *
 * @public
 */
export interface EnabledFrameworkSummary {
  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework?: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * The way that assessments run for the framework. This field is empty if assessment modes aren't available for your account.
   *
   * @public
   */
  assessmentMode?: AssessmentMode | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project?: string | undefined;

  /**
   * The type of the compliance framework.
   *
   * @public
   */
  type?: FrameworkType | undefined;

  /**
   * The timestamp when the framework was enabled.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp when the enablement was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListEnabledFrameworksOutput {
  /**
   * The compliance frameworks that are enabled.
   *
   * @public
   */
  enabledFrameworks: EnabledFrameworkSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A filter criterion for `ListEnvironmentConnections`.
 *
 * @public
 */
export interface ConnectionFilter {
  /**
   * The connection attribute to match. The only valid value is `connection-type`, which matches the provider type of the connection, such
   * as `s3`.
   *
   * @public
   */
  name: ConnectionFilterName | undefined;

  /**
   * The values to match the attribute against. A connection matches if its attribute equals any of the values.
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentConnectionsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The criteria to filter connections by. Criteria for different attributes are combined with AND, and values within one criterion are
   * combined with OR. If you omit this parameter, the response includes every connection in the environment.
   *
   * @public
   */
  filters?: ConnectionFilter[] | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The GitHub account that a connection reads.
 *
 * @public
 */
export interface GitHubConnectionDetails {
  /**
   * The name of the GitHub organization or user account that has the AWS Assurance app installed.
   *
   * @public
   */
  account: string | undefined;
}

/**
 * Contains the source URI and, optionally, the expected bucket owner for an Amazon S3 connection.
 *
 * @public
 */
export interface S3ConnectionDetails {
  /**
   * The Amazon S3 URI of the connection. To delete the connection, pass this value to `DeleteEnvironmentConnection` in
   * `providerConfig.s3.sourceUri`.
   *
   * @public
   */
  sourceUri: string | undefined;

  /**
   * The ID of the AWS account that must own the bucket. Absent if the connection doesn't specify an expected bucket owner.
   *
   * @public
   */
  expectedBucketOwner?: string | undefined;
}

/**
 * The Microsoft Entra tenant and SharePoint Online sites that a connection reads.
 *
 * @public
 */
export interface SharePointConnectionDetails {
  /**
   * The ID of the Microsoft Entra tenant that the administrator approved access in.
   *
   * @public
   */
  tenantId: string | undefined;

  /**
   * A site URL that the connection resolved. This field is empty if the connection didn't resolve a site URL.
   *
   * @public
   */
  siteUrl?: string | undefined;

  /**
   * The URLs of the SharePoint sites that the connection can read.
   *
   * @public
   */
  sites?: string[] | undefined;
}

/**
 * Summary view of a single environment connection.
 *
 * @public
 */
export interface EnvironmentConnectionSummary {
  /**
   * The type of provider for the connection.
   *
   * @public
   */
  connectionType: ConnectionType | undefined;

  /**
   * The current lifecycle state of the environment connection.
   *
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * The ID of the connection. Pass it as `connectionId` to `ListConnectionItems`, `PutEvidence`, and `DeleteEnvironmentConnection`. An
   * environment can have more than one connection to the same provider, and this ID identifies one of them.
   *
   * An Amazon S3 connection doesn't have this value. To identify an Amazon S3 connection, use `s3.sourceUri`.
   *
   * @public
   */
  connectionId?: string | undefined;

  /**
   * The configuration of an Amazon S3 connection. Present when `connectionType` is `s3`.
   *
   * @public
   */
  s3?: S3ConnectionDetails | undefined;

  /**
   * The configuration of a GitHub connection. The summary includes this field when `connectionType` is `github`.
   *
   * @public
   */
  github?: GitHubConnectionDetails | undefined;

  /**
   * The configuration of a SharePoint connection. The summary includes this field when `connectionType` is `sharepoint`.
   *
   * @public
   */
  sharepoint?: SharePointConnectionDetails | undefined;

  /**
   * The timestamp when the connection was created.
   *
   * @public
   */
  createdAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentConnectionsOutput {
  /**
   * The connections in the environment that match the filters, for this page of results.
   *
   * @public
   */
  items: EnvironmentConnectionSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsInput {
  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary of a governance environment, containing only limited information.
 *
 * @public
 */
export interface EnvironmentSummary {
  /**
   * The unique identifier of the environment.
   *
   * @public
   */
  environmentId: string | undefined;

  /**
   * The name of the environment.
   *
   * @public
   */
  environmentName: string | undefined;

  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The current lifecycle state of the environment.
   *
   * @public
   */
  status: EnvironmentStatus | undefined;
}

/**
 * @public
 */
export interface ListEnvironmentsOutput {
  /**
   * The list of environments.
   *
   * @public
   */
  environments: EnvironmentSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * One `ListEvidence` filter criterion.
 *
 * A result matches if it equals any of the values you give for one attribute, and must match every attribute you name. Repeating an
 * attribute name combines its value lists.
 *
 * @public
 */
export interface EvidenceFilter {
  /**
   * The evidence attribute to match on.
   *
   * @public
   */
  name: EvidenceFilterName | undefined;

  /**
   * The values to match the attribute against, compared for exact equality.
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListEvidenceInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The project to list evidence for. Each request is scoped to one project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The response filter criteria. Optional. See `EvidenceFilterName` for the filterable attributes. A result must match every attribute you
   * name, and matches if it equals any of the values you give for that attribute. Omitting `filters` returns every evidence item in scope.
   *
   * The `framework`, `framework-version`, and `control-id` filters match an evidence item when one of its linked controls matches all of
   * them.
   *
   * @public
   */
  filters?: EvidenceFilter[] | undefined;
}

/**
 * Summary view of an evidence item in list results.
 *
 * @public
 */
export interface EvidenceSummary {
  /**
   * The unique identifier of the evidence item.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The version number of the evidence.
   *
   * @public
   */
  version: number | undefined;

  /**
   * The human-readable title of the evidence.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project?: string | undefined;

  /**
   * The timestamp when the evidence was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The timestamp when the evidence was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The current status of the evidence item.
   *
   * @public
   */
  status?: EvidenceStatus | undefined;

  /**
   * The controls this evidence is linked to.
   *
   * @public
   */
  linkedControls?: ControlReferenceDetail[] | undefined;

  /**
   * The principal that supplied this evidence.
   *
   * @public
   */
  uploadedBy?: string | undefined;

  /**
   * The environment connection type used to read this reference evidence. Absent for direct uploads.
   *
   * @public
   */
  connectionType?: ConnectionType | undefined;

  /**
   * The auto-linking mode in effect for the evidence. AWS Assurance sets it when you add the evidence, or sets it to `AUTO` when you start
   * a new analysis with `UpdateEvidence`.
   *
   * @public
   */
  linkMode?: LinkMode | undefined;

  /**
   * What the evidence is for. AWS Assurance sets the purpose when you add the evidence.
   *
   * @public
   */
  purpose?: EvidencePurpose | undefined;

  /**
   * The time when the most recent automatic linking analysis of this evidence version started. For the result, see `status`. This field is
   * absent if no analysis of this version has started.
   *
   * @public
   */
  lastAutoAnalysisStartedAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListEvidenceOutput {
  /**
   * The list of evidence summaries returned.
   *
   * @public
   */
  evidence: EvidenceSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEvidenceAnnotationsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project scope for the annotation list. Each request is scoped to one project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The identifier of the evidence whose annotations are listed.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The version number of the evidence whose annotations are listed. Required. The operation returns annotations for exactly one version.
   * To retrieve annotations across all versions, call `ListEvidence` to get the available versions, then call this operation once for each
   * version.
   *
   * @public
   */
  evidenceVersion: number | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListEvidenceAnnotationsOutput {
  /**
   * The list of annotation summaries returned by the request.
   *
   * @public
   */
  annotations: AnnotationSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListFrameworksInput {
  /**
   * The optional filter. Values are MANAGED, CUSTOM, or omit for both.
   *
   * @public
   */
  type?: FrameworkType | undefined;

  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary of a framework resource.
 *
 * @public
 */
export interface FrameworkSummary {
  /**
   * The type of the compliance framework.
   *
   * @public
   */
  type: FrameworkType | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework?: string | undefined;

  /**
   * The name of the governance environment the framework belongs to.
   *
   * @public
   */
  environment?: string | undefined;

  /**
   * The framework version.
   *
   * @public
   */
  frameworkVersion?: string | undefined;

  /**
   * The human-readable title of the framework.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The lifecycle status of the framework.
   *
   * @public
   */
  status?: ReleaseStatus | undefined;
}

/**
 * @public
 */
export interface ListFrameworksOutput {
  /**
   * The list of compliance frameworks.
   *
   * @public
   */
  frameworks: FrameworkSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListInboundInvitationsInput {
  /**
   * The lifecycle state to filter results by. When specified, the operation returns only invitations in this state.
   *
   * @public
   */
  status?: InvitationStatus | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of an inbound invitation as returned by `ListInboundInvitations`. Because the operation returns only your own invitations,
 * the invitee account ID is omitted.
 *
 * @public
 */
export interface InboundInvitationSummary {
  /**
   * The full ARN of the environment that extended the invitation to you.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The current lifecycle state of the invitation.
   *
   * @public
   */
  status: InvitationStatus | undefined;

  /**
   * The time when the invitation expires if not accepted. Present only while the invitation is PENDING.
   *
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListInboundInvitationsOutput {
  /**
   * The invitations addressed to your account, for this page of results.
   *
   * @public
   */
  invitationSummaries: InboundInvitationSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOutboundInvitationsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The lifecycle state to filter results by. When specified, the operation returns only invitations in this state.
   *
   * @public
   */
  status?: InvitationStatus | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary view of an invitation returned in list responses. Additional fields (such as `roleArn` and `updatedAt`) are available through
 * `GetInvitation`.
 *
 * @public
 */
export interface InvitationSummary {
  /**
   * The ID of the invited AWS account.
   *
   * @public
   */
  inviteeAccountId: string | undefined;

  /**
   * The current lifecycle state of the invitation.
   *
   * @public
   */
  status: InvitationStatus | undefined;

  /**
   * The time when the invitation expires if not accepted. Present only while the invitation is PENDING.
   *
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * @public
 */
export interface ListOutboundInvitationsOutput {
  /**
   * The invitations extended from the environment, for this page of results.
   *
   * @public
   */
  invitationSummaries: InvitationSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPermissionSetAssignmentsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A permission set assignment record.
 *
 * @public
 */
export interface PermissionSetAssignment {
  /**
   * The unique identifier of the permission set assignment.
   *
   * @public
   */
  assignmentId: string | undefined;

  /**
   * The type of principal the permission set is assigned to.
   *
   * @public
   */
  principalType: PrincipalType | undefined;

  /**
   * The unique identifier of the principal the permission set is assigned to.
   *
   * @public
   */
  principalId: string | undefined;

  /**
   * The identifier of the permission set.
   *
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * The type of the assignment scope. ENVIRONMENT for an environment-wide assignment, PROJECT when the assignment is scoped to the project
   * named by scopeId.
   *
   * @public
   */
  scopeType?: ScopeType | undefined;

  /**
   * The identifier of the scoped resource. Omitted for environment-wide assignments.
   *
   * @public
   */
  scopeId?: string | undefined;

  /**
   * The timestamp when the assignment was created.
   *
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListPermissionSetAssignmentsOutput {
  /**
   * The list of permission set assignments.
   *
   * @public
   */
  assignments: PermissionSetAssignment[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListPermissionSetsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary of a permission set for list operations.
 *
 * @public
 */
export interface PermissionSetSummary {
  /**
   * The identifier of the permission set.
   *
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * The name of the permission set.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The number of permissions in the permission set.
   *
   * @public
   */
  permissionCount: number | undefined;
}

/**
 * @public
 */
export interface ListPermissionSetsOutput {
  /**
   * The list of permission sets.
   *
   * @public
   */
  permissionSets: PermissionSetSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListProjectsInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary of a project.
 *
 * @public
 */
export interface ProjectSummary {
  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;
}

/**
 * @public
 */
export interface ListProjectsOutput {
  /**
   * The list of projects.
   *
   * @public
   */
  projects?: ProjectSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceInput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceOutput {
  /**
   * The tags attached to the resource, as key-value pairs.
   *
   * @public
   */
  tags?: Tag[] | undefined;
}

/**
 * @public
 */
export interface ListTaskHistoryInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the task.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Entry in task history.
 *
 * @public
 */
export interface TaskHistoryEntry {
  /**
   * The comment.
   *
   * @public
   */
  comment: string | undefined;

  /**
   * The identity of the principal who made this historical change.
   *
   * @public
   */
  modifiedBy: string | undefined;

  /**
   * The timestamp when this historical change was made.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListTaskHistoryOutput {
  /**
   * The list of task history entries returned.
   *
   * @public
   */
  history: TaskHistoryEntry[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A single `ListTasks` filter criterion. Values within one criterion are combined with OR; criteria naming different attributes are
 * combined with AND. Repeating an attribute name unions its value lists. Every criterion matches on exact equality.
 *
 * @public
 */
export interface TaskFilter {
  /**
   * The task attribute to match on.
   *
   * @public
   */
  name: TaskFilterName | undefined;

  /**
   * The values to match the attribute against, compared for exact equality.
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface ListTasksInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project to list tasks for. Each request is scoped to one project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The response filter criteria. Optional. See `TaskFilterName` for the filterable attributes. A result must match every attribute you
   * name, and matches if it equals any of the values you give for that attribute. Omitting `filters` returns every task in the project.
   *
   * A single-valued criterion for `framework`, `framework-version`, or `control-id` narrows the results when every broader component is
   * also supplied. When a broader component is absent, the criterion is applied to the returned results.
   *
   * An `assessment-id` criterion returns the task history for that assessment. It accepts one value and requires single-valued `framework`,
   * `framework-version`, and `control-id` criteria alongside it.
   *
   * @public
   */
  filters?: TaskFilter[] | undefined;

  /**
   * The maximum number of records to return on one page. If you omit it, the operation uses its default page size. If more records are
   * available, use the `nextToken` value from the response to get the next page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Contains a summary of a task.
 *
 * @public
 */
export interface TaskSummary {
  /**
   * The name of the governance environment the task belongs to.
   *
   * @public
   */
  environment: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the task.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * The human-readable title of the task.
   *
   * @public
   */
  title: string | undefined;

  /**
   * The current lifecycle state of the task.
   *
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * The identity of the principal who created the task.
   *
   * @public
   */
  createdBy?: string | undefined;

  /**
   * The assessment whose task history this task was reached through. Present when the request selected an assessment.
   *
   * @public
   */
  assessmentId?: string | undefined;

  /**
   * The deadline for the task.
   *
   * @public
   */
  dueAt?: Date | undefined;

  /**
   * The relative priority of the item.
   *
   * @public
   */
  priority?: TaskPriority | undefined;
}

/**
 * @public
 */
export interface ListTasksOutput {
  /**
   * The list of tasks.
   *
   * @public
   */
  tasks: TaskSummary[] | undefined;

  /**
   * The pagination token returned by a previous request. Use it to retrieve the next page of results. If the value is null, there are no
   * more results to return.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface PublishFrameworkInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;
}

/**
 * @public
 */
export interface PublishFrameworkOutput {
  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: Framework | undefined;
}

/**
 * Input for `PutControlStatusOverride`.
 *
 * @public
 */
export interface PutControlStatusOverrideInput {
  /**
   * The Amazon Resource Name (ARN) of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The identifier of the control. The control must exist in the framework version.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of a requirement of the control. Specify it to declare or remove a decision on that requirement only. Omit it to apply
   * the decision to the whole control. If the requirement doesn't belong to the control, AWS Assurance returns a `ValidationException`.
   *
   * @public
   */
  requirementId?: string | undefined;

  /**
   * The decision to declare. Specify one of the following values:
   *
   * - `NOT_APPLICABLE` – Excludes the control or requirement from the project's outcome. Requires a `justification`. If a decision already
   *   exists, the new justification replaces it, and AWS Assurance updates `declaredBy` and `declaredAt`.
   * - `NONE` – Removes the current decision on the specified control or requirement. If you remove the decision on a control, the decisions
   *   on its individual requirements stay in place. A requirement stays not applicable while its control is not applicable.
   *
   * @public
   */
  type: StatusOverrideType | undefined;

  /**
   * The reason that the control or requirement doesn't apply to the project. AWS Assurance keeps it as evidence for the decision. Required
   * when `type` is `NOT_APPLICABLE`, and must contain 1–1,024 characters that aren't all whitespace. Omit it when `type` is `NONE`.
   *
   * @public
   */
  justification?: string | undefined;
}

/**
 * Output of `PutControlStatusOverride`.
 *
 * @public
 */
export interface PutControlStatusOverrideOutput {
  /**
   * The decision that now applies to the specified control or requirement. Absent when `type` is `NONE`.
   *
   * @public
   */
  statusOverride?: StatusOverride | undefined;
}

/**
 * Reference to a specific control within a framework version.
 *
 * @public
 */
export interface ControlReference {
  /**
   * The framework identifier.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The framework version.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier within the framework.
   *
   * @public
   */
  controlId: string | undefined;
}

/**
 * Input for `PutEvidence`.
 *
 * @public
 */
export interface PutEvidenceInput {
  /**
   * The Amazon Resource Name (ARN) of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The file content. Required for a direct upload. You can't specify both `content` and `reference`.
   *
   * @public
   */
  content?: Uint8Array | undefined;

  /**
   * The title of the evidence. When you create new evidence, AWS Assurance derives the evidence ID from the title, in the form
   * `assurance://\{sanitized-title\}`.
   *
   * Required when you specify `content`. Optional when you specify `reference`. If you omit it, AWS Assurance uses the name of the
   * referenced document.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The optional description of the evidence.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The ID of existing evidence. Specify it to add a new version of that evidence. Omit it to create new evidence.
   *
   * @public
   */
  evidenceId?: string | undefined;

  /**
   * The declared Multipurpose Internet Mail Extensions (MIME) type of the file, for example `application/pdf`. AWS Assurance checks the
   * declared type against the actual file content. For the list of registered types, see [Media
   * Types](https://www.iana.org/assignments/media-types/media-types.xhtml) on the IANA website.
   *
   * @public
   */
  contentMIMEType?: string | undefined;

  /**
   * Project scope for the evidence.
   *
   * @public
   */
  project: string | undefined;

  /**
   * A link to the document. You can't specify both `reference` and `content`. Supported formats:
   *
   * - For a file in GitHub, a link in the form https://github.com/\{owner\}/\{repo\}/blob/\{ref\}/\{path\}.
   * - For a document in SharePoint, any link to the document in the form https://\{tenant\}.sharepoint.com/\{path\}, including a sharing
   *   link.
   * - For an object in Amazon S3, a URI in the form s3://\{bucket\}/\{key\}. The bucket must be the evidence bucket configured for the
   *   environment.
   *
   * @public
   */
  reference?: string | undefined;

  /**
   * The ID of the connection to read `reference` through, as returned by `ListEnvironmentConnections`. Each new version of the document
   * uses this connection too.
   *
   * Use this parameter only with `reference`.
   *
   * If you omit this parameter, the operation uses the single connection that can read the document. If the environment has more than one
   * connection to the same provider, specify this parameter.
   *
   * @public
   */
  connectionId?: string | undefined;

  /**
   * The controls to link the evidence to when you add it. You can specify control links only when `purpose` is `CONTROL_EVIDENCE`.
   *
   * @public
   */
  controlReferences?: ControlReference[] | undefined;

  /**
   * Specifies whether AWS Assurance analyzes the evidence and links it to relevant controls. A link shows that the evidence is relevant to
   * a control, not that you meet the control. An assessment determines whether you meet the control. Specify one of the following values:
   *
   * - `AUTO` – AWS Assurance analyzes the evidence and adds control links.
   * - `MANUAL` – AWS Assurance doesn't analyze the evidence. You add control links yourself.
   *
   * Automatic linking is available only to some accounts during the preview. If you omit this parameter, the default is `AUTO` for those
   * accounts and `MANUAL` for all other accounts. Evidence whose `purpose` isn't `CONTROL_EVIDENCE` always has the mode `DISABLED`, which
   * means that it can't be linked to controls. You can't specify `AUTO` for that evidence.
   *
   * @public
   */
  linkMode?: LinkMode | undefined;

  /**
   * What the evidence is for. Specify one of the following values:
   *
   * - `CONTROL_EVIDENCE` – Evidence that supports controls.
   * - `FRAMEWORK_SOURCE` – The document that you create a custom framework from. AWS Assurance never links this evidence to controls.
   *
   * You can't specify `SCAN_EVIDENCE`. If you omit this parameter, a new version keeps the purpose of the existing evidence, and new
   * evidence uses `CONTROL_EVIDENCE`. You can't change the purpose in a new version.
   *
   * @public
   */
  purpose?: EvidencePurpose | undefined;
}

/**
 * Output of `PutEvidence`: the evidence item and its version.
 *
 * @public
 */
export interface PutEvidenceOutput {
  /**
   * The unique identifier of the evidence item.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The version number of the evidence.
   *
   * @public
   */
  version: number | undefined;
}

/**
 * @public
 */
export interface RegisterOrganizationDelegatedAdminInput {
  /**
   * The 12-digit AWS account ID of the member account to register as the delegated administrator. The account must be an active member of
   * the caller's organization.
   *
   * @public
   */
  accountId: string | undefined;
}

/**
 * @public
 */
export interface RegisterOrganizationDelegatedAdminOutput {
  /**
   * The account ID that was registered as delegated administrator.
   *
   * @public
   */
  accountId: string | undefined;

  /**
   * The ID of the organization in which AWS Assurance registered the delegated administrator.
   *
   * @public
   */
  organizationId: string | undefined;
}

/**
 * @public
 */
export interface RejectInvitationInput {
  /**
   * The ARN of the environment that sent the invitation.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The unique identifier of the permission set assignment.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId?: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The optional user-provided context or guidance for the assessment evaluation.
   *
   * @public
   */
  context?: string | undefined;
}

/**
 * @public
 */
export interface StartAssessmentOutput {
  /**
   * The identifier of the newly started assessment.
   *
   * @public
   */
  assessmentId?: string | undefined;
}

/**
 * Input for `StartAssessmentReportExport`.
 *
 * @public
 */
export interface StartAssessmentReportExportInput {
  /**
   * The ARN of the environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project the request is scoped to.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the framework to report on.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control to include in the report. To report on the whole framework, omit this parameter.
   *
   * @public
   */
  controlIds?: string[] | undefined;
}

/**
 * Output of `StartAssessmentReportExport`.
 *
 * @public
 */
export interface StartAssessmentReportExportOutput {
  /**
   * The identifier of the export. Use it to check the export status and to get the report.
   *
   * @public
   */
  exportId: string | undefined;
}

/**
 * A filter for the results of a resource activities query.
 *
 * @public
 */
export interface ResourceActivitiesFilter {
  /**
   * The field to filter on. The only supported value is `sessionId`.
   *
   * @public
   */
  name: ResourceActivitiesFilterName | undefined;

  /**
   * The values to match exactly. A result matches the filter if it matches any of these values.
   *
   * @public
   */
  values: string[] | undefined;
}

/**
 * @public
 */
export interface StartResourceActivitiesQueryInput {
  /**
   * The ARN of the environment to query in.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The project to query in.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The ARN of the agent runtime whose activity to query. The agent runtime must be in your AWS account.
   *
   * @public
   */
  actorArn: string | undefined;

  /**
   * The start of the time range to query, inclusive. The default is 24 hours before the request.
   *
   * @public
   */
  startTime?: Date | undefined;

  /**
   * The end of the time range to query, exclusive. The default is the time of the request.
   *
   * @public
   */
  endTime?: Date | undefined;

  /**
   * The ways to group the results. By default, the results include every grouping. Valid values:
   *
   * - `ACTION` – Call counts for each AWS service and API action.
   * - `RESOURCE` – Call counts for each resource.
   * - `SESSION` – The agent sessions in the time range.
   *
   * @public
   */
  aggregationLevels?: ActivityAggregationLevel[] | undefined;

  /**
   * The filters to apply to the results. A result must match every filter. Within one filter, a result must match at least one of the
   * values. If you don't specify any filters, the query returns all activity in the time range.
   *
   * @public
   */
  filters?: ResourceActivitiesFilter[] | undefined;
}

/**
 * @public
 */
export interface StartResourceActivitiesQueryOutput {
  /**
   * The ID of the query. Pass it to `GetResourceActivitiesQueryResults` to get the status and results of the query. The ID doesn't give
   * access to the results.
   *
   * @public
   */
  queryId: string | undefined;
}

/**
 * @public
 */
export interface TagResourceInput {
  /**
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags attached to the resource, as key-value pairs.
   *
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
   * The Amazon Resource Name (ARN) of the resource.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The keys of the tags to remove from the resource.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The unique identifier of the comment.
   *
   * @public
   */
  commentId: string | undefined;

  /**
   * The replacement free-text content of the comment.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the parent control group.
   *
   * @public
   */
  parentControlId?: string | undefined;

  /**
   * The new display name for the control. Omit to leave it unchanged.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The new description for the control. Omit to leave it unchanged.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The replacement set of requirements. Supplying this replaces the control's existing requirements in full; omit to leave them unchanged.
   *
   * @public
   */
  requirements?: Requirement[] | undefined;

  /**
   * The ordering key that determines the display sequence within the framework.
   *
   * @public
   */
  displayOrder?: number | undefined;

  /**
   * The technical control intents that classify how an assessment evaluates this leaf control. Supplying at least one intent makes the
   * control eligible for automated scanning. Leaf controls only.
   *
   * @public
   */
  controlIntents?: string[] | undefined;

  /**
   * The optional evaluation workflow type. When omitted and controlIntents are present, the service defaults this to automated-scan. Leaf
   * controls only.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The new display name for the control group. Omit to leave it unchanged.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The new description for the control group. Omit to leave it unchanged.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The ordering key that determines the display sequence within the framework.
   *
   * @public
   */
  displayOrder?: number | undefined;
}

/**
 * @public
 */
export interface UpdateControlGroupOutput {}

/**
 * Updates the identity store configuration. Provide a new configuration or set `disabled` to remove the current configuration.
 *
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
   * The new identity store configuration to apply.
   *
   * @public
   */
  export interface ConfigMember {
    config: IdentityStoreConfig;
    disabled?: never;
    $unknown?: never;
  }

  /**
   * Specifies whether to disable or remove identity store configuration.
   *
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
 * Updates the organizational unit scope for the environment. Provide a replacement OU list or set `cleared` to evaluate the entire
 * organization.
 *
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
   * The replacement list of organizational units. Accounts in nested organizational units under a listed organizational unit are included.
   *
   * @public
   */
  export interface OrganizationalUnitIdsMember {
    organizationalUnitIds: string[];
    cleared?: never;
    $unknown?: never;
  }

  /**
   * Specifies whether to clear OU scoping and evaluate the entire organization.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * A description of the environment.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The update to the identity store configuration. You can provide a new configuration or disable the identity store.
   *
   * @public
   */
  identityStore?: IdentityStoreUpdate | undefined;

  /**
   * The IAM role that AWS Assurance assumes to issue temporary credentials to operators who use your application. The role's trust policy
   * must allow the AWS Assurance service principal to call `sts:AssumeRole`.
   *
   * @public
   */
  operatorRole?: string | undefined;

  /**
   * The ARN of the AWS KMS key that encrypts evidence. To change the key, specify a new ARN. To remove the key, specify an empty string.
   *
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * The AWS Regions to evaluate across. Replaces existing list. Send empty list to revert to all generally available Regions in the
   * partition.
   *
   * @public
   */
  regions?: string[] | undefined;

  /**
   * The set of AWS accounts this environment evaluates.
   *
   * ORGANIZATION: convert the environment into an organization environment. Only valid when the environment is owned by the organization's
   * management account and AWS Organizations trusted access for AWS Assurance is enabled; you must be in that organization. Idempotent when
   * the scope is already ORGANIZATION.
   *
   * SINGLE_ACCOUNT: revert the environment to evaluating only its own account. This operation is idempotent when the scope is already
   * SINGLE_ACCOUNT. After this change, the environment no longer evaluates organization member accounts.
   *
   * null or omitted: leaves the environment's scope unchanged.
   *
   * @public
   */
  environmentScope?: EnvironmentScope | undefined;

  /**
   * The replacement organizational unit scope for the environment. Provide a replacement list of organizational units, or set cleared to
   * evaluate the entire organization. Only valid on an organization environment, or together with a scope change to ORGANIZATION. Null or
   * omitted leaves organizational unit scoping unchanged.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The unique identifier of the evidence item.
   *
   * @public
   */
  evidenceId: string | undefined;

  /**
   * The optional new title.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The optional new description.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The control links to add.
   *
   * @public
   */
  addControlReferenceLinks?: ControlReference[] | undefined;

  /**
   * The control links to remove. AWS Assurance doesn't suggest removed links again.
   *
   * @public
   */
  removeControlReferenceLinks?: ControlReference[] | undefined;

  /**
   * Controls whether AWS Assurance analyzes the latest version of the evidence again and suggests new control links. Specify one of the
   * following values:
   *
   * - `AUTO` – Starts an analysis. The analysis only adds links. It keeps existing links, and it doesn't suggest links that you removed.
   * - `MANUAL` – Doesn't run an analysis. This is the default if you omit this parameter.
   *
   * You can't specify `DISABLED`. If an analysis that started less than 10 minutes ago is still running, AWS Assurance returns a
   * `ConflictException`. Other changes in the same request might already be applied, so it's safe to retry.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The human-readable title of the framework.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * A description of the framework.
   *
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface UpdateFrameworkOutput {
  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: Framework | undefined;
}

/**
 * @public
 */
export interface UpdatePermissionSetInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The identifier of the permission set.
   *
   * @public
   */
  permissionSetId: string | undefined;

  /**
   * The name of the permission set.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * A description of the permission set.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The permissions granted by the permission set.
   *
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
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The filters that determine which resources are in scope.
   *
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateProjectOutput {
  /**
   * The name of the project.
   *
   * @public
   */
  project?: string | undefined;

  /**
   * The filters that determine which resources are in scope.
   *
   * @public
   */
  resourceFilters?: string[] | undefined;
}

/**
 * @public
 */
export interface UpdateTaskInput {
  /**
   * The ARN of this governance environment.
   *
   * @public
   */
  environmentArn: string | undefined;

  /**
   * The name of the project.
   *
   * @public
   */
  project: string | undefined;

  /**
   * The name of the compliance framework.
   *
   * @public
   */
  framework: string | undefined;

  /**
   * The version of the compliance framework.
   *
   * @public
   */
  frameworkVersion: string | undefined;

  /**
   * The control identifier. Optional. If omitted, the operation applies to the full framework.
   *
   * @public
   */
  controlId: string | undefined;

  /**
   * The identifier of the assessment.
   *
   * @public
   */
  assessmentId?: string | undefined;

  /**
   * The identifier of the task.
   *
   * @public
   */
  taskId: string | undefined;

  /**
   * The lifecycle state to set on the task.
   *
   * @public
   */
  status?: TaskStatus | undefined;

  /**
   * The new deadline for the task.
   *
   * @public
   */
  dueAt?: Date | undefined;

  /**
   * The relative priority of the item.
   *
   * @public
   */
  priority?: TaskPriority | undefined;
}

/**
 * @public
 */
export interface UpdateTaskOutput {
  /**
   * The remediation task after the update, including its status, priority and due date.
   *
   * @public
   */
  task: Task | undefined;
}
