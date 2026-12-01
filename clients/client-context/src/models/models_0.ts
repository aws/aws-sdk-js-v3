// smithy-typescript generated code
import { AutomaticJsonStringConversion as __AutomaticJsonStringConversion } from "@smithy/core/serde";

import type {
  AccessControl,
  AccessEffect,
  Activity,
  AgentContextStatus,
  AgenticRetrieveStep,
  AgenticRetrieveStepStatus,
  ChangeSetStatus,
  ConnectionFailureCode,
  ConnectionStatus,
  ConnectionType,
  ContextAgentTracesStatus,
  CurationPolicyStatus,
  CurationPolicyStatusFilter,
  CurationProposalStatus,
  DeletionMode,
  DocumentContentType,
  EmitTrace,
  EncryptionMode,
  EntityResolutionStatus,
  EntityType,
  MessageRole,
  OntologyInductionDocumentContentType,
  OntologyInductionStatus,
  OntologySourceFormat,
  OntologyStatus,
  PrincipalType,
  ResourceSubStatus,
  RetrievedContextEntityType,
  SearchAgentContextType,
  SqlType,
  StatusReasonCode,
  SyncFrequency,
  TaskStatus,
  TaskStatusReasonCode,
  TaskType,
  TraceAnalysisStatus,
  TraceFormat,
  TraversalDirection,
  WorkforceSignInStatus,
} from "./enums";
import type { AccessDeniedException, InternalServerException, ResourceNotFoundException } from "./errors";

/**
 * @public
 */
export interface AcceptCurationProposalRequest {
  /**
   * <p>The ID of the proposal to accept.</p>
   * @public
   */
  curationProposalId: string | undefined;

  /**
   * <p>The agent context that the proposal belongs to, by its ID or ARN. If the proposal belongs to another agent context, the request fails with <code>ResourceNotFoundException</code>.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The revisionId the curator observed. A mismatch means a stale view.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to make the request idempotent. For 8 hours, a retry with the same token returns the proposal's current state, and the same token used with another proposal returns a <code>ValidationException</code>.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>Why AWS Context created or closed a change set or curation proposal. For example, when a connection is removed from an agent context, the change sets that record and remove its data and the proposals AWS Context archives carry <code>CONNECTION_REMOVED</code>, and <code>message</code> names the connection.</p>
 * @public
 */
export interface StatusReason {
  /**
   * <p>Why the change happened. AWS Context currently sets <code>CONNECTION_REMOVED</code>. Handle a value you don't recognize.</p>
   * @public
   */
  code: StatusReasonCode | undefined;

  /**
   * <p>A human-readable description. Don't parse it.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * <p>A policy that routed the change set to review.</p>
 * @public
 */
export interface TriggeringPolicy {
  /**
   * <p>The ID of the curation policy that routed the change set to review.</p>
   * @public
   */
  policyId: string | undefined;
}

/**
 * <p>The proposal after this call, in its new status.</p>
 * @public
 */
export interface AcceptCurationProposalResponse {
  /**
   * <p>The change set this proposal reviews. UpdateChangeSet edits that change set in place, so this ID never changes.</p>
   * @public
   */
  changeSetId: string | undefined;

  /**
   * <p>A one-line English title that AWS Context composes for the proposal, at most 1,024 characters. For example, <code>Add 'orders' and 2 more entities, and 20 relationships</code>, <code>Add 'orders → customers' and 2 more relationships</code>, or <code>Associate ontology 'my-ontology' version 2</code>. The title names the lead node (the node that starts the most edges, otherwise the first node) by its name, or by its ID if it has no name. For an edge-only change, it names the lead relationship's two node IDs. For an ontology load, it names the ontology ID and version. The title is for display only. It is not translated and is not meant to be parsed.</p> <p>For an <code>ACL_RESTRICTED</code> change set (see <code>accessControl</code>), the title contains only the verb and the counts, with no node, edge, type, or ontology. The title is absent when the change set is unreadable or has nothing to describe, such as a change set that records a connection's removal. A node name or ID, ontology ID, or ontology version longer than 128 characters is truncated to 128 characters, ending in <code>…</code>.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The activity that generated the change set (see <code>Activity</code>). This member can be absent, so handle a proposal that has no activity. For example, it's absent when the change set is unreadable, when AWS Context wrote the change set to load an ontology's schema, when the change set records a connection's removal, and when this API version doesn't recognize the activity.</p>
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * <p>An opaque revision token. Pass it back as <code>revisionId</code> when you accept or reject the proposal.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The status of the curation proposal, such as <code>PENDING_REVIEW</code> while it waits for a decision, <code>APPROVED</code> or <code>REJECTED</code> once it is decided, or <code>ARCHIVED</code> when the connection that produced it was removed from the agent context. New values can be added, so handle a status that you don't recognize.</p> <p>Valid values:</p> <ul> <li> <p> <code>PENDING_REVIEW</code> - Waiting for a curator's decision. The only status Accept and Reject act on.</p> </li> <li> <p> <code>APPROVED</code> - A curator accepted it. Its change set is published or publishing.</p> </li> <li> <p> <code>REJECTED</code> - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window passed with no decision (<code>statusReasonCode</code> REQUEST_EXPIRED).</p> </li> <li> <p> <code>SUPERSEDED</code> - A newer proposal for the same document replaced it.</p> </li> <li> <p> <code>FAILED</code> - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it again.</p> </li> <li> <p> <code>PUBLISHING</code> - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.</p> </li> <li> <p> <code>ARCHIVED</code> - The connection that produced it was removed from the agent context. <code>statusReason.code</code> is CONNECTION_REMOVED.</p> </li> </ul>
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * <p>Why the service decided the proposal, when it did: REQUEST_EXPIRED when a holding policy's auto-reject window passed with no decision. Absent when a curator decided it.</p> <p>Valid values:</p> <ul> <li> <p> <code>REQUEST_EXPIRED</code> - The auto-reject window of a policy that held the proposal passed with no decision, so the service rejected it.</p> </li> <li> <p> <code>CONNECTION_REMOVED</code> - The connection was removed from the agent context. AWS Context removes the data that only that connection produced, and archives the connection's pending proposals.</p> </li> </ul>
   * @public
   */
  statusReasonCode?: StatusReasonCode | undefined;

  /**
   * <p>Who can read the authorizing change set's content. See <code>AccessControl</code>. If the value is <code>ACL_RESTRICTED</code>, <code>ListChangeSetOperations</code> on <code>changeSetId</code> returns the operations only to an allowed end user. Any other caller gets <code>AccessDeniedException</code>, and <code>GetChangeSet</code> returns only metadata, and the proposal's title has no node names or edge endpoints. The service returns <code>accessControl</code> on every proposal.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The date and time when the review window closes, which is when a holding policy's <code>autoRejectAfterSeconds</code> elapses. If no curator has decided the proposal by then, AWS Context rejects it with <code>statusReasonCode</code> <code>REQUEST_EXPIRED</code>. Present only while <code>status</code> is <code>PENDING_REVIEW</code> and a holding policy set a window. Absent on every other status.</p>
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * <p>The date and time when the curation proposal was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the curation proposal was last updated, such as when its change set was edited or the proposal was decided. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Why AWS Context closed the proposal. Set on an <code>ARCHIVED</code> proposal. Absent otherwise.</p>
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * <p>The proposal's opaque instance ID. Requests take it as <code>curationProposalId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The policies that routed this change set to review (the <code>HOLD_FOR_REVIEW</code> entries in the change set's evaluation). Absent if none held it.</p>
   * @public
   */
  triggeringPolicies?: TriggeringPolicy[] | undefined;
}

/**
 * <p>Describes a field in the request that failed validation.</p>
 * @public
 */
export interface ValidationExceptionField {
  /**
   * <p>The name of the field that failed validation.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A message that describes why the field failed validation.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * <p>The IAM role in your account that AWS Context assumes to read the connection's data source.</p>
 * @public
 */
export interface IamRoleAccess {
  /**
   * <p>The IAM role that AWS Context assumes to read this connection's data source. The role must be in your account. AWS Context rejects a role in another account. It has the same format as <code>ingestionConfig.roleArn</code>. You must have <code>iam:PassRole</code> permission on the role to pass it to AWS Context. Otherwise, CreateConnection and UpdateConnection fail with <code>AccessDeniedException</code>.</p>
   * @public
   */
  roleArn: string | undefined;
}

/**
 * <p>The authorization that AWS Context uses to read a connection's data source at search time. Specify at most one member. For a third-party connection, configure Credential Broker settings on its AWS Glue connection, not in this structure.</p>
 * @public
 */
export type AccessConfig =
  | AccessConfig.IamRoleMember
  | AccessConfig.$UnknownMember;

/**
 * @public
 */
export namespace AccessConfig {
  /**
   * <p>Assume-role access. The service assumes <code>roleArn</code> to read the connection's data source.</p>
   * @public
   */
  export interface IamRoleMember {
    iamRole: IamRoleAccess;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    iamRole?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    iamRole: (value: IamRoleAccess) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Allows or denies one end user or group, or every reader (<code>*</code>).</p>
 * @public
 */
export interface AccessControlEntry {
  /**
   * <p>Specifies whether the principal can see the information.</p> <p>Valid values:</p> <ul> <li> <p> <code>ALLOW</code> - Access is allowed.</p> </li> <li> <p> <code>DENY</code> - Access is denied.</p> </li> </ul>
   * @public
   */
  access: AccessEffect | undefined;

  /**
   * <p>The principal's opaque user or group ID, or <code>*</code> for every reader authorized on the resource.</p>
   * @public
   */
  principalId: string | undefined;

  /**
   * <p>Specifies whether <code>principalId</code> names a user or a group. Required unless <code>principalId</code> is <code>*</code>, where it is ignored.</p> <p>Valid values:</p> <ul> <li> <p> <code>USER</code> - An end user.</p> </li> <li> <p> <code>GROUP</code> - A group of end users.</p> </li> </ul>
   * @public
   */
  principalType?: PrincipalType | undefined;
}

/**
 * <p>Who can see information a caller writes into AWS Context: an access control list whose entries each allow or deny one end user or group, or every reader (<code>*</code>). Deny wins: a reader matched by a <code>DENY</code> entry, by ID, through a group or by <code>*</code>, is denied even when an <code>ALLOW</code> entry also matches. Otherwise a reader matched by an <code>ALLOW</code> entry is allowed. Every other reader is denied. What an absent <code>AccessControlConfig</code>, or an absent or empty list, means is stated by the operation member that takes it.</p>
 * @public
 */
export interface AccessControlConfig {
  /**
   * <p>Entries, each allowing or denying one principal.</p>
   * @public
   */
  accessControlList?: AccessControlEntry[] | undefined;
}

/**
 * <p>Contains the settings for workforce sign-in. Your employees can sign in to an agent context's Model Context Protocol (MCP) server through your own identity provider. While ENABLED, the resource's <code>mcpServerUrl</code> carries <code>signInUrl</code> as its <code>login_hint</code>, so an MCP client that connects without credentials is sent to that identity provider to sign in.</p> <p>On <code>UpdateAgentContext</code>, AWS Context merges the members that you send into the stored settings. Setting <code>status</code> to DISABLED clears them.</p>
 * @public
 */
export interface WorkforceSignInConfig {
  /**
   * <p>Whether workforce sign-in is on. Reads ENABLED while a <code>signInUrl</code> is stored, DISABLED otherwise. On Create, a config with a <code>signInUrl</code> defaults to ENABLED. On Update, DISABLED removes the stored <code>signInUrl</code>. ENABLED requires a <code>signInUrl</code>, supplied in the same request or already stored on the resource.</p>
   * @public
   */
  status?: WorkforceSignInStatus | undefined;

  /**
   * <p>The URL that starts a sign-in to your AWS application at the identity provider. For example, an Okta application link, a Microsoft Entra My Apps link, or an IAM Identity Center access portal URL. HTTPS only, a single line with no whitespace, 9 to 2048 characters. Sent alone, it replaces the stored URL and turns sign-in ENABLED. It cannot be sent together with <code>status</code> DISABLED in the same request.</p>
   * @public
   */
  signInUrl?: string | undefined;
}

/**
 * <p>Condensed representation of an agent context for ListAgentContexts.</p>
 * @public
 */
export interface AgentContextSummary {
  /**
   * <p>The agent context's opaque ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The agent context's ARN.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The agent context's friendly name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>A human-readable description. Absent when none was set.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The agent context's lifecycle status.</p> <p>Valid values:</p> <ul> <li> <p> <code>CREATING</code> - The agent context is being created.</p> </li> <li> <p> <code>ACTIVE</code> - The agent context is ready to use.</p> </li> <li> <p> <code>UPDATING</code> - The agent context is being updated.</p> </li> <li> <p> <code>DELETING</code> - The agent context is being deleted.</p> </li> <li> <p> <code>FAILED</code> - The agent context failed.</p> </li> </ul>
   * @public
   */
  status?: AgentContextStatus | undefined;

  /**
   * <p>The date and time when the agent context was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>How your employees sign in to this agent context's MCP server through your identity provider (workforce sign-in). <code>status</code> reads ENABLED while a sign-in URL is stored, DISABLED otherwise.</p>
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;
}

/**
 * <p>Controls post-call analysis of the agent run.</p>
 * @public
 */
export interface AnalysisConfiguration {
  /**
   * <p>Specifies whether AWS Context stores this call's agent trace for asynchronous analysis. Absent means ENABLED. A trace is stored only when the agent context's traceAnalysisConfig also has status and includeContextAgentTraces ENABLED.</p>
   * @public
   */
  emitTrace?: EmitTrace | undefined;
}

/**
 * <p>A single conversation turn.</p>
 * @public
 */
export interface Message {
  /**
   * <p>The role of the participant that produced this turn. Valid values:</p> <ul> <li> <p> <code>USER</code> - The user asked or said this turn.</p> </li> <li> <p> <code>ASSISTANT</code> - The assistant answered in this turn.</p> </li> </ul>
   * @public
   */
  role: MessageRole | undefined;

  /**
   * <p>The turn's text content.</p>
   * @public
   */
  content: string | undefined;
}

/**
 * Bounds and configures the agent loop. The loop stops once maxIterations is reached (or the
 * service's wall-clock ceiling elapses), or earlier once the agent judges the answer complete.
 * @public
 */
export interface RetrievalConfiguration {
  /**
   * The maximum number of agent turns, from 2 to 50. One turn is roughly one round of tool calls and
   * their results. If you omit it, AWS Context uses 30. The minimum is 2, because the agent needs at least
   * one planning turn and one acting turn.
   * @public
   */
  maxIterations?: number | undefined;
}

/**
 * A question to answer against an agent context, and optional settings for how the answer is retrieved and returned.
 * @public
 */
export interface AgenticRetrieveRequest {
  /**
   * The agent context to retrieve from, by its ID or ARN.
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The conversation, as an ordered list of turns. A single-question caller sends one user
   * message. The list carries multi-turn history so a follow-up resolves against earlier turns.
   * @public
   */
  messages: Message[] | undefined;

  /**
   * Optional. A key that you supply to group related calls, for example the turns of one conversation,
   * for trace storage and analysis. Grouping is per account, across agent contexts, so use a value that is
   * unique to each conversation.
   * @public
   */
  sessionId?: string | undefined;

  /**
   * Optional controls for post-call analysis of the retrieval: whether its trace is stored for analysis.
   * @public
   */
  analysisConfiguration?: AnalysisConfiguration | undefined;

  /**
   * Optional bounds and configuration for the agent loop.
   * @public
   */
  retrievalConfiguration?: RetrievalConfiguration | undefined;
}

/**
 * <p>The end user must open <code>authorizationUrl</code> and consent to third-party access before you retry the request.</p>
 * @public
 */
export interface AuthorizationRequired {
  /**
   * <p>The URL the end user opens to consent. Single-use and bound to the caller's identity.</p>
   * @public
   */
  authorizationUrl: string | undefined;

  /**
   * <p>A short, user-facing explanation of what is being authorized.</p>
   * @public
   */
  message?: string | undefined;
}

/**
 * <p>Identifies an edge by its endpoint nodes (edges have no standalone ID). The accompanying properties include the edgeType, so it is not repeated here.</p>
 * @public
 */
export interface EdgeIdentifier {
  /**
   * <p>The ID of the node where the edge starts.</p>
   * @public
   */
  from: string | undefined;

  /**
   * <p>The ID of the node where the edge ends.</p>
   * @public
   */
  to: string | undefined;
}

/**
 * <p>A reference by entity identity into retrievedContext (one of nodeId, edgeId, or documentId).</p>
 * @public
 */
export interface Reference {
  /**
   * <p>Identifier of the referenced node. Set when the reference is a node.</p>
   * @public
   */
  nodeId?: string | undefined;

  /**
   * <p>Identifier of the referenced edge. Set when the reference is an edge.</p>
   * @public
   */
  edgeId?: EdgeIdentifier | undefined;

  /**
   * <p>Identifier of the referenced document. Set when the reference is a document.</p>
   * @public
   */
  documentId?: string | undefined;
}

/**
 * <p>Maps a span of the answer to the entities that support it. The span is answer[startIndex:endIndex].</p>
 * @public
 */
export interface Citation {
  /**
   * <p>The character offset in <code>answer</code> where the cited span begins.</p>
   * @public
   */
  startIndex: number | undefined;

  /**
   * <p>The character offset in <code>answer</code> where the cited span ends (exclusive).</p>
   * @public
   */
  endIndex: number | undefined;

  /**
   * <p>The entities in retrievedContext that support the span, referenced by identity.</p>
   * @public
   */
  references: Reference[] | undefined;
}

/**
 * <p>The content retrieved for an entity.</p>
 * @public
 */
export interface RetrievedContextContent {
  /**
   * <p>The binary content of the retrieved entity.</p>
   * @public
   */
  byteContent?: Uint8Array | undefined;

  /**
   * <p>The text content of the retrieved entity.</p>
   * @public
   */
  text?: string | undefined;

  /**
   * <p>The Multipurpose Internet Mail Extensions (MIME) type of the retrieved content.</p>
   * @public
   */
  mimeType?: string | undefined;
}

/**
 * <p>The value of a property on a node or an edge in an agent context. Exactly one member is set, and the member that is set determines the value's type.</p>
 * @public
 */
export type AnyValue =
  | AnyValue.BoolListValueMember
  | AnyValue.BoolValueMember
  | AnyValue.DoubleListValueMember
  | AnyValue.DoubleValueMember
  | AnyValue.FloatListValueMember
  | AnyValue.FloatValueMember
  | AnyValue.IntListValueMember
  | AnyValue.IntValueMember
  | AnyValue.LongListValueMember
  | AnyValue.LongValueMember
  | AnyValue.StringListValueMember
  | AnyValue.StringValueMember
  | AnyValue.$UnknownMember;

/**
 * @public
 */
export namespace AnyValue {
  /**
   * <p>A string value, up to 2,048 characters.</p>
   * @public
   */
  export interface StringValueMember {
    stringValue: string;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A 32-bit signed integer value.</p>
   * @public
   */
  export interface IntValueMember {
    stringValue?: never;
    intValue: number;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A 64-bit signed integer value.</p>
   * @public
   */
  export interface LongValueMember {
    stringValue?: never;
    intValue?: never;
    longValue: number;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A Boolean value.</p>
   * @public
   */
  export interface BoolValueMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue: boolean;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A single-precision (32-bit) floating-point value.</p>
   * @public
   */
  export interface FloatValueMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue: number;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A double-precision (64-bit) floating-point value.</p>
   * @public
   */
  export interface DoubleValueMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue: number;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A list of up to 1,000 string values, each up to 2,048 characters.</p>
   * @public
   */
  export interface StringListValueMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue: string[];
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A list of up to 1,000 32-bit signed integer values.</p>
   * @public
   */
  export interface IntListValueMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue: number[];
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A list of up to 1,000 64-bit signed integer values.</p>
   * @public
   */
  export interface LongListValueMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue: number[];
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A list of up to 1,000 single-precision (32-bit) floating-point values.</p>
   * @public
   */
  export interface FloatListValueMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue: number[];
    doubleListValue?: never;
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A list of up to 1,000 double-precision (64-bit) floating-point values.</p>
   * @public
   */
  export interface DoubleListValueMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue: number[];
    boolListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A list of up to 1,000 Boolean values.</p>
   * @public
   */
  export interface BoolListValueMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue: boolean[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    stringValue?: never;
    intValue?: never;
    longValue?: never;
    boolValue?: never;
    floatValue?: never;
    doubleValue?: never;
    stringListValue?: never;
    intListValue?: never;
    longListValue?: never;
    floatListValue?: never;
    doubleListValue?: never;
    boolListValue?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    stringValue: (value: string) => T;
    intValue: (value: number) => T;
    longValue: (value: number) => T;
    boolValue: (value: boolean) => T;
    floatValue: (value: number) => T;
    doubleValue: (value: number) => T;
    stringListValue: (value: string[]) => T;
    intListValue: (value: number[]) => T;
    longListValue: (value: number[]) => T;
    floatListValue: (value: number[]) => T;
    doubleListValue: (value: number[]) => T;
    boolListValue: (value: boolean[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>One entity in the context that AgenticRetrieveStream returns: a graph node, a graph edge, or a document.</p>
 * @public
 */
export interface RetrievedContext {
  /**
   * <p>Identifier of the node. Set when this result is a node (one of nodeId, edgeId, or documentId).</p>
   * @public
   */
  nodeId?: string | undefined;

  /**
   * <p>Identifier of the edge. Set when this result is an edge (one of nodeId, edgeId, or documentId).</p>
   * @public
   */
  edgeId?: EdgeIdentifier | undefined;

  /**
   * <p>Identifier of the document. Set when this result is a document (one of nodeId, edgeId, or documentId).</p>
   * @public
   */
  documentId?: string | undefined;

  /**
   * <p>Specifies whether this result is a node, an edge, or a document. Valid values:</p> <ul> <li> <p> <code>NODE</code> - The result is a node.</p> </li> <li> <p> <code>EDGE</code> - The result is an edge.</p> </li> <li> <p> <code>DOCUMENT</code> - The result is a document.</p> </li> </ul>
   * @public
   */
  entityType: RetrievedContextEntityType | undefined;

  /**
   * <p>Human-readable description or summary of the entity.</p>
   * @public
   */
  summary?: string | undefined;

  /**
   * <p>The retrieved content of the entity.</p>
   * @public
   */
  content?: RetrievedContextContent | undefined;

  /**
   * <p>Arbitrary key-value properties stored on the entity.</p>
   * @public
   */
  properties?: Record<string, AnyValue> | undefined;
}

/**
 * The result of a retrieval. `retrievedContext` is always present. A response that only asks for
 * authorization carries `authorizationRequired` beside an empty `retrievedContext`.
 * @public
 */
export interface AgenticRetrieveResponse {
  /**
   * The ranked, structured context that the agent assembled across all iterations, without duplicates.
   * Always present. Each entry is a graph node, a graph edge, or a document.
   * @public
   */
  retrievedContext: RetrievedContext[] | undefined;

  /**
   * The synthesized natural-language answer, when one was generated.
   * @public
   */
  answer?: string | undefined;

  /**
   * Maps spans of answer to the supporting entities, when an answer was generated.
   * @public
   */
  citations?: Citation[] | undefined;

  /**
   * Present when you must authorize access to a third-party resource. If `retrievedContext` is empty, no
   * result was retrieved. Otherwise, the result leaves out one or more resources that you have not
   * authorized. Show `authorizationUrl` to the user and retry after they consent.
   * @public
   */
  authorizationRequired?: AuthorizationRequired | undefined;
}

/**
 * <p>A source a retrieval targets.</p>
 * @public
 */
export interface AgenticRetrieveSourceRetriever {
  /**
   * <p>The source's identifier: an agent context ARN, a knowledge base ID, or a data source ARN.</p>
   * @public
   */
  identifier: string | undefined;
}

/**
 * <p>A retrieval the agent decided to run.</p>
 * @public
 */
export interface AgenticRetrieveAction {
  /**
   * <p>The query the agent composed.</p>
   * @public
   */
  inputQuery?: string | undefined;

  /**
   * <p>The sources that the retrieval targets: an agent context, a knowledge base, or a data source.</p>
   * @public
   */
  sourceRetrievers?: AgenticRetrieveSourceRetriever[] | undefined;
}

/**
 * <p>A problem that failed the step.</p>
 * @public
 */
export interface AgenticRetrieveFailure {
  /**
   * <p>A description of the problem that caused the step to fail.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * <p>A chunk of the generated answer text.</p>
 * @public
 */
export interface AgenticRetrieveResponseEvent {
  /**
   * <p>The next chunk of the generated answer. Concatenate the <code>text</code> of every response event, in the order received, to get the complete answer, which the final <code>result</code> event also returns.</p>
   * @public
   */
  text: string | undefined;
}

/**
 * <p>The final event of a successful stream: the answer and the ranked retrieved context.</p>
 * @public
 */
export interface AgenticRetrieveResultEvent {
  /**
   * <p>The ranked, structured context that the agent assembled across all iterations, without duplicates. Always present. Each entry is a graph node, a graph edge, or a document.</p>
   * @public
   */
  retrievedContext: RetrievedContext[] | undefined;

  /**
   * <p>The synthesized natural-language answer, when one was generated.</p>
   * @public
   */
  answer?: string | undefined;

  /**
   * <p>Maps spans of answer to the supporting entities, when an answer was generated.</p>
   * @public
   */
  citations?: Citation[] | undefined;
}

/**
 * <p>Settings for how the answer is retrieved.</p>
 * @public
 */
export interface StreamRetrievalConfiguration {
  /**
   * <p>The maximum number of agent turns, from 2 to 50. One turn is roughly one round of tool calls and their results. If you omit it, AWS Context uses 30. The minimum is 2, because the agent needs at least one planning turn and one acting turn.</p>
   * @public
   */
  maxIterations?: number | undefined;
}

/**
 * <p>A question to answer against an agent context, and optional settings for how the answer is retrieved.</p>
 * @public
 */
export interface AgenticRetrieveStreamRequest {
  /**
   * <p>The agent context to retrieve from, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The conversation, as an ordered list of turns. A single-question caller sends one user message. The list carries multi-turn history so a follow-up resolves against earlier turns.</p>
   * @public
   */
  messages: Message[] | undefined;

  /**
   * <p>Optional. A key that you supply to group related calls, for example the turns of one conversation, for trace storage and analysis. Grouping is per account, across agent contexts, so use a value that is unique to each conversation.</p>
   * @public
   */
  sessionId?: string | undefined;

  /**
   * <p>Optional controls for post-call analysis of the retrieval: whether its trace is stored for analysis. Trace events are streamed either way.</p>
   * @public
   */
  analysisConfiguration?: AnalysisConfiguration | undefined;

  /**
   * <p>Optional bounds and configuration for the agent loop.</p>
   * @public
   */
  retrievalConfiguration?: StreamRetrievalConfiguration | undefined;
}

/**
 * <p>A problem that did not stop the step.</p>
 * @public
 */
export interface AgenticRetrieveWarning {
  /**
   * <p>A description of the problem. The step continued despite it.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * <p>The details of a trace event: the step it reports on, the status of the step, and the retrievals, warnings, and failures that the step produced.</p>
 * @public
 */
export interface AgenticRetrieveTraceEventAttributes {
  /**
   * <p>The step of the agent loop that this event reports on. Valid values:</p> <ul> <li> <p> <code>Planning</code> - The agent is planning which retrievals to run.</p> </li> <li> <p> <code>Retrieval</code> - The agent is running a retrieval.</p> </li> </ul>
   * @public
   */
  step: AgenticRetrieveStep | undefined;

  /**
   * <p>The status of the step. Valid values:</p> <ul> <li> <p> <code>IN_PROGRESS</code> - The step started.</p> </li> <li> <p> <code>SUCCEEDED</code> - The step finished successfully.</p> </li> <li> <p> <code>FAILED</code> - The step failed. <code>failures</code> describes why.</p> </li> </ul>
   * @public
   */
  status: AgenticRetrieveStepStatus | undefined;

  /**
   * <p>Human-readable description of the step's state.</p>
   * @public
   */
  message: string | undefined;

  /**
   * <p>The retrievals the agent planned. Present on Planning events only.</p>
   * @public
   */
  actions?: AgenticRetrieveAction[] | undefined;

  /**
   * <p>Problems that did not stop the step.</p>
   * @public
   */
  warnings?: AgenticRetrieveWarning[] | undefined;

  /**
   * <p>Problems that failed the step.</p>
   * @public
   */
  failures?: AgenticRetrieveFailure[] | undefined;
}

/**
 * <p>A progress event in an AgenticRetrieveStream response. It reports that a planning or retrieval step of the retrieval started, succeeded, or failed.</p>
 * @public
 */
export interface AgenticRetrieveTraceEvent {
  /**
   * <p>Unique identifier for the event.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>When the event occurred.</p>
   * @public
   */
  occurredAt: Date | undefined;

  /**
   * <p>The step that the event reports on, the status of the step, and what happened in it.</p>
   * @public
   */
  attributes: AgenticRetrieveTraceEventAttributes | undefined;
}

/**
 * <p>Events produced during a streaming retrieval.</p>
 * @public
 */
export type AgenticRetrieveStreamOutput =
  | AgenticRetrieveStreamOutput.AccessDeniedExceptionMember
  | AgenticRetrieveStreamOutput.InternalServerExceptionMember
  | AgenticRetrieveStreamOutput.ResourceNotFoundExceptionMember
  | AgenticRetrieveStreamOutput.ResponseEventMember
  | AgenticRetrieveStreamOutput.ResultMember
  | AgenticRetrieveStreamOutput.TraceEventMember
  | AgenticRetrieveStreamOutput.$UnknownMember;

/**
 * @public
 */
export namespace AgenticRetrieveStreamOutput {
  /**
   * <p>A progress event: a planning or retrieval step started, succeeded, or failed.</p>
   * @public
   */
  export interface TraceEventMember {
    traceEvent: AgenticRetrieveTraceEvent;
    responseEvent?: never;
    result?: never;
    accessDeniedException?: never;
    resourceNotFoundException?: never;
    internalServerException?: never;
    $unknown?: never;
  }

  /**
   * <p>A chunk of the generated answer. Concatenate the chunks, in the order received, to get the complete answer.</p>
   * @public
   */
  export interface ResponseEventMember {
    traceEvent?: never;
    responseEvent: AgenticRetrieveResponseEvent;
    result?: never;
    accessDeniedException?: never;
    resourceNotFoundException?: never;
    internalServerException?: never;
    $unknown?: never;
  }

  /**
   * <p>The final event of a successful stream: the complete answer and the context retrieved for it.</p>
   * @public
   */
  export interface ResultMember {
    traceEvent?: never;
    responseEvent?: never;
    result: AgenticRetrieveResultEvent;
    accessDeniedException?: never;
    resourceNotFoundException?: never;
    internalServerException?: never;
    $unknown?: never;
  }

  /**
   * <p>You don't have sufficient access to perform this operation. The stream ends after this event.</p>
   * @public
   */
  export interface AccessDeniedExceptionMember {
    traceEvent?: never;
    responseEvent?: never;
    result?: never;
    accessDeniedException: AccessDeniedException;
    resourceNotFoundException?: never;
    internalServerException?: never;
    $unknown?: never;
  }

  /**
   * <p>A resource that the retrieval needs was not found. The stream ends after this event.</p>
   * @public
   */
  export interface ResourceNotFoundExceptionMember {
    traceEvent?: never;
    responseEvent?: never;
    result?: never;
    accessDeniedException?: never;
    resourceNotFoundException: ResourceNotFoundException;
    internalServerException?: never;
    $unknown?: never;
  }

  /**
   * <p>The retrieval failed because of an internal error. The stream ends after this event.</p>
   * @public
   */
  export interface InternalServerExceptionMember {
    traceEvent?: never;
    responseEvent?: never;
    result?: never;
    accessDeniedException?: never;
    resourceNotFoundException?: never;
    internalServerException: InternalServerException;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    traceEvent?: never;
    responseEvent?: never;
    result?: never;
    accessDeniedException?: never;
    resourceNotFoundException?: never;
    internalServerException?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    traceEvent: (value: AgenticRetrieveTraceEvent) => T;
    responseEvent: (value: AgenticRetrieveResponseEvent) => T;
    result: (value: AgenticRetrieveResultEvent) => T;
    accessDeniedException: (value: AccessDeniedException) => T;
    resourceNotFoundException: (value: ResourceNotFoundException) => T;
    internalServerException: (value: InternalServerException) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface AgenticRetrieveStreamResponse {
  /**
   * <p>The events of the retrieval, in order: progress events while the agent context is searched, chunks of the answer as it is written, and a final result with the answer and the retrieved context. An error event ends the stream.</p>
   * @public
   */
  stream: AsyncIterable<AgenticRetrieveStreamOutput> | undefined;
}

/**
 * @public
 */
export interface AssociateCurationPolicyRequest {
  /**
   * <p>The agent context, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The ID of the curation policy to associate with the agent context. If the policy doesn't exist in your account, the request fails with <code>ResourceNotFoundException</code>. If it was deleted, the request fails with <code>ConflictException</code>.</p>
   * @public
   */
  curationPolicyId: string | undefined;
}

/**
 * <p>The association between an agent context and a curation policy. The agent context enforces the policy's latest published version.</p>
 * @public
 */
export interface AssociateCurationPolicyResponse {
  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The ID of the curation policy that is associated with the agent context.</p>
   * @public
   */
  curationPolicyId: string | undefined;
}

/**
 * @public
 */
export interface CancelOntologyInductionRequest {
  /**
   * <p>The ID or Amazon Resource Name (ARN) of the ontology induction to cancel.</p>
   * @public
   */
  ontologyInductionId: string | undefined;
}

/**
 * @public
 */
export interface CancelOntologyInductionResponse {
  /**
   * <p>The ID of the induction, assigned by AWS Context.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ontology induction.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the induction after the cancel request. Always CANCELLED.</p>
   * @public
   */
  status: OntologyInductionStatus | undefined;
}

/**
 * @public
 */
export interface CancelTaskRequest {
  /**
   * <p>The agent context, as an ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The ID of the task to cancel.</p>
   * @public
   */
  taskId: string | undefined;
}

/**
 * <p>The name, size, and content type of a document that a task was started with. The document's content isn't returned.</p>
 * @public
 */
export interface TaskDocument {
  /**
   * <p>The name of the document, as given in the StartTask request.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The size of the document's content, in bytes.</p>
   * @public
   */
  sizeBytes: number | undefined;

  /**
   * <p>The content type of the document, as declared in the StartTask request.</p>
   * @public
   */
  contentType: DocumentContentType | undefined;
}

/**
 * <p>The input of an <code>IMPORT_DATA_DICTIONARY</code> task: the name, size, and content type of each document that the task was started with. The content of the documents isn't returned.</p>
 * @public
 */
export interface ImportDataDictionaryTaskSummary {
  /**
   * <p>The names and sizes of the documents, in request order.</p>
   * @public
   */
  documents: TaskDocument[] | undefined;
}

/**
 * <p>An ontology that an <code>IMPORT_ONTOLOGY</code> task was started with, and the version that was requested.</p>
 * @public
 */
export interface OntologyReferenceSummary {
  /**
   * <p>The Amazon Resource Name (ARN) of the ontology to import.</p>
   * @public
   */
  ontologyArn: string | undefined;

  /**
   * <p>The ontology version, as requested. Absent if the request omitted it, in which case the task imported the default version at the time the import ran.</p>
   * @public
   */
  ontologyVersion?: string | undefined;
}

/**
 * <p>The input of an <code>IMPORT_ONTOLOGY</code> task: the ontologies that the task was started with.</p>
 * @public
 */
export interface ImportOntologyTaskSummary {
  /**
   * <p>The ontologies that the task imports, in import order.</p>
   * @public
   */
  ontologies: OntologyReferenceSummary[] | undefined;
}

/**
 * <p>The input of an <code>IMPORT_VERIFIED_QUERIES</code> task: the name, size, and content type of each document that the task was started with. The content of the documents isn't returned.</p>
 * @public
 */
export interface ImportVerifiedQueriesTaskSummary {
  /**
   * <p>Names and sizes, in request order.</p>
   * @public
   */
  documents: TaskDocument[] | undefined;
}

/**
 * <p>The task's input as StartTask received it, except that document content is never returned.</p>
 * @public
 */
export type TaskInputConfigurationSummary =
  | TaskInputConfigurationSummary.ImportDataDictionaryMember
  | TaskInputConfigurationSummary.ImportOntologyMember
  | TaskInputConfigurationSummary.ImportVerifiedQueriesMember
  | TaskInputConfigurationSummary.$UnknownMember;

/**
 * @public
 */
export namespace TaskInputConfigurationSummary {
  /**
   * <p>The data dictionary documents that an <code>IMPORT_DATA_DICTIONARY</code> task was started with.</p>
   * @public
   */
  export interface ImportDataDictionaryMember {
    importDataDictionary: ImportDataDictionaryTaskSummary;
    importVerifiedQueries?: never;
    importOntology?: never;
    $unknown?: never;
  }

  /**
   * <p>The verified query documents that an <code>IMPORT_VERIFIED_QUERIES</code> task was started with.</p>
   * @public
   */
  export interface ImportVerifiedQueriesMember {
    importDataDictionary?: never;
    importVerifiedQueries: ImportVerifiedQueriesTaskSummary;
    importOntology?: never;
    $unknown?: never;
  }

  /**
   * <p>The ontologies that an <code>IMPORT_ONTOLOGY</code> task was started with.</p>
   * @public
   */
  export interface ImportOntologyMember {
    importDataDictionary?: never;
    importVerifiedQueries?: never;
    importOntology: ImportOntologyTaskSummary;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    importDataDictionary?: never;
    importVerifiedQueries?: never;
    importOntology?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    importDataDictionary: (value: ImportDataDictionaryTaskSummary) => T;
    importVerifiedQueries: (value: ImportVerifiedQueriesTaskSummary) => T;
    importOntology: (value: ImportOntologyTaskSummary) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A reference to a change set that the task created. Read it with GetChangeSet.</p>
 * @public
 */
export interface ChangeSetReference {
  /**
   * <p>The ID of a change set that the task created. Pass it to GetChangeSet to read the change set.</p>
   * @public
   */
  changeSetId: string | undefined;
}

/**
 * <p>One thing a task created: exactly one member.</p>
 * @public
 */
export type TaskOutput =
  | TaskOutput.ChangeSetMember
  | TaskOutput.$UnknownMember;

/**
 * @public
 */
export namespace TaskOutput {
  /**
   * <p>A change set that the task created. Pass its <code>changeSetId</code> to GetChangeSet to read it.</p>
   * @public
   */
  export interface ChangeSetMember {
    changeSet: ChangeSetReference;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    changeSet?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    changeSet: (value: ChangeSetReference) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>Counts for the task. The counts are final once the task reaches a terminal status.</p>
 * @public
 */
export interface TaskStatistics {
  /**
   * <p>The number of input documents that the task has analyzed.</p>
   * @public
   */
  numberOfDocumentsAnalyzed?: number | undefined;

  /**
   * <p>The number of change sets that the task has created.</p>
   * @public
   */
  numberOfChangeSetsCreated?: number | undefined;

  /**
   * <p>The number of change sets that the agent context's curation policies published without review.</p>
   * @public
   */
  numberOfChangeSetsAutoApproved?: number | undefined;
}

/**
 * @public
 */
export interface CancelTaskResponse {
  /**
   * <p>The ID of the task. Pass it as <code>taskId</code> to GetTask or CancelTask.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the task.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The type of the task. It is set by the <code>inputConfiguration</code> member that the task was started with: <code>IMPORT_DATA_DICTIONARY</code>, <code>IMPORT_VERIFIED_QUERIES</code>, or <code>IMPORT_ONTOLOGY</code>.</p>
   * @public
   */
  type: TaskType | undefined;

  /**
   * <p>The status of the task. A task moves from <code>PENDING</code> to <code>IN_PROGRESS</code> and ends <code>COMPLETED</code>, <code>FAILED</code>, or <code>CANCELLED</code>. After CancelTask, it is <code>CANCELLING</code> until it stops.</p>
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * <p>The description of the task, as given to StartTask.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The date and time when the task was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the task was last updated, such as when its status changed. Equal to <code>createdAt</code> until the task first changes.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The code for why the task failed. Present only when <code>status</code> is <code>FAILED</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>GRAPH_NOT_ACTIVE</code> - The agent context was deleted, or was not yet available, while the task ran.</p> </li> <li> <p> <code>ONTOLOGY_INVALID</code> - An ontology is missing, has no loadable source, or its source is unsafe or too large.</p> </li> <li> <p> <code>ONTOLOGY_IMPORT_UNAVAILABLE</code> - An ontology couldn't be imported because of a temporary problem. Start a new task.</p> </li> <li> <p> <code>ONTOLOGY_ALREADY_IMPORTED</code> - This ontology version is already imported into the agent context.</p> </li> </ul>
   * @public
   */
  statusReasonCode?: TaskStatusReasonCode | undefined;

  /**
   * <p>The reason the task failed. Present only when status is FAILED.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>Counts of the documents that the task analyzed and the change sets that it created. The counts are final once the task is <code>COMPLETED</code>, <code>FAILED</code>, or <code>CANCELLED</code>.</p>
   * @public
   */
  statistics?: TaskStatistics | undefined;

  /**
   * <p>A summary of the input that the task was started with. Each document is returned as its name, size, and content type, not its content, and each ontology is returned as its ARN and, if set, its version.</p>
   * @public
   */
  inputConfiguration: TaskInputConfigurationSummary | undefined;

  /**
   * <p>What the task created, in creation order. Set when it finishes.</p>
   * @public
   */
  outputs?: TaskOutput[] | undefined;
}

/**
 * <p>The node or edge a change set operation acts on: exactly one of <code>nodeId</code> or <code>edgeId</code>.</p>
 * @public
 */
export type Entity =
  | Entity.EdgeIdMember
  | Entity.NodeIdMember
  | Entity.$UnknownMember;

/**
 * @public
 */
export namespace Entity {
  /**
   * <p>The ID of the node. For an ontology schema node, use its <code>iri:</code> reference, which every write accepts.</p>
   * @public
   */
  export interface NodeIdMember {
    nodeId: string;
    edgeId?: never;
    $unknown?: never;
  }

  /**
   * <p>The edge, identified by the IDs of its start and end nodes. The edge type is in <code>properties.edgeType</code>.</p>
   * @public
   */
  export interface EdgeIdMember {
    nodeId?: never;
    edgeId: EdgeIdentifier;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    nodeId?: never;
    edgeId?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    nodeId: (value: string) => T;
    edgeId: (value: EdgeIdentifier) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The operation <code>delete</code> of a <code>ChangeSetOperation</code>.</p>
 * @public
 */
export interface DeleteOperation {
  /**
   * <p>The node or edge to remove.</p>
   * @public
   */
  entity: Entity | undefined;

  /**
   * <p>An edge delete requires <code>edgeType</code>, which with the two node IDs names the edge. A node delete ignores <code>properties</code> on input, so a listed delete can be sent back. A property value over the <code>Metadata</code> input limit (a long list property of the deleted node) is refused before it is ignored. <code>ListChangeSetOperations</code> returns the properties the entity had when the change was made: a node's <code>nodeType</code> and <code>nodeName</code>, an edge's <code>edgeType</code>.</p>
   * @public
   */
  properties?: Record<string, AnyValue> | undefined;
}

/**
 * <p>The <code>put</code> operation of a <code>ChangeSetOperation</code>, which writes a node or an edge. A put of a node replaces the stored node: properties that you don't include are removed. To change only some properties, use <code>UpdateOperation</code>. On <code>CreateChangeSet</code>, the reserved <code>properties</code> keys work as follows:</p> <ul> <li> <p>An edge names its endpoints in <code>entity.edgeId</code> and its type in <code>properties.edgeType</code>, which is required and isn't stored as a property. The type is up to 128 characters in one or more segments separated by <code>::</code>. Each segment starts with an uppercase letter and contains only uppercase letters, digits, and underscores, for example <code>HAS_COLUMN</code>. AWS Context refuses <code>nodeType</code> and <code>nodeName</code> on an edge.</p> </li> <li> <p>An edge carries at most 49 customer properties, because <code>edgeType</code> counts toward the limit of 50 <code>properties</code> entries.</p> </li> <li> <p> <code>edgeType</code> can't be <code>MAPPED_TO</code>, which is reserved for the ontology links that AWS Context writes. <code>CreateChangeSet</code> refuses it with <code>ValidationException</code>.</p> </li> <li> <p>A node needs no <code>entity</code>, and AWS Context refuses <code>edgeType</code> on a node. AWS Context builds a node's ID from its <code>nodeType</code> and identity properties, using the ID rules of the node type's ontology, and ignores any <code>entity.nodeId</code> that you send. An edge names its endpoints by these built IDs.</p> </li> <li> <p>An <code>authorization</code> member in the item is unknown and ignored, so no access control is applied from it.</p> </li> </ul>
 * @public
 */
export interface PutOperation {
  /**
   * <p>Names the edge to write in <code>entity.edgeId</code>. Required for an edge. Omit it to write a node: a node's ID comes from its properties, so AWS Context ignores <code>entity.nodeId</code>. <code>ListChangeSetOperations</code> returns a node put's <code>entity.nodeId</code> as a placeholder of the form <code>~operations/&lt;index&gt;</code>, which isn't the node's ID in the agent context.</p>
   * @public
   */
  entity?: Entity | undefined;

  /**
   * <p>Up to 50 properties. <code>\{\}</code> when there are none. A node requires <code>nodeType</code>. An edge requires <code>edgeType</code>. <code>ListChangeSetOperations</code> returns the operation's properties as stored, plus <code>edgeType</code> on an edge and the recorded <code>nodeType</code> / <code>nodeName</code> on a node (a written <code>nodeType</code>, or a name under <code>nodeName</code>, <code>name</code>, <code>title</code> or <code>displayName</code>, wins), in key order after those. AWS Context doesn't list stored keys that aren't customer content (<code>aws:*</code>, <code>~*</code>, and an edge's identity keys), or a property cut by the 50-entry cap. <code>UpdateChangeSet</code> cannot remove such an item.</p>
   * @public
   */
  properties: Record<string, AnyValue> | undefined;
}

/**
 * <p>The operation <code>update</code> of a <code>ChangeSetOperation</code>. Its <code>properties</code> keys mean what they mean on <code>PutOperation</code>. An update of a node merges into the stored node: only the properties that you include change, and the others are kept.</p>
 * @public
 */
export interface UpdateOperation {
  /**
   * <p>The node or edge to change. A node's ID is built from its <code>nodeType</code> and identity properties, so <code>entity.nodeId</code> is a placeholder that must differ for each node in one write.</p>
   * @public
   */
  entity: Entity | undefined;

  /**
   * <p>The properties to set, up to 50. <code>\{\}</code> when there are none. <code>ListChangeSetOperations</code> lists them as it lists those of <code>PutOperation</code>.</p>
   * @public
   */
  properties: Record<string, AnyValue> | undefined;
}

/**
 * <p>One operation of a change set. Exactly one member is set. <code>CreateChangeSet</code> takes it as the operation to write, <code>ListChangeSetOperations</code> returns it, and <code>UpdateChangeSet</code> takes it to name an operation to remove. Operation values are customer content. A member set beside an unknown one is used and the unknown one is ignored, as an <code>authorization</code> member is ignored. An item with no member set, or two, is refused with <code>ValidationException</code>. A client built from an older model receives a member it does not know as an unknown member.</p>
 * @public
 */
export type ChangeSetOperation =
  | ChangeSetOperation.DeleteMember
  | ChangeSetOperation.PutMember
  | ChangeSetOperation.UpdateMember
  | ChangeSetOperation.$UnknownMember;

/**
 * @public
 */
export namespace ChangeSetOperation {
  /**
   * <p>Writes a node or edge in full. Creates it if it does not exist.</p>
   * @public
   */
  export interface PutMember {
    put: PutOperation;
    update?: never;
    delete?: never;
    $unknown?: never;
  }

  /**
   * <p>Changes the properties of a node or edge. Like <code>put</code>, it creates a node that doesn't exist, and every reader of the agent context can read the node unless the request specifies <code>accessControlConfig</code>.</p>
   * @public
   */
  export interface UpdateMember {
    put?: never;
    update: UpdateOperation;
    delete?: never;
    $unknown?: never;
  }

  /**
   * <p>Removes a node or edge. A deleted node takes its unowned edges.</p>
   * @public
   */
  export interface DeleteMember {
    put?: never;
    update?: never;
    delete: DeleteOperation;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    put?: never;
    update?: never;
    delete?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    put: (value: PutOperation) => T;
    update: (value: UpdateOperation) => T;
    delete: (value: DeleteOperation) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A summary of a change set's latest version, as returned by ListChangeSets.</p>
 * @public
 */
export interface ChangeSetSummary {
  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The status of the change set. Valid values:</p> <ul> <li> <p> <code>DRAFT</code> - AWS Context is evaluating the change set against the agent context's curation policies.</p> </li> <li> <p> <code>PENDING</code> - Held for review as a curation proposal. While the change set is <code>PENDING</code>, you can remove operations from it with <code>UpdateChangeSet</code>.</p> </li> <li> <p> <code>AUTHORIZED</code> - The change set is approved, and AWS Context is applying it.</p> </li> <li> <p> <code>SUPPRESSED</code> - AWS Context won't apply the change set, because a curation policy denied it or its curation proposal was closed without approval.</p> </li> <li> <p> <code>PUBLISHED</code> - AWS Context applied the change set to the agent context.</p> </li> <li> <p> <code>FAILED</code> - AWS Context couldn't apply the change set.</p> </li> </ul> <p> <code>SUPPRESSED</code> and <code>PUBLISHED</code> are final. A <code>FAILED</code> change set can still change to <code>PUBLISHED</code> or <code>PENDING</code> if AWS Context retries applying it. New values can be added, so handle a status that you don't recognize.</p>
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * <p>The date and time when the change set was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the change set was last updated, such as when its status changed or its operations were edited.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>See <code>AccessControl</code>. The service returns it on every item.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>The activity that generated the change set. A change set that an <code>IMPORT_ONTOLOGY</code> task writes carries <code>IMPORT_ONTOLOGY_TASK</code>, and one that a <code>CreateChangeSet</code> call makes carries <code>DIRECT_MODIFICATION</code>. A sync of a connected data source's own metadata, such as an AWS Glue Data Catalog sync, carries <code>DATA_SOURCE_INGESTION</code>. To list the change sets that carry a value, filter <code>ListChangeSets</code> on it.</p> <p>This member can be absent, so handle a change set that has no activity. For example, it's absent on a change set that records a connection's removal, on a change set that AWS Context wrote when it loaded an ontology's schema, and on a change set whose activity this API version doesn't recognize.</p>
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * <p>Why AWS Context created or closed the change set, for example because a connection was removed from the agent context. AWS Context keeps it across later status changes, including a curator's decision. Absent when AWS Context gave no reason.</p>
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * <p>The change set's opaque instance ID. Requests take it as <code>changeSetId</code>.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>Details of why a connection is <code>FAILED</code>. Use <code>code</code> to decide how to respond. <code>message</code> is a human-readable description that you shouldn't parse. Both members are always present together.</p>
 * @public
 */
export interface ConnectionFailure {
  /**
   * <p>A code that identifies why the connection failed. Codes include the following:</p> <ul> <li> <p> <code>GLUE_CONNECTION_UNAVAILABLE</code> - The AWS Glue connection failed AWS Glue validation or no longer exists, or AWS Context couldn't provision catalog synchronization. Check the AWS Glue connection in the AWS Glue console, and then create the connection again.</p> </li> </ul> <p>New codes can be added, so handle a code that you don't recognize. Use <code>code</code>, not <code>message</code>, to decide how to respond.</p>
   * @public
   */
  code: ConnectionFailureCode | undefined;

  /**
   * <p>The failure message. For an AWS Glue connection that failed validation, this is the StatusReason from AWS Glue. Otherwise, it is a message from AWS Context.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * <p>A filter that selects documents in a connection mapping. All members are optional, and a document must match every condition in the filter. When a mapping has more than one filter, a document that matches any of them is selected. <code>updatedAfter</code>, <code>includeTags</code>, and <code>excludeTags</code> apply to all connection types. <code>createdAfter</code> applies only to <code>BEDROCK_KNOWLEDGE_BASE</code> connections; for other connection types it doesn't exclude any document. <code>fileType</code> and <code>maxDocumentSizeBytes</code> apply only to <code>BEDROCK_KNOWLEDGE_BASE</code> connections, and specifying either for another connection type fails with <code>ValidationException</code>. You can't specify both <code>includeTags</code> and <code>excludeTags</code> in one filter.</p>
 * @public
 */
export interface Filter {
  /**
   * <p>The file type to match, for example PDF or DOCX. Applies only to BEDROCK_KNOWLEDGE_BASE connections.</p>
   * @public
   */
  fileType?: string | undefined;

  /**
   * <p>The tags to exclude: 1–25 strings, each 1–256 characters. Applies to all connection types. You can't specify both <code>excludeTags</code> and <code>includeTags</code> in one filter.</p>
   * @public
   */
  excludeTags?: string[] | undefined;

  /**
   * <p>The tags to include: 1–25 strings, each 1–256 characters. Applies to all connection types. You can't specify both <code>includeTags</code> and <code>excludeTags</code> in one filter.</p>
   * @public
   */
  includeTags?: string[] | undefined;

  /**
   * <p>Documents updated after this time match. Applies to all connection types.</p>
   * @public
   */
  updatedAfter?: Date | undefined;

  /**
   * <p>Documents created after this time match. Applies only to <code>BEDROCK_KNOWLEDGE_BASE</code> connections. For other connection types, it doesn't exclude any document.</p>
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * <p>The maximum document size, in bytes. Applies only to BEDROCK_KNOWLEDGE_BASE connections. Documents larger than this are filtered out. If you omit it, there is no size limit. Range: 1 to 52,428,800 bytes (50 MiB).</p>
   * @public
   */
  maxDocumentSizeBytes?: number | undefined;
}

/**
 * <p>The filters for a connection mapping. An asset matches if it matches any filter in the list.</p>
 * @public
 */
export interface DataFilter {
  /**
   * <p>The filters. An asset matches if it matches at least one filter in the list. If the list is absent or empty, every asset matches.</p>
   * @public
   */
  filters?: Filter[] | undefined;
}

/**
 * <p>A single ontology mapping entry within a ConnectionMapping. Contains the ontology identifier.</p>
 * @public
 */
export interface OntologyMapping {
  /**
   * <p>The ontology that this mapping targets, by its ID or ARN.</p>
   * @public
   */
  ontologyId: string | undefined;
}

/**
 * <p>One segment of a resource hierarchy path: the hierarchy <code>level</code>, such as <code>database</code> or <code>table</code>, and the <code>id</code> of the resource at that level. Both are required.</p> <p>In a <code>GLUE_DATA_CATALOG</code> connection's scope, the level <code>glueService</code> names a service instead of a resource. Its <code>id</code> is one of the following:</p> <ul> <li> <p> <code>GLUE</code> - AWS Glue databases and tables.</p> </li> <li> <p> <code>SAGEMAKER_AI</code> - Amazon SageMaker AI resources.</p> </li> <li> <p> <code>REDSHIFT</code> - Amazon Redshift resources.</p> </li> <li> <p> <code>RDS</code> - Amazon RDS resources.</p> </li> <li> <p> <code>MSK</code> - Amazon Managed Streaming for Apache Kafka (Amazon MSK) resources.</p> </li> <li> <p> <code>KINESIS</code> - Amazon Kinesis Data Streams resources.</p> </li> <li> <p> <code>FIREHOSE</code> - Amazon Data Firehose resources.</p> </li> <li> <p> <code>DYNAMODB</code> - Amazon DynamoDB resources.</p> </li> <li> <p> <code>KEYSPACES</code> - Amazon Keyspaces (for Apache Cassandra) resources.</p> </li> <li> <p> <code>ELASTICACHE</code> - Amazon ElastiCache resources.</p> </li> <li> <p> <code>OPENSEARCH</code> - Amazon OpenSearch Service resources.</p> </li> <li> <p> <code>NEPTUNE</code> - Amazon Neptune resources.</p> </li> <li> <p> <code>TIMESTREAM</code> - Amazon Timestream resources.</p> </li> <li> <p> <code>ATHENA</code> - Amazon Athena resources.</p> </li> <li> <p> <code>GLUE_SCHEMA_REGISTRY</code> - AWS Glue Schema Registry resources.</p> </li> <li> <p> <code>S3</code> - Amazon S3 resources.</p> </li> <li> <p> <code>S3_VECTORS</code> - Amazon S3 Vectors resources.</p> </li> </ul> <p>Every later segment of the selector must name a level of that service. Any other value, a second <code>glueService</code> segment, or a <code>glueService</code> segment in any other position returns <code>ValidationException</code>. A resource path never contains <code>glueService</code>.</p>
 * @public
 */
export interface PathSegment {
  /**
   * <p>The hierarchy level name for this segment (for example, "database", "table"). Non-blank, no whitespace.</p>
   * @public
   */
  level: string | undefined;

  /**
   * <p>The ID of the resource at this level. Non-blank. Can contain spaces, backticks, and <code>%</code> (it is a resource name), but no control characters. AWS Context matches it exactly.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>A connection mapping entry on CreateAgentContext and UpdateAgentContext. Each entry binds a connection to one or more ontologies within the agent context, optionally scoped by a data filter, extraction depth, and path segments.</p>
 * @public
 */
export interface ConnectionMapping {
  /**
   * <p>The connection, by its ID (which starts with <code>conn-</code>) or its full ARN. Required. AWS Context resolves an ID to an ARN in your account and the current Region.</p>
   * @public
   */
  connectionId: string | undefined;

  /**
   * <p>The ontology mappings for this connection mapping. Each entry identifies an ontology that this mapping targets. <code>BEDROCK_KNOWLEDGE_BASE</code> rejects the AWS managed Data ontology. <code>GLUE_DATA_CATALOG</code> rejects the AWS managed Enterprise and Business Process ontologies. AWS Context accepts a new or changed mapping to a customer-owned ontology only on <code>BEDROCK_KNOWLEDGE_BASE</code>. An incompatible mapping, or an ontology that isn't <code>PUBLISHED</code>, fails with <code>ValidationException</code>.</p>
   * @public
   */
  ontologyMappings: OntologyMapping[] | undefined;

  /**
   * <p>Optional. The data filter for this connection mapping. A document matches if it matches any filter in the list. Within a filter, all conditions must match. If you omit it, every document matches.</p>
   * @public
   */
  dataFilter?: DataFilter | undefined;

  /**
   * <p>Optional extraction depth override for BEDROCK_KNOWLEDGE_BASE connections.</p>
   * @public
   */
  extractionDepth?: string | undefined;

  /**
   * <p>The path segments that scope ingestion within the data source, 0–100 segments. Optional. An empty list is the same as omitting the field and matches everything. The segments name levels from one branch of the connection type's level hierarchy. The container levels form a contiguous prefix of that branch that starts at its root, and a link can also name the table level. AWS Context rejects a link that mixes branches. The branches are the following:</p> <ul> <li> <p> <code>GLUE_DATA_CATALOG</code> - The native branch (<code>glueDatabase, glueTable</code>) and one branch for each federated AWS data source: <code>redshiftNamespace, redshiftDatabase, redshiftSchema, redshiftTable</code>, <code>rdsInstance, rdsDatabase, rdsSchema, rdsTable</code>, <code>s3TableBucket, s3Namespace, s3Table</code>, and <code>sagemakerModelGroup</code>.</p> </li> <li> <p> <code>SNOWFLAKE</code> - <code>snowflakeDatabase, snowflakeSchema, snowflakeTable</code>.</p> </li> <li> <p> <code>DATABRICKS</code> - <code>databricksCatalog, databricksSchema, databricksTable</code>.</p> </li> </ul> <p>The connection holds the source's identity, such as the account locator or metastore ID, so it isn't a segment. AWS Context matches IDs as opaque strings against the source's coordinate values.</p>
   * @public
   */
  pathSegments?: PathSegment[] | undefined;

  /**
   * <p>The connection's data source type. AWS Context sets it from the referenced connection's data source type when you create or update the mapping. Read-only.</p> <p>Valid values:</p> <ul> <li> <p> <code>GLUE_DATA_CATALOG</code> - An AWS Glue Data Catalog, or an AWS Glue connection that fronts a federated AWS data source.</p> </li> <li> <p> <code>BEDROCK_KNOWLEDGE_BASE</code> - An Amazon Bedrock knowledge base.</p> </li> <li> <p> <code>DATABRICKS</code> - A Databricks third-party catalog.</p> </li> <li> <p> <code>SNOWFLAKE</code> - A Snowflake third-party catalog.</p> </li> </ul>
   * @public
   */
  type?: ConnectionType | undefined;
}

/**
 * <p>Physical location of the data source, given by its <code>arn</code>.</p>
 * @public
 */
export interface DataSourceLocation {
  /**
   * <p>The ARN of the data source. Its account segment must be your account when you create the connection.</p>
   * @public
   */
  arn: string | undefined;
}

/**
 * <p>Typed reference to the external data source a connection binds to: its <code>type</code> and its <code>location</code>.</p>
 * @public
 */
export interface DataSourceReference {
  /**
   * <p>The kind of data source.</p> <p>Valid values:</p> <ul> <li> <p> <code>GLUE_DATA_CATALOG</code> - An AWS Glue Data Catalog, or an AWS Glue connection that fronts a federated AWS data source.</p> </li> <li> <p> <code>BEDROCK_KNOWLEDGE_BASE</code> - An Amazon Bedrock knowledge base.</p> </li> <li> <p> <code>DATABRICKS</code> - A Databricks third-party catalog.</p> </li> <li> <p> <code>SNOWFLAKE</code> - A Snowflake third-party catalog.</p> </li> </ul>
   * @public
   */
  type: ConnectionType | undefined;

  /**
   * <p>Where the data source lives. For this scope, an AWS ARN only.</p>
   * @public
   */
  location: DataSourceLocation | undefined;
}

/**
 * <p>A single selector: an ordered path of <code>\{level, id\}</code> segments identifying a node in the data source's resource hierarchy. On a GLUE_DATA_CATALOG connection the path can also name at most one <code>glueService</code> segment, which selects a service rather than a node (see <code>DataSourceScope</code>).</p>
 * @public
 */
export interface ResourceSelector {
  /**
   * <p>Ordered hierarchy path from the root to the selected resource. Must be non-empty.</p>
   * @public
   */
  path: PathSegment[] | undefined;
}

/**
 * <p>The part of the data source that a connection ingests, as a list of resource selectors. If you omit it or the list is empty, the connection ingests the whole data source.</p> <p>For a <code>GLUE_DATA_CATALOG</code> connection, a selector can name the service whose resources it selects with a <code>glueService</code> segment, placed directly after the <code>glueCatalog</code> segment, or first if the selector names no <code>glueCatalog</code>. For example, <code>[\{glueCatalog: C\}, \{glueService: SAGEMAKER_AI\}]</code> selects every SageMaker AI resource in catalog <code>C</code>, including resources created later, and <code>[\{glueCatalog: C\}, \{glueService: REDSHIFT\}, \{redshiftNamespace: N\}]</code> selects only namespace <code>N</code>. A selector without <code>glueService</code> keeps its usual meaning, and one scope can combine selectors for different services. For the segment values, see <code>PathSegment</code>.</p>
 * @public
 */
export interface DataSourceScope {
  /**
   * <p>The selectors describing which parts of the data source are in scope.</p>
   * @public
   */
  selectors?: ResourceSelector[] | undefined;
}

/**
 * <p>A summary of a connection, as returned by ListConnections. It includes <code>name</code>, so you can find connections by name without calling GetConnection for each one.</p>
 * @public
 */
export interface ConnectionSummary {
  /**
   * <p>The ID of the connection.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the connection.</p>
   * @public
   */
  arn?: string | undefined;

  /**
   * <p>The name of the connection.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The kind of external data source.</p> <p>Valid values:</p> <ul> <li> <p> <code>GLUE_DATA_CATALOG</code> - An AWS Glue Data Catalog, or an AWS Glue connection that fronts a federated AWS data source.</p> </li> <li> <p> <code>BEDROCK_KNOWLEDGE_BASE</code> - An Amazon Bedrock knowledge base.</p> </li> <li> <p> <code>DATABRICKS</code> - A Databricks third-party catalog.</p> </li> <li> <p> <code>SNOWFLAKE</code> - A Snowflake third-party catalog.</p> </li> </ul>
   * @public
   */
  type?: ConnectionType | undefined;

  /**
   * <p>The status of the connection.</p> <p>Valid values:</p> <ul> <li> <p> <code>CREATING</code> - Validation or provisioning is in progress.</p> </li> <li> <p> <code>ACTIVE</code> - The data source is reachable and, for a third-party connection, AWS Glue has provisioned catalog synchronization. This does not mean a crawl has started or completed.</p> </li> <li> <p> <code>UPDATING</code> - The connection is being updated.</p> </li> <li> <p> <code>DELETING</code> - The connection is being deleted.</p> </li> <li> <p> <code>FAILED</code> - Validation or provisioning failed terminally.</p> </li> </ul>
   * @public
   */
  status?: ConnectionStatus | undefined;

  /**
   * <p>The date and time when the connection was created.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>The date and time when the connection was last updated.</p>
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * <p>The connection's data source: its type and location ARN, in the same form as the <code>dataSource</code> that GetConnection returns.</p>
   * @public
   */
  dataSource?: DataSourceReference | undefined;

  /**
   * <p>The part of the data source that the connection ingests, in the same form as the <code>scope</code> that GetConnection returns. Absent or empty if the connection ingests the whole source.</p>
   * @public
   */
  scope?: DataSourceScope | undefined;
}

/**
 * <p>Specifies whether AWS Context resolves duplicate entities in an agent context after ingestion (offline entity resolution), which produces merge suggestions in the curation queue. Also controls grounding the resource's AWS Glue Data Catalog tables in its ontologies. Merged member-wise on Update.</p>
 * @public
 */
export interface EntityResolutionConfig {
  /**
   * <p>Specifies whether entity resolution and AWS Glue Data Catalog grounding run. A resource that has never set it reads ENABLED. DISABLED stops new runs. A run already started finishes its current step, and a grounding pass that spans several steps stops at the next one.</p>
   * @public
   */
  status?: EntityResolutionStatus | undefined;
}

/**
 * <p>An agent context's agentic trace analysis settings.</p>
 * @public
 */
export interface TraceAnalysisConfig {
  /**
   * <p>Specifies whether you allow AWS Context to use <code>traceAnalysisRole</code> to analyze this agent context's agent traces, and to capture its own agents' traces as <code>includeContextAgentTraces</code> specifies. Defaults to <code>ENABLED</code> when you set <code>traceAnalysisConfig</code> on CreateAgentContext. Setting it to <code>ENABLED</code> requires <code>traceAnalysisRole</code>. Setting it to <code>DISABLED</code> removes the role. An agent context that has never set it reads <code>ENABLED</code> when it has a <code>traceAnalysisRole</code>, and <code>DISABLED</code> otherwise.</p>
   * @public
   */
  status?: TraceAnalysisStatus | undefined;

  /**
   * <p>The IAM role that AWS Context assumes to access the agent context's connected source data when it analyzes agent traces. The role must be in the same account as the agent context. Its trust policy must allow the AWS Context service principal, with <code>aws:SourceArn</code> set to the agent context's ARN and <code>aws:SourceAccount</code> set to its account. You must have <code>iam:PassRole</code> permission on the role to pass it to AWS Context. Otherwise, the request fails with <code>AccessDeniedException</code>. Required to set <code>status</code> to <code>ENABLED</code>. You can't set it while <code>status</code> is <code>DISABLED</code>.</p>
   * @public
   */
  traceAnalysisRole?: string | undefined;

  /**
   * <p>Specifies whether trace analysis includes traces from the agents built into AWS Context, such as the retrieval agent. Uses <code>traceAnalysisRole</code> and takes effect only while <code>status</code> is <code>ENABLED</code>. An agent context that has never set it reads <code>ENABLED</code>.</p>
   * @public
   */
  includeContextAgentTraces?: ContextAgentTracesStatus | undefined;
}

/**
 * <p>An identity source to trust. Set exactly one member. An ARN of any other resource type is a ValidationException.</p>
 * @public
 */
export type TrustedIdentitySource =
  | TrustedIdentitySource.IdentityProviderArnMember
  | TrustedIdentitySource.IdentityStoreArnMember
  | TrustedIdentitySource.$UnknownMember;

/**
 * @public
 */
export namespace TrustedIdentitySource {
  /**
   * <p>An IAM Identity Center identity store ARN, for example <code>arn:aws:identitystore::111122223333:identitystore/d-1234567890</code>. IAM Identity Center DescribeInstance returns it as <code>IdentityStoreArn</code>.</p>
   * @public
   */
  export interface IdentityStoreArnMember {
    identityStoreArn: string;
    identityProviderArn?: never;
    $unknown?: never;
  }

  /**
   * <p>An IAM OIDC or SAML identity provider ARN, for example <code>arn:aws:iam::111122223333:oidc-provider/example.com</code>.</p>
   * @public
   */
  export interface IdentityProviderArnMember {
    identityStoreArn?: never;
    identityProviderArn: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    identityStoreArn?: never;
    identityProviderArn?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    identityStoreArn: (value: string) => T;
    identityProviderArn: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateAgentContextRequest {
  /**
   * <p>Client idempotency token. The AWS SDKs generate one when it is absent. An identical request with the same token returns the existing agent context. The same token with a different request returns ValidationException. <code>trustedIdentitySources</code> with the same entries in another order is the same request.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Optional. The name of the agent context. If you omit it, the name is <code>default</code>. You can change it later with UpdateAgentContext.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>Optional human-readable description of the agent context. An empty string is the same as none.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The connection mappings for this agent context, up to 20. CreateAgentContext requires at least one: an empty list returns <code>ValidationException</code>. Each entry binds a connection to one or more ontologies, optionally scoped by a data filter, extraction depth, and path segments. Each referenced connection must exist, be owned by your account, and be <code>ACTIVE</code>. Order is significant. When several connections reach the same AWS Glue Data Catalog table, AWS Context tries the connection mapped first, with its own access, and then the next.</p>
   * @public
   */
  connectionMappings: ConnectionMapping[] | undefined;

  /**
   * <p>The agent context's trace analysis settings. Optional. You can change it with UpdateAgentContext.</p>
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * <p>Optional workforce sign-in settings. A config with <code>signInUrl</code> turns sign-in on (<code>status</code> defaults to ENABLED). <code>status</code> ENABLED without <code>signInUrl</code> is a ValidationException. You can change it with UpdateAgentContext.</p>
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * <p>Optional entity resolution settings. When the config or its <code>status</code> is absent, <code>status</code> reads ENABLED. You can change it with UpdateAgentContext.</p>
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * <p>Optional identity sources to trust in addition to your account. At most 100 unique entries, each with exactly one member. Order is not significant. An empty list and an absent member are the same value: only your account is trusted. You can change it with UpdateAgentContext.</p>
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;

  /**
   * <p>Tags to add to the agent context when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start with <code>aws:</code>. To add tags, you also need <code>context:TagResource</code> permission on the new agent context. If you specify more than 50 user tags, the request fails with <code>ServiceQuotaExceededException</code>, as on TagResource. If an AWS Organizations tag policy refuses a tag, the request fails with <code>ValidationException</code>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Curation policies to associate with the new agent context, as IDs or ARNs, instead of the default curation policies. If you omit it or the list is empty, AWS Context associates the default curation policies. Each policy must be <code>ACTIVE</code> and owned by your account, and you need <code>context:AssociateCurationPolicy</code> permission on each. AWS Context checks both again on a <code>clientToken</code> retry. If a policy doesn't exist, the request fails with <code>ResourceNotFoundException</code>. If one has been deleted, it fails with <code>ConflictException</code>. Change the policies later with AssociateCurationPolicy and DisassociateCurationPolicy.</p>
   * @public
   */
  curationPolicyIds?: string[] | undefined;
}

/**
 * <p>The encryption settings for the data that an agent context stores.</p>
 * @public
 */
export interface EncryptionConfig {
  /**
   * <p>How the agent context's stored data is encrypted. Always present on the resource.</p> <p>Valid values:</p> <ul> <li> <p> <code>AWS_OWNED</code> - Encrypted with an AWS owned key.</p> </li> <li> <p> <code>CUSTOMER_MANAGED</code> - Encrypted with the AWS KMS customer managed key that <code>keyArn</code> specifies.</p> </li> </ul>
   * @public
   */
  encryptionMode: EncryptionMode | undefined;

  /**
   * <p>The ARN of the AWS KMS customer managed key that encrypts the agent context when <code>encryptionMode</code> is <code>CUSTOMER_MANAGED</code>. Absent for <code>AWS_OWNED</code>.</p>
   * @public
   */
  keyArn?: string | undefined;
}

/**
 * <p>An agent context, as returned by CreateAgentContext, GetAgentContext, and UpdateAgentContext.</p>
 * @public
 */
export interface CreateAgentContextResponse {
  /**
   * <p>The agent context's opaque ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the agent context, in the form <code>arn:&lt;partition&gt;:context:&lt;region&gt;:&lt;account-id&gt;:agent-context/&lt;id&gt;</code>.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the agent context. If you didn't specify a name when you created it, the name is <code>default</code>.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A human-readable description, if one was set.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The agent context's lifecycle status.</p> <p>Valid values:</p> <ul> <li> <p> <code>CREATING</code> - The agent context is being created.</p> </li> <li> <p> <code>ACTIVE</code> - The agent context is ready to use.</p> </li> <li> <p> <code>UPDATING</code> - The agent context is being updated.</p> </li> <li> <p> <code>DELETING</code> - The agent context is being deleted.</p> </li> <li> <p> <code>FAILED</code> - The agent context failed.</p> </li> </ul>
   * @public
   */
  status: AgentContextStatus | undefined;

  /**
   * <p>The date and time when the agent context was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The agent context's connection mappings.</p>
   * @public
   */
  connectionMappings?: ConnectionMapping[] | undefined;

  /**
   * <p>The agent context's encryption settings.</p>
   * @public
   */
  encryptionConfig: EncryptionConfig | undefined;

  /**
   * <p>The agent context's trace analysis settings.</p>
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * <p>How your employees sign in to this agent context's MCP server through your identity provider (workforce sign-in). <code>status</code> reads ENABLED while a sign-in URL is stored, DISABLED otherwise.</p>
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * <p>The agent context's entity resolution settings. Populated on every response path that returns the resource.</p>
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * <p>The Model Context Protocol (MCP) server URL to give your employees while workforce sign-in is <code>ENABLED</code>. The URL is the agent context's MCP endpoint, with <code>workforceSignInConfig.signInUrl</code> as its <code>login_hint</code> query parameter and the ID that AWS Context assigns to that sign-in URL as its <code>tenantId</code> query parameter. Absent while workforce sign-in is <code>DISABLED</code>.</p>
   * @public
   */
  mcpServerUrl?: string | undefined;

  /**
   * <p>Identity sources this agent context trusts in addition to its owner's account. Absent or empty: only the owner's account is trusted.</p>
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * <p>The members that CreateChangeSet takes.</p>
 * @public
 */
export interface CreateChangeSetRequest {
  /**
   * <p>A unique, case-sensitive identifier that you provide to make the request idempotent. A retry with the same token returns the same change set.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Who can read the nodes that this change set writes. AWS Context refuses it on a change set that only deletes. If you omit it, every reader of the agent context can read a node that the change creates, and every other node keeps its access control. If you specify it, it replaces the access control of every node that the change set writes, and an absent or empty <code>accessControlList</code> lets nobody read them.</p>
   * @public
   */
  accessControlConfig?: AccessControlConfig | undefined;

  /**
   * <p>The agent context to change, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The operations to write, each a <code>ChangeSetOperation</code>, from 1 to 1,000. If the list is empty or names the same entity twice, the request fails with <code>ValidationException</code>.</p>
   * @public
   */
  operations: ChangeSetOperation[] | undefined;
}

/**
 * <p>The response of CreateChangeSet.</p>
 * @public
 */
export interface CreateChangeSetResponse {
  /**
   * <p>PENDING (held for curator review) or PUBLISHED (applied). A replay reports the change set's current one.</p>
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * <p>See <code>AccessControl</code>. The service returns it on every response.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>The ID of the change set, which AWS Context assigns. The create is idempotent on <code>clientToken</code>: a retry with the same token returns the same change set. Treat this ID as opaque, and don't assume any relationship to <code>clientToken</code>.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * <p>A GlueConnectionMapping binds one resource in the connection's <code>scope</code> to an existing AWS Glue connection that you specify for it. The mapping covers every scope selector that names that resource. For a <code>redshiftNamespace</code>, AWS Context does not check which resource your AWS Glue connection targets. AWS Context does not revalidate an update that resends the stored list unchanged. A response does not return a status for each mapping.</p>
 * @public
 */
export interface GlueConnectionMapping {
  /**
   * <p>The resource that this mapping binds, root first, in the same form as <code>scope.selectors[].path</code>. Required. Contains 1–2 segments:</p> <ul> <li> <p>On a <code>GLUE_DATA_CATALOG</code> connection, either a <code>redshiftNamespace</code> segment whose ID is an Amazon Redshift namespace ARN (<code>namespace:&lt;id&gt;</code>, or <code>namespace/&lt;id&gt;</code> for Amazon Redshift Serverless), or an <code>rdsInstance</code> segment whose ID is an Amazon RDS DB cluster or DB instance ARN (<code>cluster:&lt;id&gt;</code> or <code>db:&lt;id&gt;</code>) followed by an <code>rdsDatabase</code> segment whose ID is the database name. The ARN must be in your account and Region.</p> </li> <li> <p>On a <code>SNOWFLAKE</code> connection whose <code>dataSource</code> is an AWS Glue connection, a <code>snowflakeDatabase</code> segment whose ID is the database name, at most 255 characters.</p> </li> </ul>
   * @public
   */
  path: PathSegment[] | undefined;

  /**
   * <p>The ARN of your AWS Glue connection for <code>path</code>, in your account and Region. Required. The connection type must be one that <code>path</code> accepts:</p> <ul> <li> <p> <code>redshiftNamespace</code> - A <code>REDSHIFT</code> unified connection (ConnectionSchemaVersion 2).</p> </li> <li> <p> <code>rdsInstance</code> and <code>rdsDatabase</code> - A <code>POSTGRESQL</code> unified connection, or, for an RDS DB instance, also <code>ORACLE</code>, with its <code>DATABASE</code> property set to that <code>rdsDatabase</code>.</p> </li> <li> <p> <code>snowflakeDatabase</code> - A <code>SNOWFLAKE</code> connection with a <code>ROLE_ARN</code> and its <code>DATABASE</code> property set to that database. The <code>ROLE_ARN</code> must allow <code>glue:GetConnection</code> on that connection.</p> </li> </ul> <p>AWS Context synchronizes the database through this connection. It doesn't change <code>DATABASE</code> on a connection that it didn't create. If AWS Glue is still validating the connection, the request fails with <code>ConflictException</code>. If its validation failed, the request fails with <code>AccessDeniedException</code>.</p>
   * @public
   */
  glueConnectionArn: string | undefined;
}

/**
 * <p>Ingestion configuration a data producer uses to push data into this connection's agent contexts.</p>
 * @public
 */
export interface IngestionConfig {
  /**
   * <p>The IAM role in your account that a data producer assumes to push data into this connection's agent contexts. Your account must own the role.</p>
   * @public
   */
  roleArn: string | undefined;
}

/**
 * <p>How often AWS Context re-syncs metadata from a third-party source. Applies to DATABRICKS and SNOWFLAKE. For GLUE_DATA_CATALOG and BEDROCK_KNOWLEDGE_BASE, which are event-driven, it fails with ValidationException. Specify exactly one member: a fixed cadence or an exact cron expression.</p>
 * @public
 */
export type SyncSchedule =
  | SyncSchedule.CronExpressionMember
  | SyncSchedule.FrequencyMember
  | SyncSchedule.$UnknownMember;

/**
 * @public
 */
export namespace SyncSchedule {
  /**
   * <p>How often catalog synchronization runs. AWS Glue determines the schedule's start time. Valid values:</p> <ul> <li> <p> <code>HOURLY</code> - Every 60 minutes.</p> </li> <li> <p> <code>DAILY</code> - Every 1,440 minutes.</p> </li> <li> <p> <code>WEEKLY</code> - Not supported. You can save this value on a connection created with <code>publish</code> set to <code>false</code>, but publishing the connection with this value returns <code>ValidationException</code>.</p> </li> <li> <p> <code>MONTHLY</code> - Not supported. You can save this value on a connection created with <code>publish</code> set to <code>false</code>, but publishing the connection with this value returns <code>ValidationException</code>.</p> </li> </ul>
   * @public
   */
  export interface FrequencyMember {
    frequency: SyncFrequency;
    cronExpression?: never;
    $unknown?: never;
  }

  /**
   * <p>Not supported. Catalog synchronization doesn't support cron schedules, so publishing a connection with this member returns <code>ValidationException</code>. Use <code>frequency</code> instead.</p>
   * @public
   */
  export interface CronExpressionMember {
    frequency?: never;
    cronExpression: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    frequency?: never;
    cronExpression?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    frequency: (value: SyncFrequency) => T;
    cronExpression: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateConnectionRequest {
  /**
   * <p>A client idempotency token. It is optional, so the AWS SDKs can generate it automatically and reuse it on retries. A retry with an identical request returns the original connection. A different request returns <code>ValidationException</code>. <code>acknowledgements</code>, <code>tags</code> and, once the connection is <code>ACTIVE</code>, <code>publish</code> are not compared with the original request. A create refused for a missing acknowledgement records no token.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The name of the connection. Required. You can change it later with UpdateConnection. Starts with a letter and contains 3–63 ASCII letters, digits, and hyphens.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The external data source that this connection binds to: its <code>type</code> and <code>location.arn</code>. The ARN must be in your account, except for <code>GLUE_DATA_CATALOG</code>, where it can name a catalog or an AWS Glue connection in another account.</p> <ul> <li> <p> <code>GLUE_DATA_CATALOG</code> - An AWS Glue Data Catalog ARN (<code>:catalog</code> or <code>:catalog/&lt;path&gt;</code>), or the ARN of an existing AWS Glue connection (<code>:connection/&lt;name&gt;</code>) for a federated AWS data source such as Amazon Redshift or Amazon RDS. The AWS Glue connection must be a unified connection (ConnectionSchemaVersion 2) in your partition and Region that you can read. You can't specify <code>scope</code> with an AWS Glue connection ARN. While AWS Glue is still validating the connection, the request fails with <code>ConflictException</code>. If its validation failed, the request fails with <code>AccessDeniedException</code>.</p> </li> <li> <p> <code>DATABRICKS</code> or <code>SNOWFLAKE</code> - The ARN of an existing AWS Glue connection whose AWS Glue ConnectionType matches <code>type</code>. AWS Context validates its Credential Broker settings, if present, and doesn't store them.</p> </li> </ul>
   * @public
   */
  dataSource: DataSourceReference | undefined;

  /**
   * <p>Optional hierarchical subset of the data source to ingest. Absent means the whole source. A DATABRICKS scope names at most one <code>databricksCatalog</code>, and a SNOWFLAKE scope one <code>snowflakeDatabase</code>. A GLUE_DATA_CATALOG scope can select by service with a <code>glueService</code> segment (see <code>DataSourceScope</code>). An unknown service name, a repeated or misplaced <code>glueService</code> segment, a later level of another service, or <code>glueService</code> on another connection type returns ValidationException.</p>
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * <p>The access configuration for the data source, which names the AWS Identity and Access Management (IAM) role for data access. Optional.</p> <p>For <code>GLUE_DATA_CATALOG</code> and <code>BEDROCK_KNOWLEDGE_BASE</code>, <code>iamRole</code> is the IAM role that AWS Context assumes to read the source and the AWS Glue connections in <code>glueConnectionMappings</code>. If you omit <code>accessConfig</code> or set no variant, AWS Context reads them with your own credentials. This applies whether the source is in your account or another account. For a source in another account, AWS Context checks when it creates the connection that <code>iamRole</code> can read the source, and the request fails if it can't. A source in another account with no <code>iamRole</code> isn't checked when the connection is created. An <code>accessConfig</code> with no variant is stored as absent and is not returned on the connection.</p> <p>For <code>DATABRICKS</code> and <code>SNOWFLAKE</code>, AWS Glue reads the source with the <code>ROLE_ARN</code> of the AWS Glue connection in <code>dataSource</code>, not with <code>accessConfig</code>. For these types, <code>accessConfig</code> is reserved for other roles.</p>
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * <p>How often AWS Context re-syncs a <code>DATABRICKS</code> or <code>SNOWFLAKE</code> source. If you omit it, the default is <code>DAILY</code>. Not accepted for <code>GLUE_DATA_CATALOG</code> and <code>BEDROCK_KNOWLEDGE_BASE</code> connections. You can change it with UpdateConnection.</p>
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * <p>The ingestion configuration: the IAM role that a data producer (AWS Glue Data Catalog or Amazon Bedrock knowledge base) assumes to push data into this connection's agent contexts. It is separate from <code>accessConfig</code>, which names the role that AWS Context assumes to read the source. Required, because a connection can't ingest data without a role that its data producer can assume. You must have <code>iam:PassRole</code> permission to pass this role to the data producer, and the role must be in your account.</p>
   * @public
   */
  ingestionConfig: IngestionConfig | undefined;

  /**
   * <p>The AWS Glue connection to use for each <code>redshiftNamespace</code>, each <code>rdsInstance</code> and <code>rdsDatabase</code> pair, or each <code>snowflakeDatabase</code> in <code>scope</code>, keyed by <code>path</code>. Optional. You can specify 0–20 entries. The following rules apply:</p> <ul> <li> <p>Once an entry names a level, every resource of that level in <code>scope</code> needs an entry. While an entry names <code>rdsInstance</code>, every selector that names an <code>rdsInstance</code> must also name its <code>rdsDatabase</code>.</p> </li> <li> <p> <code>redshiftNamespace</code> and <code>rdsInstance</code> entries require <code>dataSource</code> to be an AWS Glue Data Catalog ARN. <code>accessConfig.iamRole</code> is optional.</p> </li> <li> <p> <code>snowflakeDatabase</code> entries require <code>dataSource</code> to be an AWS Glue connection ARN.</p> </li> <li> <p>While any entry is present, <code>scope</code> cannot contain a selector that names only a catalog or a <code>glueService</code>, because such a selector covers every resource of the catalog or service. Otherwise, a selector with a <code>glueService</code> segment follows these rules as it would without that segment. An entry's <code>path</code> never names <code>glueService</code>.</p> </li> <li> <p>A selector that names only <code>glueService</code> <code>REDSHIFT</code> or <code>RDS</code>, with no namespace or instance, cannot be combined with any entry. Such a connection reads only the service's metadata, and you cannot query its data.</p> </li> </ul>
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * <p>Specifies whether to configure catalog synchronization and wait for it to be provisioned during this call. If you omit it, the default is <code>true</code>. For a <code>DATABRICKS</code> or <code>SNOWFLAKE</code> connection, <code>false</code> validates only the AWS Glue connection. The connection is returned as <code>CREATING</code> with <code>subStatus</code> <code>GLUE_CONNECTION_VALIDATED</code>, and you publish it later by calling UpdateConnection with <code>publish</code> set to <code>true</code>. Ignored for <code>GLUE_DATA_CATALOG</code> and <code>BEDROCK_KNOWLEDGE_BASE</code> connections, which have no sync job.</p>
   * @public
   */
  publish?: boolean | undefined;

  /**
   * <p>The conditions that you acknowledge AWS Context can't honor. Specify <code>CUSTOMER_MANAGED_KEY</code> when the knowledge base is encrypted with an AWS KMS customer managed key and you accept that AWS Context stores the ingested data under AWS owned keys. If you omit it, creating a connection to such a knowledge base fails with <code>ValidationException</code>. An unknown or repeated value also fails with <code>ValidationException</code>.</p>
   * @public
   */
  acknowledgements?: string[] | undefined;

  /**
   * <p>Tags to add to the connection when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start with <code>aws:</code>. To add tags, you also need <code>context:TagResource</code> permission on the new connection. If you specify more than 50 user tags, the request fails with <code>ServiceQuotaExceededException</code>, as on TagResource. If an AWS Organizations tag policy refuses a tag, the request fails with <code>ValidationException</code>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>A connection, as returned by CreateConnection, GetConnection, and UpdateConnection. <code>id</code>, <code>arn</code>, <code>name</code>, <code>dataSource</code>, <code>status</code>, <code>createdAt</code>, and <code>updatedAt</code> are always present. Every other member is optional.</p>
 * @public
 */
export interface CreateConnectionResponse {
  /**
   * <p>The ID of the connection.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the connection.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the connection. You set it when you create the connection and can change it with UpdateConnection. Uses the same constraints as an agent context name. Always present.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The typed reference to the external data source that this connection binds to. Its <code>type</code>, the authoritative kind of data source, is in <code>dataSource.type</code>.</p>
   * @public
   */
  dataSource: DataSourceReference | undefined;

  /**
   * <p>The hierarchical subset of the data source this connection ingests.</p>
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * <p>Per-connection access configuration: the IAM role used for data access.</p>
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * <p>The effective sync schedule. Present for <code>DATABRICKS</code> and <code>SNOWFLAKE</code> connections (<code>DAILY</code> if you didn't specify one). Absent for <code>GLUE_DATA_CATALOG</code> and <code>BEDROCK_KNOWLEDGE_BASE</code> connections, which are event-driven.</p>
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * <p>The connection's ingestion configuration (the IAM role a data producer assumes to push into this connection). Absent when no ingestion role is configured.</p>
   * @public
   */
  ingestionConfig?: IngestionConfig | undefined;

  /**
   * <p>The AWS Glue connection for each <code>redshiftNamespace</code>, each <code>rdsInstance</code> and <code>rdsDatabase</code> pair, or each <code>snowflakeDatabase</code> in <code>scope</code>. Absent when none is configured.</p>
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * <p>The connection's status. Valid values:</p> <ul> <li> <p> <code>CREATING</code> - Validation or provisioning is still in progress.</p> </li> <li> <p> <code>ACTIVE</code> - The data source is reachable and, for a <code>DATABRICKS</code> or <code>SNOWFLAKE</code> connection, AWS Glue has provisioned catalog synchronization and returned its crawler ARN. This doesn't mean that a crawl has started or completed.</p> </li> <li> <p> <code>UPDATING</code> - The connection is being updated.</p> </li> <li> <p> <code>DELETING</code> - The connection is being deleted.</p> </li> <li> <p> <code>FAILED</code> - Validation or provisioning failed, and the connection can't recover.</p> </li> </ul>
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * <p>The reason the connection is FAILED. Absent in every other status.</p>
   * @public
   */
  failure?: ConnectionFailure | undefined;

  /**
   * <p>The last milestone a third-party connection's lifecycle reached. Present in two statuses: CREATING, where it shows the resources provisioned so far, and DELETING, where it shows the resources removed so far. Absent in every other status and while nothing has been done yet in the current direction. CREATING at GLUE_CONNECTION_VALIDATED on a connection created with <code>publish: false</code> means it is waiting for UpdateConnection <code>publish: true</code>.</p>
   * @public
   */
  subStatus?: ResourceSubStatus | undefined;

  /**
   * <p>The date and time when the connection was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateCurationPolicyRequest {
  /**
   * <p>A unique, case-sensitive identifier that you provide to make the request idempotent. A retry with the same token and the same parameters returns the curation policy that the first request created. If you don't specify one, the AWS SDKs generate one.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The name of the curation policy. 3 to 63 characters: it must start with a letter and can contain only ASCII letters, digits, and hyphens.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A description of the curation policy. Up to 1,024 characters, with no control characters.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The policy's rules, as a Cedar policy document.</p>
   * @public
   */
  policyDocument: string | undefined;

  /**
   * <p>The number of seconds that a curation proposal held for review under this policy can wait for a decision before it is rejected automatically. Valid range: 86,400 (1 day) to 15,552,000 (180 days). If you omit it, proposals held under this policy are never rejected automatically.</p>
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * <p>Tags to add to the curation policy when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start with <code>aws:</code>. To add tags, you also need <code>context:TagResource</code> permission on the new curation policy. If you specify more than 50 user tags, the request fails with <code>ServiceQuotaExceededException</code>, as on TagResource. If an AWS Organizations tag policy refuses a tag, the request fails with <code>ValidationException</code>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateCurationPolicyResponse {
  /**
   * <p>The ID of the curation policy. Requests take it as <code>curationPolicyId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the curation policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the curation policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).</p>
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * <p>An opaque revision token for the working copy. Pass it as <code>revisionId</code> on <code>UpdateCurationPolicy</code>. The update applies only if the token still matches the current working copy.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The date and time when the curation policy was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with <code>statusReasonCode</code> <code>REQUEST_EXPIRED</code>. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this policy are never rejected automatically.</p>
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * <p>The description of the curation policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The policy's rules, as a Cedar policy document: the rule the engine evaluates. Always present on the resource.</p>
   * @public
   */
  policyDocument: string | undefined;

  /**
   * <p>The policy's status.</p> <p>Valid values:</p> <ul> <li> <p> <code>DRAFT</code> - The policy has never been published, so no agent context enforces it.</p> </li> <li> <p> <code>ACTIVE</code> - The policy has a published version, which the agent contexts associated with it enforce.</p> </li> <li> <p> <code>DELETED</code> - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.</p> </li> </ul>
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * @public
 */
export interface CreateCurationPolicyVersionRequest {
  /**
   * <p>A token that makes a retry safe. A retry with the same token and the same parameters returns the current policy instead of creating another version. A token used with different parameters is a ValidationException, checked first, and a retry with the same parameters after the policy was deleted is a ConflictException. Required at run time. The AWS SDKs generate one.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The ID of the curation policy to publish a new version of.</p>
   * @public
   */
  curationPolicyId: string | undefined;

  /**
   * <p>The <code>revisionId</code> of the working copy to publish, as last read. A working copy whose revision has since advanced is a ConflictException.</p>
   * @public
   */
  revisionId: string | undefined;
}

/**
 * @public
 */
export interface CreateCurationPolicyVersionResponse {
  /**
   * <p>The ID of the curation policy. Requests take it as <code>curationPolicyId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the curation policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the curation policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).</p>
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * <p>An opaque revision token for the working copy. Pass it as <code>revisionId</code> on <code>UpdateCurationPolicy</code>. The update applies only if the token still matches the current working copy.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The date and time when the curation policy was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with <code>statusReasonCode</code> <code>REQUEST_EXPIRED</code>. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this policy are never rejected automatically.</p>
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * <p>The description of the curation policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The policy's rules, as a Cedar policy document: the rule the engine evaluates. Always present on the resource.</p>
   * @public
   */
  policyDocument: string | undefined;

  /**
   * <p>The policy's status.</p> <p>Valid values:</p> <ul> <li> <p> <code>DRAFT</code> - The policy has never been published, so no agent context enforces it.</p> </li> <li> <p> <code>ACTIVE</code> - The policy has a published version, which the agent contexts associated with it enforce.</p> </li> <li> <p> <code>DELETED</code> - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.</p> </li> </ul>
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * @public
 */
export interface CreateOntologyRequest {
  /**
   * <p>Client idempotency token. A reused token with an identical request returns the existing ontology with no second write. A reused token with a different request (any member differs, for example <code>name</code>, <code>description</code>, <code>sourceFormat</code>, or <code>source</code>) is a ValidationException naming <code>clientToken</code>, never a ConflictException. The AWS SDKs generate the token automatically. A request that arrives without a token is a ValidationException.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Friendly display name for the ontology (for example, "Sales Org"). AWS Context assigns the ontology its opaque ID. This name is a non-unique label. You can rename the ontology in the AWS Context console.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Optional description of the ontology. Part of the idempotency comparison on a replay.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The format of <code>source</code>. The only supported value is <code>TURTLE</code>.</p>
   * @public
   */
  sourceFormat: OntologySourceFormat | undefined;

  /**
   * <p>An OWL ontology to derive the template from, in <code>sourceFormat</code>.</p>
   * @public
   */
  source: string | undefined;

  /**
   * <p>Tags to add to the ontology when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start with <code>aws:</code>. To add tags, you also need <code>context:TagResource</code> permission on the new ontology. If you specify more than 50 user tags, the request fails with <code>ServiceQuotaExceededException</code>, as on TagResource. If an AWS Organizations tag policy refuses a tag, the request fails with <code>ValidationException</code>.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * <p>One reason an uploaded ontology was rejected, or a non-fatal warning about a construct that could not be fully represented in the derived template, also in the draft of an induced ontology.</p>
 * @public
 */
export interface OntologyValidationIssue {
  /**
   * <p>A code that identifies the issue, such as <code>RDF_PARSE_ERROR</code> or <code>UNMAPPABLE_CLASS</code>. New codes can be added, so handle a code that you don't recognize.</p>
   * @public
   */
  code: string | undefined;

  /**
   * <p>A human-readable description of the issue.</p>
   * @public
   */
  message: string | undefined;

  /**
   * <p>1-based line in the uploaded source, when the failure is attributable to a specific triple.</p>
   * @public
   */
  line?: number | undefined;

  /**
   * <p>What the issue is about, when attributable. From an ontology operation, such as GetOntology: the offending subject/predicate IRI. In the draft of an induced ontology, the IRI of a term.</p>
   * @public
   */
  subject?: string | undefined;
}

/**
 * <p>The created ontology's identity, and any derivation warnings. GetOntology returns the version's details, and ListOntologies (<code>OntologySummary</code>) returns its node and edge type counts.</p>
 * @public
 */
export interface CreateOntologyResponse {
  /**
   * <p>The ID of the ontology, assigned by AWS Context.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the created ontology.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>When the ontology last changed. On create, the creation time. On a replay, the current value.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The display name as stored. On a replay, the current one.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The description as stored. Absent when there is none. On a replay, the current one.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The initial version that CreateOntology created, in MAJOR.MINOR.PATCH form, for example <code>1.0.0</code>.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>Non-fatal warnings from the derivation, such as <code>SYNTHESIZED_NODE_ID</code> or a widened datatype. AWS Context also stores them on the version, and GetOntology returns them in <code>validationIssues</code>. Absent or empty if the derivation produced no warnings.</p>
   * @public
   */
  validationIssues?: OntologyValidationIssue[] | undefined;
}

/**
 * @public
 */
export interface DeleteAgentContextRequest {
  /**
   * <p>The agent context to delete, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;
}

/**
 * @public
 */
export interface DeleteAgentContextResponse {}

/**
 * @public
 */
export interface DeleteConnectionRequest {
  /**
   * <p>The connection to delete, by its ID (which starts with <code>conn-</code>) or its ARN.</p>
   * @public
   */
  connectionId: string | undefined;

  /**
   * <p>Specifies what happens to the connectivity resources behind the connection: the AWS Glue connection, whether AWS Context created it or you specified an existing one. AWS Context keeps the AWS Glue connections named in <code>glueConnectionMappings</code>. This member doesn't affect agent context content. To remove the connection's content from an agent context, remove the connection from the agent context with UpdateAgentContext. AWS Context never changes your source data. If you omit it, the default is <code>RETAIN</code>. It has no effect on <code>GLUE_DATA_CATALOG</code> and <code>BEDROCK_KNOWLEDGE_BASE</code> connections.</p>
   * @public
   */
  deletionMode?: DeletionMode | undefined;
}

/**
 * @public
 */
export interface DeleteConnectionResponse {}

/**
 * @public
 */
export interface DeleteCurationPolicyRequest {
  /**
   * <p>The ID of the curation policy to delete.</p>
   * @public
   */
  curationPolicyId: string | undefined;
}

/**
 * @public
 */
export interface DeleteCurationPolicyResponse {}

/**
 * @public
 */
export interface DeleteOntologyRequest {
  /**
   * <p>The ontology to delete, by its ID or ARN. ListOntologies and GetOntology return its ARN.</p>
   * @public
   */
  ontologyId: string | undefined;
}

/**
 * @public
 */
export interface DeleteOntologyResponse {}

/**
 * @public
 */
export interface DeleteOntologyInductionRequest {
  /**
   * <p>The ID or Amazon Resource Name (ARN) of the ontology induction to delete.</p>
   * @public
   */
  ontologyInductionId: string | undefined;
}

/**
 * @public
 */
export interface DeleteOntologyInductionResponse {}

/**
 * @public
 */
export interface DeleteResourcePolicyRequest {
  /**
   * <p>ARN of the agent context.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The revision that you last read. The delete succeeds only if it matches the stored revision.</p>
   * @public
   */
  expectedRevisionId?: string | undefined;
}

/**
 * @public
 */
export interface DeleteResourcePolicyResponse {}

/**
 * @public
 */
export interface DisassociateCurationPolicyRequest {
  /**
   * <p>The agent context to unlink the policy from, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The ID of the curation policy to disassociate from the agent context.</p>
   * @public
   */
  curationPolicyId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateCurationPolicyResponse {}

/**
 * <p>One table the statement reads. Exactly one member is set. Every table must belong to the requested connection in this agent context.</p>
 * @public
 */
export type SqlTableReference =
  | SqlTableReference.GlueTableArnMember
  | SqlTableReference.$UnknownMember;

/**
 * @public
 */
export namespace SqlTableReference {
  /**
   * <p>An AWS Glue table, by its fully qualified AWS Glue table ARN, in your account and the current Region.</p>
   * @public
   */
  export interface GlueTableArnMember {
    glueTableArn: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    glueTableArn?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    glueTableArn: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>A SQL statement for ExecuteSql to run, and the AWS Glue tables that the statement reads.</p>
 * @public
 */
export interface SqlQuery {
  /**
   * <p>One read-only SELECT or WITH statement, without a trailing <code>;</code>, in PostgreSQL-compatible SQL as the query engine parses it. Double-quote every identifier: unquoted identifiers are upper-cased and matching is case-sensitive. Reference each table by its quoted, fully qualified AWS Glue table ARN, for example <code>SELECT "order_id" FROM "arn:aws:glue:us-east-1:111122223333:table/db/orders" LIMIT 10</code>. At most 50,000 rows are returned whatever the statement's own LIMIT.</p>
   * @public
   */
  statement: string | undefined;

  /**
   * <p>Every table the statement reads. The service does not parse the SQL to find tables, and the engine resolves only the tables listed here.</p>
   * @public
   */
  tables: SqlTableReference[] | undefined;
}

/**
 * <p>The query for ExecuteSql to run. Set exactly one member.</p>
 * @public
 */
export type SqlDataQuery =
  | SqlDataQuery.SqlMember
  | SqlDataQuery.$UnknownMember;

/**
 * @public
 */
export namespace SqlDataQuery {
  /**
   * <p>A SQL statement and the tables it reads.</p>
   * @public
   */
  export interface SqlMember {
    sql: SqlQuery;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    sql?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    sql: (value: SqlQuery) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface ExecuteSqlRequest {
  /**
   * <p>The agent context that owns the connection, by ID or full ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The connection to run against. Must be a GLUE_DATA_CATALOG connection linked to the agent context. Its access configuration (<code>accessConfig</code>) determines how AWS Context reads the tables.</p>
   * @public
   */
  connectionId: string | undefined;

  /**
   * <p>The query to run: a SQL statement and the AWS Glue tables that it reads. For the SQL rules and limits, see <code>SqlQuery</code>.</p>
   * @public
   */
  query: SqlDataQuery | undefined;
}

/**
 * <p>A result column.</p>
 * @public
 */
export interface SqlColumnMetadata {
  /**
   * <p>The column name or alias as the engine reports it. Not unique: <code>SELECT a.id, b.id</code> returns two <code>id</code> columns.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The column's portable SQL type. It fixes which <code>SqlValue</code> member the column's values use.</p>
   * @public
   */
  type: SqlType | undefined;

  /**
   * <p>The engine's own type, for example <code>Timestamp(MICROSECOND, UTC)</code> or <code>Decimal(12, 2, 128)</code>.</p>
   * @public
   */
  typeName: string | undefined;

  /**
   * <p>Specifies whether the column can hold NULL.</p>
   * @public
   */
  nullable: boolean | undefined;

  /**
   * <p>DECIMAL: total digits. TIME and TIMESTAMP: fractional-second digits.</p>
   * @public
   */
  precision?: number | undefined;

  /**
   * <p>DECIMAL: digits after the decimal point.</p>
   * @public
   */
  scale?: number | undefined;

  /**
   * <p>TIMESTAMP only: set when the engine stores an instant, for example <code>UTC</code>.</p>
   * @public
   */
  timeZone?: string | undefined;
}

/**
 * <p>One value. Exactly one member is set, and the column's <code>type</code> determines which member.</p>
 * @public
 */
export type SqlValue =
  | SqlValue.BlobValueMember
  | SqlValue.BooleanValueMember
  | SqlValue.DoubleValueMember
  | SqlValue.JsonValueMember
  | SqlValue.LongValueMember
  | SqlValue.NullValueMember
  | SqlValue.StringValueMember
  | SqlValue.$UnknownMember;

/**
 * @public
 */
export namespace SqlValue {
  /**
   * <p>Specifies whether the value is a SQL NULL. Always <code>true</code> when present.</p>
   * @public
   */
  export interface NullValueMember {
    nullValue: boolean;
    booleanValue?: never;
    longValue?: never;
    doubleValue?: never;
    stringValue?: never;
    blobValue?: never;
    jsonValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A BOOLEAN column value.</p>
   * @public
   */
  export interface BooleanValueMember {
    nullValue?: never;
    booleanValue: boolean;
    longValue?: never;
    doubleValue?: never;
    stringValue?: never;
    blobValue?: never;
    jsonValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A TINYINT, SMALLINT, INTEGER, or BIGINT column value.</p>
   * @public
   */
  export interface LongValueMember {
    nullValue?: never;
    booleanValue?: never;
    longValue: number;
    doubleValue?: never;
    stringValue?: never;
    blobValue?: never;
    jsonValue?: never;
    $unknown?: never;
  }

  /**
   * <p>REAL and DOUBLE, except NaN and infinities, which are <code>stringValue</code> (<code>NaN</code>, <code>Infinity</code>, <code>-Infinity</code>).</p>
   * @public
   */
  export interface DoubleValueMember {
    nullValue?: never;
    booleanValue?: never;
    longValue?: never;
    doubleValue: number;
    stringValue?: never;
    blobValue?: never;
    jsonValue?: never;
    $unknown?: never;
  }

  /**
   * <p>VARCHAR, and the types whose exact form is text: DECIMAL and unsigned 64-bit integers in plain notation, DATE (<code>yyyy-MM-dd</code>), TIME and TIMESTAMP (ISO-8601 at the column's precision; <code>Z</code> when <code>timeZone</code> is set), and INTERVAL (ISO-8601 duration). An UNKNOWN column's values are NULL. A non-null value of a type the service cannot return fails the request with ValidationException (cast the column to VARCHAR).</p>
   * @public
   */
  export interface StringValueMember {
    nullValue?: never;
    booleanValue?: never;
    longValue?: never;
    doubleValue?: never;
    stringValue: string;
    blobValue?: never;
    jsonValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A VARBINARY column value, as binary data.</p>
   * @public
   */
  export interface BlobValueMember {
    nullValue?: never;
    booleanValue?: never;
    longValue?: never;
    doubleValue?: never;
    stringValue?: never;
    blobValue: Uint8Array;
    jsonValue?: never;
    $unknown?: never;
  }

  /**
   * <p>An ARRAY, STRUCT, or MAP column value, as JSON text: an array, an object, and an array of <code>\{"key": ..., "value": ...\}</code> entries. Nested values follow the same rules, with NULL as <code>null</code>.</p>
   * @public
   */
  export interface JsonValueMember {
    nullValue?: never;
    booleanValue?: never;
    longValue?: never;
    doubleValue?: never;
    stringValue?: never;
    blobValue?: never;
    jsonValue: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    nullValue?: never;
    booleanValue?: never;
    longValue?: never;
    doubleValue?: never;
    stringValue?: never;
    blobValue?: never;
    jsonValue?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    nullValue: (value: boolean) => T;
    booleanValue: (value: boolean) => T;
    longValue: (value: number) => T;
    doubleValue: (value: number) => T;
    stringValue: (value: string) => T;
    blobValue: (value: Uint8Array) => T;
    jsonValue: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>One result row.</p>
 * @public
 */
export interface SqlRow {
  /**
   * <p>The row's values, one per column, in column order.</p>
   * @public
   */
  values: SqlValue[] | undefined;
}

/**
 * @public
 */
export interface ExecuteSqlResponse {
  /**
   * <p>One entry per result column, in result order. <code>rows[i].values[j]</code> is the value of <code>columnMetadata[j]</code>.</p>
   * @public
   */
  columnMetadata: SqlColumnMetadata[] | undefined;

  /**
   * <p>The result rows, in result order. Each row holds a positional list of typed values, one per column.</p>
   * @public
   */
  rows: SqlRow[] | undefined;
}

/**
 * @public
 */
export interface GetAgentContextRequest {
  /**
   * <p>The agent context to return, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;
}

/**
 * <p>An agent context, as returned by CreateAgentContext, GetAgentContext, and UpdateAgentContext.</p>
 * @public
 */
export interface GetAgentContextResponse {
  /**
   * <p>The agent context's opaque ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the agent context, in the form <code>arn:&lt;partition&gt;:context:&lt;region&gt;:&lt;account-id&gt;:agent-context/&lt;id&gt;</code>.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the agent context. If you didn't specify a name when you created it, the name is <code>default</code>.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A human-readable description, if one was set.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The agent context's lifecycle status.</p> <p>Valid values:</p> <ul> <li> <p> <code>CREATING</code> - The agent context is being created.</p> </li> <li> <p> <code>ACTIVE</code> - The agent context is ready to use.</p> </li> <li> <p> <code>UPDATING</code> - The agent context is being updated.</p> </li> <li> <p> <code>DELETING</code> - The agent context is being deleted.</p> </li> <li> <p> <code>FAILED</code> - The agent context failed.</p> </li> </ul>
   * @public
   */
  status: AgentContextStatus | undefined;

  /**
   * <p>The date and time when the agent context was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The agent context's connection mappings.</p>
   * @public
   */
  connectionMappings?: ConnectionMapping[] | undefined;

  /**
   * <p>The agent context's encryption settings.</p>
   * @public
   */
  encryptionConfig: EncryptionConfig | undefined;

  /**
   * <p>The agent context's trace analysis settings.</p>
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * <p>How your employees sign in to this agent context's MCP server through your identity provider (workforce sign-in). <code>status</code> reads ENABLED while a sign-in URL is stored, DISABLED otherwise.</p>
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * <p>The agent context's entity resolution settings. Populated on every response path that returns the resource.</p>
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * <p>The Model Context Protocol (MCP) server URL to give your employees while workforce sign-in is <code>ENABLED</code>. The URL is the agent context's MCP endpoint, with <code>workforceSignInConfig.signInUrl</code> as its <code>login_hint</code> query parameter and the ID that AWS Context assigns to that sign-in URL as its <code>tenantId</code> query parameter. Absent while workforce sign-in is <code>DISABLED</code>.</p>
   * @public
   */
  mcpServerUrl?: string | undefined;

  /**
   * <p>Identity sources this agent context trusts in addition to its owner's account. Absent or empty: only the owner's account is trusted.</p>
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * @public
 */
export interface GetChangeSetRequest {
  /**
   * <p>The change set to fetch, by its opaque instance ID.</p>
   * @public
   */
  changeSetId: string | undefined;

  /**
   * <p>The agent context that owns the change set, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;
}

/**
 * <p>The metadata of a change set, which is a proposed set of operations on an agent context. To read its operations, call <code>ListChangeSetOperations</code>.</p>
 * @public
 */
export interface GetChangeSetResponse {
  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The status of the change set. Valid values:</p> <ul> <li> <p> <code>DRAFT</code> - AWS Context is evaluating the change set against the agent context's curation policies.</p> </li> <li> <p> <code>PENDING</code> - Held for review as a curation proposal. While the change set is <code>PENDING</code>, you can remove operations from it with <code>UpdateChangeSet</code>.</p> </li> <li> <p> <code>AUTHORIZED</code> - The change set is approved, and AWS Context is applying it.</p> </li> <li> <p> <code>SUPPRESSED</code> - AWS Context won't apply the change set, because a curation policy denied it or its curation proposal was closed without approval.</p> </li> <li> <p> <code>PUBLISHED</code> - AWS Context applied the change set to the agent context.</p> </li> <li> <p> <code>FAILED</code> - AWS Context couldn't apply the change set.</p> </li> </ul> <p> <code>SUPPRESSED</code> and <code>PUBLISHED</code> are final. A <code>FAILED</code> change set can still change to <code>PUBLISHED</code> or <code>PENDING</code> if AWS Context retries applying it. New values can be added, so handle a status that you don't recognize.</p>
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * <p>The date and time when the change set was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the change set was last updated, such as when its status changed or its operations were edited.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>See <code>AccessControl</code>. The service returns it on every item.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>The activity that generated the change set. A change set that an <code>IMPORT_ONTOLOGY</code> task writes carries <code>IMPORT_ONTOLOGY_TASK</code>, and one that a <code>CreateChangeSet</code> call makes carries <code>DIRECT_MODIFICATION</code>. A sync of a connected data source's own metadata, such as an AWS Glue Data Catalog sync, carries <code>DATA_SOURCE_INGESTION</code>. To list the change sets that carry a value, filter <code>ListChangeSets</code> on it.</p> <p>This member can be absent, so handle a change set that has no activity. For example, it's absent on a change set that records a connection's removal, on a change set that AWS Context wrote when it loaded an ontology's schema, and on a change set whose activity this API version doesn't recognize.</p>
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * <p>Why AWS Context created or closed the change set, for example because a connection was removed from the agent context. AWS Context keeps it across later status changes, including a curator's decision. Absent when AWS Context gave no reason.</p>
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * <p>The change set's opaque instance ID. Requests take it as <code>changeSetId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The change set's latest version. Pass it to <code>UpdateChangeSet</code>. Each version is immutable. The number increases by one on each edit and each status change.</p>
   * @public
   */
  changeSetVersion: number | undefined;

  /**
   * <p>The ARN of the connection that produced this change set. Absent for a change that no connection produced, such as a direct <code>CreateChangeSet</code> call, and for every <code>ACL_RESTRICTED</code> change set, because the connection would identify the source of the restricted content.</p>
   * @public
   */
  connectionArn?: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionRequest {
  /**
   * <p>The connection to return, by its ID (which starts with <code>conn-</code>) or its ARN.</p>
   * @public
   */
  connectionId: string | undefined;
}

/**
 * <p>A connection, as returned by CreateConnection, GetConnection, and UpdateConnection. <code>id</code>, <code>arn</code>, <code>name</code>, <code>dataSource</code>, <code>status</code>, <code>createdAt</code>, and <code>updatedAt</code> are always present. Every other member is optional.</p>
 * @public
 */
export interface GetConnectionResponse {
  /**
   * <p>The ID of the connection.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the connection.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the connection. You set it when you create the connection and can change it with UpdateConnection. Uses the same constraints as an agent context name. Always present.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The typed reference to the external data source that this connection binds to. Its <code>type</code>, the authoritative kind of data source, is in <code>dataSource.type</code>.</p>
   * @public
   */
  dataSource: DataSourceReference | undefined;

  /**
   * <p>The hierarchical subset of the data source this connection ingests.</p>
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * <p>Per-connection access configuration: the IAM role used for data access.</p>
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * <p>The effective sync schedule. Present for <code>DATABRICKS</code> and <code>SNOWFLAKE</code> connections (<code>DAILY</code> if you didn't specify one). Absent for <code>GLUE_DATA_CATALOG</code> and <code>BEDROCK_KNOWLEDGE_BASE</code> connections, which are event-driven.</p>
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * <p>The connection's ingestion configuration (the IAM role a data producer assumes to push into this connection). Absent when no ingestion role is configured.</p>
   * @public
   */
  ingestionConfig?: IngestionConfig | undefined;

  /**
   * <p>The AWS Glue connection for each <code>redshiftNamespace</code>, each <code>rdsInstance</code> and <code>rdsDatabase</code> pair, or each <code>snowflakeDatabase</code> in <code>scope</code>. Absent when none is configured.</p>
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * <p>The connection's status. Valid values:</p> <ul> <li> <p> <code>CREATING</code> - Validation or provisioning is still in progress.</p> </li> <li> <p> <code>ACTIVE</code> - The data source is reachable and, for a <code>DATABRICKS</code> or <code>SNOWFLAKE</code> connection, AWS Glue has provisioned catalog synchronization and returned its crawler ARN. This doesn't mean that a crawl has started or completed.</p> </li> <li> <p> <code>UPDATING</code> - The connection is being updated.</p> </li> <li> <p> <code>DELETING</code> - The connection is being deleted.</p> </li> <li> <p> <code>FAILED</code> - Validation or provisioning failed, and the connection can't recover.</p> </li> </ul>
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * <p>The reason the connection is FAILED. Absent in every other status.</p>
   * @public
   */
  failure?: ConnectionFailure | undefined;

  /**
   * <p>The last milestone a third-party connection's lifecycle reached. Present in two statuses: CREATING, where it shows the resources provisioned so far, and DELETING, where it shows the resources removed so far. Absent in every other status and while nothing has been done yet in the current direction. CREATING at GLUE_CONNECTION_VALIDATED on a connection created with <code>publish: false</code> means it is waiting for UpdateConnection <code>publish: true</code>.</p>
   * @public
   */
  subStatus?: ResourceSubStatus | undefined;

  /**
   * <p>The date and time when the connection was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetCurationPolicyRequest {
  /**
   * <p>The ID of the curation policy to return.</p>
   * @public
   */
  curationPolicyId: string | undefined;

  /**
   * <p>The version to return: <code>DRAFT</code> for the working copy, or a published version number. If you omit it, AWS Context returns the working copy.</p>
   * @public
   */
  version?: string | undefined;
}

/**
 * @public
 */
export interface GetCurationPolicyResponse {
  /**
   * <p>The ID of the curation policy. Requests take it as <code>curationPolicyId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the curation policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the curation policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).</p>
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * <p>An opaque revision token for the working copy. Pass it as <code>revisionId</code> on <code>UpdateCurationPolicy</code>. The update applies only if the token still matches the current working copy.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The date and time when the curation policy was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with <code>statusReasonCode</code> <code>REQUEST_EXPIRED</code>. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this policy are never rejected automatically.</p>
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * <p>The description of the curation policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The policy's rules, as a Cedar policy document: the rule the engine evaluates. Always present on the resource.</p>
   * @public
   */
  policyDocument: string | undefined;

  /**
   * <p>The policy's status.</p> <p>Valid values:</p> <ul> <li> <p> <code>DRAFT</code> - The policy has never been published, so no agent context enforces it.</p> </li> <li> <p> <code>ACTIVE</code> - The policy has a published version, which the agent contexts associated with it enforce.</p> </li> <li> <p> <code>DELETED</code> - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.</p> </li> </ul>
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * @public
 */
export interface GetCurationProposalRequest {
  /**
   * <p>The agent context that the proposal belongs to, by its ID or ARN. If the proposal belongs to another agent context, the request fails with <code>ResourceNotFoundException</code>.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The proposal to fetch, by its opaque instance ID.</p>
   * @public
   */
  curationProposalId: string | undefined;
}

/**
 * <p>A curation proposal, with the provenance of its change set.</p>
 * @public
 */
export interface GetCurationProposalResponse {
  /**
   * <p>The change set this proposal reviews. UpdateChangeSet edits that change set in place, so this ID never changes.</p>
   * @public
   */
  changeSetId: string | undefined;

  /**
   * <p>A one-line English title that AWS Context composes for the proposal, at most 1,024 characters. For example, <code>Add 'orders' and 2 more entities, and 20 relationships</code>, <code>Add 'orders → customers' and 2 more relationships</code>, or <code>Associate ontology 'my-ontology' version 2</code>. The title names the lead node (the node that starts the most edges, otherwise the first node) by its name, or by its ID if it has no name. For an edge-only change, it names the lead relationship's two node IDs. For an ontology load, it names the ontology ID and version. The title is for display only. It is not translated and is not meant to be parsed.</p> <p>For an <code>ACL_RESTRICTED</code> change set (see <code>accessControl</code>), the title contains only the verb and the counts, with no node, edge, type, or ontology. The title is absent when the change set is unreadable or has nothing to describe, such as a change set that records a connection's removal. A node name or ID, ontology ID, or ontology version longer than 128 characters is truncated to 128 characters, ending in <code>…</code>.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The activity that generated the change set (see <code>Activity</code>). This member can be absent, so handle a proposal that has no activity. For example, it's absent when the change set is unreadable, when AWS Context wrote the change set to load an ontology's schema, when the change set records a connection's removal, and when this API version doesn't recognize the activity.</p>
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * <p>An opaque revision token. Pass it back as <code>revisionId</code> when you accept or reject the proposal.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The status of the curation proposal, such as <code>PENDING_REVIEW</code> while it waits for a decision, <code>APPROVED</code> or <code>REJECTED</code> once it is decided, or <code>ARCHIVED</code> when the connection that produced it was removed from the agent context. New values can be added, so handle a status that you don't recognize.</p> <p>Valid values:</p> <ul> <li> <p> <code>PENDING_REVIEW</code> - Waiting for a curator's decision. The only status Accept and Reject act on.</p> </li> <li> <p> <code>APPROVED</code> - A curator accepted it. Its change set is published or publishing.</p> </li> <li> <p> <code>REJECTED</code> - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window passed with no decision (<code>statusReasonCode</code> REQUEST_EXPIRED).</p> </li> <li> <p> <code>SUPERSEDED</code> - A newer proposal for the same document replaced it.</p> </li> <li> <p> <code>FAILED</code> - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it again.</p> </li> <li> <p> <code>PUBLISHING</code> - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.</p> </li> <li> <p> <code>ARCHIVED</code> - The connection that produced it was removed from the agent context. <code>statusReason.code</code> is CONNECTION_REMOVED.</p> </li> </ul>
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * <p>Why the service decided the proposal, when it did: REQUEST_EXPIRED when a holding policy's auto-reject window passed with no decision. Absent when a curator decided it.</p> <p>Valid values:</p> <ul> <li> <p> <code>REQUEST_EXPIRED</code> - The auto-reject window of a policy that held the proposal passed with no decision, so the service rejected it.</p> </li> <li> <p> <code>CONNECTION_REMOVED</code> - The connection was removed from the agent context. AWS Context removes the data that only that connection produced, and archives the connection's pending proposals.</p> </li> </ul>
   * @public
   */
  statusReasonCode?: StatusReasonCode | undefined;

  /**
   * <p>Who can read the authorizing change set's content. See <code>AccessControl</code>. If the value is <code>ACL_RESTRICTED</code>, <code>ListChangeSetOperations</code> on <code>changeSetId</code> returns the operations only to an allowed end user. Any other caller gets <code>AccessDeniedException</code>, and <code>GetChangeSet</code> returns only metadata, and the proposal's title has no node names or edge endpoints. The service returns <code>accessControl</code> on every proposal.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The date and time when the review window closes, which is when a holding policy's <code>autoRejectAfterSeconds</code> elapses. If no curator has decided the proposal by then, AWS Context rejects it with <code>statusReasonCode</code> <code>REQUEST_EXPIRED</code>. Present only while <code>status</code> is <code>PENDING_REVIEW</code> and a holding policy set a window. Absent on every other status.</p>
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * <p>The date and time when the curation proposal was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the curation proposal was last updated, such as when its change set was edited or the proposal was decided. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Why AWS Context closed the proposal. Set on an <code>ARCHIVED</code> proposal. Absent otherwise.</p>
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * <p>The proposal's opaque instance ID. Requests take it as <code>curationProposalId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The policies that routed this change set to review (the <code>HOLD_FOR_REVIEW</code> entries in the change set's evaluation). Absent if none held it.</p>
   * @public
   */
  triggeringPolicies?: TriggeringPolicy[] | undefined;
}

/**
 * <p>Identifies the ontology to return and, optionally, the version.</p>
 * @public
 */
export interface GetOntologyRequest {
  /**
   * <p>The ontology to return, by its ID or ARN (see <code>OntologyIdentifier</code>).</p>
   * @public
   */
  ontologyId: string | undefined;

  /**
   * <p>The version to return, in MAJOR.MINOR.PATCH form, for example <code>1.0.0</code>. If you omit it, GetOntology returns the current default version.</p>
   * @public
   */
  version?: string | undefined;

  /**
   * <p>Return the version's source document in <code>source</code>, in this format, in place of the template. The response then has no <code>template</code>. The format must be the version's <code>sourceFormat</code>. On a <code>DRAFT</code> ontology, GetOntology returns the draft, with or without <code>version</code> (its only version is 1.0.0). If the ontology is AWS managed, whose source is never returned, or the version has no source document, the request fails with <code>ValidationException</code>. If you omit it, the response has the template and no source.</p>
   * @public
   */
  sourceFormat?: OntologySourceFormat | undefined;
}

/**
 * <p>The resolved ontology version's metadata and template, and the ontology's status. With <code>sourceFormat</code>, the response carries no template, and <code>source</code> carries the version's source document, or the draft on a DRAFT, with or without <code>version</code>. A DRAFT also returns <code>revisionId</code>, and the draft's warnings in <code>validationIssues</code>.</p>
 * @public
 */
export interface GetOntologyResponse {
  /**
   * <p>The ARN of the ontology. It has no account for an AWS managed ontology, and includes the account for a customer-owned one. Use it to address the same ontology again.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The version of the ontology, in MAJOR.MINOR.PATCH form, for example <code>1.0.0</code>.</p>
   * @public
   */
  version: string | undefined;

  /**
   * <p>The serialized template JSON for this version (see OntologyTemplate).</p>
   * @public
   */
  template?: string | undefined;

  /**
   * <p>When this version was created. Absent when the stored version carries no creation time.</p>
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * <p>Publish time of the DEFAULT version. Absent for non-default versions, and while the ontology is DRAFT: a DRAFT ontology stays a draft until you publish it in the AWS Context console.</p>
   * @public
   */
  publishedAt?: Date | undefined;

  /**
   * <p>The ontology's current display name. The same for every version. Absent for an AWS managed ontology, which has no name, and for a customer-owned ontology that was created without a name and hasn't been named since.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The ontology's description. The same for every version. Absent when the ontology has none.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>Identifies the derivation rules that produced this template. Node ID formulas don't change after a version is published.</p>
   * @public
   */
  derivationVersion?: string | undefined;

  /**
   * <p>The ID of the ontology, assigned by AWS Context.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ontology's status. PUBLISHED for every ontology CreateOntology made. Check it before using the template: a DRAFT ontology stays a draft until you publish it in the AWS Context console, and until then its template is the empty template of version 1.0.0 and GetOntology returns the draft.</p>
   * @public
   */
  status: OntologyStatus | undefined;

  /**
   * <p>When the ontology itself last changed. Equal to the ontology's creation time until the first update. The top-level <code>createdAt</code> (from the version fields) is the returned version's creation time, not the ontology's.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The induction that made the ontology. Absent for an ontology CreateOntology made.</p>
   * @public
   */
  ontologyInductionId?: string | undefined;

  /**
   * <p>The source document of the returned version, or the draft of a <code>DRAFT</code> ontology, with or without <code>version</code>. Set only when the request set <code>sourceFormat</code>. Absent otherwise.</p>
   * @public
   */
  source?: string | undefined;

  /**
   * <p>The format of the version's source document. On a <code>DRAFT</code>, <code>TURTLE</code>, the format of the draft. Set whether or not the request asked for <code>source</code>, and a <code>source</code> in the response is in this format. On an AWS managed ontology, it names the format that its template was derived from, but its source is never returned (see <code>sourceFormat</code> on the request).</p>
   * @public
   */
  sourceFormat?: OntologySourceFormat | undefined;

  /**
   * <p>The revision of the draft. Set only for a DRAFT ontology.</p>
   * @public
   */
  revisionId?: string | undefined;

  /**
   * <p>Non-fatal warnings raised while deriving the returned version. On a DRAFT, the warnings from deriving the draft.</p>
   * @public
   */
  validationIssues?: OntologyValidationIssue[] | undefined;
}

/**
 * @public
 */
export interface GetOntologyInductionRequest {
  /**
   * <p>The ID or Amazon Resource Name (ARN) of the ontology induction to return.</p>
   * @public
   */
  ontologyInductionId: string | undefined;
}

/**
 * <p>Details of why an ontology induction is <code>FAILED</code>. Use <code>code</code> to decide how to respond. <code>message</code> is a human-readable description that you shouldn't parse. Both members are always present together.</p>
 * @public
 */
export interface OntologyInductionFailure {
  /**
   * <p>A code that identifies why the induction failed. Codes include the following:</p> <ul> <li> <p> <code>INPUT_UNREADABLE</code> - AWS Context couldn't read an uploaded document.</p> </li> <li> <p> <code>TOO_MANY_DOCUMENTS</code> - The request has more documents than one induction accepts.</p> </li> <li> <p> <code>SEED_INVALID</code> - The seed ontology's source document was deleted, is larger than 400,000 bytes, or doesn't parse.</p> </li> <li> <p> <code>FRAGMENT_EMPTY</code> - The induction found nothing to induce in the documents, and there is no seed to start from.</p> </li> <li> <p> <code>FRAGMENT_FAILED</code> - Inducing from a document failed after retries.</p> </li> <li> <p> <code>DOCUMENT_FILTERED</code> - The model that drafts the ontology refused to process a document.</p> </li> <li> <p> <code>MERGE_FAILED</code> - Merging the results from the documents failed after retries.</p> </li> <li> <p> <code>INDUCED_TOO_LARGE</code> - The draft is larger than the maximum size of an ontology.</p> </li> <li> <p> <code>DRAFT_WRITE_FAILED</code> - AWS Context couldn't save the draft.</p> </li> <li> <p> <code>TIMED_OUT</code> - The induction didn't finish within its time limit.</p> </li> <li> <p> <code>RUN_STOPPED</code> - The run stopped before it finished.</p> </li> </ul> <p>If AWS Context rejects the induced draft, <code>code</code> is the code that CreateOntology reports for the same problem (see <code>OntologyIssueCode</code>), for example <code>RDF_PARSE_ERROR</code> or <code>NO_CLASSES</code>.</p> <p>For <code>INPUT_UNREADABLE</code>, <code>TOO_MANY_DOCUMENTS</code>, <code>SEED_INVALID</code>, <code>FRAGMENT_EMPTY</code>, <code>DOCUMENT_FILTERED</code>, and <code>INDUCED_TOO_LARGE</code>, fix the input, and then start a new induction. For the other codes, start a new induction with the same input. New codes can be added, so handle a code that you don't recognize. Use <code>code</code>, not <code>message</code>, to decide how to respond.</p>
   * @public
   */
  code: string | undefined;

  /**
   * <p>A human-readable description of why the induction failed. Use <code>code</code>, not <code>message</code>, to decide how to respond.</p>
   * @public
   */
  message: string | undefined;
}

/**
 * <p>An uploaded document as recorded.</p>
 * @public
 */
export interface OntologyInductionDocumentSummary {
  /**
   * <p>The document's name, as uploaded.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The document's size in bytes.</p>
   * @public
   */
  sizeBytes?: number | undefined;

  /**
   * <p>The document's content type, as declared in the StartOntologyInduction request. Absent only for an induction started before StartOntologyInduction required a content type.</p>
   * @public
   */
  contentType?: OntologyInductionDocumentContentType | undefined;
}

/**
 * <p>What an induction was started from, as recorded, for starting the same induction again. Never carries document content.</p>
 * @public
 */
export type OntologyInductionInputConfigSummary =
  | OntologyInductionInputConfigSummary.DocumentsMember
  | OntologyInductionInputConfigSummary.$UnknownMember;

/**
 * @public
 */
export namespace OntologyInductionInputConfigSummary {
  /**
   * <p>The documents uploaded in the request, in the order given.</p>
   * @public
   */
  export interface DocumentsMember {
    documents: OntologyInductionDocumentSummary[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    documents?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    documents: (value: OntologyInductionDocumentSummary[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetOntologyInductionResponse {
  /**
   * <p>The ID of the induction, assigned by AWS Context.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ontology induction.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The status of the ontology induction: <code>INDUCING</code> while it runs, then <code>DRAFT</code> once it has created a draft ontology, or <code>FAILED</code>. An induction that CancelOntologyInduction stops is <code>CANCELLED</code>. <code>DRAFT</code>, <code>FAILED</code>, and <code>CANCELLED</code> are final.</p>
   * @public
   */
  status: OntologyInductionStatus | undefined;

  /**
   * <p>Why the induction is FAILED. Absent in every other status.</p>
   * @public
   */
  failure?: OntologyInductionFailure | undefined;

  /**
   * <p>The name the induction's ontology gets, as StartOntologyInduction took it (<code>ontologyName</code>). Once the ontology exists, its current name is GetOntology's.</p>
   * @public
   */
  ontologyName?: string | undefined;

  /**
   * <p>The description the induction's ontology gets (<code>ontologyDescription</code>). Absent when there is none.</p>
   * @public
   */
  ontologyDescription?: string | undefined;

  /**
   * <p>The ontology the induction created. Present exactly when the status is DRAFT: the ontology is created as DRAFT, in the same step that makes the induction DRAFT. Absent while INDUCING, and on a FAILED or CANCELLED induction, which never has an ontology. Returned even after the ontology is deleted.</p>
   * @public
   */
  ontologyId?: string | undefined;

  /**
   * <p>The ARN of <code>ontologyId</code>. Present when it is.</p>
   * @public
   */
  ontologyArn?: string | undefined;

  /**
   * <p>The date and time when the ontology induction was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the ontology induction was last updated. Set when the induction is created, and updated on every change, such as a change of status.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The seed ontology the induction started from. Absent when started without a seed. Returned in every status.</p>
   * @public
   */
  seedOntologyId?: string | undefined;

  /**
   * <p>The prompt that the induction was started with. Absent if the induction was started without a prompt.</p>
   * @public
   */
  prompt?: string | undefined;

  /**
   * <p>What the induction was started from, without the document content.</p>
   * @public
   */
  inputConfig?: OntologyInductionInputConfigSummary | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyRequest {
  /**
   * <p>ARN of the agent context.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyResponse {
  /**
   * <p>ARN of the agent context.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The resource-based policy document.</p>
   * @public
   */
  policy: __AutomaticJsonStringConversion | string | undefined;

  /**
   * <p>Current revision. Pass it to PutResourcePolicy or DeleteResourcePolicy as <code>expectedRevisionId</code>.</p>
   * @public
   */
  revisionId: string | undefined;
}

/**
 * @public
 */
export interface GetTaskRequest {
  /**
   * <p>The agent context, as an ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The ID of the task to return.</p>
   * @public
   */
  taskId: string | undefined;
}

/**
 * @public
 */
export interface GetTaskResponse {
  /**
   * <p>The ID of the task. Pass it as <code>taskId</code> to GetTask or CancelTask.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the task.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The type of the task. It is set by the <code>inputConfiguration</code> member that the task was started with: <code>IMPORT_DATA_DICTIONARY</code>, <code>IMPORT_VERIFIED_QUERIES</code>, or <code>IMPORT_ONTOLOGY</code>.</p>
   * @public
   */
  type: TaskType | undefined;

  /**
   * <p>The status of the task. A task moves from <code>PENDING</code> to <code>IN_PROGRESS</code> and ends <code>COMPLETED</code>, <code>FAILED</code>, or <code>CANCELLED</code>. After CancelTask, it is <code>CANCELLING</code> until it stops.</p>
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * <p>The description of the task, as given to StartTask.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The date and time when the task was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the task was last updated, such as when its status changed. Equal to <code>createdAt</code> until the task first changes.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The code for why the task failed. Present only when <code>status</code> is <code>FAILED</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>GRAPH_NOT_ACTIVE</code> - The agent context was deleted, or was not yet available, while the task ran.</p> </li> <li> <p> <code>ONTOLOGY_INVALID</code> - An ontology is missing, has no loadable source, or its source is unsafe or too large.</p> </li> <li> <p> <code>ONTOLOGY_IMPORT_UNAVAILABLE</code> - An ontology couldn't be imported because of a temporary problem. Start a new task.</p> </li> <li> <p> <code>ONTOLOGY_ALREADY_IMPORTED</code> - This ontology version is already imported into the agent context.</p> </li> </ul>
   * @public
   */
  statusReasonCode?: TaskStatusReasonCode | undefined;

  /**
   * <p>The reason the task failed. Present only when status is FAILED.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>Counts of the documents that the task analyzed and the change sets that it created. The counts are final once the task is <code>COMPLETED</code>, <code>FAILED</code>, or <code>CANCELLED</code>.</p>
   * @public
   */
  statistics?: TaskStatistics | undefined;

  /**
   * <p>A summary of the input that the task was started with. Each document is returned as its name, size, and content type, not its content, and each ontology is returned as its ARN and, if set, its version.</p>
   * @public
   */
  inputConfiguration: TaskInputConfigurationSummary | undefined;

  /**
   * <p>What the task created, in creation order. Set when it finishes.</p>
   * @public
   */
  outputs?: TaskOutput[] | undefined;
}

/**
 * @public
 */
export interface ListAgentContextsRequest {
  /**
   * <p>Maximum number of results per page (upper bound, not a target). Defaults to 50 when absent. The service might return fewer items.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Opaque pagination cursor from a prior response. Omit for the first page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgentContextsResponse {
  /**
   * <p>The agent contexts in your account, as summaries, most recently updated first.</p>
   * @public
   */
  items: AgentContextSummary[] | undefined;

  /**
   * <p>Pagination cursor for the next page. Absent when no more results exist.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChangeSetOperationsRequest {
  /**
   * <p>The change set whose operations to page through, by its opaque instance ID.</p>
   * @public
   */
  changeSetId: string | undefined;

  /**
   * <p>The agent context that owns the change set, as an ID or ARN. Authorization is on this agent context's ARN, and a change set of another agent context is a ResourceNotFoundException.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>Maximum number of operations per page (upper bound, not a target). Defaults to 50. A value outside 1–100 fails with <code>ValidationException</code>.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token from a previous response. Omit it for the first page.</p> <p>The request fails with <code>ValidationException</code>, and you must start again without a token, in these cases:</p> <ul> <li> <p>The token was issued before an <code>UpdateChangeSet</code> edit, and the change set is still <code>PENDING</code>.</p> </li> <li> <p>The token was issued while an edited change set was <code>PENDING</code>, and the change set's status has since changed.</p> </li> <li> <p>The token was issued to another end user or for another change set.</p> </li> </ul> <p>On an <code>ACL_RESTRICTED</code> change set, AWS Context checks access before it reads the token, so a caller without access gets <code>AccessDeniedException</code> whatever token it sends. For an allowed end user, the token also carries the access decision, which expires after a few minutes. AWS Context then checks access again before it returns the page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChangeSetOperationsResponse {
  /**
   * <p>This page of the change set's operations.</p>
   * @public
   */
  items: ChangeSetOperation[] | undefined;

  /**
   * <p>Pagination cursor for the next page. Absent when no more operations remain.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChangeSetsRequest {
  /**
   * <p>The agent context whose change sets you want to list, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The status of the change sets to list, for example <code>PUBLISHED</code>. Required. A request lists one status, so to list several statuses, make one request for each. If you specify a value that isn't listed, the request fails with <code>ValidationException</code>.</p>
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * <p>The <code>accessControl</code> value to list change sets for. If you omit it, every change set in the status is listed, each with its <code>accessControl</code>. If you specify a value that isn't listed, the request fails with <code>ValidationException</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>The activity that generated the change sets to list, for example <code>ENTITY_RESOLUTION</code>. If you omit it, change sets from every activity are listed. If you specify a value that isn't listed, the request fails with <code>ValidationException</code>. A change set without a <code>generatedBy</code>, for example one that AWS Context wrote when it loaded an ontology's schema, matches no value.</p> <p>Valid values:</p> <ul> <li> <p> <code>DATA_SOURCE_EXTRACTION</code> - AWS Context extracted the content from a connected data source with a model, for example from the documents of an Amazon Bedrock knowledge base.</p> </li> <li> <p> <code>DATA_SOURCE_INGESTION</code> - AWS Context ingested content from a connected data source as a repeatable projection of the source, such as an AWS Glue Data Catalog sync.</p> </li> <li> <p> <code>ENTITY_RESOLUTION</code> - AWS Context merged duplicate entities into one canonical entity.</p> </li> <li> <p> <code>ONTOLOGY_GROUNDING</code> - AWS Context linked an ontology class to the data entities that instantiate it.</p> </li> <li> <p> <code>TRACE_ANALYSIS</code> - AWS Context derived skills and instructions from recorded agent sessions.</p> </li> <li> <p> <code>IMPORT_DATA_DICTIONARY_TASK</code> - An <code>IMPORT_DATA_DICTIONARY</code> task wrote the content. Change sets from earlier <code>IMPORT_VERIFIED_QUERIES</code> tasks can also carry this value.</p> </li> <li> <p> <code>IMPORT_VERIFIED_QUERIES_TASK</code> - An <code>IMPORT_VERIFIED_QUERIES</code> task wrote the content.</p> </li> <li> <p> <code>IMPORT_ONTOLOGY_TASK</code> - An <code>IMPORT_ONTOLOGY</code> task imported an ontology.</p> </li> <li> <p> <code>DIRECT_MODIFICATION</code> - A person, an agent, or an application called <code>CreateChangeSet</code> directly.</p> </li> </ul>
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * <p>Maximum number of results per page (upper bound, not a target). The service might return fewer.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Opaque pagination cursor from a prior response. Omit for the first page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChangeSetsResponse {
  /**
   * <p>The change set summaries. Always present, and empty when there are none. Stop paging when <code>nextToken</code> is absent, not when a page is short.</p>
   * @public
   */
  items: ChangeSetSummary[] | undefined;

  /**
   * <p>Pagination cursor for the next page. Absent when no more results exist.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListConnectionsRequest {
  /**
   * <p>Maximum number of results per page (upper bound, not a target). Defaults to 50 when absent. The service might return fewer items.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Opaque pagination cursor from a prior response. Omit for the first page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListConnectionsResponse {
  /**
   * <p>The connections in your account, as summaries. Always present, and empty when the account has no connections.</p>
   * @public
   */
  items: ConnectionSummary[] | undefined;

  /**
   * <p>Pagination cursor for the next page. Absent when no more results exist.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCurationPoliciesRequest {
  /**
   * <p>The agent context whose associated policies you want to list, by its ID or ARN. If you omit it, every policy in your account is listed.</p>
   * @public
   */
  agentContextId?: string | undefined;

  /**
   * <p>Return only policies with this status. If you omit it, policies in both statuses are returned.</p> <p>Valid values:</p> <ul> <li> <p> <code>DRAFT</code> - Policies that have never been published.</p> </li> <li> <p> <code>ACTIVE</code> - Policies with a published version.</p> </li> </ul>
   * @public
   */
  status?: CurationPolicyStatusFilter | undefined;

  /**
   * <p>Maximum number of results per page (upper bound, not a target). The service might return fewer. Defaults to 50. A value outside 1–100 fails with <code>ValidationException</code>.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Opaque pagination cursor from a prior response. Omit for the first page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A summary of a curation policy, as returned by ListCurationPolicies. It omits the full resource's <code>description</code> and <code>policyDocument</code>. Get those with GetCurationPolicy.</p>
 * @public
 */
export interface CurationPolicySummary {
  /**
   * <p>The ID of the curation policy. Requests take it as <code>curationPolicyId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the curation policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the curation policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).</p>
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * <p>An opaque revision token for the working copy. Pass it as <code>revisionId</code> on <code>UpdateCurationPolicy</code>. The update applies only if the token still matches the current working copy.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The date and time when the curation policy was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with <code>statusReasonCode</code> <code>REQUEST_EXPIRED</code>. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this policy are never rejected automatically.</p>
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * <p>The policy's status.</p> <p>Valid values:</p> <ul> <li> <p> <code>DRAFT</code> - The policy has never been published, so no agent context enforces it.</p> </li> <li> <p> <code>ACTIVE</code> - The policy has a published version, which the agent contexts associated with it enforce.</p> </li> <li> <p> <code>DELETED</code> - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.</p> </li> </ul>
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * @public
 */
export interface ListCurationPoliciesResponse {
  /**
   * <p>The matching policies, as summaries: the agent context's associated policies, or every policy in your account when <code>agentContextId</code> is omitted, in no particular order. The account-wide list is eventually consistent, so a policy created moments ago might be missing. Always present, and empty when there are none.</p>
   * @public
   */
  items: CurationPolicySummary[] | undefined;

  /**
   * <p>Pagination cursor for the next page. Absent when no more results exist.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCurationProposalsRequest {
  /**
   * <p>The agent context whose proposals you want to list, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The status to scope the queue to, for example, PENDING_REVIEW for the review queue. Required: a request lists one status, so list each status you want in its own request.</p> <p>Valid values:</p> <ul> <li> <p> <code>PENDING_REVIEW</code> - Waiting for a curator's decision. The only status Accept and Reject act on.</p> </li> <li> <p> <code>APPROVED</code> - A curator accepted it. Its change set is published or publishing.</p> </li> <li> <p> <code>REJECTED</code> - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window passed with no decision (<code>statusReasonCode</code> REQUEST_EXPIRED).</p> </li> <li> <p> <code>SUPERSEDED</code> - A newer proposal for the same document replaced it.</p> </li> <li> <p> <code>FAILED</code> - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it again.</p> </li> <li> <p> <code>PUBLISHING</code> - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.</p> </li> <li> <p> <code>ARCHIVED</code> - The connection that produced it was removed from the agent context. <code>statusReason.code</code> is CONNECTION_REMOVED.</p> </li> </ul>
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * <p>The <code>accessControl</code> value to list proposals for. If you omit it, every proposal in the status is listed, each with its <code>accessControl</code>. If you specify a value that isn't listed, the request fails with <code>ValidationException</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>Maximum number of results per page (upper bound, not a target). The service might return fewer. Defaults to 50. A value outside 1–100 fails with <code>ValidationException</code>.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Opaque pagination cursor from a prior response. Omit for the first page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>A summary of a curation proposal, as returned by ListCurationProposals.</p>
 * @public
 */
export interface CurationProposalSummary {
  /**
   * <p>The change set this proposal reviews. UpdateChangeSet edits that change set in place, so this ID never changes.</p>
   * @public
   */
  changeSetId: string | undefined;

  /**
   * <p>A one-line English title that AWS Context composes for the proposal, at most 1,024 characters. For example, <code>Add 'orders' and 2 more entities, and 20 relationships</code>, <code>Add 'orders → customers' and 2 more relationships</code>, or <code>Associate ontology 'my-ontology' version 2</code>. The title names the lead node (the node that starts the most edges, otherwise the first node) by its name, or by its ID if it has no name. For an edge-only change, it names the lead relationship's two node IDs. For an ontology load, it names the ontology ID and version. The title is for display only. It is not translated and is not meant to be parsed.</p> <p>For an <code>ACL_RESTRICTED</code> change set (see <code>accessControl</code>), the title contains only the verb and the counts, with no node, edge, type, or ontology. The title is absent when the change set is unreadable or has nothing to describe, such as a change set that records a connection's removal. A node name or ID, ontology ID, or ontology version longer than 128 characters is truncated to 128 characters, ending in <code>…</code>.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The activity that generated the change set (see <code>Activity</code>). This member can be absent, so handle a proposal that has no activity. For example, it's absent when the change set is unreadable, when AWS Context wrote the change set to load an ontology's schema, when the change set records a connection's removal, and when this API version doesn't recognize the activity.</p>
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * <p>An opaque revision token. Pass it back as <code>revisionId</code> when you accept or reject the proposal.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The status of the curation proposal, such as <code>PENDING_REVIEW</code> while it waits for a decision, <code>APPROVED</code> or <code>REJECTED</code> once it is decided, or <code>ARCHIVED</code> when the connection that produced it was removed from the agent context. New values can be added, so handle a status that you don't recognize.</p> <p>Valid values:</p> <ul> <li> <p> <code>PENDING_REVIEW</code> - Waiting for a curator's decision. The only status Accept and Reject act on.</p> </li> <li> <p> <code>APPROVED</code> - A curator accepted it. Its change set is published or publishing.</p> </li> <li> <p> <code>REJECTED</code> - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window passed with no decision (<code>statusReasonCode</code> REQUEST_EXPIRED).</p> </li> <li> <p> <code>SUPERSEDED</code> - A newer proposal for the same document replaced it.</p> </li> <li> <p> <code>FAILED</code> - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it again.</p> </li> <li> <p> <code>PUBLISHING</code> - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.</p> </li> <li> <p> <code>ARCHIVED</code> - The connection that produced it was removed from the agent context. <code>statusReason.code</code> is CONNECTION_REMOVED.</p> </li> </ul>
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * <p>Why the service decided the proposal, when it did: REQUEST_EXPIRED when a holding policy's auto-reject window passed with no decision. Absent when a curator decided it.</p> <p>Valid values:</p> <ul> <li> <p> <code>REQUEST_EXPIRED</code> - The auto-reject window of a policy that held the proposal passed with no decision, so the service rejected it.</p> </li> <li> <p> <code>CONNECTION_REMOVED</code> - The connection was removed from the agent context. AWS Context removes the data that only that connection produced, and archives the connection's pending proposals.</p> </li> </ul>
   * @public
   */
  statusReasonCode?: StatusReasonCode | undefined;

  /**
   * <p>Who can read the authorizing change set's content. See <code>AccessControl</code>. If the value is <code>ACL_RESTRICTED</code>, <code>ListChangeSetOperations</code> on <code>changeSetId</code> returns the operations only to an allowed end user. Any other caller gets <code>AccessDeniedException</code>, and <code>GetChangeSet</code> returns only metadata, and the proposal's title has no node names or edge endpoints. The service returns <code>accessControl</code> on every proposal.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The date and time when the review window closes, which is when a holding policy's <code>autoRejectAfterSeconds</code> elapses. If no curator has decided the proposal by then, AWS Context rejects it with <code>statusReasonCode</code> <code>REQUEST_EXPIRED</code>. Present only while <code>status</code> is <code>PENDING_REVIEW</code> and a holding policy set a window. Absent on every other status.</p>
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * <p>The date and time when the curation proposal was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the curation proposal was last updated, such as when its change set was edited or the proposal was decided. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Why AWS Context closed the proposal. Set on an <code>ARCHIVED</code> proposal. Absent otherwise.</p>
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * <p>The proposal's opaque instance ID. Requests take it as <code>curationProposalId</code>.</p>
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface ListCurationProposalsResponse {
  /**
   * <p>The curation proposals, as summaries. Always present, and empty when there are none.</p>
   * @public
   */
  items: CurationProposalSummary[] | undefined;

  /**
   * <p>Pagination cursor for the next page. Absent when no more results exist.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOntologiesRequest {
  /**
   * <p>The maximum number of ontology summaries to return in one page, 1–100. Defaults to 50. A value outside this range fails with ValidationException. AWS Context doesn't clamp it.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Opaque continuation token from a prior response's nextToken. Omit on the first page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Identity, status, DEFAULT-version summary and type counts for one ontology, ordered by ontology ID. Doesn't include the template, which can be up to 2,000,000 characters. Call GetOntology for one ontology's detail.</p>
 * @public
 */
export interface OntologySummary {
  /**
   * <p>The ID of the ontology, assigned by AWS Context.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the ontology. Always present: every listed ontology is customer-owned, so its ARN includes the account.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The ontology's current display name. Present on every summary: only customer-owned ontologies are listed, and each has a name.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The description. Absent when the ontology has none.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The ontology's status. PUBLISHED for every ontology CreateOntology made.</p>
   * @public
   */
  status: OntologyStatus | undefined;

  /**
   * <p>When the ontology last changed. Equal to its creation time until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The induction that made the ontology. Absent for an ontology CreateOntology made.</p>
   * @public
   */
  ontologyInductionId?: string | undefined;

  /**
   * <p>The current DEFAULT version. While an induced ontology is DRAFT, its version 1.0.0, which has an empty template and no source until you publish the ontology in the AWS Context console.</p>
   * @public
   */
  defaultVersion?: string | undefined;

  /**
   * <p>When that version was published as the DEFAULT. Absent while the ontology is DRAFT: a DRAFT ontology stays a draft until you publish it in the AWS Context console.</p>
   * @public
   */
  publishedAt?: Date | undefined;

  /**
   * <p>Number of node types in the DEFAULT version's template. Absent for an ontology created before counts were stored.</p>
   * @public
   */
  nodeTypeCount?: number | undefined;

  /**
   * <p>Number of edge types in the DEFAULT version's template. Absent for an ontology created before counts were stored.</p>
   * @public
   */
  edgeTypeCount?: number | undefined;
}

/**
 * @public
 */
export interface ListOntologiesResponse {
  /**
   * <p>One entry for each ontology that you own. Always present, and empty when you have none.</p>
   * @public
   */
  items: OntologySummary[] | undefined;

  /**
   * <p>The token for the next page of results. Pass it as <code>nextToken</code> in your next request. Absent on the last page. Treat the token as opaque.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOntologyInductionsRequest {
  /**
   * <p>The maximum number of inductions to return in one page, from 1 to 100. Defaults to 50.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Opaque continuation token from a prior response's nextToken. Omit on the first page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>One induction in a ListOntologyInductions page. Never carries the induced document.</p>
 * @public
 */
export interface OntologyInductionSummary {
  /**
   * <p>The ID of the induction, assigned by AWS Context.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ontology induction.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name the induction's ontology gets, as StartOntologyInduction took it (<code>ontologyName</code>). Renaming the ontology in the AWS Context console does not change this value: GetOntology and ListOntologies return its current name.</p>
   * @public
   */
  ontologyName?: string | undefined;

  /**
   * <p>The description the induction's ontology gets (<code>ontologyDescription</code>). Absent when there is none.</p>
   * @public
   */
  ontologyDescription?: string | undefined;

  /**
   * <p>The ontology the induction created. Present exactly when the status is DRAFT: the ontology is created as DRAFT, in the same step that makes the induction DRAFT. Absent while INDUCING, and on a FAILED or CANCELLED induction, which never has an ontology.</p>
   * @public
   */
  ontologyId?: string | undefined;

  /**
   * <p>The ARN of <code>ontologyId</code>. Present when it is.</p>
   * @public
   */
  ontologyArn?: string | undefined;

  /**
   * <p>The status of the ontology induction: <code>INDUCING</code> while it runs, then <code>DRAFT</code> once it has created a draft ontology, or <code>FAILED</code>. An induction that CancelOntologyInduction stops is <code>CANCELLED</code>. <code>DRAFT</code>, <code>FAILED</code>, and <code>CANCELLED</code> are final.</p>
   * @public
   */
  status: OntologyInductionStatus | undefined;

  /**
   * <p>The date and time when the ontology induction was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the ontology induction was last updated. Set when the induction is created, and updated on every change, such as a change of status.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListOntologyInductionsResponse {
  /**
   * <p>The ontology inductions in your account. Always present, and empty when there are none.</p>
   * @public
   */
  items: OntologyInductionSummary[] | undefined;

  /**
   * <p>The token for the next page of results. Absent on the last page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * <p>The ARN of the resource whose tags you want to list.</p>
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * <p>The resource's tags, including any <code>aws:</code> system tags. Empty when the resource has no tags.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListTasksRequest {
  /**
   * <p>The agent context, as an ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>Specify a status to list only the tasks with that status.</p>
   * @public
   */
  status?: TaskStatus | undefined;

  /**
   * <p>Specify a type to list only the tasks of that type.</p>
   * @public
   */
  type?: TaskType | undefined;

  /**
   * <p>The maximum number of tasks to return in one page, from 1–100. The service can return fewer. Defaults to 20. A value outside 1–100 fails with <code>ValidationException</code>.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>The pagination token from a previous ListTasks response. Omit it for the first page, and keep the <code>status</code> and <code>type</code> filters the same on every page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * <p>Summary information about a task, as returned by ListTasks: its ID, ARN, agent context, type, status, description, timestamps, status reason code and message, and statistics. It omits the task's input configuration and outputs, which GetTask returns.</p>
 * @public
 */
export interface TaskSummary {
  /**
   * <p>The ID of the task. Pass it as <code>taskId</code> to GetTask or CancelTask.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the task.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The type of the task. It is set by the <code>inputConfiguration</code> member that the task was started with: <code>IMPORT_DATA_DICTIONARY</code>, <code>IMPORT_VERIFIED_QUERIES</code>, or <code>IMPORT_ONTOLOGY</code>.</p>
   * @public
   */
  type: TaskType | undefined;

  /**
   * <p>The status of the task. A task moves from <code>PENDING</code> to <code>IN_PROGRESS</code> and ends <code>COMPLETED</code>, <code>FAILED</code>, or <code>CANCELLED</code>. After CancelTask, it is <code>CANCELLING</code> until it stops.</p>
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * <p>The description of the task, as given to StartTask.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The date and time when the task was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the task was last updated, such as when its status changed. Equal to <code>createdAt</code> until the task first changes.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The code for why the task failed. Present only when <code>status</code> is <code>FAILED</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>GRAPH_NOT_ACTIVE</code> - The agent context was deleted, or was not yet available, while the task ran.</p> </li> <li> <p> <code>ONTOLOGY_INVALID</code> - An ontology is missing, has no loadable source, or its source is unsafe or too large.</p> </li> <li> <p> <code>ONTOLOGY_IMPORT_UNAVAILABLE</code> - An ontology couldn't be imported because of a temporary problem. Start a new task.</p> </li> <li> <p> <code>ONTOLOGY_ALREADY_IMPORTED</code> - This ontology version is already imported into the agent context.</p> </li> </ul>
   * @public
   */
  statusReasonCode?: TaskStatusReasonCode | undefined;

  /**
   * <p>The reason the task failed. Present only when status is FAILED.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>Counts of the documents that the task analyzed and the change sets that it created. The counts are final once the task is <code>COMPLETED</code>, <code>FAILED</code>, or <code>CANCELLED</code>.</p>
   * @public
   */
  statistics?: TaskStatistics | undefined;
}

/**
 * @public
 */
export interface ListTasksResponse {
  /**
   * <p>The tasks. Always present, and empty when there are none.</p>
   * @public
   */
  items: TaskSummary[] | undefined;

  /**
   * <p>The token for the next page of results. Absent on the last page.</p>
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * <p>ARN of the agent context to attach the policy to.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The resource-based policy document.</p>
   * @public
   */
  policy: __AutomaticJsonStringConversion | string | undefined;

  /**
   * <p>The revision that you last read. The write succeeds only if it matches the stored revision.</p>
   * @public
   */
  expectedRevisionId?: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyResponse {
  /**
   * <p>ARN of the agent context.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>Revision of the stored policy after this call.</p>
   * @public
   */
  revisionId: string | undefined;
}

/**
 * @public
 */
export interface PutTraceRequest {
  /**
   * <p>The agent session this trace belongs to and the grouping key: multiple PutTrace calls with the same <code>sessionId</code> are one session. Optional. If you omit it, the service generates one and returns it in the response. It is not the <code>traceId</code>: an OTLP batch carries many trace_ids under one session.</p>
   * @public
   */
  sessionId?: string | undefined;

  /**
   * <p>Makes the call idempotent. A retry with the same token and the same request returns the same <code>sessionId</code> and does not write the traces again. Reusing the token fails with <code>ValidationException</code> if the request is different, or if another caller reuses it when <code>accessControlConfig</code> names no entries. A token is honored for 8 hours after its first use. When <code>accessControlConfig</code> names no entries and the caller's end user cannot be resolved at the time of the retry, the retry fails with <code>ValidationException</code> even if the first attempt stored traces. To complete them, resend with explicit entries under a new token.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The format of the documents in <code>traceDocuments</code>. Valid values:</p> <ul> <li> <p> <code>OTEL</code> - OpenTelemetry traces in OTLP/JSON.</p> </li> <li> <p> <code>ANTHROPIC</code> - Claude Code session logs, one log line per document.</p> </li> <li> <p> <code>BEDROCK_CONVERSE</code> - Amazon Bedrock Converse messages, one message (<code>role</code> and <code>content</code>) per document, in conversation order.</p> </li> <li> <p> <code>KIRO</code> - Kiro IDE or Kiro CLI session logs.</p> </li> </ul>
   * @public
   */
  format: TraceFormat | undefined;

  /**
   * <p>The raw trace documents, in the trace schema that <code>format</code> selects. You can send 1–100 documents per call, and each document can be up to 5 MiB (5,242,880 bytes) before encoding. If you use an AWS SDK, pass each document's raw bytes. If you call PutTrace through the agent context's MCP server or another JSON client, send each document as a base64-encoded string.</p>
   * @public
   */
  traceDocuments: Uint8Array[] | undefined;

  /**
   * <p>The ARNs of the agent contexts that the traces are about: 1–10 <code>agent-context/</code> ARNs that name at most 5 distinct agent contexts, in this Region and partition, all in your account. If you name more, the request fails with <code>ValidationException</code>. AWS Context authorizes <code>context:PutTrace</code> once for each agent context. If any authorization is denied, the whole call fails with <code>AccessDeniedException</code>, and nothing is stored. After authorization, if trace analysis is disabled for an agent context, the call fails with <code>ValidationException</code>, and nothing is stored.</p>
   * @public
   */
  agentContextArns: string[] | undefined;

  /**
   * <p>Client-supplied key-value pairs, stored with the traces as-is. The key <code>analysisMode</code> is reserved. A request that sets it fails with <code>AccessDeniedException</code>.</p>
   * @public
   */
  traceMetadata?: Record<string, string> | undefined;

  /**
   * <p>The principals who can see the insights that AWS Context generates from the traces. If you provide entries, the caller is not included unless an entry names it.</p> <p>If you provide no entries (<code>accessControlConfig</code> absent, or <code>accessControlList</code> absent or empty), only the end user that the caller's trusted identity propagation session names can see the insights. If the session names no end user, or there is no session, the call fails with <code>ValidationException</code> and stores nothing. In that case, name the principals, or send <code>ALLOW</code> for <code>*</code> so that every reader of the agent contexts can see the insights.</p> <p>An entry other than <code>*</code> without <code>principalType</code>, a <code>principalId</code> that is not valid Unicode, or entries that total more than 65,536 bytes of UTF-8 are rejected with <code>ValidationException</code>. AWS Context stores principal IDs as given and does not verify them against a directory. A session's access control is the union of its traces' entries. A call that would take that union over 100 entries, or over 65,536 bytes of UTF-8, fails with <code>ValidationException</code> and stores nothing.</p>
   * @public
   */
  accessControlConfig?: AccessControlConfig | undefined;
}

/**
 * @public
 */
export interface PutTraceResponse {
  /**
   * <p>The session ID for the traces: the <code>sessionId</code> that you specified, or one that AWS Context generated if you omitted it. A successful response means that AWS Context stored every document. A failed call might leave some documents stored. To store the rest without duplicates, retry with the same <code>clientToken</code>.</p>
   * @public
   */
  sessionId: string | undefined;
}

/**
 * @public
 */
export interface RejectCurationProposalRequest {
  /**
   * <p>The ID of the proposal to reject.</p>
   * @public
   */
  curationProposalId: string | undefined;

  /**
   * <p>The agent context that the proposal belongs to, by its ID or ARN. If the proposal belongs to another agent context, the request fails with <code>ResourceNotFoundException</code>.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The revisionId the curator observed. A mismatch means a stale view.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to make the request idempotent. For 8 hours, a retry with the same token returns the rejected proposal, and the same token used with another proposal returns a <code>ValidationException</code>.</p>
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * <p>The proposal after this call, in its new status.</p>
 * @public
 */
export interface RejectCurationProposalResponse {
  /**
   * <p>The change set this proposal reviews. UpdateChangeSet edits that change set in place, so this ID never changes.</p>
   * @public
   */
  changeSetId: string | undefined;

  /**
   * <p>A one-line English title that AWS Context composes for the proposal, at most 1,024 characters. For example, <code>Add 'orders' and 2 more entities, and 20 relationships</code>, <code>Add 'orders → customers' and 2 more relationships</code>, or <code>Associate ontology 'my-ontology' version 2</code>. The title names the lead node (the node that starts the most edges, otherwise the first node) by its name, or by its ID if it has no name. For an edge-only change, it names the lead relationship's two node IDs. For an ontology load, it names the ontology ID and version. The title is for display only. It is not translated and is not meant to be parsed.</p> <p>For an <code>ACL_RESTRICTED</code> change set (see <code>accessControl</code>), the title contains only the verb and the counts, with no node, edge, type, or ontology. The title is absent when the change set is unreadable or has nothing to describe, such as a change set that records a connection's removal. A node name or ID, ontology ID, or ontology version longer than 128 characters is truncated to 128 characters, ending in <code>…</code>.</p>
   * @public
   */
  title?: string | undefined;

  /**
   * <p>The activity that generated the change set (see <code>Activity</code>). This member can be absent, so handle a proposal that has no activity. For example, it's absent when the change set is unreadable, when AWS Context wrote the change set to load an ontology's schema, when the change set records a connection's removal, and when this API version doesn't recognize the activity.</p>
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * <p>An opaque revision token. Pass it back as <code>revisionId</code> when you accept or reject the proposal.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The status of the curation proposal, such as <code>PENDING_REVIEW</code> while it waits for a decision, <code>APPROVED</code> or <code>REJECTED</code> once it is decided, or <code>ARCHIVED</code> when the connection that produced it was removed from the agent context. New values can be added, so handle a status that you don't recognize.</p> <p>Valid values:</p> <ul> <li> <p> <code>PENDING_REVIEW</code> - Waiting for a curator's decision. The only status Accept and Reject act on.</p> </li> <li> <p> <code>APPROVED</code> - A curator accepted it. Its change set is published or publishing.</p> </li> <li> <p> <code>REJECTED</code> - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window passed with no decision (<code>statusReasonCode</code> REQUEST_EXPIRED).</p> </li> <li> <p> <code>SUPERSEDED</code> - A newer proposal for the same document replaced it.</p> </li> <li> <p> <code>FAILED</code> - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it again.</p> </li> <li> <p> <code>PUBLISHING</code> - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.</p> </li> <li> <p> <code>ARCHIVED</code> - The connection that produced it was removed from the agent context. <code>statusReason.code</code> is CONNECTION_REMOVED.</p> </li> </ul>
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * <p>Why the service decided the proposal, when it did: REQUEST_EXPIRED when a holding policy's auto-reject window passed with no decision. Absent when a curator decided it.</p> <p>Valid values:</p> <ul> <li> <p> <code>REQUEST_EXPIRED</code> - The auto-reject window of a policy that held the proposal passed with no decision, so the service rejected it.</p> </li> <li> <p> <code>CONNECTION_REMOVED</code> - The connection was removed from the agent context. AWS Context removes the data that only that connection produced, and archives the connection's pending proposals.</p> </li> </ul>
   * @public
   */
  statusReasonCode?: StatusReasonCode | undefined;

  /**
   * <p>Who can read the authorizing change set's content. See <code>AccessControl</code>. If the value is <code>ACL_RESTRICTED</code>, <code>ListChangeSetOperations</code> on <code>changeSetId</code> returns the operations only to an allowed end user. Any other caller gets <code>AccessDeniedException</code>, and <code>GetChangeSet</code> returns only metadata, and the proposal's title has no node names or edge endpoints. The service returns <code>accessControl</code> on every proposal.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The date and time when the review window closes, which is when a holding policy's <code>autoRejectAfterSeconds</code> elapses. If no curator has decided the proposal by then, AWS Context rejects it with <code>statusReasonCode</code> <code>REQUEST_EXPIRED</code>. Present only while <code>status</code> is <code>PENDING_REVIEW</code> and a holding policy set a window. Absent on every other status.</p>
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * <p>The date and time when the curation proposal was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the curation proposal was last updated, such as when its change set was edited or the proposal was decided. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>Why AWS Context closed the proposal. Set on an <code>ARCHIVED</code> proposal. Absent otherwise.</p>
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * <p>The proposal's opaque instance ID. Requests take it as <code>curationProposalId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The policies that routed this change set to review (the <code>HOLD_FOR_REVIEW</code> entries in the change set's evaluation). Absent if none held it.</p>
   * @public
   */
  triggeringPolicies?: TriggeringPolicy[] | undefined;
}

/**
 * <p>The value a condition compares with: a list for <code>in</code>, a single value otherwise.</p>
 * @public
 */
export type FilterValue =
  | FilterValue.BooleanValueMember
  | FilterValue.NumberValueMember
  | FilterValue.StringListValueMember
  | FilterValue.StringValueMember
  | FilterValue.$UnknownMember;

/**
 * @public
 */
export namespace FilterValue {
  /**
   * <p>A string, 1 to 2,048 characters.</p>
   * @public
   */
  export interface StringValueMember {
    stringValue: string;
    numberValue?: never;
    booleanValue?: never;
    stringListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A number. It must be finite.</p>
   * @public
   */
  export interface NumberValueMember {
    stringValue?: never;
    numberValue: number;
    booleanValue?: never;
    stringListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A Boolean value.</p>
   * @public
   */
  export interface BooleanValueMember {
    stringValue?: never;
    numberValue?: never;
    booleanValue: boolean;
    stringListValue?: never;
    $unknown?: never;
  }

  /**
   * <p>A list of 1 to 50 strings, each 1 to 2,048 characters. Valid only for an <code>in</code> condition.</p>
   * @public
   */
  export interface StringListValueMember {
    stringValue?: never;
    numberValue?: never;
    booleanValue?: never;
    stringListValue: string[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    stringValue?: never;
    numberValue?: never;
    booleanValue?: never;
    stringListValue?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    stringValue: (value: string) => T;
    numberValue: (value: number) => T;
    booleanValue: (value: boolean) => T;
    stringListValue: (value: string[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>An attribute key and the value to compare it with.</p>
 * @public
 */
export interface FilterAttribute {
  /**
   * <p>The name of the attribute to compare. 1 to 128 characters, with no whitespace or backtick characters.</p>
   * @public
   */
  key: string | undefined;

  /**
   * <p>The value to compare the attribute with. Use <code>stringListValue</code> for an <code>in</code> condition, and <code>stringValue</code>, <code>numberValue</code>, or <code>booleanValue</code> for any other condition.</p>
   * @public
   */
  value: FilterValue | undefined;
}

/**
 * <p>One SearchAgentContext result.</p>
 * @public
 */
export interface SearchAgentContextResultEntity {
  /**
   * <p>Identifier of the matched node. Set when this result is a node (at most one of nodeId or edgeId).</p>
   * @public
   */
  nodeId?: string | undefined;

  /**
   * <p>Identifier of the matched edge, set when this result is an edge (at most one of nodeId or edgeId). Edge search isn't supported, so AWS Context doesn't set this member. An edge document indexed by a custom ontology is returned with neither nodeId nor edgeId set.</p>
   * @public
   */
  edgeId?: EdgeIdentifier | undefined;

  /**
   * <p>Specifies whether this result is a node or an edge. Valid values:</p> <ul> <li> <p> <code>NODE</code> - The result is a node. This is the only value that AWS Context returns.</p> </li> <li> <p> <code>EDGE</code> - The result is an edge.</p> </li> </ul>
   * @public
   */
  entityType: EntityType | undefined;

  /**
   * <p>Human-readable description or summary of the entity.</p>
   * @public
   */
  summary?: string | undefined;

  /**
   * <p>Relevance score indicating how well this entity matches the query.</p>
   * @public
   */
  score: number | undefined;

  /**
   * <p>Arbitrary key-value properties stored on the entity.</p>
   * @public
   */
  properties?: Record<string, AnyValue> | undefined;
}

/**
 * <p>The response of SearchAgentContext.</p>
 * @public
 */
export interface SearchAgentContextResponse {
  /**
   * <p>Pagination cursor for the next page. Absent when there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The matching entities, ranked by relevance.</p>
   * @public
   */
  items: SearchAgentContextResultEntity[] | undefined;

  /**
   * <p>Present when the end user must authorize access to a third-party resource before the search can run. In that case, <code>items</code> is empty. Show <code>authorizationUrl</code> to the end user, and retry after the user consents. Through the agent context's MCP server, you receive this as an MCP elicitation request that contains the URL.</p>
   * @public
   */
  authorizationRequired?: AuthorizationRequired | undefined;
}

/**
 * <p>One input document, uploaded in the request. The documents are the material that the ontology is induced from, not an ontology, so they don't use OntologySourceFormat. Only the seed and the induced result are Turtle.</p>
 * @public
 */
export interface OntologyInductionDocument {
  /**
   * <p>The name of the document. Each document in the request needs its own name, and the name only labels the document, whose type <code>contentType</code> sets.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The document's type. Its bytes must be a real document of this type. Otherwise the request fails with ValidationException.</p>
   * @public
   */
  contentType: OntologyInductionDocumentContentType | undefined;

  /**
   * <p>The content of the document, of the type that <code>contentType</code> specifies. Each document can be up to 10,485,760 bytes (10 MiB), and all the documents in the request together up to 10 MiB.</p>
   * @public
   */
  content: Uint8Array | undefined;
}

/**
 * <p>The input to induce an ontology from. Set exactly one member. Currently, the only member is <code>documents</code>, the documents that you upload in the request.</p>
 * @public
 */
export type OntologyInductionInputConfig =
  | OntologyInductionInputConfig.DocumentsMember
  | OntologyInductionInputConfig.$UnknownMember;

/**
 * @public
 */
export namespace OntologyInductionInputConfig {
  /**
   * <p>Documents uploaded in the request.</p>
   * @public
   */
  export interface DocumentsMember {
    documents: OntologyInductionDocument[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    documents?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    documents: (value: OntologyInductionDocument[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface StartOntologyInductionRequest {
  /**
   * <p>A unique, case-sensitive identifier that you provide to make the request idempotent. A retry of the same request with the same token returns the induction that the first request created, and the same token used with a different request returns a <code>ValidationException</code>. If that induction, or the ontology it created, was deleted since, a retry with the token fails with <code>ConflictException</code>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The new ontology's display name.</p>
   * @public
   */
  ontologyName: string | undefined;

  /**
   * <p>Optional. The new ontology's description. An empty string is the same as none.</p>
   * @public
   */
  ontologyDescription?: string | undefined;

  /**
   * <p>The input to induce the ontology from. Set exactly one member.</p>
   * @public
   */
  inputConfig: OntologyInductionInputConfig | undefined;

  /**
   * <p>Optional. An existing ontology to start from, by ID or ARN. If you omit it, AWS Context induces the ontology from the documents alone. The seed must be an ontology that you own, it must be <code>PUBLISHED</code>, and its current version must be derived from a Turtle source document. You also need <code>context:GetOntology</code> permission on the seed. If the seed doesn't exist, the request fails with <code>ResourceNotFoundException</code>. If it can't be used, the request fails with <code>ValidationException</code>. If the seed's source document is deleted while the induction runs, is larger than 400,000 bytes, or doesn't parse, the induction fails with <code>SEED_INVALID</code>.</p>
   * @public
   */
  seedOntologyId?: string | undefined;

  /**
   * <p>Optional. Instructions for the induction.</p>
   * @public
   */
  prompt?: string | undefined;

  /**
   * <p>Tags to add to the induction when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start with <code>aws:</code>. To add tags, you also need <code>context:TagResource</code> permission on the new induction. If you specify more than 50 user tags, the request fails with <code>ServiceQuotaExceededException</code>, as on TagResource. If an AWS Organizations tag policy refuses a tag, the request fails with <code>ValidationException</code>. These tags go on the induction only. <code>ontologyTags</code> go on the ontology.</p>
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * <p>Tags to add to the ontology the induction creates at DRAFT, with the same limits and rules as <code>tags</code>. They are checked here, and supplying them also requires <code>context:TagResource</code> on the new ontology. These tags go on the ontology only. <code>tags</code> go on the induction.</p>
   * @public
   */
  ontologyTags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartOntologyInductionResponse {
  /**
   * <p>The ID of the induction, assigned by AWS Context.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the ontology induction.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>Always INDUCING on a fresh start. The stored status on an idempotent replay. The ontology is created at DRAFT: GetOntologyInduction returns its ID from then on. It stays a draft until you publish it in the AWS Context console.</p>
   * @public
   */
  status: OntologyInductionStatus | undefined;
}

/**
 * <p>A document for a task to read, sent inline in the StartTask request.</p>
 * @public
 */
export interface InputDocument {
  /**
   * <p>The name of the document. The name must be unique within the request.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>You must specify a content type that the task configuration accepts. Otherwise, the request fails with ValidationException.</p>
   * @public
   */
  contentType: DocumentContentType | undefined;

  /**
   * <p>The content of the document. All the documents in one request can total at most 10,485,760 bytes (10 MiB).</p>
   * @public
   */
  content: Uint8Array | undefined;
}

/**
 * <p>Documents of type CSV, JSON, YAML, or MARKDOWN.</p>
 * @public
 */
export interface ImportDataDictionaryTaskConfiguration {
  /**
   * <p>The documents to import the data dictionary from, sent inline: 1–10 documents of type <code>CSV</code>, <code>JSON</code>, <code>YAML</code>, or <code>MARKDOWN</code>, with at most 10,485,760 bytes (10 MiB) of content in total.</p>
   * @public
   */
  documents: InputDocument[] | undefined;
}

/**
 * <p>An ontology to import into the agent context, and optionally the version of it to import.</p>
 * @public
 */
export interface OntologyReference {
  /**
   * <p>An ontology ID or ARN, in the account that owns the agent context.</p>
   * @public
   */
  ontologyId: string | undefined;

  /**
   * <p>The ontology version to import. If you omit it, the task imports the ontology's default version at the time the import runs.</p>
   * @public
   */
  ontologyVersion?: string | undefined;
}

/**
 * <p>The input of a task that imports ontologies into the agent context: 1 to 10 ontologies, imported in the order given.</p>
 * @public
 */
export interface ImportOntologyTaskConfiguration {
  /**
   * <p>The ontologies to import, in import order. Each ARN can appear only once.</p>
   * @public
   */
  ontologies: OntologyReference[] | undefined;
}

/**
 * <p>Documents of type SQL, CSV, JSON, or TXT.</p>
 * @public
 */
export interface ImportVerifiedQueriesTaskConfiguration {
  /**
   * <p>The documents to import the verified queries from, sent inline: 1–10 documents of type <code>SQL</code>, <code>CSV</code>, <code>JSON</code>, or <code>TXT</code>, with at most 10,485,760 bytes (10 MiB) of content in total.</p>
   * @public
   */
  documents: InputDocument[] | undefined;
}

/**
 * <p>What a task does and what it reads: exactly one member, which sets the task's type.</p>
 * @public
 */
export type TaskInputConfiguration =
  | TaskInputConfiguration.ImportDataDictionaryMember
  | TaskInputConfiguration.ImportOntologyMember
  | TaskInputConfiguration.ImportVerifiedQueriesMember
  | TaskInputConfiguration.$UnknownMember;

/**
 * @public
 */
export namespace TaskInputConfiguration {
  /**
   * <p>Imports a data dictionary into the agent context from documents of type <code>CSV</code>, <code>JSON</code>, <code>YAML</code>, or <code>MARKDOWN</code>. The task's type is <code>IMPORT_DATA_DICTIONARY</code>.</p>
   * @public
   */
  export interface ImportDataDictionaryMember {
    importDataDictionary: ImportDataDictionaryTaskConfiguration;
    importVerifiedQueries?: never;
    importOntology?: never;
    $unknown?: never;
  }

  /**
   * <p>Imports verified queries into the agent context from documents of type <code>SQL</code>, <code>CSV</code>, <code>JSON</code>, or <code>TXT</code>. The task's type is <code>IMPORT_VERIFIED_QUERIES</code>.</p>
   * @public
   */
  export interface ImportVerifiedQueriesMember {
    importDataDictionary?: never;
    importVerifiedQueries: ImportVerifiedQueriesTaskConfiguration;
    importOntology?: never;
    $unknown?: never;
  }

  /**
   * <p>Imports one or more ontologies into the agent context. The task's type is <code>IMPORT_ONTOLOGY</code>.</p>
   * @public
   */
  export interface ImportOntologyMember {
    importDataDictionary?: never;
    importVerifiedQueries?: never;
    importOntology: ImportOntologyTaskConfiguration;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    importDataDictionary?: never;
    importVerifiedQueries?: never;
    importOntology?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    importDataDictionary: (value: ImportDataDictionaryTaskConfiguration) => T;
    importVerifiedQueries: (value: ImportVerifiedQueriesTaskConfiguration) => T;
    importOntology: (value: ImportOntologyTaskConfiguration) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface StartTaskRequest {
  /**
   * <p>The agent context, as an ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to ensure that the request completes no more than one time. The token is scoped to your account and the agent context. If you reuse a token on the same agent context with different parameters, the request fails with <code>ValidationException</code>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>A description of the task. Up to 1,024 characters, with no control characters.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>What the task imports. Set exactly one member. The member that you set determines the task's <code>type</code>.</p>
   * @public
   */
  inputConfiguration: TaskInputConfiguration | undefined;

  /**
   * <p>Who can see the content that the task adds to the agent context. AWS Context supports only one entry: <code>ALLOW</code> with <code>principalId</code> <code>*</code>, so that every reader of the agent context can see it. If you omit it or send no entries, AWS Context uses that entry. If you name any other principal, include a <code>DENY</code> entry, or send more than one entry, the request fails with <code>ValidationException</code>, and no task is started.</p>
   * @public
   */
  accessControlConfig?: AccessControlConfig | undefined;
}

/**
 * @public
 */
export interface StartTaskResponse {
  /**
   * <p>The ID of the task. Pass it as <code>taskId</code> to GetTask or CancelTask.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The Amazon Resource Name (ARN) of the task.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The type of the task. It is set by the <code>inputConfiguration</code> member that the task was started with: <code>IMPORT_DATA_DICTIONARY</code>, <code>IMPORT_VERIFIED_QUERIES</code>, or <code>IMPORT_ONTOLOGY</code>.</p>
   * @public
   */
  type: TaskType | undefined;

  /**
   * <p>The status of the task. A task moves from <code>PENDING</code> to <code>IN_PROGRESS</code> and ends <code>COMPLETED</code>, <code>FAILED</code>, or <code>CANCELLED</code>. After CancelTask, it is <code>CANCELLING</code> until it stops.</p>
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * <p>The description of the task, as given to StartTask.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The date and time when the task was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the task was last updated, such as when its status changed. Equal to <code>createdAt</code> until the task first changes.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The code for why the task failed. Present only when <code>status</code> is <code>FAILED</code>.</p> <p>Valid values:</p> <ul> <li> <p> <code>GRAPH_NOT_ACTIVE</code> - The agent context was deleted, or was not yet available, while the task ran.</p> </li> <li> <p> <code>ONTOLOGY_INVALID</code> - An ontology is missing, has no loadable source, or its source is unsafe or too large.</p> </li> <li> <p> <code>ONTOLOGY_IMPORT_UNAVAILABLE</code> - An ontology couldn't be imported because of a temporary problem. Start a new task.</p> </li> <li> <p> <code>ONTOLOGY_ALREADY_IMPORTED</code> - This ontology version is already imported into the agent context.</p> </li> </ul>
   * @public
   */
  statusReasonCode?: TaskStatusReasonCode | undefined;

  /**
   * <p>The reason the task failed. Present only when status is FAILED.</p>
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * <p>Counts of the documents that the task analyzed and the change sets that it created. The counts are final once the task is <code>COMPLETED</code>, <code>FAILED</code>, or <code>CANCELLED</code>.</p>
   * @public
   */
  statistics?: TaskStatistics | undefined;

  /**
   * <p>A summary of the input that the task was started with. Each document is returned as its name, size, and content type, not its content, and each ontology is returned as its ARN and, if set, its version.</p>
   * @public
   */
  inputConfiguration: TaskInputConfigurationSummary | undefined;

  /**
   * <p>What the task created, in creation order. Set when it finishes.</p>
   * @public
   */
  outputs?: TaskOutput[] | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * <p>The ARN of the resource to tag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The tags to add, 1–200 per request. Keys must not start with <code>aws:</code>.</p>
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * <p>The traversal settings for TraverseAgentContext: which edge types to follow, in which direction, and how deep.</p>
 * @public
 */
export interface TraversalStrategy {
  /**
   * <p>Edge types to follow. When omitted, all edge types are traversed.</p>
   * @public
   */
  edgeTypes?: string[] | undefined;

  /**
   * <p>Direction of edge traversal.</p> <p>Valid values:</p> <ul> <li> <p> <code>OUTGOING</code> - Follow edges pointing away from the current node (source -&gt; target).</p> </li> <li> <p> <code>INCOMING</code> - Follow edges pointing toward the current node (target -&gt; source).</p> </li> <li> <p> <code>BOTH</code> - Follow edges in both directions.</p> </li> </ul>
   * @public
   */
  direction: TraversalDirection | undefined;

  /**
   * <p>The maximum traversal depth from the seed node, from 1 to 3.</p>
   * @public
   */
  maxDepth: number | undefined;
}

/**
 * <p>The request for TraverseAgentContext.</p>
 * @public
 */
export interface TraverseAgentContextRequest {
  /**
   * <p>Maximum total neighbors to return per page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Opaque continuation token from a prior response. Omit on the first page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The agent context to traverse, by ID or full Amazon Resource Name (ARN).</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The ID of the seed node to start traversal from.</p>
   * @public
   */
  nodeId: string | undefined;

  /**
   * <p>Traversal directives: which edge types to follow, direction, and max depth.</p>
   * @public
   */
  traversalStrategy: TraversalStrategy | undefined;
}

/**
 * <p>An edge on the path from the seed node to a neighbor node, with the edge's properties.</p>
 * @public
 */
export interface PathEdge {
  /**
   * <p>Edge identity: the (from, to) node pair. Edges have no standalone ID. The edge type, <code>edgeType</code>, is carried in properties.</p>
   * @public
   */
  edgeId: EdgeIdentifier | undefined;

  /**
   * <p>Arbitrary key-value properties stored on this edge.</p>
   * @public
   */
  properties?: Record<string, AnyValue> | undefined;
}

/**
 * <p>A node that the traversal reached from the seed node, with its properties, its depth, and the edges on the path to it from the seed node.</p>
 * @public
 */
export interface NeighborNode {
  /**
   * <p>Unique identifier of the neighbor node.</p>
   * @public
   */
  nodeId: string | undefined;

  /**
   * <p>Arbitrary key-value properties stored on this neighbor node.</p>
   * @public
   */
  properties?: Record<string, AnyValue> | undefined;

  /**
   * <p>The depth at which the traversal found this neighbor (1 = directly connected to seed, 2 = two edges away, and so on).</p>
   * @public
   */
  depth: number | undefined;

  /**
   * <p>The edges along the path from the seed node to this neighbor, preserving traversal order.</p>
   * @public
   */
  pathEdges?: PathEdge[] | undefined;
}

/**
 * <p>The response of TraverseAgentContext.</p>
 * @public
 */
export interface TraverseAgentContextResponse {
  /**
   * <p>Pagination cursor for the next page. Absent when there are no more results.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The neighbors reached from the seed node.</p>
   * @public
   */
  items: NeighborNode[] | undefined;

  /**
   * <p>Present when the end user must authorize access to a third-party resource before the traversal can run. In that case, <code>items</code> is empty. Show <code>authorizationUrl</code> to the end user, and retry after the user consents. Through the agent context's MCP server, you receive this as an MCP elicitation request that contains the URL.</p>
   * @public
   */
  authorizationRequired?: AuthorizationRequired | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * <p>The ARN of the resource to untag.</p>
   * @public
   */
  resourceArn: string | undefined;

  /**
   * <p>The keys of the tags to remove, 1–200 per request.</p>
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * @public
 */
export interface UntagResourceResponse {}

/**
 * @public
 */
export interface UpdateAgentContextRequest {
  /**
   * <p>The agent context to update, by its ID or ARN.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The new name. If you omit it, the name is unchanged.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The new description. Absent leaves the description unchanged. An empty string removes it.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The connection mappings for this agent context, 0–20 entries. If you provide a list, it replaces the stored set: AWS Context removes entries that are not in the list, adds new entries, and overwrites retained entries with exactly the values that you provide, without merging fields. An empty list removes all connection links. If you omit this member, the existing links are unchanged.</p> <p>Each newly referenced connection must exist, be owned by your account, and be <code>ACTIVE</code>. Order is significant. When several connections reach the same AWS Glue Data Catalog table, AWS Context tries the connection mapped first, with its own access, and then the next.</p>
   * @public
   */
  connectionMappings?: ConnectionMapping[] | undefined;

  /**
   * <p>Merged into the agent context's trace analysis settings: an absent member leaves its stored value unchanged. <code>status</code> ENABLED requires a role, supplied here or already on the agent context. A role supplied without <code>status</code> requires the agent context's <code>status</code> to read ENABLED.</p>
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * <p>Merged into the agent context's workforce sign-in settings: an absent member leaves its stored value unchanged. <code>signInUrl</code> replaces the stored URL and reads ENABLED. <code>status</code> DISABLED removes the stored URL. <code>status</code> ENABLED requires a URL, supplied here or already on the agent context.</p>
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * <p>Merged into the agent context's entity resolution settings: an absent member leaves its stored value unchanged.</p>
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * <p>Identity sources to trust in addition to your account. A present list replaces the stored list, <code>[]</code> clears it so only your account is trusted, and an absent field leaves it unchanged. Order is not significant: a list with the stored entries in another order changes nothing. A change takes effect within about a minute.</p>
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * <p>An agent context, as returned by CreateAgentContext, GetAgentContext, and UpdateAgentContext.</p>
 * @public
 */
export interface UpdateAgentContextResponse {
  /**
   * <p>The agent context's opaque ID.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the agent context, in the form <code>arn:&lt;partition&gt;:context:&lt;region&gt;:&lt;account-id&gt;:agent-context/&lt;id&gt;</code>.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the agent context. If you didn't specify a name when you created it, the name is <code>default</code>.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>A human-readable description, if one was set.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The agent context's lifecycle status.</p> <p>Valid values:</p> <ul> <li> <p> <code>CREATING</code> - The agent context is being created.</p> </li> <li> <p> <code>ACTIVE</code> - The agent context is ready to use.</p> </li> <li> <p> <code>UPDATING</code> - The agent context is being updated.</p> </li> <li> <p> <code>DELETING</code> - The agent context is being deleted.</p> </li> <li> <p> <code>FAILED</code> - The agent context failed.</p> </li> </ul>
   * @public
   */
  status: AgentContextStatus | undefined;

  /**
   * <p>The date and time when the agent context was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The agent context's connection mappings.</p>
   * @public
   */
  connectionMappings?: ConnectionMapping[] | undefined;

  /**
   * <p>The agent context's encryption settings.</p>
   * @public
   */
  encryptionConfig: EncryptionConfig | undefined;

  /**
   * <p>The agent context's trace analysis settings.</p>
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * <p>How your employees sign in to this agent context's MCP server through your identity provider (workforce sign-in). <code>status</code> reads ENABLED while a sign-in URL is stored, DISABLED otherwise.</p>
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * <p>The agent context's entity resolution settings. Populated on every response path that returns the resource.</p>
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * <p>The Model Context Protocol (MCP) server URL to give your employees while workforce sign-in is <code>ENABLED</code>. The URL is the agent context's MCP endpoint, with <code>workforceSignInConfig.signInUrl</code> as its <code>login_hint</code> query parameter and the ID that AWS Context assigns to that sign-in URL as its <code>tenantId</code> query parameter. Absent while workforce sign-in is <code>DISABLED</code>.</p>
   * @public
   */
  mcpServerUrl?: string | undefined;

  /**
   * <p>Identity sources this agent context trusts in addition to its owner's account. Absent or empty: only the owner's account is trusted.</p>
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * @public
 */
export interface UpdateChangeSetRequest {
  /**
   * <p>The change set to edit: the <code>changeSetId</code> that GetCurationProposal returns.</p>
   * @public
   */
  changeSetId: string | undefined;

  /**
   * <p>The agent context that the change set belongs to, by its ID or ARN. AWS Context authorizes the request on this agent context's ARN. If the change set belongs to another agent context, the request fails with <code>ResourceNotFoundException</code>.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The change set version that you read with GetChangeSet. The edit applies only if it's still the latest version. Otherwise, the request fails with <code>ConflictException</code>.</p>
   * @public
   */
  changeSetVersion: number | undefined;

  /**
   * <p>A unique, case-sensitive identifier that you provide to make the request idempotent. For 8 hours, a retry of the same request with the same token returns the change set's latest version without writing again, and the same token used for another change set or a different request returns a <code>ValidationException</code>.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>Operations to remove, copied unchanged from <code>ListChangeSetOperations</code>. A retry must resend the same list with the same clientToken.</p>
   * @public
   */
  operationsToRemove: ChangeSetOperation[] | undefined;
}

/**
 * <p>The change set version the edit created. Read its operations with ListChangeSetOperations.</p>
 * @public
 */
export interface UpdateChangeSetResponse {
  /**
   * <p>The agent context's ID.</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The status of the change set. Valid values:</p> <ul> <li> <p> <code>DRAFT</code> - AWS Context is evaluating the change set against the agent context's curation policies.</p> </li> <li> <p> <code>PENDING</code> - Held for review as a curation proposal. While the change set is <code>PENDING</code>, you can remove operations from it with <code>UpdateChangeSet</code>.</p> </li> <li> <p> <code>AUTHORIZED</code> - The change set is approved, and AWS Context is applying it.</p> </li> <li> <p> <code>SUPPRESSED</code> - AWS Context won't apply the change set, because a curation policy denied it or its curation proposal was closed without approval.</p> </li> <li> <p> <code>PUBLISHED</code> - AWS Context applied the change set to the agent context.</p> </li> <li> <p> <code>FAILED</code> - AWS Context couldn't apply the change set.</p> </li> </ul> <p> <code>SUPPRESSED</code> and <code>PUBLISHED</code> are final. A <code>FAILED</code> change set can still change to <code>PUBLISHED</code> or <code>PENDING</code> if AWS Context retries applying it. New values can be added, so handle a status that you don't recognize.</p>
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * <p>The date and time when the change set was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>The date and time when the change set was last updated, such as when its status changed or its operations were edited.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>See <code>AccessControl</code>. The service returns it on every item.</p> <p>Valid values:</p> <ul> <li> <p> <code>ACL_RESTRICTED</code> - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller can read its metadata, and its proposal's <code>title</code> names no nodes or edges.</p> </li> <li> <p> <code>NO_ACL</code> - Every caller can read the content.</p> </li> </ul>
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * <p>The activity that generated the change set. A change set that an <code>IMPORT_ONTOLOGY</code> task writes carries <code>IMPORT_ONTOLOGY_TASK</code>, and one that a <code>CreateChangeSet</code> call makes carries <code>DIRECT_MODIFICATION</code>. A sync of a connected data source's own metadata, such as an AWS Glue Data Catalog sync, carries <code>DATA_SOURCE_INGESTION</code>. To list the change sets that carry a value, filter <code>ListChangeSets</code> on it.</p> <p>This member can be absent, so handle a change set that has no activity. For example, it's absent on a change set that records a connection's removal, on a change set that AWS Context wrote when it loaded an ontology's schema, and on a change set whose activity this API version doesn't recognize.</p>
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * <p>Why AWS Context created or closed the change set, for example because a connection was removed from the agent context. AWS Context keeps it across later status changes, including a curator's decision. Absent when AWS Context gave no reason.</p>
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * <p>The change set's opaque instance ID. Requests take it as <code>changeSetId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The version the edit created. Pass it to the next UpdateChangeSet.</p>
   * @public
   */
  changeSetVersion: number | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionRequest {
  /**
   * <p>The connection to update, by its ID (which starts with <code>conn-</code>) or its ARN.</p>
   * @public
   */
  connectionId: string | undefined;

  /**
   * <p>The new name. If you omit it, the name is unchanged.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The new ingestion scope for the connection. If you omit it, the existing scope is unchanged. The rules of <code>CreateConnectionRequest.scope</code> apply, with the following additions:</p> <ul> <li> <p>A <code>DATABRICKS</code> or <code>SNOWFLAKE</code> scope names at most one <code>databricksCatalog</code> or <code>snowflakeDatabase</code>, unless the existing scope already names each one.</p> </li> <li> <p>If the stored scope has a selector with a <code>glueService</code> segment, the new scope can't be empty. Every selector that it adds must also have a <code>glueService</code> segment. Otherwise, the request fails with <code>ValidationException</code>. You can keep a selector that the stored scope already has, so resending the stored scope unchanged succeeds.</p> </li> </ul>
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * <p>The updated access configuration for the data source. If you omit it, the existing configuration is unchanged. If you provide one, it replaces the stored configuration, including its variant.</p> <p>For <code>DATABRICKS</code> and <code>SNOWFLAKE</code>, a configuration with no variant clears a stored <code>iamRole</code>, and the connection is then returned with no <code>accessConfig</code>.</p> <p>For <code>GLUE_DATA_CATALOG</code> and <code>BEDROCK_KNOWLEDGE_BASE</code>, you cannot add or remove the <code>iamRole</code>. An update that adds an <code>iamRole</code> to a connection stored without one fails with <code>ValidationException</code>. So does an update that provides a configuration without <code>iamRole</code> for a connection that has one. You can replace a stored role with another role. To change how such a connection reads its data source, delete the connection and create it again.</p>
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * <p>The new sync schedule for a <code>DATABRICKS</code> or <code>SNOWFLAKE</code> source. If you omit it, the existing schedule is unchanged. Not accepted for <code>GLUE_DATA_CATALOG</code> and <code>BEDROCK_KNOWLEDGE_BASE</code> connections.</p>
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * <p>The ingestion configuration: the IAM role that a data producer assumes to push data into this connection. Required on every update, so that an existing connection always has an ingestion role that AWS Context can authorize. You must have <code>iam:PassRole</code> permission to pass this role to the data producer, and the role must be in your account. You can't clear the role.</p>
   * @public
   */
  ingestionConfig: IngestionConfig | undefined;

  /**
   * <p>The AWS Glue connection for each <code>redshiftNamespace</code>, and for each <code>rdsInstance</code> and <code>rdsDatabase</code> pair, in <code>scope</code>. If you omit it, the stored list is kept. A list replaces the stored list, and an empty list clears it. If the update changes <code>scope</code>, or changes the role of a connection to another account's catalog, AWS Context validates the kept list again. The rules are those of <code>CreateConnectionRequest.glueConnectionMappings</code>. You can't change the list of a <code>SNOWFLAKE</code> connection, which is keyed by <code>snowflakeDatabase</code>: omit it or send it unchanged.</p>
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * <p>Specifies whether to publish a third-party connection created with <code>publish: false</code>. If <code>true</code>, AWS Context configures catalog synchronization. The connection moves to ACTIVE when AWS Glue finishes provisioning the managed crawler. This has no effect on an ACTIVE connection. <code>false</code> is not accepted, because a connection can't be unpublished. Delete the connection instead.</p>
   * @public
   */
  publish?: boolean | undefined;
}

/**
 * <p>A connection, as returned by CreateConnection, GetConnection, and UpdateConnection. <code>id</code>, <code>arn</code>, <code>name</code>, <code>dataSource</code>, <code>status</code>, <code>createdAt</code>, and <code>updatedAt</code> are always present. Every other member is optional.</p>
 * @public
 */
export interface UpdateConnectionResponse {
  /**
   * <p>The ID of the connection.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the connection.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the connection. You set it when you create the connection and can change it with UpdateConnection. Uses the same constraints as an agent context name. Always present.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>The typed reference to the external data source that this connection binds to. Its <code>type</code>, the authoritative kind of data source, is in <code>dataSource.type</code>.</p>
   * @public
   */
  dataSource: DataSourceReference | undefined;

  /**
   * <p>The hierarchical subset of the data source this connection ingests.</p>
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * <p>Per-connection access configuration: the IAM role used for data access.</p>
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * <p>The effective sync schedule. Present for <code>DATABRICKS</code> and <code>SNOWFLAKE</code> connections (<code>DAILY</code> if you didn't specify one). Absent for <code>GLUE_DATA_CATALOG</code> and <code>BEDROCK_KNOWLEDGE_BASE</code> connections, which are event-driven.</p>
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * <p>The connection's ingestion configuration (the IAM role a data producer assumes to push into this connection). Absent when no ingestion role is configured.</p>
   * @public
   */
  ingestionConfig?: IngestionConfig | undefined;

  /**
   * <p>The AWS Glue connection for each <code>redshiftNamespace</code>, each <code>rdsInstance</code> and <code>rdsDatabase</code> pair, or each <code>snowflakeDatabase</code> in <code>scope</code>. Absent when none is configured.</p>
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * <p>The connection's status. Valid values:</p> <ul> <li> <p> <code>CREATING</code> - Validation or provisioning is still in progress.</p> </li> <li> <p> <code>ACTIVE</code> - The data source is reachable and, for a <code>DATABRICKS</code> or <code>SNOWFLAKE</code> connection, AWS Glue has provisioned catalog synchronization and returned its crawler ARN. This doesn't mean that a crawl has started or completed.</p> </li> <li> <p> <code>UPDATING</code> - The connection is being updated.</p> </li> <li> <p> <code>DELETING</code> - The connection is being deleted.</p> </li> <li> <p> <code>FAILED</code> - Validation or provisioning failed, and the connection can't recover.</p> </li> </ul>
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * <p>The reason the connection is FAILED. Absent in every other status.</p>
   * @public
   */
  failure?: ConnectionFailure | undefined;

  /**
   * <p>The last milestone a third-party connection's lifecycle reached. Present in two statuses: CREATING, where it shows the resources provisioned so far, and DELETING, where it shows the resources removed so far. Absent in every other status and while nothing has been done yet in the current direction. CREATING at GLUE_CONNECTION_VALIDATED on a connection created with <code>publish: false</code> means it is waiting for UpdateConnection <code>publish: true</code>.</p>
   * @public
   */
  subStatus?: ResourceSubStatus | undefined;

  /**
   * <p>The date and time when the connection was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UpdateCurationPolicyRequest {
  /**
   * <p>Makes a retry safe: the same token with the same parameters returns the current policy instead of a ConflictException. A token used with different parameters is a ValidationException whose message names <code>clientToken</code>, checked first. A retry with the same parameters after the policy was deleted is a ConflictException.</p>
   * @public
   */
  clientToken?: string | undefined;

  /**
   * <p>The ID of the curation policy to update.</p>
   * @public
   */
  curationPolicyId: string | undefined;

  /**
   * <p>The <code>revisionId</code> of the working copy that you edited, as you last read it. If a concurrent edit advanced the revision, the request fails with <code>ConflictException</code>.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The new name. If you omit it, the name is unchanged. This operation updates only the members that you include. You can't use it to clear an optional member.</p>
   * @public
   */
  name?: string | undefined;

  /**
   * <p>The new description. If you omit it, the description is unchanged.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The new Cedar policy document. If you omit it, the document is unchanged.</p>
   * @public
   */
  policyDocument?: string | undefined;

  /**
   * <p>The new auto-reject window, in seconds, from 86,400 (1 day) to 15,552,000 (180 days). If you omit it, the window is unchanged. You can't clear it with this operation.</p>
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;
}

/**
 * @public
 */
export interface UpdateCurationPolicyResponse {
  /**
   * <p>The ID of the curation policy. Requests take it as <code>curationPolicyId</code>.</p>
   * @public
   */
  id: string | undefined;

  /**
   * <p>The ARN of the curation policy.</p>
   * @public
   */
  arn: string | undefined;

  /**
   * <p>The name of the curation policy.</p>
   * @public
   */
  name: string | undefined;

  /**
   * <p>Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).</p>
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * <p>An opaque revision token for the working copy. Pass it as <code>revisionId</code> on <code>UpdateCurationPolicy</code>. The update applies only if the token still matches the current working copy.</p>
   * @public
   */
  revisionId: string | undefined;

  /**
   * <p>The date and time when the curation policy was created.</p>
   * @public
   */
  createdAt: Date | undefined;

  /**
   * <p>When the resource last changed. Equal to <code>createdAt</code> until the first update.</p>
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * <p>The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with <code>statusReasonCode</code> <code>REQUEST_EXPIRED</code>. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this policy are never rejected automatically.</p>
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * <p>The description of the curation policy.</p>
   * @public
   */
  description?: string | undefined;

  /**
   * <p>The policy's rules, as a Cedar policy document: the rule the engine evaluates. Always present on the resource.</p>
   * @public
   */
  policyDocument: string | undefined;

  /**
   * <p>The policy's status.</p> <p>Valid values:</p> <ul> <li> <p> <code>DRAFT</code> - The policy has never been published, so no agent context enforces it.</p> </li> <li> <p> <code>ACTIVE</code> - The policy has a published version, which the agent contexts associated with it enforce.</p> </li> <li> <p> <code>DELETED</code> - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.</p> </li> </ul>
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * <p>Filter on entity attributes: a single comparison, or <code>andAll</code> of comparisons that must all match.</p>
 * @public
 */
export type SearchFilter =
  | SearchFilter.AndAllMember
  | SearchFilter.EqualToMember
  | SearchFilter.GreaterThanMember
  | SearchFilter.GreaterThanOrEqualToMember
  | SearchFilter.InMember
  | SearchFilter.LessThanMember
  | SearchFilter.LessThanOrEqualToMember
  | SearchFilter.NotEqualToMember
  | SearchFilter.$UnknownMember;

/**
 * @public
 */
export namespace SearchFilter {
  /**
   * <p>Matches entities whose attribute equals the value. The value must be a <code>stringValue</code>, <code>numberValue</code>, or <code>booleanValue</code>.</p>
   * @public
   */
  export interface EqualToMember {
    equalTo: FilterAttribute;
    notEqualTo?: never;
    greaterThan?: never;
    greaterThanOrEqualTo?: never;
    lessThan?: never;
    lessThanOrEqualTo?: never;
    in?: never;
    andAll?: never;
    $unknown?: never;
  }

  /**
   * <p>Matches entities whose attribute does not equal the value. The value must be a <code>stringValue</code>, <code>numberValue</code>, or <code>booleanValue</code>.</p>
   * @public
   */
  export interface NotEqualToMember {
    equalTo?: never;
    notEqualTo: FilterAttribute;
    greaterThan?: never;
    greaterThanOrEqualTo?: never;
    lessThan?: never;
    lessThanOrEqualTo?: never;
    in?: never;
    andAll?: never;
    $unknown?: never;
  }

  /**
   * <p>Matches entities whose attribute is greater than the value. The value must be a <code>stringValue</code>, <code>numberValue</code>, or <code>booleanValue</code>.</p>
   * @public
   */
  export interface GreaterThanMember {
    equalTo?: never;
    notEqualTo?: never;
    greaterThan: FilterAttribute;
    greaterThanOrEqualTo?: never;
    lessThan?: never;
    lessThanOrEqualTo?: never;
    in?: never;
    andAll?: never;
    $unknown?: never;
  }

  /**
   * <p>Matches entities whose attribute is greater than or equal to the value. The value must be a <code>stringValue</code>, <code>numberValue</code>, or <code>booleanValue</code>.</p>
   * @public
   */
  export interface GreaterThanOrEqualToMember {
    equalTo?: never;
    notEqualTo?: never;
    greaterThan?: never;
    greaterThanOrEqualTo: FilterAttribute;
    lessThan?: never;
    lessThanOrEqualTo?: never;
    in?: never;
    andAll?: never;
    $unknown?: never;
  }

  /**
   * <p>Matches entities whose attribute is less than the value. The value must be a <code>stringValue</code>, <code>numberValue</code>, or <code>booleanValue</code>.</p>
   * @public
   */
  export interface LessThanMember {
    equalTo?: never;
    notEqualTo?: never;
    greaterThan?: never;
    greaterThanOrEqualTo?: never;
    lessThan: FilterAttribute;
    lessThanOrEqualTo?: never;
    in?: never;
    andAll?: never;
    $unknown?: never;
  }

  /**
   * <p>Matches entities whose attribute is less than or equal to the value. The value must be a <code>stringValue</code>, <code>numberValue</code>, or <code>booleanValue</code>.</p>
   * @public
   */
  export interface LessThanOrEqualToMember {
    equalTo?: never;
    notEqualTo?: never;
    greaterThan?: never;
    greaterThanOrEqualTo?: never;
    lessThan?: never;
    lessThanOrEqualTo: FilterAttribute;
    in?: never;
    andAll?: never;
    $unknown?: never;
  }

  /**
   * <p>Matches entities whose attribute equals any of the values. The value must be a <code>stringListValue</code>.</p>
   * @public
   */
  export interface InMember {
    equalTo?: never;
    notEqualTo?: never;
    greaterThan?: never;
    greaterThanOrEqualTo?: never;
    lessThan?: never;
    lessThanOrEqualTo?: never;
    in: FilterAttribute;
    andAll?: never;
    $unknown?: never;
  }

  /**
   * <p>Matches entities that match every condition in the list. Specify 2 to 5 conditions. A condition in the list can't itself be an <code>andAll</code>.</p>
   * @public
   */
  export interface AndAllMember {
    equalTo?: never;
    notEqualTo?: never;
    greaterThan?: never;
    greaterThanOrEqualTo?: never;
    lessThan?: never;
    lessThanOrEqualTo?: never;
    in?: never;
    andAll: SearchFilter[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    equalTo?: never;
    notEqualTo?: never;
    greaterThan?: never;
    greaterThanOrEqualTo?: never;
    lessThan?: never;
    lessThanOrEqualTo?: never;
    in?: never;
    andAll?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    equalTo: (value: FilterAttribute) => T;
    notEqualTo: (value: FilterAttribute) => T;
    greaterThan: (value: FilterAttribute) => T;
    greaterThanOrEqualTo: (value: FilterAttribute) => T;
    lessThan: (value: FilterAttribute) => T;
    lessThanOrEqualTo: (value: FilterAttribute) => T;
    in: (value: FilterAttribute) => T;
    andAll: (value: SearchFilter[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * <p>The request for SearchAgentContext.</p>
 * @public
 */
export interface SearchAgentContextRequest {
  /**
   * <p>Maximum number of results to return per page.</p>
   * @public
   */
  maxResults?: number | undefined;

  /**
   * <p>Opaque continuation token from a prior response. Omit on the first page.</p>
   * @public
   */
  nextToken?: string | undefined;

  /**
   * <p>The agent context to search, by ID or full Amazon Resource Name (ARN).</p>
   * @public
   */
  agentContextId: string | undefined;

  /**
   * <p>The natural-language query or keywords to search for in the agent context. AWS Context interprets it based on <code>searchType</code>: as literal text for <code>KEYWORD</code>, as a semantic concept for <code>SEMANTIC</code>, or as both for <code>AUTO</code>.</p>
   * @public
   */
  query: string | undefined;

  /**
   * <p>Optional filter on node attributes: a single comparison, or <code>andAll</code> of comparisons that must all match.</p>
   * @public
   */
  filter?: SearchFilter | undefined;

  /**
   * <p>The search strategy to use. Valid values:</p> <ul> <li> <p> <code>KEYWORD</code> - Full-text keyword matching (BM25).</p> </li> <li> <p> <code>SEMANTIC</code> - Vector similarity of embeddings.</p> </li> <li> <p> <code>AUTO</code> - Keyword matches first, then semantic matches for the remaining results.</p> </li> </ul>
   * @public
   */
  searchType: SearchAgentContextType | undefined;
}
