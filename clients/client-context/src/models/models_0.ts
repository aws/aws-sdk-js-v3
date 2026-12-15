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
   * The ID of the proposal to accept.
   *
   * @public
   */
  curationProposalId: string | undefined;

  /**
   * The agent context that the proposal belongs to, by its ID or ARN. If the proposal belongs to another agent context, the request fails
   * with `ResourceNotFoundException`.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The revisionId the curator observed. A mismatch means a stale view.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to make the request idempotent. For 8 hours, a retry with the same token returns
   * the proposal's current state, and the same token used with another proposal returns a `ValidationException`.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Why AWS Context created or closed a change set or curation proposal. For example, when a connection is removed from an agent context,
 * the change sets that record and remove its data and the proposals AWS Context archives carry `CONNECTION_REMOVED`, and `message` names
 * the connection.
 *
 * @public
 */
export interface StatusReason {
  /**
   * Why the change happened. AWS Context currently sets `CONNECTION_REMOVED`. Handle a value you don't recognize.
   *
   * @public
   */
  code: StatusReasonCode | undefined;

  /**
   * A human-readable description. Don't parse it.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * A policy that routed the change set to review.
 *
 * @public
 */
export interface TriggeringPolicy {
  /**
   * The ID of the curation policy that routed the change set to review.
   *
   * @public
   */
  policyId: string | undefined;
}

/**
 * The proposal after this call, in its new status.
 *
 * @public
 */
export interface AcceptCurationProposalResponse {
  /**
   * The change set this proposal reviews. UpdateChangeSet edits that change set in place, so this ID never changes.
   *
   * @public
   */
  changeSetId: string | undefined;

  /**
   * A one-line English title that AWS Context composes for the proposal, at most 1,024 characters. For example,
   * `Add 'orders' and 2 more entities, and 20 relationships`, `Add 'orders → customers' and 2 more relationships`, or
   * `Associate ontology 'my-ontology' version 2`. The title names the lead node (the node that starts the most edges, otherwise the first
   * node) by its name, or by its ID if it has no name. For an edge-only change, it names the lead relationship's two node IDs. For an
   * ontology load, it names the ontology ID and version. The title is for display only. It is not translated and is not meant to be parsed.
   *
   * For an `ACL_RESTRICTED` change set (see `accessControl`), the title contains only the verb and the counts, with no node, edge, type, or
   * ontology. The title is absent when the change set is unreadable or has nothing to describe, such as a change set that records a
   * connection's removal. A node name or ID, ontology ID, or ontology version longer than 128 characters is truncated to 128 characters,
   * ending in `…`.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The activity that generated the change set (see `Activity`). This member can be absent, so handle a proposal that has no activity. For
   * example, it's absent when the change set is unreadable, when AWS Context wrote the change set to load an ontology's schema, when the
   * change set records a connection's removal, and when this API version doesn't recognize the activity.
   *
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * An opaque revision token. Pass it back as `revisionId` when you accept or reject the proposal.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The status of the curation proposal, such as `PENDING_REVIEW` while it waits for a decision, `APPROVED` or `REJECTED` once it is
   * decided, or `ARCHIVED` when the connection that produced it was removed from the agent context. New values can be added, so handle a
   * status that you don't recognize.
   *
   * Valid values:
   *
   * - `PENDING_REVIEW` - Waiting for a curator's decision. The only status Accept and Reject act on.
   * - `APPROVED` - A curator accepted it. Its change set is published or publishing.
   * - `REJECTED` - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window
   *   passed with no decision (`statusReasonCode` REQUEST_EXPIRED).
   * - `SUPERSEDED` - A newer proposal for the same document replaced it.
   * - `FAILED` - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it
   *   again.
   * - `PUBLISHING` - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.
   * - `ARCHIVED` - The connection that produced it was removed from the agent context. `statusReason.code` is CONNECTION_REMOVED.
   *
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * Why the service decided the proposal, when it did: REQUEST_EXPIRED when a holding policy's auto-reject window passed with no decision.
   * Absent when a curator decided it.
   *
   * Valid values:
   *
   * - `REQUEST_EXPIRED` - The auto-reject window of a policy that held the proposal passed with no decision, so the service rejected it.
   * - `CONNECTION_REMOVED` - The connection was removed from the agent context. AWS Context removes the data that only that connection
   *   produced, and archives the connection's pending proposals.
   *
   * @public
   */
  statusReasonCode?: StatusReasonCode | undefined;

  /**
   * Who can read the authorizing change set's content. See `AccessControl`. If the value is `ACL_RESTRICTED`, `ListChangeSetOperations` on
   * `changeSetId` returns the operations only to an allowed end user. Any other caller gets `AccessDeniedException`, and `GetChangeSet`
   * returns only metadata, and the proposal's title has no node names or edge endpoints. The service returns `accessControl` on every
   * proposal.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The date and time when the review window closes, which is when a holding policy's `autoRejectAfterSeconds` elapses. If no curator has
   * decided the proposal by then, AWS Context rejects it with `statusReasonCode` `REQUEST_EXPIRED`. Present only while `status` is
   * `PENDING_REVIEW` and a holding policy set a window. Absent on every other status.
   *
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * The date and time when the curation proposal was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the curation proposal was last updated, such as when its change set was edited or the proposal was decided.
   * Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * Why AWS Context closed the proposal. Set on an `ARCHIVED` proposal. Absent otherwise.
   *
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * The proposal's opaque instance ID. Requests take it as `curationProposalId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The policies that routed this change set to review (the `HOLD_FOR_REVIEW` entries in the change set's evaluation). Absent if none held
   * it.
   *
   * @public
   */
  triggeringPolicies?: TriggeringPolicy[] | undefined;
}

/**
 * Describes a field in the request that failed validation.
 *
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The name of the field that failed validation.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A message that describes why the field failed validation.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * The IAM role in your account that AWS Context assumes to read the connection's data source.
 *
 * @public
 */
export interface IamRoleAccess {
  /**
   * The IAM role that AWS Context assumes to read this connection's data source. The role must be in your account. AWS Context rejects a
   * role in another account. It has the same format as `ingestionConfig.roleArn`. You must have `iam:PassRole` permission on the role to
   * pass it to AWS Context. Otherwise, CreateConnection and UpdateConnection fail with `AccessDeniedException`.
   *
   * @public
   */
  roleArn: string | undefined;
}

/**
 * The authorization that AWS Context uses to read a connection's data source at search time. Specify at most one member. For a
 * third-party connection, configure Credential Broker settings on its AWS Glue connection, not in this structure.
 *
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
   * Assume-role access. The service assumes `roleArn` to read the connection's data source.
   *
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
 * Allows or denies one end user or group, or every reader (`*`).
 *
 * @public
 */
export interface AccessControlEntry {
  /**
   * Specifies whether the principal can see the information.
   *
   * Valid values:
   *
   * - `ALLOW` - Access is allowed.
   * - `DENY` - Access is denied.
   *
   * @public
   */
  access: AccessEffect | undefined;

  /**
   * The principal's opaque user or group ID, or `*` for every reader authorized on the resource.
   *
   * @public
   */
  principalId: string | undefined;

  /**
   * Specifies whether `principalId` names a user or a group. Required unless `principalId` is `*`, where it is ignored.
   *
   * Valid values:
   *
   * - `USER` - An end user.
   * - `GROUP` - A group of end users.
   *
   * @public
   */
  principalType?: PrincipalType | undefined;
}

/**
 * Who can see information a caller writes into AWS Context: an access control list whose entries each allow or deny one end user or
 * group, or every reader (`*`). Deny wins: a reader matched by a `DENY` entry, by ID, through a group or by `*`, is denied even when an
 * `ALLOW` entry also matches. Otherwise a reader matched by an `ALLOW` entry is allowed. Every other reader is denied. What an absent
 * `AccessControlConfig`, or an absent or empty list, means is stated by the operation member that takes it.
 *
 * @public
 */
export interface AccessControlConfig {
  /**
   * Entries, each allowing or denying one principal.
   *
   * @public
   */
  accessControlList?: AccessControlEntry[] | undefined;
}

/**
 * Contains the settings for workforce sign-in. Your employees can sign in to an agent context's Model Context Protocol (MCP) server
 * through your own identity provider. While ENABLED, the resource's `mcpServerUrl` carries `signInUrl` as its `login_hint`, so an MCP
 * client that connects without credentials is sent to that identity provider to sign in.
 *
 * On `UpdateAgentContext`, AWS Context merges the members that you send into the stored settings. Setting `status` to DISABLED clears
 * them.
 *
 * @public
 */
export interface WorkforceSignInConfig {
  /**
   * Whether workforce sign-in is on. Reads ENABLED while a `signInUrl` is stored, DISABLED otherwise. On Create, a config with a
   * `signInUrl` defaults to ENABLED. On Update, DISABLED removes the stored `signInUrl`. ENABLED requires a `signInUrl`, supplied in the
   * same request or already stored on the resource.
   *
   * @public
   */
  status?: WorkforceSignInStatus | undefined;

  /**
   * The URL that starts a sign-in to your AWS application at the identity provider. For example, an Okta application link, a Microsoft
   * Entra My Apps link, or an IAM Identity Center access portal URL. HTTPS only, a single line with no whitespace, 9 to 2048 characters.
   * Sent alone, it replaces the stored URL and turns sign-in ENABLED. It cannot be sent together with `status` DISABLED in the same
   * request.
   *
   * @public
   */
  signInUrl?: string | undefined;
}

/**
 * Condensed representation of an agent context for ListAgentContexts.
 *
 * @public
 */
export interface AgentContextSummary {
  /**
   * The agent context's opaque ID.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The agent context's ARN.
   *
   * @public
   */
  arn?: string | undefined;

  /**
   * The agent context's friendly name.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * A human-readable description. Absent when none was set.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The agent context's lifecycle status.
   *
   * Valid values:
   *
   * - `CREATING` - The agent context is being created.
   * - `ACTIVE` - The agent context is ready to use.
   * - `UPDATING` - The agent context is being updated.
   * - `DELETING` - The agent context is being deleted.
   * - `FAILED` - The agent context failed.
   *
   * @public
   */
  status?: AgentContextStatus | undefined;

  /**
   * The date and time when the agent context was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * How your employees sign in to this agent context's MCP server through your identity provider (workforce sign-in). `status` reads
   * ENABLED while a sign-in URL is stored, DISABLED otherwise.
   *
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;
}

/**
 * Controls post-call analysis of the agent run.
 *
 * @public
 */
export interface AnalysisConfiguration {
  /**
   * Specifies whether AWS Context stores this call's agent trace for asynchronous analysis. Absent means ENABLED. A trace is stored only
   * when the agent context's traceAnalysisConfig also has status and includeContextAgentTraces ENABLED.
   *
   * @public
   */
  emitTrace?: EmitTrace | undefined;
}

/**
 * A single conversation turn.
 *
 * @public
 */
export interface Message {
  /**
   * The role of the participant that produced this turn. Valid values:
   *
   * - `USER` - The user asked or said this turn.
   * - `ASSISTANT` - The assistant answered in this turn.
   *
   * @public
   */
  role: MessageRole | undefined;

  /**
   * The turn's text content.
   *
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
 * The end user must open `authorizationUrl` and consent to third-party access before you retry the request.
 *
 * @public
 */
export interface AuthorizationRequired {
  /**
   * The URL the end user opens to consent. Single-use and bound to the caller's identity.
   *
   * @public
   */
  authorizationUrl: string | undefined;

  /**
   * A short, user-facing explanation of what is being authorized.
   *
   * @public
   */
  message?: string | undefined;
}

/**
 * Identifies an edge by its endpoint nodes (edges have no standalone ID). The accompanying properties include the edgeType, so it is not
 * repeated here.
 *
 * @public
 */
export interface EdgeIdentifier {
  /**
   * The ID of the node where the edge starts.
   *
   * @public
   */
  from: string | undefined;

  /**
   * The ID of the node where the edge ends.
   *
   * @public
   */
  to: string | undefined;
}

/**
 * A reference by entity identity into retrievedContext (one of nodeId, edgeId, or documentId).
 *
 * @public
 */
export interface Reference {
  /**
   * Identifier of the referenced node. Set when the reference is a node.
   *
   * @public
   */
  nodeId?: string | undefined;

  /**
   * Identifier of the referenced edge. Set when the reference is an edge.
   *
   * @public
   */
  edgeId?: EdgeIdentifier | undefined;

  /**
   * Identifier of the referenced document. Set when the reference is a document.
   *
   * @public
   */
  documentId?: string | undefined;
}

/**
 * Maps a span of the answer to the entities that support it. The span is answer[startIndex:endIndex].
 *
 * @public
 */
export interface Citation {
  /**
   * The character offset in `answer` where the cited span begins.
   *
   * @public
   */
  startIndex: number | undefined;

  /**
   * The character offset in `answer` where the cited span ends (exclusive).
   *
   * @public
   */
  endIndex: number | undefined;

  /**
   * The entities in retrievedContext that support the span, referenced by identity.
   *
   * @public
   */
  references: Reference[] | undefined;
}

/**
 * The content retrieved for an entity.
 *
 * @public
 */
export interface RetrievedContextContent {
  /**
   * The binary content of the retrieved entity.
   *
   * @public
   */
  byteContent?: Uint8Array | undefined;

  /**
   * The text content of the retrieved entity.
   *
   * @public
   */
  text?: string | undefined;

  /**
   * The Multipurpose Internet Mail Extensions (MIME) type of the retrieved content.
   *
   * @public
   */
  mimeType?: string | undefined;
}

/**
 * The value of a property on a node or an edge in an agent context. Exactly one member is set, and the member that is set determines the
 * value's type.
 *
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
   * A string value, up to 2,048 characters.
   *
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
   * A 32-bit signed integer value.
   *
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
   * A 64-bit signed integer value.
   *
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
   * A Boolean value.
   *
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
   * A single-precision (32-bit) floating-point value.
   *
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
   * A double-precision (64-bit) floating-point value.
   *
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
   * A list of up to 1,000 string values, each up to 2,048 characters.
   *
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
   * A list of up to 1,000 32-bit signed integer values.
   *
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
   * A list of up to 1,000 64-bit signed integer values.
   *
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
   * A list of up to 1,000 single-precision (32-bit) floating-point values.
   *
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
   * A list of up to 1,000 double-precision (64-bit) floating-point values.
   *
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
   * A list of up to 1,000 Boolean values.
   *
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
 * One entity in the context that AgenticRetrieveStream returns: a graph node, a graph edge, or a document.
 *
 * @public
 */
export interface RetrievedContext {
  /**
   * Identifier of the node. Set when this result is a node (one of nodeId, edgeId, or documentId).
   *
   * @public
   */
  nodeId?: string | undefined;

  /**
   * Identifier of the edge. Set when this result is an edge (one of nodeId, edgeId, or documentId).
   *
   * @public
   */
  edgeId?: EdgeIdentifier | undefined;

  /**
   * Identifier of the document. Set when this result is a document (one of nodeId, edgeId, or documentId).
   *
   * @public
   */
  documentId?: string | undefined;

  /**
   * Specifies whether this result is a node, an edge, or a document. Valid values:
   *
   * - `NODE` - The result is a node.
   * - `EDGE` - The result is an edge.
   * - `DOCUMENT` - The result is a document.
   *
   * @public
   */
  entityType: RetrievedContextEntityType | undefined;

  /**
   * Human-readable description or summary of the entity.
   *
   * @public
   */
  summary?: string | undefined;

  /**
   * The retrieved content of the entity.
   *
   * @public
   */
  content?: RetrievedContextContent | undefined;

  /**
   * Arbitrary key-value properties stored on the entity.
   *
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
 * A source a retrieval targets.
 *
 * @public
 */
export interface AgenticRetrieveSourceRetriever {
  /**
   * The source's identifier: an agent context ARN, a knowledge base ID, or a data source ARN.
   *
   * @public
   */
  identifier: string | undefined;
}

/**
 * A retrieval the agent decided to run.
 *
 * @public
 */
export interface AgenticRetrieveAction {
  /**
   * The query the agent composed.
   *
   * @public
   */
  inputQuery?: string | undefined;

  /**
   * The sources that the retrieval targets: an agent context, a knowledge base, or a data source.
   *
   * @public
   */
  sourceRetrievers?: AgenticRetrieveSourceRetriever[] | undefined;
}

/**
 * A problem that failed the step.
 *
 * @public
 */
export interface AgenticRetrieveFailure {
  /**
   * A description of the problem that caused the step to fail.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * A chunk of the generated answer text.
 *
 * @public
 */
export interface AgenticRetrieveResponseEvent {
  /**
   * The next chunk of the generated answer. Concatenate the `text` of every response event, in the order received, to get the complete
   * answer, which the final `result` event also returns.
   *
   * @public
   */
  text: string | undefined;
}

/**
 * The final event of a successful stream: the answer and the ranked retrieved context.
 *
 * @public
 */
export interface AgenticRetrieveResultEvent {
  /**
   * The ranked, structured context that the agent assembled across all iterations, without duplicates. Always present. Each entry is a
   * graph node, a graph edge, or a document.
   *
   * @public
   */
  retrievedContext: RetrievedContext[] | undefined;

  /**
   * The synthesized natural-language answer, when one was generated.
   *
   * @public
   */
  answer?: string | undefined;

  /**
   * Maps spans of answer to the supporting entities, when an answer was generated.
   *
   * @public
   */
  citations?: Citation[] | undefined;
}

/**
 * Settings for how the answer is retrieved.
 *
 * @public
 */
export interface StreamRetrievalConfiguration {
  /**
   * The maximum number of agent turns, from 2 to 50. One turn is roughly one round of tool calls and their results. If you omit it, AWS
   * Context uses 30. The minimum is 2, because the agent needs at least one planning turn and one acting turn.
   *
   * @public
   */
  maxIterations?: number | undefined;
}

/**
 * A question to answer against an agent context, and optional settings for how the answer is retrieved.
 *
 * @public
 */
export interface AgenticRetrieveStreamRequest {
  /**
   * The agent context to retrieve from, by its ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The conversation, as an ordered list of turns. A single-question caller sends one user message. The list carries multi-turn history so
   * a follow-up resolves against earlier turns.
   *
   * @public
   */
  messages: Message[] | undefined;

  /**
   * Optional. A key that you supply to group related calls, for example the turns of one conversation, for trace storage and analysis.
   * Grouping is per account, across agent contexts, so use a value that is unique to each conversation.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * Optional controls for post-call analysis of the retrieval: whether its trace is stored for analysis. Trace events are streamed either
   * way.
   *
   * @public
   */
  analysisConfiguration?: AnalysisConfiguration | undefined;

  /**
   * Optional bounds and configuration for the agent loop.
   *
   * @public
   */
  retrievalConfiguration?: StreamRetrievalConfiguration | undefined;
}

/**
 * A problem that did not stop the step.
 *
 * @public
 */
export interface AgenticRetrieveWarning {
  /**
   * A description of the problem. The step continued despite it.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * The details of a trace event: the step it reports on, the status of the step, and the retrievals, warnings, and failures that the step
 * produced.
 *
 * @public
 */
export interface AgenticRetrieveTraceEventAttributes {
  /**
   * The step of the agent loop that this event reports on. Valid values:
   *
   * - `Planning` - The agent is planning which retrievals to run.
   * - `Retrieval` - The agent is running a retrieval.
   *
   * @public
   */
  step: AgenticRetrieveStep | undefined;

  /**
   * The status of the step. Valid values:
   *
   * - `IN_PROGRESS` - The step started.
   * - `SUCCEEDED` - The step finished successfully.
   * - `FAILED` - The step failed. `failures` describes why.
   *
   * @public
   */
  status: AgenticRetrieveStepStatus | undefined;

  /**
   * Human-readable description of the step's state.
   *
   * @public
   */
  message: string | undefined;

  /**
   * The retrievals the agent planned. Present on Planning events only.
   *
   * @public
   */
  actions?: AgenticRetrieveAction[] | undefined;

  /**
   * Problems that did not stop the step.
   *
   * @public
   */
  warnings?: AgenticRetrieveWarning[] | undefined;

  /**
   * Problems that failed the step.
   *
   * @public
   */
  failures?: AgenticRetrieveFailure[] | undefined;
}

/**
 * A progress event in an AgenticRetrieveStream response. It reports that a planning or retrieval step of the retrieval started,
 * succeeded, or failed.
 *
 * @public
 */
export interface AgenticRetrieveTraceEvent {
  /**
   * Unique identifier for the event.
   *
   * @public
   */
  id: string | undefined;

  /**
   * When the event occurred.
   *
   * @public
   */
  occurredAt: Date | undefined;

  /**
   * The step that the event reports on, the status of the step, and what happened in it.
   *
   * @public
   */
  attributes: AgenticRetrieveTraceEventAttributes | undefined;
}

/**
 * Events produced during a streaming retrieval.
 *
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
   * A progress event: a planning or retrieval step started, succeeded, or failed.
   *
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
   * A chunk of the generated answer. Concatenate the chunks, in the order received, to get the complete answer.
   *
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
   * The final event of a successful stream: the complete answer and the context retrieved for it.
   *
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
   * You don't have sufficient access to perform this operation. The stream ends after this event.
   *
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
   * A resource that the retrieval needs was not found. The stream ends after this event.
   *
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
   * The retrieval failed because of an internal error. The stream ends after this event.
   *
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
   * The events of the retrieval, in order: progress events while the agent context is searched, chunks of the answer as it is written, and
   * a final result with the answer and the retrieved context. An error event ends the stream.
   *
   * @public
   */
  stream: AsyncIterable<AgenticRetrieveStreamOutput> | undefined;
}

/**
 * @public
 */
export interface AssociateCurationPolicyRequest {
  /**
   * The agent context, by its ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The ID of the curation policy to associate with the agent context. If the policy doesn't exist in your account, the request fails with
   * `ResourceNotFoundException`. If it was deleted, the request fails with `ConflictException`.
   *
   * @public
   */
  curationPolicyId: string | undefined;
}

/**
 * The association between an agent context and a curation policy. The agent context enforces the policy's latest published version.
 *
 * @public
 */
export interface AssociateCurationPolicyResponse {
  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The ID of the curation policy that is associated with the agent context.
   *
   * @public
   */
  curationPolicyId: string | undefined;
}

/**
 * @public
 */
export interface CancelOntologyInductionRequest {
  /**
   * The ID or Amazon Resource Name (ARN) of the ontology induction to cancel.
   *
   * @public
   */
  ontologyInductionId: string | undefined;
}

/**
 * @public
 */
export interface CancelOntologyInductionResponse {
  /**
   * The ID of the induction, assigned by AWS Context.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the ontology induction.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The status of the induction after the cancel request. Always CANCELLED.
   *
   * @public
   */
  status: OntologyInductionStatus | undefined;
}

/**
 * @public
 */
export interface CancelTaskRequest {
  /**
   * The agent context, as an ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The ID of the task to cancel.
   *
   * @public
   */
  taskId: string | undefined;
}

/**
 * The name, size, and content type of a document that a task was started with. The document's content isn't returned.
 *
 * @public
 */
export interface TaskDocument {
  /**
   * The name of the document, as given in the StartTask request.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The size of the document's content, in bytes.
   *
   * @public
   */
  sizeBytes: number | undefined;

  /**
   * The content type of the document, as declared in the StartTask request.
   *
   * @public
   */
  contentType: DocumentContentType | undefined;
}

/**
 * The input of an `IMPORT_DATA_DICTIONARY` task: the name, size, and content type of each document that the task was started with. The
 * content of the documents isn't returned.
 *
 * @public
 */
export interface ImportDataDictionaryTaskSummary {
  /**
   * The names and sizes of the documents, in request order.
   *
   * @public
   */
  documents: TaskDocument[] | undefined;
}

/**
 * An ontology that an `IMPORT_ONTOLOGY` task was started with, and the version that was requested.
 *
 * @public
 */
export interface OntologyReferenceSummary {
  /**
   * The Amazon Resource Name (ARN) of the ontology to import.
   *
   * @public
   */
  ontologyArn: string | undefined;

  /**
   * The ontology version, as requested. Absent if the request omitted it, in which case the task imported the default version at the time
   * the import ran.
   *
   * @public
   */
  ontologyVersion?: string | undefined;
}

/**
 * The input of an `IMPORT_ONTOLOGY` task: the ontologies that the task was started with.
 *
 * @public
 */
export interface ImportOntologyTaskSummary {
  /**
   * The ontologies that the task imports, in import order.
   *
   * @public
   */
  ontologies: OntologyReferenceSummary[] | undefined;
}

/**
 * The input of an `IMPORT_VERIFIED_QUERIES` task: the name, size, and content type of each document that the task was started with. The
 * content of the documents isn't returned.
 *
 * @public
 */
export interface ImportVerifiedQueriesTaskSummary {
  /**
   * Names and sizes, in request order.
   *
   * @public
   */
  documents: TaskDocument[] | undefined;
}

/**
 * The task's input as StartTask received it, except that document content is never returned.
 *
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
   * The data dictionary documents that an `IMPORT_DATA_DICTIONARY` task was started with.
   *
   * @public
   */
  export interface ImportDataDictionaryMember {
    importDataDictionary: ImportDataDictionaryTaskSummary;
    importVerifiedQueries?: never;
    importOntology?: never;
    $unknown?: never;
  }

  /**
   * The verified query documents that an `IMPORT_VERIFIED_QUERIES` task was started with.
   *
   * @public
   */
  export interface ImportVerifiedQueriesMember {
    importDataDictionary?: never;
    importVerifiedQueries: ImportVerifiedQueriesTaskSummary;
    importOntology?: never;
    $unknown?: never;
  }

  /**
   * The ontologies that an `IMPORT_ONTOLOGY` task was started with.
   *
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
 * A reference to a change set that the task created. Read it with GetChangeSet.
 *
 * @public
 */
export interface ChangeSetReference {
  /**
   * The ID of a change set that the task created. Pass it to GetChangeSet to read the change set.
   *
   * @public
   */
  changeSetId: string | undefined;
}

/**
 * One thing a task created: exactly one member.
 *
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
   * A change set that the task created. Pass its `changeSetId` to GetChangeSet to read it.
   *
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
 * Counts for the task. The counts are final once the task reaches a terminal status.
 *
 * @public
 */
export interface TaskStatistics {
  /**
   * The number of input documents that the task has analyzed.
   *
   * @public
   */
  numberOfDocumentsAnalyzed?: number | undefined;

  /**
   * The number of change sets that the task has created.
   *
   * @public
   */
  numberOfChangeSetsCreated?: number | undefined;

  /**
   * The number of change sets that the agent context's curation policies published without review.
   *
   * @public
   */
  numberOfChangeSetsAutoApproved?: number | undefined;
}

/**
 * @public
 */
export interface CancelTaskResponse {
  /**
   * The ID of the task. Pass it as `taskId` to GetTask or CancelTask.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the task.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The type of the task. It is set by the `inputConfiguration` member that the task was started with: `IMPORT_DATA_DICTIONARY`,
   * `IMPORT_VERIFIED_QUERIES`, or `IMPORT_ONTOLOGY`.
   *
   * @public
   */
  type: TaskType | undefined;

  /**
   * The status of the task. A task moves from `PENDING` to `IN_PROGRESS` and ends `COMPLETED`, `FAILED`, or `CANCELLED`. After CancelTask,
   * it is `CANCELLING` until it stops.
   *
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * The description of the task, as given to StartTask.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The date and time when the task was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the task was last updated, such as when its status changed. Equal to `createdAt` until the task first changes.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The code for why the task failed. Present only when `status` is `FAILED`.
   *
   * Valid values:
   *
   * - `GRAPH_NOT_ACTIVE` - The agent context was deleted, or was not yet available, while the task ran.
   * - `ONTOLOGY_INVALID` - An ontology is missing, has no loadable source, or its source is unsafe or too large.
   * - `ONTOLOGY_IMPORT_UNAVAILABLE` - An ontology couldn't be imported because of a temporary problem. Start a new task.
   * - `ONTOLOGY_ALREADY_IMPORTED` - This ontology version is already imported into the agent context.
   *
   * @public
   */
  statusReasonCode?: TaskStatusReasonCode | undefined;

  /**
   * The reason the task failed. Present only when status is FAILED.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * Counts of the documents that the task analyzed and the change sets that it created. The counts are final once the task is `COMPLETED`,
   * `FAILED`, or `CANCELLED`.
   *
   * @public
   */
  statistics?: TaskStatistics | undefined;

  /**
   * A summary of the input that the task was started with. Each document is returned as its name, size, and content type, not its content,
   * and each ontology is returned as its ARN and, if set, its version.
   *
   * @public
   */
  inputConfiguration: TaskInputConfigurationSummary | undefined;

  /**
   * What the task created, in creation order. Set when it finishes.
   *
   * @public
   */
  outputs?: TaskOutput[] | undefined;
}

/**
 * The node or edge a change set operation acts on: exactly one of `nodeId` or `edgeId`.
 *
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
   * The ID of the node. For an ontology schema node, use its `iri:` reference, which every write accepts.
   *
   * @public
   */
  export interface NodeIdMember {
    nodeId: string;
    edgeId?: never;
    $unknown?: never;
  }

  /**
   * The edge, identified by the IDs of its start and end nodes. The edge type is in `properties.edgeType`.
   *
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
 * The operation `delete` of a `ChangeSetOperation`.
 *
 * @public
 */
export interface DeleteOperation {
  /**
   * The node or edge to remove.
   *
   * @public
   */
  entity: Entity | undefined;

  /**
   * An edge delete requires `edgeType`, which with the two node IDs names the edge. A node delete ignores `properties` on input, so a
   * listed delete can be sent back. A property value over the `Metadata` input limit (a long list property of the deleted node) is refused
   * before it is ignored. `ListChangeSetOperations` returns the properties the entity had when the change was made: a node's `nodeType` and
   * `nodeName`, an edge's `edgeType`.
   *
   * @public
   */
  properties?: Record<string, AnyValue> | undefined;
}

/**
 * The `put` operation of a `ChangeSetOperation`, which writes a node or an edge. A put of a node replaces the stored node: properties
 * that you don't include are removed. To change only some properties, use `UpdateOperation`. On `CreateChangeSet`, the reserved
 * `properties` keys work as follows:
 *
 * - An edge names its endpoints in `entity.edgeId` and its type in `properties.edgeType`, which is required and isn't stored as a
 *   property. The type is up to 128 characters in one or more segments separated by `::`. Each segment starts with an uppercase letter
 *   and contains only uppercase letters, digits, and underscores, for example `HAS_COLUMN`. AWS Context refuses `nodeType` and `nodeName`
 *   on an edge.
 * - An edge carries at most 49 customer properties, because `edgeType` counts toward the limit of 50 `properties` entries.
 * - `edgeType` can't be `MAPPED_TO`, which is reserved for the ontology links that AWS Context writes. `CreateChangeSet` refuses it with
 *   `ValidationException`.
 * - A node needs no `entity`, and AWS Context refuses `edgeType` on a node. AWS Context builds a node's ID from its `nodeType` and
 *   identity properties, using the ID rules of the node type's ontology, and ignores any `entity.nodeId` that you send. An edge names its
 *   endpoints by these built IDs.
 * - An `authorization` member in the item is unknown and ignored, so no access control is applied from it.
 *
 * @public
 */
export interface PutOperation {
  /**
   * Names the edge to write in `entity.edgeId`. Required for an edge. Omit it to write a node: a node's ID comes from its properties, so
   * AWS Context ignores `entity.nodeId`. `ListChangeSetOperations` returns a node put's `entity.nodeId` as a placeholder of the form
   * `~operations/<index>`, which isn't the node's ID in the agent context.
   *
   * @public
   */
  entity?: Entity | undefined;

  /**
   * Up to 50 properties. `\{\}` when there are none. A node requires `nodeType`. An edge requires `edgeType`. `ListChangeSetOperations`
   * returns the operation's properties as stored, plus `edgeType` on an edge and the recorded `nodeType` / `nodeName` on a node (a written
   * `nodeType`, or a name under `nodeName`, `name`, `title` or `displayName`, wins), in key order after those. AWS Context doesn't list
   * stored keys that aren't customer content (`aws:*`, `~*`, and an edge's identity keys), or a property cut by the 50-entry cap.
   * `UpdateChangeSet` cannot remove such an item.
   *
   * @public
   */
  properties: Record<string, AnyValue> | undefined;
}

/**
 * The operation `update` of a `ChangeSetOperation`. Its `properties` keys mean what they mean on `PutOperation`. An update of a node
 * merges into the stored node: only the properties that you include change, and the others are kept.
 *
 * @public
 */
export interface UpdateOperation {
  /**
   * The node or edge to change. A node's ID is built from its `nodeType` and identity properties, so `entity.nodeId` is a placeholder that
   * must differ for each node in one write.
   *
   * @public
   */
  entity: Entity | undefined;

  /**
   * The properties to set, up to 50. `\{\}` when there are none. `ListChangeSetOperations` lists them as it lists those of `PutOperation`.
   *
   * @public
   */
  properties: Record<string, AnyValue> | undefined;
}

/**
 * One operation of a change set. Exactly one member is set. `CreateChangeSet` takes it as the operation to write,
 * `ListChangeSetOperations` returns it, and `UpdateChangeSet` takes it to name an operation to remove. Operation values are customer
 * content. A member set beside an unknown one is used and the unknown one is ignored, as an `authorization` member is ignored. An item
 * with no member set, or two, is refused with `ValidationException`. A client built from an older model receives a member it does not
 * know as an unknown member.
 *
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
   * Writes a node or edge in full. Creates it if it does not exist.
   *
   * @public
   */
  export interface PutMember {
    put: PutOperation;
    update?: never;
    delete?: never;
    $unknown?: never;
  }

  /**
   * Changes the properties of a node or edge. Like `put`, it creates a node that doesn't exist, and every reader of the agent context can
   * read the node unless the request specifies `accessControlConfig`.
   *
   * @public
   */
  export interface UpdateMember {
    put?: never;
    update: UpdateOperation;
    delete?: never;
    $unknown?: never;
  }

  /**
   * Removes a node or edge. A deleted node takes its unowned edges.
   *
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
 * A summary of a change set's latest version, as returned by ListChangeSets.
 *
 * @public
 */
export interface ChangeSetSummary {
  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The status of the change set. Valid values:
   *
   * - `DRAFT` - AWS Context is evaluating the change set against the agent context's curation policies.
   * - `PENDING` - Held for review as a curation proposal. While the change set is `PENDING`, you can remove operations from it with
   *   `UpdateChangeSet`.
   * - `AUTHORIZED` - The change set is approved, and AWS Context is applying it.
   * - `SUPPRESSED` - AWS Context won't apply the change set, because a curation policy denied it or its curation proposal was closed
   *   without approval.
   * - `PUBLISHED` - AWS Context applied the change set to the agent context.
   * - `FAILED` - AWS Context couldn't apply the change set.
   *
   * `SUPPRESSED` and `PUBLISHED` are final. A `FAILED` change set can still change to `PUBLISHED` or `PENDING` if AWS Context retries
   * applying it. New values can be added, so handle a status that you don't recognize.
   *
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * The date and time when the change set was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the change set was last updated, such as when its status changed or its operations were edited.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * See `AccessControl`. The service returns it on every item.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * The activity that generated the change set. A change set that an `IMPORT_ONTOLOGY` task writes carries `IMPORT_ONTOLOGY_TASK`, and one
   * that a `CreateChangeSet` call makes carries `DIRECT_MODIFICATION`. A sync of a connected data source's own metadata, such as an AWS
   * Glue Data Catalog sync, carries `DATA_SOURCE_INGESTION`. To list the change sets that carry a value, filter `ListChangeSets` on it.
   *
   * This member can be absent, so handle a change set that has no activity. For example, it's absent on a change set that records a
   * connection's removal, on a change set that AWS Context wrote when it loaded an ontology's schema, and on a change set whose activity
   * this API version doesn't recognize.
   *
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * Why AWS Context created or closed the change set, for example because a connection was removed from the agent context. AWS Context
   * keeps it across later status changes, including a curator's decision. Absent when AWS Context gave no reason.
   *
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * The change set's opaque instance ID. Requests take it as `changeSetId`.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * Details of why a connection is `FAILED`. Use `code` to decide how to respond. `message` is a human-readable description that you
 * shouldn't parse. Both members are always present together.
 *
 * @public
 */
export interface ConnectionFailure {
  /**
   * A code that identifies why the connection failed. Codes include the following:
   *
   * - `GLUE_CONNECTION_UNAVAILABLE` - The AWS Glue connection failed AWS Glue validation or no longer exists, or AWS Context couldn't
   *   provision catalog synchronization. Check the AWS Glue connection in the AWS Glue console, and then create the connection again.
   *
   * New codes can be added, so handle a code that you don't recognize. Use `code`, not `message`, to decide how to respond.
   *
   * @public
   */
  code: ConnectionFailureCode | undefined;

  /**
   * The failure message. For an AWS Glue connection that failed validation, this is the StatusReason from AWS Glue. Otherwise, it is a
   * message from AWS Context.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * A filter that selects documents in a connection mapping. All members are optional, and a document must match every condition in the
 * filter. When a mapping has more than one filter, a document that matches any of them is selected. `updatedAfter`, `includeTags`, and
 * `excludeTags` apply to all connection types. `createdAfter` applies only to `BEDROCK_KNOWLEDGE_BASE` connections; for other connection
 * types it doesn't exclude any document. `fileType` and `maxDocumentSizeBytes` apply only to `BEDROCK_KNOWLEDGE_BASE` connections, and
 * specifying either for another connection type fails with `ValidationException`. You can't specify both `includeTags` and `excludeTags`
 * in one filter.
 *
 * @public
 */
export interface Filter {
  /**
   * The file type to match, for example PDF or DOCX. Applies only to BEDROCK_KNOWLEDGE_BASE connections.
   *
   * @public
   */
  fileType?: string | undefined;

  /**
   * The tags to exclude: 1–25 strings, each 1–256 characters. Applies to all connection types. You can't specify both `excludeTags` and
   * `includeTags` in one filter.
   *
   * @public
   */
  excludeTags?: string[] | undefined;

  /**
   * The tags to include: 1–25 strings, each 1–256 characters. Applies to all connection types. You can't specify both `includeTags` and
   * `excludeTags` in one filter.
   *
   * @public
   */
  includeTags?: string[] | undefined;

  /**
   * Documents updated after this time match. Applies to all connection types.
   *
   * @public
   */
  updatedAfter?: Date | undefined;

  /**
   * Documents created after this time match. Applies only to `BEDROCK_KNOWLEDGE_BASE` connections. For other connection types, it doesn't
   * exclude any document.
   *
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * The maximum document size, in bytes. Applies only to BEDROCK_KNOWLEDGE_BASE connections. Documents larger than this are filtered out.
   * If you omit it, there is no size limit. Range: 1 to 52,428,800 bytes (50 MiB).
   *
   * @public
   */
  maxDocumentSizeBytes?: number | undefined;
}

/**
 * The filters for a connection mapping. An asset matches if it matches any filter in the list.
 *
 * @public
 */
export interface DataFilter {
  /**
   * The filters. An asset matches if it matches at least one filter in the list. If the list is absent or empty, every asset matches.
   *
   * @public
   */
  filters?: Filter[] | undefined;
}

/**
 * A single ontology mapping entry within a ConnectionMapping. Contains the ontology identifier.
 *
 * @public
 */
export interface OntologyMapping {
  /**
   * The ontology that this mapping targets, by its ID or ARN.
   *
   * @public
   */
  ontologyId: string | undefined;
}

/**
 * One segment of a resource hierarchy path: the hierarchy `level`, such as `database` or `table`, and the `id` of the resource at that
 * level. Both are required.
 *
 * In a `GLUE_DATA_CATALOG` connection's scope, the level `glueService` names a service instead of a resource. Its `id` is one of the
 * following:
 *
 * - `GLUE` - AWS Glue databases and tables.
 * - `SAGEMAKER_AI` - Amazon SageMaker AI resources.
 * - `REDSHIFT` - Amazon Redshift resources.
 * - `RDS` - Amazon RDS resources.
 * - `MSK` - Amazon Managed Streaming for Apache Kafka (Amazon MSK) resources.
 * - `KINESIS` - Amazon Kinesis Data Streams resources.
 * - `FIREHOSE` - Amazon Data Firehose resources.
 * - `DYNAMODB` - Amazon DynamoDB resources.
 * - `KEYSPACES` - Amazon Keyspaces (for Apache Cassandra) resources.
 * - `ELASTICACHE` - Amazon ElastiCache resources.
 * - `OPENSEARCH` - Amazon OpenSearch Service resources.
 * - `NEPTUNE` - Amazon Neptune resources.
 * - `TIMESTREAM` - Amazon Timestream resources.
 * - `ATHENA` - Amazon Athena resources.
 * - `GLUE_SCHEMA_REGISTRY` - AWS Glue Schema Registry resources.
 * - `S3` - Amazon S3 resources.
 * - `S3_VECTORS` - Amazon S3 Vectors resources.
 *
 * Every later segment of the selector must name a level of that service. Any other value, a second `glueService` segment, or a
 * `glueService` segment in any other position returns `ValidationException`. A resource path never contains `glueService`.
 *
 * @public
 */
export interface PathSegment {
  /**
   * The hierarchy level name for this segment (for example, "database", "table"). Non-blank, no whitespace.
   *
   * @public
   */
  level: string | undefined;

  /**
   * The ID of the resource at this level. Non-blank. Can contain spaces, backticks, and `%` (it is a resource name), but no control
   * characters. AWS Context matches it exactly.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * A connection mapping entry on CreateAgentContext and UpdateAgentContext. Each entry binds a connection to one or more ontologies within
 * the agent context, optionally scoped by a data filter, extraction depth, and path segments.
 *
 * @public
 */
export interface ConnectionMapping {
  /**
   * The connection, by its ID (which starts with `conn-`) or its full ARN. Required. AWS Context resolves an ID to an ARN in your account
   * and the current Region.
   *
   * @public
   */
  connectionId: string | undefined;

  /**
   * The ontology mappings for this connection mapping. Each entry identifies an ontology that this mapping targets.
   * `BEDROCK_KNOWLEDGE_BASE` rejects the AWS managed Data ontology. `GLUE_DATA_CATALOG` rejects the AWS managed Enterprise and Business
   * Process ontologies. AWS Context accepts a new or changed mapping to a customer-owned ontology only on `BEDROCK_KNOWLEDGE_BASE`. An
   * incompatible mapping, or an ontology that isn't `PUBLISHED`, fails with `ValidationException`.
   *
   * @public
   */
  ontologyMappings: OntologyMapping[] | undefined;

  /**
   * Optional. The data filter for this connection mapping. A document matches if it matches any filter in the list. Within a filter, all
   * conditions must match. If you omit it, every document matches.
   *
   * @public
   */
  dataFilter?: DataFilter | undefined;

  /**
   * Optional extraction depth override for BEDROCK_KNOWLEDGE_BASE connections.
   *
   * @public
   */
  extractionDepth?: string | undefined;

  /**
   * The path segments that scope ingestion within the data source, 0–100 segments. Optional. An empty list is the same as omitting the
   * field and matches everything. The segments name levels from one branch of the connection type's level hierarchy. The container levels
   * form a contiguous prefix of that branch that starts at its root, and a link can also name the table level. AWS Context rejects a link
   * that mixes branches. The branches are the following:
   *
   * - `GLUE_DATA_CATALOG` - The native branch (`glueDatabase, glueTable`) and one branch for each federated AWS data source:
   *   `redshiftNamespace, redshiftDatabase, redshiftSchema, redshiftTable`, `rdsInstance, rdsDatabase, rdsSchema, rdsTable`,
   *   `s3TableBucket, s3Namespace, s3Table`, and `sagemakerModelGroup`.
   * - `SNOWFLAKE` - `snowflakeDatabase, snowflakeSchema, snowflakeTable`.
   * - `DATABRICKS` - `databricksCatalog, databricksSchema, databricksTable`.
   *
   * The connection holds the source's identity, such as the account locator or metastore ID, so it isn't a segment. AWS Context matches IDs
   * as opaque strings against the source's coordinate values.
   *
   * @public
   */
  pathSegments?: PathSegment[] | undefined;

  /**
   * The connection's data source type. AWS Context sets it from the referenced connection's data source type when you create or update the
   * mapping. Read-only.
   *
   * Valid values:
   *
   * - `GLUE_DATA_CATALOG` - An AWS Glue Data Catalog, or an AWS Glue connection that fronts a federated AWS data source.
   * - `BEDROCK_KNOWLEDGE_BASE` - An Amazon Bedrock knowledge base.
   * - `DATABRICKS` - A Databricks third-party catalog.
   * - `SNOWFLAKE` - A Snowflake third-party catalog.
   *
   * @public
   */
  type?: ConnectionType | undefined;
}

/**
 * Physical location of the data source, given by its `arn`.
 *
 * @public
 */
export interface DataSourceLocation {
  /**
   * The ARN of the data source. Its account segment must be your account when you create the connection.
   *
   * @public
   */
  arn: string | undefined;
}

/**
 * Typed reference to the external data source a connection binds to: its `type` and its `location`.
 *
 * @public
 */
export interface DataSourceReference {
  /**
   * The kind of data source.
   *
   * Valid values:
   *
   * - `GLUE_DATA_CATALOG` - An AWS Glue Data Catalog, or an AWS Glue connection that fronts a federated AWS data source.
   * - `BEDROCK_KNOWLEDGE_BASE` - An Amazon Bedrock knowledge base.
   * - `DATABRICKS` - A Databricks third-party catalog.
   * - `SNOWFLAKE` - A Snowflake third-party catalog.
   *
   * @public
   */
  type: ConnectionType | undefined;

  /**
   * Where the data source lives. For this scope, an AWS ARN only.
   *
   * @public
   */
  location: DataSourceLocation | undefined;
}

/**
 * A single selector: an ordered path of `\{level, id\}` segments identifying a node in the data source's resource hierarchy. On a
 * GLUE_DATA_CATALOG connection the path can also name at most one `glueService` segment, which selects a service rather than a node (see
 * `DataSourceScope`).
 *
 * @public
 */
export interface ResourceSelector {
  /**
   * Ordered hierarchy path from the root to the selected resource. Must be non-empty.
   *
   * @public
   */
  path: PathSegment[] | undefined;
}

/**
 * The part of the data source that a connection ingests, as a list of resource selectors. If you omit it or the list is empty, the
 * connection ingests the whole data source.
 *
 * For a `GLUE_DATA_CATALOG` connection, a selector can name the service whose resources it selects with a `glueService` segment, placed
 * directly after the `glueCatalog` segment, or first if the selector names no `glueCatalog`. For example,
 * `[\{glueCatalog: C\}, \{glueService: SAGEMAKER_AI\}]` selects every SageMaker AI resource in catalog `C`, including resources created
 * later, and `[\{glueCatalog: C\}, \{glueService: REDSHIFT\}, \{redshiftNamespace: N\}]` selects only namespace `N`. A selector without
 * `glueService` keeps its usual meaning, and one scope can combine selectors for different services. For the segment values, see
 * `PathSegment`.
 *
 * @public
 */
export interface DataSourceScope {
  /**
   * The selectors describing which parts of the data source are in scope.
   *
   * @public
   */
  selectors?: ResourceSelector[] | undefined;
}

/**
 * A summary of a connection, as returned by ListConnections. It includes `name`, so you can find connections by name without calling
 * GetConnection for each one.
 *
 * @public
 */
export interface ConnectionSummary {
  /**
   * The ID of the connection.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the connection.
   *
   * @public
   */
  arn?: string | undefined;

  /**
   * The name of the connection.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The kind of external data source.
   *
   * Valid values:
   *
   * - `GLUE_DATA_CATALOG` - An AWS Glue Data Catalog, or an AWS Glue connection that fronts a federated AWS data source.
   * - `BEDROCK_KNOWLEDGE_BASE` - An Amazon Bedrock knowledge base.
   * - `DATABRICKS` - A Databricks third-party catalog.
   * - `SNOWFLAKE` - A Snowflake third-party catalog.
   *
   * @public
   */
  type?: ConnectionType | undefined;

  /**
   * The status of the connection.
   *
   * Valid values:
   *
   * - `CREATING` - Validation or provisioning is in progress.
   * - `ACTIVE` - The data source is reachable and, for a third-party connection, AWS Glue has provisioned catalog synchronization. This
   *   does not mean a crawl has started or completed.
   * - `UPDATING` - The connection is being updated.
   * - `DELETING` - The connection is being deleted.
   * - `FAILED` - Validation or provisioning failed terminally.
   *
   * @public
   */
  status?: ConnectionStatus | undefined;

  /**
   * The date and time when the connection was created.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The date and time when the connection was last updated.
   *
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The connection's data source: its type and location ARN, in the same form as the `dataSource` that GetConnection returns.
   *
   * @public
   */
  dataSource?: DataSourceReference | undefined;

  /**
   * The part of the data source that the connection ingests, in the same form as the `scope` that GetConnection returns. Absent or empty if
   * the connection ingests the whole source.
   *
   * @public
   */
  scope?: DataSourceScope | undefined;
}

/**
 * Specifies whether AWS Context resolves duplicate entities in an agent context after ingestion (offline entity resolution), which
 * produces merge suggestions in the curation queue. Also controls grounding the resource's AWS Glue Data Catalog tables in its
 * ontologies. Merged member-wise on Update.
 *
 * @public
 */
export interface EntityResolutionConfig {
  /**
   * Specifies whether entity resolution and AWS Glue Data Catalog grounding run. A resource that has never set it reads ENABLED. DISABLED
   * stops new runs. A run already started finishes its current step, and a grounding pass that spans several steps stops at the next one.
   *
   * @public
   */
  status?: EntityResolutionStatus | undefined;
}

/**
 * An agent context's agentic trace analysis settings.
 *
 * @public
 */
export interface TraceAnalysisConfig {
  /**
   * Specifies whether you allow AWS Context to use `traceAnalysisRole` to analyze this agent context's agent traces, and to capture its own
   * agents' traces as `includeContextAgentTraces` specifies. Defaults to `ENABLED` when you set `traceAnalysisConfig` on
   * CreateAgentContext. Setting it to `ENABLED` requires `traceAnalysisRole`. Setting it to `DISABLED` removes the role. An agent context
   * that has never set it reads `ENABLED` when it has a `traceAnalysisRole`, and `DISABLED` otherwise.
   *
   * @public
   */
  status?: TraceAnalysisStatus | undefined;

  /**
   * The IAM role that AWS Context assumes to access the agent context's connected source data when it analyzes agent traces. The role must
   * be in the same account as the agent context. Its trust policy must allow the AWS Context service principal, with `aws:SourceArn` set to
   * the agent context's ARN and `aws:SourceAccount` set to its account. You must have `iam:PassRole` permission on the role to pass it to
   * AWS Context. Otherwise, the request fails with `AccessDeniedException`. Required to set `status` to `ENABLED`. You can't set it while
   * `status` is `DISABLED`.
   *
   * @public
   */
  traceAnalysisRole?: string | undefined;

  /**
   * Specifies whether trace analysis includes traces from the agents built into AWS Context, such as the retrieval agent. Uses
   * `traceAnalysisRole` and takes effect only while `status` is `ENABLED`. An agent context that has never set it reads `ENABLED`.
   *
   * @public
   */
  includeContextAgentTraces?: ContextAgentTracesStatus | undefined;
}

/**
 * An identity source to trust. Set exactly one member. An ARN of any other resource type is a ValidationException.
 *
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
   * An IAM Identity Center identity store ARN, for example `arn:aws:identitystore::111122223333:identitystore/d-1234567890`. IAM Identity
   * Center DescribeInstance returns it as `IdentityStoreArn`.
   *
   * @public
   */
  export interface IdentityStoreArnMember {
    identityStoreArn: string;
    identityProviderArn?: never;
    $unknown?: never;
  }

  /**
   * An IAM OIDC or SAML identity provider ARN, for example `arn:aws:iam::111122223333:oidc-provider/example.com`.
   *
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
   * Client idempotency token. The AWS SDKs generate one when it is absent. An identical request with the same token returns the existing
   * agent context. The same token with a different request returns ValidationException. `trustedIdentitySources` with the same entries in
   * another order is the same request.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Optional. The name of the agent context. If you omit it, the name is `default`. You can change it later with UpdateAgentContext.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * Optional human-readable description of the agent context. An empty string is the same as none.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The connection mappings for this agent context, up to 20. CreateAgentContext requires at least one: an empty list returns
   * `ValidationException`. Each entry binds a connection to one or more ontologies, optionally scoped by a data filter, extraction depth,
   * and path segments. Each referenced connection must exist, be owned by your account, and be `ACTIVE`. Order is significant. When several
   * connections reach the same AWS Glue Data Catalog table, AWS Context tries the connection mapped first, with its own access, and then
   * the next.
   *
   * @public
   */
  connectionMappings: ConnectionMapping[] | undefined;

  /**
   * The agent context's trace analysis settings. Optional. You can change it with UpdateAgentContext.
   *
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * Optional workforce sign-in settings. A config with `signInUrl` turns sign-in on (`status` defaults to ENABLED). `status` ENABLED
   * without `signInUrl` is a ValidationException. You can change it with UpdateAgentContext.
   *
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * Optional entity resolution settings. When the config or its `status` is absent, `status` reads ENABLED. You can change it with
   * UpdateAgentContext.
   *
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * Optional identity sources to trust in addition to your account. At most 100 unique entries, each with exactly one member. Order is not
   * significant. An empty list and an absent member are the same value: only your account is trusted. You can change it with
   * UpdateAgentContext.
   *
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;

  /**
   * Tags to add to the agent context when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start
   * with `aws:`. To add tags, you also need `context:TagResource` permission on the new agent context. If you specify more than 50 user
   * tags, the request fails with `ServiceQuotaExceededException`, as on TagResource. If an AWS Organizations tag policy refuses a tag, the
   * request fails with `ValidationException`.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Curation policies to associate with the new agent context, as IDs or ARNs, instead of the default curation policies. If you omit it or
   * the list is empty, AWS Context associates the default curation policies. Each policy must be `ACTIVE` and owned by your account, and
   * you need `context:AssociateCurationPolicy` permission on each. AWS Context checks both again on a `clientToken` retry. If a policy
   * doesn't exist, the request fails with `ResourceNotFoundException`. If one has been deleted, it fails with `ConflictException`. Change
   * the policies later with AssociateCurationPolicy and DisassociateCurationPolicy.
   *
   * @public
   */
  curationPolicyIds?: string[] | undefined;
}

/**
 * The encryption settings for the data that an agent context stores.
 *
 * @public
 */
export interface EncryptionConfig {
  /**
   * How the agent context's stored data is encrypted. Always present on the resource.
   *
   * Valid values:
   *
   * - `AWS_OWNED` - Encrypted with an AWS owned key.
   * - `CUSTOMER_MANAGED` - Encrypted with the AWS KMS customer managed key that `keyArn` specifies.
   *
   * @public
   */
  encryptionMode: EncryptionMode | undefined;

  /**
   * The ARN of the AWS KMS customer managed key that encrypts the agent context when `encryptionMode` is `CUSTOMER_MANAGED`. Absent for
   * `AWS_OWNED`.
   *
   * @public
   */
  keyArn?: string | undefined;
}

/**
 * An agent context, as returned by CreateAgentContext, GetAgentContext, and UpdateAgentContext.
 *
 * @public
 */
export interface CreateAgentContextResponse {
  /**
   * The agent context's opaque ID.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the agent context, in the form `arn:<partition>:context:<region>:<account-id>:agent-context/<id>`.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the agent context. If you didn't specify a name when you created it, the name is `default`.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A human-readable description, if one was set.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The agent context's lifecycle status.
   *
   * Valid values:
   *
   * - `CREATING` - The agent context is being created.
   * - `ACTIVE` - The agent context is ready to use.
   * - `UPDATING` - The agent context is being updated.
   * - `DELETING` - The agent context is being deleted.
   * - `FAILED` - The agent context failed.
   *
   * @public
   */
  status: AgentContextStatus | undefined;

  /**
   * The date and time when the agent context was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The agent context's connection mappings.
   *
   * @public
   */
  connectionMappings?: ConnectionMapping[] | undefined;

  /**
   * The agent context's encryption settings.
   *
   * @public
   */
  encryptionConfig: EncryptionConfig | undefined;

  /**
   * The agent context's trace analysis settings.
   *
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * How your employees sign in to this agent context's MCP server through your identity provider (workforce sign-in). `status` reads
   * ENABLED while a sign-in URL is stored, DISABLED otherwise.
   *
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * The agent context's entity resolution settings. Populated on every response path that returns the resource.
   *
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * The Model Context Protocol (MCP) server URL to give your employees while workforce sign-in is `ENABLED`. The URL is the agent context's
   * MCP endpoint, with `workforceSignInConfig.signInUrl` as its `login_hint` query parameter and the ID that AWS Context assigns to that
   * sign-in URL as its `tenantId` query parameter. Absent while workforce sign-in is `DISABLED`.
   *
   * @public
   */
  mcpServerUrl?: string | undefined;

  /**
   * Identity sources this agent context trusts in addition to its owner's account. Absent or empty: only the owner's account is trusted.
   *
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * The members that CreateChangeSet takes.
 *
 * @public
 */
export interface CreateChangeSetRequest {
  /**
   * A unique, case-sensitive identifier that you provide to make the request idempotent. A retry with the same token returns the same
   * change set.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Who can read the nodes that this change set writes. AWS Context refuses it on a change set that only deletes. If you omit it, every
   * reader of the agent context can read a node that the change creates, and every other node keeps its access control. If you specify it,
   * it replaces the access control of every node that the change set writes, and an absent or empty `accessControlList` lets nobody read
   * them.
   *
   * @public
   */
  accessControlConfig?: AccessControlConfig | undefined;

  /**
   * The agent context to change, by its ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The operations to write, each a `ChangeSetOperation`, from 1 to 1,000. If the list is empty or names the same entity twice, the request
   * fails with `ValidationException`.
   *
   * @public
   */
  operations: ChangeSetOperation[] | undefined;
}

/**
 * The response of CreateChangeSet.
 *
 * @public
 */
export interface CreateChangeSetResponse {
  /**
   * PENDING (held for curator review) or PUBLISHED (applied). A replay reports the change set's current one.
   *
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * See `AccessControl`. The service returns it on every response.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * The ID of the change set, which AWS Context assigns. The create is idempotent on `clientToken`: a retry with the same token returns the
   * same change set. Treat this ID as opaque, and don't assume any relationship to `clientToken`.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * A GlueConnectionMapping binds one resource in the connection's `scope` to an existing AWS Glue connection that you specify for it. The
 * mapping covers every scope selector that names that resource. For a `redshiftNamespace`, AWS Context does not check which resource your
 * AWS Glue connection targets. AWS Context does not revalidate an update that resends the stored list unchanged. A response does not
 * return a status for each mapping.
 *
 * @public
 */
export interface GlueConnectionMapping {
  /**
   * The resource that this mapping binds, root first, in the same form as `scope.selectors[].path`. Required. Contains 1–2 segments:
   *
   * - On a `GLUE_DATA_CATALOG` connection, either a `redshiftNamespace` segment whose ID is an Amazon Redshift namespace ARN
   *   (`namespace:<id>`, or `namespace/<id>` for Amazon Redshift Serverless), or an `rdsInstance` segment whose ID is an Amazon RDS DB
   *   cluster or DB instance ARN (`cluster:<id>` or `db:<id>`) followed by an `rdsDatabase` segment whose ID is the database name. The ARN
   *   must be in your account and Region.
   * - On a `SNOWFLAKE` connection whose `dataSource` is an AWS Glue connection, a `snowflakeDatabase` segment whose ID is the database
   *   name, at most 255 characters.
   *
   * @public
   */
  path: PathSegment[] | undefined;

  /**
   * The ARN of your AWS Glue connection for `path`, in your account and Region. Required. The connection type must be one that `path`
   * accepts:
   *
   * - `redshiftNamespace` - A `REDSHIFT` unified connection (ConnectionSchemaVersion 2).
   * - `rdsInstance` and `rdsDatabase` - A `POSTGRESQL` unified connection, or, for an RDS DB instance, also `ORACLE`, with its `DATABASE`
   *   property set to that `rdsDatabase`.
   * - `snowflakeDatabase` - A `SNOWFLAKE` connection with a `ROLE_ARN` and its `DATABASE` property set to that database. The `ROLE_ARN`
   *   must allow `glue:GetConnection` on that connection.
   *
   * AWS Context synchronizes the database through this connection. It doesn't change `DATABASE` on a connection that it didn't create. If
   * AWS Glue is still validating the connection, the request fails with `ConflictException`. If its validation failed, the request fails
   * with `AccessDeniedException`.
   *
   * @public
   */
  glueConnectionArn: string | undefined;
}

/**
 * Ingestion configuration a data producer uses to push data into this connection's agent contexts.
 *
 * @public
 */
export interface IngestionConfig {
  /**
   * The IAM role in your account that a data producer assumes to push data into this connection's agent contexts. Your account must own the
   * role.
   *
   * @public
   */
  roleArn: string | undefined;
}

/**
 * How often AWS Context re-syncs metadata from a third-party source. Applies to DATABRICKS and SNOWFLAKE. For GLUE_DATA_CATALOG and
 * BEDROCK_KNOWLEDGE_BASE, which are event-driven, it fails with ValidationException. Specify exactly one member: a fixed cadence or an
 * exact cron expression.
 *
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
   * How often catalog synchronization runs. AWS Glue determines the schedule's start time. Valid values:
   *
   * - `HOURLY` - Every 60 minutes.
   * - `DAILY` - Every 1,440 minutes.
   * - `WEEKLY` - Not supported. You can save this value on a connection created with `publish` set to `false`, but publishing the
   *   connection with this value returns `ValidationException`.
   * - `MONTHLY` - Not supported. You can save this value on a connection created with `publish` set to `false`, but publishing the
   *   connection with this value returns `ValidationException`.
   *
   * @public
   */
  export interface FrequencyMember {
    frequency: SyncFrequency;
    cronExpression?: never;
    $unknown?: never;
  }

  /**
   * Not supported. Catalog synchronization doesn't support cron schedules, so publishing a connection with this member returns
   * `ValidationException`. Use `frequency` instead.
   *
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
   * A client idempotency token. It is optional, so the AWS SDKs can generate it automatically and reuse it on retries. A retry with an
   * identical request returns the original connection. A different request returns `ValidationException`. `acknowledgements`, `tags` and,
   * once the connection is `ACTIVE`, `publish` are not compared with the original request. A create refused for a missing acknowledgement
   * records no token.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The name of the connection. Required. You can change it later with UpdateConnection. Starts with a letter and contains 3–63 ASCII
   * letters, digits, and hyphens.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The external data source that this connection binds to: its `type` and `location.arn`. The ARN must be in your account, except for
   * `GLUE_DATA_CATALOG`, where it can name a catalog or an AWS Glue connection in another account.
   *
   * - `GLUE_DATA_CATALOG` - An AWS Glue Data Catalog ARN (`:catalog` or `:catalog/<path>`), or the ARN of an existing AWS Glue connection
   *   (`:connection/<name>`) for a federated AWS data source such as Amazon Redshift or Amazon RDS. The AWS Glue connection must be a
   *   unified connection (ConnectionSchemaVersion 2) in your partition and Region that you can read. You can't specify `scope` with an AWS
   *   Glue connection ARN. While AWS Glue is still validating the connection, the request fails with `ConflictException`. If its validation
   *   failed, the request fails with `AccessDeniedException`.
   * - `DATABRICKS` or `SNOWFLAKE` - The ARN of an existing AWS Glue connection whose AWS Glue ConnectionType matches `type`. AWS Context
   *   validates its Credential Broker settings, if present, and doesn't store them.
   *
   * @public
   */
  dataSource: DataSourceReference | undefined;

  /**
   * Optional hierarchical subset of the data source to ingest. Absent means the whole source. A DATABRICKS scope names at most one
   * `databricksCatalog`, and a SNOWFLAKE scope one `snowflakeDatabase`. A GLUE_DATA_CATALOG scope can select by service with a
   * `glueService` segment (see `DataSourceScope`). An unknown service name, a repeated or misplaced `glueService` segment, a later level of
   * another service, or `glueService` on another connection type returns ValidationException.
   *
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * The access configuration for the data source, which names the AWS Identity and Access Management (IAM) role for data access. Optional.
   *
   * For `GLUE_DATA_CATALOG` and `BEDROCK_KNOWLEDGE_BASE`, `iamRole` is the IAM role that AWS Context assumes to read the source and the AWS
   * Glue connections in `glueConnectionMappings`. If you omit `accessConfig` or set no variant, AWS Context reads them with your own
   * credentials. This applies whether the source is in your account or another account. For a source in another account, AWS Context checks
   * when it creates the connection that `iamRole` can read the source, and the request fails if it can't. A source in another account with
   * no `iamRole` isn't checked when the connection is created. An `accessConfig` with no variant is stored as absent and is not returned on
   * the connection.
   *
   * For `DATABRICKS` and `SNOWFLAKE`, AWS Glue reads the source with the `ROLE_ARN` of the AWS Glue connection in `dataSource`, not with
   * `accessConfig`. For these types, `accessConfig` is reserved for other roles.
   *
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * How often AWS Context re-syncs a `DATABRICKS` or `SNOWFLAKE` source. If you omit it, the default is `DAILY`. Not accepted for
   * `GLUE_DATA_CATALOG` and `BEDROCK_KNOWLEDGE_BASE` connections. You can change it with UpdateConnection.
   *
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * The ingestion configuration: the IAM role that a data producer (AWS Glue Data Catalog or Amazon Bedrock knowledge base) assumes to push
   * data into this connection's agent contexts. It is separate from `accessConfig`, which names the role that AWS Context assumes to read
   * the source. Required, because a connection can't ingest data without a role that its data producer can assume. You must have
   * `iam:PassRole` permission to pass this role to the data producer, and the role must be in your account.
   *
   * @public
   */
  ingestionConfig: IngestionConfig | undefined;

  /**
   * The AWS Glue connection to use for each `redshiftNamespace`, each `rdsInstance` and `rdsDatabase` pair, or each `snowflakeDatabase` in
   * `scope`, keyed by `path`. Optional. You can specify 0–20 entries. The following rules apply:
   *
   * - Once an entry names a level, every resource of that level in `scope` needs an entry. While an entry names `rdsInstance`, every
   *   selector that names an `rdsInstance` must also name its `rdsDatabase`.
   * - `redshiftNamespace` and `rdsInstance` entries require `dataSource` to be an AWS Glue Data Catalog ARN. `accessConfig.iamRole` is
   *   optional.
   * - `snowflakeDatabase` entries require `dataSource` to be an AWS Glue connection ARN.
   * - While any entry is present, `scope` cannot contain a selector that names only a catalog or a `glueService`, because such a selector
   *   covers every resource of the catalog or service. Otherwise, a selector with a `glueService` segment follows these rules as it would
   *   without that segment. An entry's `path` never names `glueService`.
   * - A selector that names only `glueService` `REDSHIFT` or `RDS`, with no namespace or instance, cannot be combined with any entry. Such
   *   a connection reads only the service's metadata, and you cannot query its data.
   *
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * Specifies whether to configure catalog synchronization and wait for it to be provisioned during this call. If you omit it, the default
   * is `true`. For a `DATABRICKS` or `SNOWFLAKE` connection, `false` validates only the AWS Glue connection. The connection is returned as
   * `CREATING` with `subStatus` `GLUE_CONNECTION_VALIDATED`, and you publish it later by calling UpdateConnection with `publish` set to
   * `true`. Ignored for `GLUE_DATA_CATALOG` and `BEDROCK_KNOWLEDGE_BASE` connections, which have no sync job.
   *
   * @public
   */
  publish?: boolean | undefined;

  /**
   * The conditions that you acknowledge AWS Context can't honor. Specify `CUSTOMER_MANAGED_KEY` when the knowledge base is encrypted with
   * an AWS KMS customer managed key and you accept that AWS Context stores the ingested data under AWS owned keys. If you omit it, creating
   * a connection to such a knowledge base fails with `ValidationException`. An unknown or repeated value also fails with
   * `ValidationException`.
   *
   * @public
   */
  acknowledgements?: string[] | undefined;

  /**
   * Tags to add to the connection when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start with
   * `aws:`. To add tags, you also need `context:TagResource` permission on the new connection. If you specify more than 50 user tags, the
   * request fails with `ServiceQuotaExceededException`, as on TagResource. If an AWS Organizations tag policy refuses a tag, the request
   * fails with `ValidationException`.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * A connection, as returned by CreateConnection, GetConnection, and UpdateConnection. `id`, `arn`, `name`, `dataSource`, `status`,
 * `createdAt`, and `updatedAt` are always present. Every other member is optional.
 *
 * @public
 */
export interface CreateConnectionResponse {
  /**
   * The ID of the connection.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the connection.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the connection. You set it when you create the connection and can change it with UpdateConnection. Uses the same
   * constraints as an agent context name. Always present.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The typed reference to the external data source that this connection binds to. Its `type`, the authoritative kind of data source, is in
   * `dataSource.type`.
   *
   * @public
   */
  dataSource: DataSourceReference | undefined;

  /**
   * The hierarchical subset of the data source this connection ingests.
   *
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * Per-connection access configuration: the IAM role used for data access.
   *
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * The effective sync schedule. Present for `DATABRICKS` and `SNOWFLAKE` connections (`DAILY` if you didn't specify one). Absent for
   * `GLUE_DATA_CATALOG` and `BEDROCK_KNOWLEDGE_BASE` connections, which are event-driven.
   *
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * The connection's ingestion configuration (the IAM role a data producer assumes to push into this connection). Absent when no ingestion
   * role is configured.
   *
   * @public
   */
  ingestionConfig?: IngestionConfig | undefined;

  /**
   * The AWS Glue connection for each `redshiftNamespace`, each `rdsInstance` and `rdsDatabase` pair, or each `snowflakeDatabase` in
   * `scope`. Absent when none is configured.
   *
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * The connection's status. Valid values:
   *
   * - `CREATING` - Validation or provisioning is still in progress.
   * - `ACTIVE` - The data source is reachable and, for a `DATABRICKS` or `SNOWFLAKE` connection, AWS Glue has provisioned catalog
   *   synchronization and returned its crawler ARN. This doesn't mean that a crawl has started or completed.
   * - `UPDATING` - The connection is being updated.
   * - `DELETING` - The connection is being deleted.
   * - `FAILED` - Validation or provisioning failed, and the connection can't recover.
   *
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * The reason the connection is FAILED. Absent in every other status.
   *
   * @public
   */
  failure?: ConnectionFailure | undefined;

  /**
   * The last milestone a third-party connection's lifecycle reached. Present in two statuses: CREATING, where it shows the resources
   * provisioned so far, and DELETING, where it shows the resources removed so far. Absent in every other status and while nothing has been
   * done yet in the current direction. CREATING at GLUE_CONNECTION_VALIDATED on a connection created with `publish: false` means it is
   * waiting for UpdateConnection `publish: true`.
   *
   * @public
   */
  subStatus?: ResourceSubStatus | undefined;

  /**
   * The date and time when the connection was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateCurationPolicyRequest {
  /**
   * A unique, case-sensitive identifier that you provide to make the request idempotent. A retry with the same token and the same
   * parameters returns the curation policy that the first request created. If you don't specify one, the AWS SDKs generate one.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The name of the curation policy. 3 to 63 characters: it must start with a letter and can contain only ASCII letters, digits, and
   * hyphens.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A description of the curation policy. Up to 1,024 characters, with no control characters.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The policy's rules, as a Cedar policy document.
   *
   * @public
   */
  policyDocument: string | undefined;

  /**
   * The number of seconds that a curation proposal held for review under this policy can wait for a decision before it is rejected
   * automatically. Valid range: 86,400 (1 day) to 15,552,000 (180 days). If you omit it, proposals held under this policy are never
   * rejected automatically.
   *
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * Tags to add to the curation policy when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start
   * with `aws:`. To add tags, you also need `context:TagResource` permission on the new curation policy. If you specify more than 50 user
   * tags, the request fails with `ServiceQuotaExceededException`, as on TagResource. If an AWS Organizations tag policy refuses a tag, the
   * request fails with `ValidationException`.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface CreateCurationPolicyResponse {
  /**
   * The ID of the curation policy. Requests take it as `curationPolicyId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the curation policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the curation policy.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).
   *
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * An opaque revision token for the working copy. Pass it as `revisionId` on `UpdateCurationPolicy`. The update applies only if the token
   * still matches the current working copy.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The date and time when the curation policy was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with
   * `statusReasonCode` `REQUEST_EXPIRED`. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this
   * policy are never rejected automatically.
   *
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * The description of the curation policy.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The policy's rules, as a Cedar policy document: the rule the engine evaluates. Always present on the resource.
   *
   * @public
   */
  policyDocument: string | undefined;

  /**
   * The policy's status.
   *
   * Valid values:
   *
   * - `DRAFT` - The policy has never been published, so no agent context enforces it.
   * - `ACTIVE` - The policy has a published version, which the agent contexts associated with it enforce.
   * - `DELETED` - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.
   *
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * @public
 */
export interface CreateCurationPolicyVersionRequest {
  /**
   * A token that makes a retry safe. A retry with the same token and the same parameters returns the current policy instead of creating
   * another version. A token used with different parameters is a ValidationException, checked first, and a retry with the same parameters
   * after the policy was deleted is a ConflictException. Required at run time. The AWS SDKs generate one.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The ID of the curation policy to publish a new version of.
   *
   * @public
   */
  curationPolicyId: string | undefined;

  /**
   * The `revisionId` of the working copy to publish, as last read. A working copy whose revision has since advanced is a ConflictException.
   *
   * @public
   */
  revisionId: string | undefined;
}

/**
 * @public
 */
export interface CreateCurationPolicyVersionResponse {
  /**
   * The ID of the curation policy. Requests take it as `curationPolicyId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the curation policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the curation policy.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).
   *
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * An opaque revision token for the working copy. Pass it as `revisionId` on `UpdateCurationPolicy`. The update applies only if the token
   * still matches the current working copy.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The date and time when the curation policy was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with
   * `statusReasonCode` `REQUEST_EXPIRED`. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this
   * policy are never rejected automatically.
   *
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * The description of the curation policy.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The policy's rules, as a Cedar policy document: the rule the engine evaluates. Always present on the resource.
   *
   * @public
   */
  policyDocument: string | undefined;

  /**
   * The policy's status.
   *
   * Valid values:
   *
   * - `DRAFT` - The policy has never been published, so no agent context enforces it.
   * - `ACTIVE` - The policy has a published version, which the agent contexts associated with it enforce.
   * - `DELETED` - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.
   *
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * @public
 */
export interface CreateOntologyRequest {
  /**
   * Client idempotency token. A reused token with an identical request returns the existing ontology with no second write. A reused token
   * with a different request (any member differs, for example `name`, `description`, `sourceFormat`, or `source`) is a ValidationException
   * naming `clientToken`, never a ConflictException. The AWS SDKs generate the token automatically. A request that arrives without a token
   * is a ValidationException.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Friendly display name for the ontology (for example, "Sales Org"). AWS Context assigns the ontology its opaque ID. This name is a
   * non-unique label. You can rename the ontology in the AWS Context console.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Optional description of the ontology. Part of the idempotency comparison on a replay.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The format of `source`. The only supported value is `TURTLE`.
   *
   * @public
   */
  sourceFormat: OntologySourceFormat | undefined;

  /**
   * An OWL ontology to derive the template from, in `sourceFormat`.
   *
   * @public
   */
  source: string | undefined;

  /**
   * Tags to add to the ontology when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start with
   * `aws:`. To add tags, you also need `context:TagResource` permission on the new ontology. If you specify more than 50 user tags, the
   * request fails with `ServiceQuotaExceededException`, as on TagResource. If an AWS Organizations tag policy refuses a tag, the request
   * fails with `ValidationException`.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * One reason an uploaded ontology was rejected, or a non-fatal warning about a construct that could not be fully represented in the
 * derived template, also in the draft of an induced ontology.
 *
 * @public
 */
export interface OntologyValidationIssue {
  /**
   * A code that identifies the issue, such as `RDF_PARSE_ERROR` or `UNMAPPABLE_CLASS`. New codes can be added, so handle a code that you
   * don't recognize.
   *
   * @public
   */
  code: string | undefined;

  /**
   * A human-readable description of the issue.
   *
   * @public
   */
  message: string | undefined;

  /**
   * 1-based line in the uploaded source, when the failure is attributable to a specific triple.
   *
   * @public
   */
  line?: number | undefined;

  /**
   * What the issue is about, when attributable. From an ontology operation, such as GetOntology: the offending subject/predicate IRI. In
   * the draft of an induced ontology, the IRI of a term.
   *
   * @public
   */
  subject?: string | undefined;
}

/**
 * The created ontology's identity, and any derivation warnings. GetOntology returns the version's details, and ListOntologies
 * (`OntologySummary`) returns its node and edge type counts.
 *
 * @public
 */
export interface CreateOntologyResponse {
  /**
   * The ID of the ontology, assigned by AWS Context.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the created ontology.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * When the ontology last changed. On create, the creation time. On a replay, the current value.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The display name as stored. On a replay, the current one.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The description as stored. Absent when there is none. On a replay, the current one.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The initial version that CreateOntology created, in MAJOR.MINOR.PATCH form, for example `1.0.0`.
   *
   * @public
   */
  version?: string | undefined;

  /**
   * Non-fatal warnings from the derivation, such as `SYNTHESIZED_NODE_ID` or a widened datatype. AWS Context also stores them on the
   * version, and GetOntology returns them in `validationIssues`. Absent or empty if the derivation produced no warnings.
   *
   * @public
   */
  validationIssues?: OntologyValidationIssue[] | undefined;
}

/**
 * @public
 */
export interface DeleteAgentContextRequest {
  /**
   * The agent context to delete, by its ID or ARN.
   *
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
   * The connection to delete, by its ID (which starts with `conn-`) or its ARN.
   *
   * @public
   */
  connectionId: string | undefined;

  /**
   * Specifies what happens to the connectivity resources behind the connection: the AWS Glue connection, whether AWS Context created it or
   * you specified an existing one. AWS Context keeps the AWS Glue connections named in `glueConnectionMappings`. This member doesn't affect
   * agent context content. To remove the connection's content from an agent context, remove the connection from the agent context with
   * UpdateAgentContext. AWS Context never changes your source data. If you omit it, the default is `RETAIN`. It has no effect on
   * `GLUE_DATA_CATALOG` and `BEDROCK_KNOWLEDGE_BASE` connections.
   *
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
   * The ID of the curation policy to delete.
   *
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
   * The ontology to delete, by its ID or ARN. ListOntologies and GetOntology return its ARN.
   *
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
   * The ID or Amazon Resource Name (ARN) of the ontology induction to delete.
   *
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
   * ARN of the agent context.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The revision that you last read. The delete succeeds only if it matches the stored revision.
   *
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
   * The agent context to unlink the policy from, by its ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The ID of the curation policy to disassociate from the agent context.
   *
   * @public
   */
  curationPolicyId: string | undefined;
}

/**
 * @public
 */
export interface DisassociateCurationPolicyResponse {}

/**
 * One table the statement reads. Exactly one member is set. Every table must belong to the requested connection in this agent context.
 *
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
   * An AWS Glue table, by its fully qualified AWS Glue table ARN, in your account and the current Region.
   *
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
 * A SQL statement for ExecuteSql to run, and the AWS Glue tables that the statement reads.
 *
 * @public
 */
export interface SqlQuery {
  /**
   * One read-only SELECT or WITH statement, without a trailing `;`, in PostgreSQL-compatible SQL as the query engine parses it.
   * Double-quote every identifier: unquoted identifiers are upper-cased and matching is case-sensitive. Reference each table by its quoted,
   * fully qualified AWS Glue table ARN, for example
   * `SELECT "order_id" FROM "arn:aws:glue:us-east-1:111122223333:table/db/orders" LIMIT 10`. At most 50,000 rows are returned whatever the
   * statement's own LIMIT.
   *
   * @public
   */
  statement: string | undefined;

  /**
   * Every table the statement reads. The service does not parse the SQL to find tables, and the engine resolves only the tables listed
   * here.
   *
   * @public
   */
  tables: SqlTableReference[] | undefined;
}

/**
 * The query for ExecuteSql to run. Set exactly one member.
 *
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
   * A SQL statement and the tables it reads.
   *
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
   * The agent context that owns the connection, by ID or full ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The connection to run against. Must be a GLUE_DATA_CATALOG connection linked to the agent context. Its access configuration
   * (`accessConfig`) determines how AWS Context reads the tables.
   *
   * @public
   */
  connectionId: string | undefined;

  /**
   * The query to run: a SQL statement and the AWS Glue tables that it reads. For the SQL rules and limits, see `SqlQuery`.
   *
   * @public
   */
  query: SqlDataQuery | undefined;
}

/**
 * A result column.
 *
 * @public
 */
export interface SqlColumnMetadata {
  /**
   * The column name or alias as the engine reports it. Not unique: `SELECT a.id, b.id` returns two `id` columns.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The column's portable SQL type. It fixes which `SqlValue` member the column's values use.
   *
   * @public
   */
  type: SqlType | undefined;

  /**
   * The engine's own type, for example `Timestamp(MICROSECOND, UTC)` or `Decimal(12, 2, 128)`.
   *
   * @public
   */
  typeName: string | undefined;

  /**
   * Specifies whether the column can hold NULL.
   *
   * @public
   */
  nullable: boolean | undefined;

  /**
   * DECIMAL: total digits. TIME and TIMESTAMP: fractional-second digits.
   *
   * @public
   */
  precision?: number | undefined;

  /**
   * DECIMAL: digits after the decimal point.
   *
   * @public
   */
  scale?: number | undefined;

  /**
   * TIMESTAMP only: set when the engine stores an instant, for example `UTC`.
   *
   * @public
   */
  timeZone?: string | undefined;
}

/**
 * One value. Exactly one member is set, and the column's `type` determines which member.
 *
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
   * Specifies whether the value is a SQL NULL. Always `true` when present.
   *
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
   * A BOOLEAN column value.
   *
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
   * A TINYINT, SMALLINT, INTEGER, or BIGINT column value.
   *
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
   * REAL and DOUBLE, except NaN and infinities, which are `stringValue` (`NaN`, `Infinity`, `-Infinity`).
   *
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
   * VARCHAR, and the types whose exact form is text: DECIMAL and unsigned 64-bit integers in plain notation, DATE (`yyyy-MM-dd`), TIME and
   * TIMESTAMP (ISO-8601 at the column's precision; `Z` when `timeZone` is set), and INTERVAL (ISO-8601 duration). An UNKNOWN column's
   * values are NULL. A non-null value of a type the service cannot return fails the request with ValidationException (cast the column to
   * VARCHAR).
   *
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
   * A VARBINARY column value, as binary data.
   *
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
   * An ARRAY, STRUCT, or MAP column value, as JSON text: an array, an object, and an array of `\{"key": ..., "value": ...\}` entries.
   * Nested values follow the same rules, with NULL as `null`.
   *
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
 * One result row.
 *
 * @public
 */
export interface SqlRow {
  /**
   * The row's values, one per column, in column order.
   *
   * @public
   */
  values: SqlValue[] | undefined;
}

/**
 * @public
 */
export interface ExecuteSqlResponse {
  /**
   * One entry per result column, in result order. `rows[i].values[j]` is the value of `columnMetadata[j]`.
   *
   * @public
   */
  columnMetadata: SqlColumnMetadata[] | undefined;

  /**
   * The result rows, in result order. Each row holds a positional list of typed values, one per column.
   *
   * @public
   */
  rows: SqlRow[] | undefined;
}

/**
 * @public
 */
export interface GetAgentContextRequest {
  /**
   * The agent context to return, by its ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;
}

/**
 * An agent context, as returned by CreateAgentContext, GetAgentContext, and UpdateAgentContext.
 *
 * @public
 */
export interface GetAgentContextResponse {
  /**
   * The agent context's opaque ID.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the agent context, in the form `arn:<partition>:context:<region>:<account-id>:agent-context/<id>`.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the agent context. If you didn't specify a name when you created it, the name is `default`.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A human-readable description, if one was set.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The agent context's lifecycle status.
   *
   * Valid values:
   *
   * - `CREATING` - The agent context is being created.
   * - `ACTIVE` - The agent context is ready to use.
   * - `UPDATING` - The agent context is being updated.
   * - `DELETING` - The agent context is being deleted.
   * - `FAILED` - The agent context failed.
   *
   * @public
   */
  status: AgentContextStatus | undefined;

  /**
   * The date and time when the agent context was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The agent context's connection mappings.
   *
   * @public
   */
  connectionMappings?: ConnectionMapping[] | undefined;

  /**
   * The agent context's encryption settings.
   *
   * @public
   */
  encryptionConfig: EncryptionConfig | undefined;

  /**
   * The agent context's trace analysis settings.
   *
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * How your employees sign in to this agent context's MCP server through your identity provider (workforce sign-in). `status` reads
   * ENABLED while a sign-in URL is stored, DISABLED otherwise.
   *
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * The agent context's entity resolution settings. Populated on every response path that returns the resource.
   *
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * The Model Context Protocol (MCP) server URL to give your employees while workforce sign-in is `ENABLED`. The URL is the agent context's
   * MCP endpoint, with `workforceSignInConfig.signInUrl` as its `login_hint` query parameter and the ID that AWS Context assigns to that
   * sign-in URL as its `tenantId` query parameter. Absent while workforce sign-in is `DISABLED`.
   *
   * @public
   */
  mcpServerUrl?: string | undefined;

  /**
   * Identity sources this agent context trusts in addition to its owner's account. Absent or empty: only the owner's account is trusted.
   *
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * @public
 */
export interface GetChangeSetRequest {
  /**
   * The change set to fetch, by its opaque instance ID.
   *
   * @public
   */
  changeSetId: string | undefined;

  /**
   * The agent context that owns the change set, by its ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;
}

/**
 * The metadata of a change set, which is a proposed set of operations on an agent context. To read its operations, call
 * `ListChangeSetOperations`.
 *
 * @public
 */
export interface GetChangeSetResponse {
  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The status of the change set. Valid values:
   *
   * - `DRAFT` - AWS Context is evaluating the change set against the agent context's curation policies.
   * - `PENDING` - Held for review as a curation proposal. While the change set is `PENDING`, you can remove operations from it with
   *   `UpdateChangeSet`.
   * - `AUTHORIZED` - The change set is approved, and AWS Context is applying it.
   * - `SUPPRESSED` - AWS Context won't apply the change set, because a curation policy denied it or its curation proposal was closed
   *   without approval.
   * - `PUBLISHED` - AWS Context applied the change set to the agent context.
   * - `FAILED` - AWS Context couldn't apply the change set.
   *
   * `SUPPRESSED` and `PUBLISHED` are final. A `FAILED` change set can still change to `PUBLISHED` or `PENDING` if AWS Context retries
   * applying it. New values can be added, so handle a status that you don't recognize.
   *
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * The date and time when the change set was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the change set was last updated, such as when its status changed or its operations were edited.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * See `AccessControl`. The service returns it on every item.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * The activity that generated the change set. A change set that an `IMPORT_ONTOLOGY` task writes carries `IMPORT_ONTOLOGY_TASK`, and one
   * that a `CreateChangeSet` call makes carries `DIRECT_MODIFICATION`. A sync of a connected data source's own metadata, such as an AWS
   * Glue Data Catalog sync, carries `DATA_SOURCE_INGESTION`. To list the change sets that carry a value, filter `ListChangeSets` on it.
   *
   * This member can be absent, so handle a change set that has no activity. For example, it's absent on a change set that records a
   * connection's removal, on a change set that AWS Context wrote when it loaded an ontology's schema, and on a change set whose activity
   * this API version doesn't recognize.
   *
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * Why AWS Context created or closed the change set, for example because a connection was removed from the agent context. AWS Context
   * keeps it across later status changes, including a curator's decision. Absent when AWS Context gave no reason.
   *
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * The change set's opaque instance ID. Requests take it as `changeSetId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The change set's latest version. Pass it to `UpdateChangeSet`. Each version is immutable. The number increases by one on each edit and
   * each status change.
   *
   * @public
   */
  changeSetVersion: number | undefined;

  /**
   * The ARN of the connection that produced this change set. Absent for a change that no connection produced, such as a direct
   * `CreateChangeSet` call, and for every `ACL_RESTRICTED` change set, because the connection would identify the source of the restricted
   * content.
   *
   * @public
   */
  connectionArn?: string | undefined;
}

/**
 * @public
 */
export interface GetConnectionRequest {
  /**
   * The connection to return, by its ID (which starts with `conn-`) or its ARN.
   *
   * @public
   */
  connectionId: string | undefined;
}

/**
 * A connection, as returned by CreateConnection, GetConnection, and UpdateConnection. `id`, `arn`, `name`, `dataSource`, `status`,
 * `createdAt`, and `updatedAt` are always present. Every other member is optional.
 *
 * @public
 */
export interface GetConnectionResponse {
  /**
   * The ID of the connection.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the connection.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the connection. You set it when you create the connection and can change it with UpdateConnection. Uses the same
   * constraints as an agent context name. Always present.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The typed reference to the external data source that this connection binds to. Its `type`, the authoritative kind of data source, is in
   * `dataSource.type`.
   *
   * @public
   */
  dataSource: DataSourceReference | undefined;

  /**
   * The hierarchical subset of the data source this connection ingests.
   *
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * Per-connection access configuration: the IAM role used for data access.
   *
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * The effective sync schedule. Present for `DATABRICKS` and `SNOWFLAKE` connections (`DAILY` if you didn't specify one). Absent for
   * `GLUE_DATA_CATALOG` and `BEDROCK_KNOWLEDGE_BASE` connections, which are event-driven.
   *
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * The connection's ingestion configuration (the IAM role a data producer assumes to push into this connection). Absent when no ingestion
   * role is configured.
   *
   * @public
   */
  ingestionConfig?: IngestionConfig | undefined;

  /**
   * The AWS Glue connection for each `redshiftNamespace`, each `rdsInstance` and `rdsDatabase` pair, or each `snowflakeDatabase` in
   * `scope`. Absent when none is configured.
   *
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * The connection's status. Valid values:
   *
   * - `CREATING` - Validation or provisioning is still in progress.
   * - `ACTIVE` - The data source is reachable and, for a `DATABRICKS` or `SNOWFLAKE` connection, AWS Glue has provisioned catalog
   *   synchronization and returned its crawler ARN. This doesn't mean that a crawl has started or completed.
   * - `UPDATING` - The connection is being updated.
   * - `DELETING` - The connection is being deleted.
   * - `FAILED` - Validation or provisioning failed, and the connection can't recover.
   *
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * The reason the connection is FAILED. Absent in every other status.
   *
   * @public
   */
  failure?: ConnectionFailure | undefined;

  /**
   * The last milestone a third-party connection's lifecycle reached. Present in two statuses: CREATING, where it shows the resources
   * provisioned so far, and DELETING, where it shows the resources removed so far. Absent in every other status and while nothing has been
   * done yet in the current direction. CREATING at GLUE_CONNECTION_VALIDATED on a connection created with `publish: false` means it is
   * waiting for UpdateConnection `publish: true`.
   *
   * @public
   */
  subStatus?: ResourceSubStatus | undefined;

  /**
   * The date and time when the connection was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetCurationPolicyRequest {
  /**
   * The ID of the curation policy to return.
   *
   * @public
   */
  curationPolicyId: string | undefined;

  /**
   * The version to return: `DRAFT` for the working copy, or a published version number. If you omit it, AWS Context returns the working
   * copy.
   *
   * @public
   */
  version?: string | undefined;
}

/**
 * @public
 */
export interface GetCurationPolicyResponse {
  /**
   * The ID of the curation policy. Requests take it as `curationPolicyId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the curation policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the curation policy.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).
   *
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * An opaque revision token for the working copy. Pass it as `revisionId` on `UpdateCurationPolicy`. The update applies only if the token
   * still matches the current working copy.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The date and time when the curation policy was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with
   * `statusReasonCode` `REQUEST_EXPIRED`. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this
   * policy are never rejected automatically.
   *
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * The description of the curation policy.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The policy's rules, as a Cedar policy document: the rule the engine evaluates. Always present on the resource.
   *
   * @public
   */
  policyDocument: string | undefined;

  /**
   * The policy's status.
   *
   * Valid values:
   *
   * - `DRAFT` - The policy has never been published, so no agent context enforces it.
   * - `ACTIVE` - The policy has a published version, which the agent contexts associated with it enforce.
   * - `DELETED` - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.
   *
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * @public
 */
export interface GetCurationProposalRequest {
  /**
   * The agent context that the proposal belongs to, by its ID or ARN. If the proposal belongs to another agent context, the request fails
   * with `ResourceNotFoundException`.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The proposal to fetch, by its opaque instance ID.
   *
   * @public
   */
  curationProposalId: string | undefined;
}

/**
 * A curation proposal, with the provenance of its change set.
 *
 * @public
 */
export interface GetCurationProposalResponse {
  /**
   * The change set this proposal reviews. UpdateChangeSet edits that change set in place, so this ID never changes.
   *
   * @public
   */
  changeSetId: string | undefined;

  /**
   * A one-line English title that AWS Context composes for the proposal, at most 1,024 characters. For example,
   * `Add 'orders' and 2 more entities, and 20 relationships`, `Add 'orders → customers' and 2 more relationships`, or
   * `Associate ontology 'my-ontology' version 2`. The title names the lead node (the node that starts the most edges, otherwise the first
   * node) by its name, or by its ID if it has no name. For an edge-only change, it names the lead relationship's two node IDs. For an
   * ontology load, it names the ontology ID and version. The title is for display only. It is not translated and is not meant to be parsed.
   *
   * For an `ACL_RESTRICTED` change set (see `accessControl`), the title contains only the verb and the counts, with no node, edge, type, or
   * ontology. The title is absent when the change set is unreadable or has nothing to describe, such as a change set that records a
   * connection's removal. A node name or ID, ontology ID, or ontology version longer than 128 characters is truncated to 128 characters,
   * ending in `…`.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The activity that generated the change set (see `Activity`). This member can be absent, so handle a proposal that has no activity. For
   * example, it's absent when the change set is unreadable, when AWS Context wrote the change set to load an ontology's schema, when the
   * change set records a connection's removal, and when this API version doesn't recognize the activity.
   *
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * An opaque revision token. Pass it back as `revisionId` when you accept or reject the proposal.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The status of the curation proposal, such as `PENDING_REVIEW` while it waits for a decision, `APPROVED` or `REJECTED` once it is
   * decided, or `ARCHIVED` when the connection that produced it was removed from the agent context. New values can be added, so handle a
   * status that you don't recognize.
   *
   * Valid values:
   *
   * - `PENDING_REVIEW` - Waiting for a curator's decision. The only status Accept and Reject act on.
   * - `APPROVED` - A curator accepted it. Its change set is published or publishing.
   * - `REJECTED` - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window
   *   passed with no decision (`statusReasonCode` REQUEST_EXPIRED).
   * - `SUPERSEDED` - A newer proposal for the same document replaced it.
   * - `FAILED` - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it
   *   again.
   * - `PUBLISHING` - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.
   * - `ARCHIVED` - The connection that produced it was removed from the agent context. `statusReason.code` is CONNECTION_REMOVED.
   *
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * Why the service decided the proposal, when it did: REQUEST_EXPIRED when a holding policy's auto-reject window passed with no decision.
   * Absent when a curator decided it.
   *
   * Valid values:
   *
   * - `REQUEST_EXPIRED` - The auto-reject window of a policy that held the proposal passed with no decision, so the service rejected it.
   * - `CONNECTION_REMOVED` - The connection was removed from the agent context. AWS Context removes the data that only that connection
   *   produced, and archives the connection's pending proposals.
   *
   * @public
   */
  statusReasonCode?: StatusReasonCode | undefined;

  /**
   * Who can read the authorizing change set's content. See `AccessControl`. If the value is `ACL_RESTRICTED`, `ListChangeSetOperations` on
   * `changeSetId` returns the operations only to an allowed end user. Any other caller gets `AccessDeniedException`, and `GetChangeSet`
   * returns only metadata, and the proposal's title has no node names or edge endpoints. The service returns `accessControl` on every
   * proposal.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The date and time when the review window closes, which is when a holding policy's `autoRejectAfterSeconds` elapses. If no curator has
   * decided the proposal by then, AWS Context rejects it with `statusReasonCode` `REQUEST_EXPIRED`. Present only while `status` is
   * `PENDING_REVIEW` and a holding policy set a window. Absent on every other status.
   *
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * The date and time when the curation proposal was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the curation proposal was last updated, such as when its change set was edited or the proposal was decided.
   * Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * Why AWS Context closed the proposal. Set on an `ARCHIVED` proposal. Absent otherwise.
   *
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * The proposal's opaque instance ID. Requests take it as `curationProposalId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The policies that routed this change set to review (the `HOLD_FOR_REVIEW` entries in the change set's evaluation). Absent if none held
   * it.
   *
   * @public
   */
  triggeringPolicies?: TriggeringPolicy[] | undefined;
}

/**
 * Identifies the ontology to return and, optionally, the version.
 *
 * @public
 */
export interface GetOntologyRequest {
  /**
   * The ontology to return, by its ID or ARN (see `OntologyIdentifier`).
   *
   * @public
   */
  ontologyId: string | undefined;

  /**
   * The version to return, in MAJOR.MINOR.PATCH form, for example `1.0.0`. If you omit it, GetOntology returns the current default version.
   *
   * @public
   */
  version?: string | undefined;

  /**
   * Return the version's source document in `source`, in this format, in place of the template. The response then has no `template`. The
   * format must be the version's `sourceFormat`. On a `DRAFT` ontology, GetOntology returns the draft, with or without `version` (its only
   * version is 1.0.0). If the ontology is AWS managed, whose source is never returned, or the version has no source document, the request
   * fails with `ValidationException`. If you omit it, the response has the template and no source.
   *
   * @public
   */
  sourceFormat?: OntologySourceFormat | undefined;
}

/**
 * The resolved ontology version's metadata and template, and the ontology's status. With `sourceFormat`, the response carries no
 * template, and `source` carries the version's source document, or the draft on a DRAFT, with or without `version`. A DRAFT also returns
 * `revisionId`, and the draft's warnings in `validationIssues`.
 *
 * @public
 */
export interface GetOntologyResponse {
  /**
   * The ARN of the ontology. It has no account for an AWS managed ontology, and includes the account for a customer-owned one. Use it to
   * address the same ontology again.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The version of the ontology, in MAJOR.MINOR.PATCH form, for example `1.0.0`.
   *
   * @public
   */
  version: string | undefined;

  /**
   * The serialized template JSON for this version (see OntologyTemplate).
   *
   * @public
   */
  template?: string | undefined;

  /**
   * When this version was created. Absent when the stored version carries no creation time.
   *
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * Publish time of the DEFAULT version. Absent for non-default versions, and while the ontology is DRAFT: a DRAFT ontology stays a draft
   * until you publish it in the AWS Context console.
   *
   * @public
   */
  publishedAt?: Date | undefined;

  /**
   * The ontology's current display name. The same for every version. Absent for an AWS managed ontology, which has no name, and for a
   * customer-owned ontology that was created without a name and hasn't been named since.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The ontology's description. The same for every version. Absent when the ontology has none.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * Identifies the derivation rules that produced this template. Node ID formulas don't change after a version is published.
   *
   * @public
   */
  derivationVersion?: string | undefined;

  /**
   * The ID of the ontology, assigned by AWS Context.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ontology's status. PUBLISHED for every ontology CreateOntology made. Check it before using the template: a DRAFT ontology stays a
   * draft until you publish it in the AWS Context console, and until then its template is the empty template of version 1.0.0 and
   * GetOntology returns the draft.
   *
   * @public
   */
  status: OntologyStatus | undefined;

  /**
   * When the ontology itself last changed. Equal to the ontology's creation time until the first update. The top-level `createdAt` (from
   * the version fields) is the returned version's creation time, not the ontology's.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The induction that made the ontology. Absent for an ontology CreateOntology made.
   *
   * @public
   */
  ontologyInductionId?: string | undefined;

  /**
   * The source document of the returned version, or the draft of a `DRAFT` ontology, with or without `version`. Set only when the request
   * set `sourceFormat`. Absent otherwise.
   *
   * @public
   */
  source?: string | undefined;

  /**
   * The format of the version's source document. On a `DRAFT`, `TURTLE`, the format of the draft. Set whether or not the request asked for
   * `source`, and a `source` in the response is in this format. On an AWS managed ontology, it names the format that its template was
   * derived from, but its source is never returned (see `sourceFormat` on the request).
   *
   * @public
   */
  sourceFormat?: OntologySourceFormat | undefined;

  /**
   * The revision of the draft. Set only for a DRAFT ontology.
   *
   * @public
   */
  revisionId?: string | undefined;

  /**
   * Non-fatal warnings raised while deriving the returned version. On a DRAFT, the warnings from deriving the draft.
   *
   * @public
   */
  validationIssues?: OntologyValidationIssue[] | undefined;
}

/**
 * @public
 */
export interface GetOntologyInductionRequest {
  /**
   * The ID or Amazon Resource Name (ARN) of the ontology induction to return.
   *
   * @public
   */
  ontologyInductionId: string | undefined;
}

/**
 * Details of why an ontology induction is `FAILED`. Use `code` to decide how to respond. `message` is a human-readable description that
 * you shouldn't parse. Both members are always present together.
 *
 * @public
 */
export interface OntologyInductionFailure {
  /**
   * A code that identifies why the induction failed. Codes include the following:
   *
   * - `INPUT_UNREADABLE` - AWS Context couldn't read an uploaded document.
   * - `TOO_MANY_DOCUMENTS` - The request has more documents than one induction accepts.
   * - `SEED_INVALID` - The seed ontology's source document was deleted, is larger than 400,000 bytes, or doesn't parse.
   * - `FRAGMENT_EMPTY` - The induction found nothing to induce in the documents, and there is no seed to start from.
   * - `FRAGMENT_FAILED` - Inducing from a document failed after retries.
   * - `DOCUMENT_FILTERED` - The model that drafts the ontology refused to process a document.
   * - `MERGE_FAILED` - Merging the results from the documents failed after retries.
   * - `INDUCED_TOO_LARGE` - The draft is larger than the maximum size of an ontology.
   * - `DRAFT_WRITE_FAILED` - AWS Context couldn't save the draft.
   * - `TIMED_OUT` - The induction didn't finish within its time limit.
   * - `RUN_STOPPED` - The run stopped before it finished.
   *
   * If AWS Context rejects the induced draft, `code` is the code that CreateOntology reports for the same problem (see
   * `OntologyIssueCode`), for example `RDF_PARSE_ERROR` or `NO_CLASSES`.
   *
   * For `INPUT_UNREADABLE`, `TOO_MANY_DOCUMENTS`, `SEED_INVALID`, `FRAGMENT_EMPTY`, `DOCUMENT_FILTERED`, and `INDUCED_TOO_LARGE`, fix the
   * input, and then start a new induction. For the other codes, start a new induction with the same input. New codes can be added, so
   * handle a code that you don't recognize. Use `code`, not `message`, to decide how to respond.
   *
   * @public
   */
  code: string | undefined;

  /**
   * A human-readable description of why the induction failed. Use `code`, not `message`, to decide how to respond.
   *
   * @public
   */
  message: string | undefined;
}

/**
 * An uploaded document as recorded.
 *
 * @public
 */
export interface OntologyInductionDocumentSummary {
  /**
   * The document's name, as uploaded.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The document's size in bytes.
   *
   * @public
   */
  sizeBytes?: number | undefined;

  /**
   * The document's content type, as declared in the StartOntologyInduction request. Absent only for an induction started before
   * StartOntologyInduction required a content type.
   *
   * @public
   */
  contentType?: OntologyInductionDocumentContentType | undefined;
}

/**
 * What an induction was started from, as recorded, for starting the same induction again. Never carries document content.
 *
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
   * The documents uploaded in the request, in the order given.
   *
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
   * The ID of the induction, assigned by AWS Context.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the ontology induction.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The status of the ontology induction: `INDUCING` while it runs, then `DRAFT` once it has created a draft ontology, or `FAILED`. An
   * induction that CancelOntologyInduction stops is `CANCELLED`. `DRAFT`, `FAILED`, and `CANCELLED` are final.
   *
   * @public
   */
  status: OntologyInductionStatus | undefined;

  /**
   * Why the induction is FAILED. Absent in every other status.
   *
   * @public
   */
  failure?: OntologyInductionFailure | undefined;

  /**
   * The name the induction's ontology gets, as StartOntologyInduction took it (`ontologyName`). Once the ontology exists, its current name
   * is GetOntology's.
   *
   * @public
   */
  ontologyName?: string | undefined;

  /**
   * The description the induction's ontology gets (`ontologyDescription`). Absent when there is none.
   *
   * @public
   */
  ontologyDescription?: string | undefined;

  /**
   * The ontology the induction created. Present exactly when the status is DRAFT: the ontology is created as DRAFT, in the same step that
   * makes the induction DRAFT. Absent while INDUCING, and on a FAILED or CANCELLED induction, which never has an ontology. Returned even
   * after the ontology is deleted.
   *
   * @public
   */
  ontologyId?: string | undefined;

  /**
   * The ARN of `ontologyId`. Present when it is.
   *
   * @public
   */
  ontologyArn?: string | undefined;

  /**
   * The date and time when the ontology induction was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the ontology induction was last updated. Set when the induction is created, and updated on every change, such as
   * a change of status.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The seed ontology the induction started from. Absent when started without a seed. Returned in every status.
   *
   * @public
   */
  seedOntologyId?: string | undefined;

  /**
   * The prompt that the induction was started with. Absent if the induction was started without a prompt.
   *
   * @public
   */
  prompt?: string | undefined;

  /**
   * What the induction was started from, without the document content.
   *
   * @public
   */
  inputConfig?: OntologyInductionInputConfigSummary | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyRequest {
  /**
   * ARN of the agent context.
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface GetResourcePolicyResponse {
  /**
   * ARN of the agent context.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The resource-based policy document.
   *
   * @public
   */
  policy: __AutomaticJsonStringConversion | string | undefined;

  /**
   * Current revision. Pass it to PutResourcePolicy or DeleteResourcePolicy as `expectedRevisionId`.
   *
   * @public
   */
  revisionId: string | undefined;
}

/**
 * @public
 */
export interface GetTaskRequest {
  /**
   * The agent context, as an ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The ID of the task to return.
   *
   * @public
   */
  taskId: string | undefined;
}

/**
 * @public
 */
export interface GetTaskResponse {
  /**
   * The ID of the task. Pass it as `taskId` to GetTask or CancelTask.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the task.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The type of the task. It is set by the `inputConfiguration` member that the task was started with: `IMPORT_DATA_DICTIONARY`,
   * `IMPORT_VERIFIED_QUERIES`, or `IMPORT_ONTOLOGY`.
   *
   * @public
   */
  type: TaskType | undefined;

  /**
   * The status of the task. A task moves from `PENDING` to `IN_PROGRESS` and ends `COMPLETED`, `FAILED`, or `CANCELLED`. After CancelTask,
   * it is `CANCELLING` until it stops.
   *
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * The description of the task, as given to StartTask.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The date and time when the task was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the task was last updated, such as when its status changed. Equal to `createdAt` until the task first changes.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The code for why the task failed. Present only when `status` is `FAILED`.
   *
   * Valid values:
   *
   * - `GRAPH_NOT_ACTIVE` - The agent context was deleted, or was not yet available, while the task ran.
   * - `ONTOLOGY_INVALID` - An ontology is missing, has no loadable source, or its source is unsafe or too large.
   * - `ONTOLOGY_IMPORT_UNAVAILABLE` - An ontology couldn't be imported because of a temporary problem. Start a new task.
   * - `ONTOLOGY_ALREADY_IMPORTED` - This ontology version is already imported into the agent context.
   *
   * @public
   */
  statusReasonCode?: TaskStatusReasonCode | undefined;

  /**
   * The reason the task failed. Present only when status is FAILED.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * Counts of the documents that the task analyzed and the change sets that it created. The counts are final once the task is `COMPLETED`,
   * `FAILED`, or `CANCELLED`.
   *
   * @public
   */
  statistics?: TaskStatistics | undefined;

  /**
   * A summary of the input that the task was started with. Each document is returned as its name, size, and content type, not its content,
   * and each ontology is returned as its ARN and, if set, its version.
   *
   * @public
   */
  inputConfiguration: TaskInputConfigurationSummary | undefined;

  /**
   * What the task created, in creation order. Set when it finishes.
   *
   * @public
   */
  outputs?: TaskOutput[] | undefined;
}

/**
 * @public
 */
export interface ListAgentContextsRequest {
  /**
   * Maximum number of results per page (upper bound, not a target). Defaults to 50 when absent. The service might return fewer items.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque pagination cursor from a prior response. Omit for the first page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAgentContextsResponse {
  /**
   * The agent contexts in your account, as summaries, most recently updated first.
   *
   * @public
   */
  items: AgentContextSummary[] | undefined;

  /**
   * Pagination cursor for the next page. Absent when no more results exist.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChangeSetOperationsRequest {
  /**
   * The change set whose operations to page through, by its opaque instance ID.
   *
   * @public
   */
  changeSetId: string | undefined;

  /**
   * The agent context that owns the change set, as an ID or ARN. Authorization is on this agent context's ARN, and a change set of another
   * agent context is a ResourceNotFoundException.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * Maximum number of operations per page (upper bound, not a target). Defaults to 50. A value outside 1–100 fails with
   * `ValidationException`.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token from a previous response. Omit it for the first page.
   *
   * The request fails with `ValidationException`, and you must start again without a token, in these cases:
   *
   * - The token was issued before an `UpdateChangeSet` edit, and the change set is still `PENDING`.
   * - The token was issued while an edited change set was `PENDING`, and the change set's status has since changed.
   * - The token was issued to another end user or for another change set.
   *
   * On an `ACL_RESTRICTED` change set, AWS Context checks access before it reads the token, so a caller without access gets
   * `AccessDeniedException` whatever token it sends. For an allowed end user, the token also carries the access decision, which expires
   * after a few minutes. AWS Context then checks access again before it returns the page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChangeSetOperationsResponse {
  /**
   * This page of the change set's operations.
   *
   * @public
   */
  items: ChangeSetOperation[] | undefined;

  /**
   * Pagination cursor for the next page. Absent when no more operations remain.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChangeSetsRequest {
  /**
   * The agent context whose change sets you want to list, by its ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The status of the change sets to list, for example `PUBLISHED`. Required. A request lists one status, so to list several statuses, make
   * one request for each. If you specify a value that isn't listed, the request fails with `ValidationException`.
   *
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * The `accessControl` value to list change sets for. If you omit it, every change set in the status is listed, each with its
   * `accessControl`. If you specify a value that isn't listed, the request fails with `ValidationException`.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * The activity that generated the change sets to list, for example `ENTITY_RESOLUTION`. If you omit it, change sets from every activity
   * are listed. If you specify a value that isn't listed, the request fails with `ValidationException`. A change set without a
   * `generatedBy`, for example one that AWS Context wrote when it loaded an ontology's schema, matches no value.
   *
   * Valid values:
   *
   * - `DATA_SOURCE_EXTRACTION` - AWS Context extracted the content from a connected data source with a model, for example from the
   *   documents of an Amazon Bedrock knowledge base.
   * - `DATA_SOURCE_INGESTION` - AWS Context ingested content from a connected data source as a repeatable projection of the source, such as
   *   an AWS Glue Data Catalog sync.
   * - `ENTITY_RESOLUTION` - AWS Context merged duplicate entities into one canonical entity.
   * - `ONTOLOGY_GROUNDING` - AWS Context linked an ontology class to the data entities that instantiate it.
   * - `TRACE_ANALYSIS` - AWS Context derived skills and instructions from recorded agent sessions.
   * - `IMPORT_DATA_DICTIONARY_TASK` - An `IMPORT_DATA_DICTIONARY` task wrote the content. Change sets from earlier
   *   `IMPORT_VERIFIED_QUERIES` tasks can also carry this value.
   * - `IMPORT_VERIFIED_QUERIES_TASK` - An `IMPORT_VERIFIED_QUERIES` task wrote the content.
   * - `IMPORT_ONTOLOGY_TASK` - An `IMPORT_ONTOLOGY` task imported an ontology.
   * - `DIRECT_MODIFICATION` - A person, an agent, or an application called `CreateChangeSet` directly.
   *
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * Maximum number of results per page (upper bound, not a target). The service might return fewer.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque pagination cursor from a prior response. Omit for the first page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListChangeSetsResponse {
  /**
   * The change set summaries. Always present, and empty when there are none. Stop paging when `nextToken` is absent, not when a page is
   * short.
   *
   * @public
   */
  items: ChangeSetSummary[] | undefined;

  /**
   * Pagination cursor for the next page. Absent when no more results exist.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListConnectionsRequest {
  /**
   * Maximum number of results per page (upper bound, not a target). Defaults to 50 when absent. The service might return fewer items.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque pagination cursor from a prior response. Omit for the first page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListConnectionsResponse {
  /**
   * The connections in your account, as summaries. Always present, and empty when the account has no connections.
   *
   * @public
   */
  items: ConnectionSummary[] | undefined;

  /**
   * Pagination cursor for the next page. Absent when no more results exist.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCurationPoliciesRequest {
  /**
   * The agent context whose associated policies you want to list, by its ID or ARN. If you omit it, every policy in your account is listed.
   *
   * @public
   */
  agentContextId?: string | undefined;

  /**
   * Return only policies with this status. If you omit it, policies in both statuses are returned.
   *
   * Valid values:
   *
   * - `DRAFT` - Policies that have never been published.
   * - `ACTIVE` - Policies with a published version.
   *
   * @public
   */
  status?: CurationPolicyStatusFilter | undefined;

  /**
   * Maximum number of results per page (upper bound, not a target). The service might return fewer. Defaults to 50. A value outside 1–100
   * fails with `ValidationException`.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque pagination cursor from a prior response. Omit for the first page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of a curation policy, as returned by ListCurationPolicies. It omits the full resource's `description` and `policyDocument`.
 * Get those with GetCurationPolicy.
 *
 * @public
 */
export interface CurationPolicySummary {
  /**
   * The ID of the curation policy. Requests take it as `curationPolicyId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the curation policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the curation policy.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).
   *
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * An opaque revision token for the working copy. Pass it as `revisionId` on `UpdateCurationPolicy`. The update applies only if the token
   * still matches the current working copy.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The date and time when the curation policy was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with
   * `statusReasonCode` `REQUEST_EXPIRED`. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this
   * policy are never rejected automatically.
   *
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * The policy's status.
   *
   * Valid values:
   *
   * - `DRAFT` - The policy has never been published, so no agent context enforces it.
   * - `ACTIVE` - The policy has a published version, which the agent contexts associated with it enforce.
   * - `DELETED` - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.
   *
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * @public
 */
export interface ListCurationPoliciesResponse {
  /**
   * The matching policies, as summaries: the agent context's associated policies, or every policy in your account when `agentContextId` is
   * omitted, in no particular order. The account-wide list is eventually consistent, so a policy created moments ago might be missing.
   * Always present, and empty when there are none.
   *
   * @public
   */
  items: CurationPolicySummary[] | undefined;

  /**
   * Pagination cursor for the next page. Absent when no more results exist.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListCurationProposalsRequest {
  /**
   * The agent context whose proposals you want to list, by its ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The status to scope the queue to, for example, PENDING_REVIEW for the review queue. Required: a request lists one status, so list each
   * status you want in its own request.
   *
   * Valid values:
   *
   * - `PENDING_REVIEW` - Waiting for a curator's decision. The only status Accept and Reject act on.
   * - `APPROVED` - A curator accepted it. Its change set is published or publishing.
   * - `REJECTED` - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window
   *   passed with no decision (`statusReasonCode` REQUEST_EXPIRED).
   * - `SUPERSEDED` - A newer proposal for the same document replaced it.
   * - `FAILED` - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it
   *   again.
   * - `PUBLISHING` - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.
   * - `ARCHIVED` - The connection that produced it was removed from the agent context. `statusReason.code` is CONNECTION_REMOVED.
   *
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * The `accessControl` value to list proposals for. If you omit it, every proposal in the status is listed, each with its `accessControl`.
   * If you specify a value that isn't listed, the request fails with `ValidationException`.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * Maximum number of results per page (upper bound, not a target). The service might return fewer. Defaults to 50. A value outside 1–100
   * fails with `ValidationException`.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque pagination cursor from a prior response. Omit for the first page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A summary of a curation proposal, as returned by ListCurationProposals.
 *
 * @public
 */
export interface CurationProposalSummary {
  /**
   * The change set this proposal reviews. UpdateChangeSet edits that change set in place, so this ID never changes.
   *
   * @public
   */
  changeSetId: string | undefined;

  /**
   * A one-line English title that AWS Context composes for the proposal, at most 1,024 characters. For example,
   * `Add 'orders' and 2 more entities, and 20 relationships`, `Add 'orders → customers' and 2 more relationships`, or
   * `Associate ontology 'my-ontology' version 2`. The title names the lead node (the node that starts the most edges, otherwise the first
   * node) by its name, or by its ID if it has no name. For an edge-only change, it names the lead relationship's two node IDs. For an
   * ontology load, it names the ontology ID and version. The title is for display only. It is not translated and is not meant to be parsed.
   *
   * For an `ACL_RESTRICTED` change set (see `accessControl`), the title contains only the verb and the counts, with no node, edge, type, or
   * ontology. The title is absent when the change set is unreadable or has nothing to describe, such as a change set that records a
   * connection's removal. A node name or ID, ontology ID, or ontology version longer than 128 characters is truncated to 128 characters,
   * ending in `…`.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The activity that generated the change set (see `Activity`). This member can be absent, so handle a proposal that has no activity. For
   * example, it's absent when the change set is unreadable, when AWS Context wrote the change set to load an ontology's schema, when the
   * change set records a connection's removal, and when this API version doesn't recognize the activity.
   *
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * An opaque revision token. Pass it back as `revisionId` when you accept or reject the proposal.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The status of the curation proposal, such as `PENDING_REVIEW` while it waits for a decision, `APPROVED` or `REJECTED` once it is
   * decided, or `ARCHIVED` when the connection that produced it was removed from the agent context. New values can be added, so handle a
   * status that you don't recognize.
   *
   * Valid values:
   *
   * - `PENDING_REVIEW` - Waiting for a curator's decision. The only status Accept and Reject act on.
   * - `APPROVED` - A curator accepted it. Its change set is published or publishing.
   * - `REJECTED` - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window
   *   passed with no decision (`statusReasonCode` REQUEST_EXPIRED).
   * - `SUPERSEDED` - A newer proposal for the same document replaced it.
   * - `FAILED` - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it
   *   again.
   * - `PUBLISHING` - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.
   * - `ARCHIVED` - The connection that produced it was removed from the agent context. `statusReason.code` is CONNECTION_REMOVED.
   *
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * Why the service decided the proposal, when it did: REQUEST_EXPIRED when a holding policy's auto-reject window passed with no decision.
   * Absent when a curator decided it.
   *
   * Valid values:
   *
   * - `REQUEST_EXPIRED` - The auto-reject window of a policy that held the proposal passed with no decision, so the service rejected it.
   * - `CONNECTION_REMOVED` - The connection was removed from the agent context. AWS Context removes the data that only that connection
   *   produced, and archives the connection's pending proposals.
   *
   * @public
   */
  statusReasonCode?: StatusReasonCode | undefined;

  /**
   * Who can read the authorizing change set's content. See `AccessControl`. If the value is `ACL_RESTRICTED`, `ListChangeSetOperations` on
   * `changeSetId` returns the operations only to an allowed end user. Any other caller gets `AccessDeniedException`, and `GetChangeSet`
   * returns only metadata, and the proposal's title has no node names or edge endpoints. The service returns `accessControl` on every
   * proposal.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The date and time when the review window closes, which is when a holding policy's `autoRejectAfterSeconds` elapses. If no curator has
   * decided the proposal by then, AWS Context rejects it with `statusReasonCode` `REQUEST_EXPIRED`. Present only while `status` is
   * `PENDING_REVIEW` and a holding policy set a window. Absent on every other status.
   *
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * The date and time when the curation proposal was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the curation proposal was last updated, such as when its change set was edited or the proposal was decided.
   * Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * Why AWS Context closed the proposal. Set on an `ARCHIVED` proposal. Absent otherwise.
   *
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * The proposal's opaque instance ID. Requests take it as `curationProposalId`.
   *
   * @public
   */
  id: string | undefined;
}

/**
 * @public
 */
export interface ListCurationProposalsResponse {
  /**
   * The curation proposals, as summaries. Always present, and empty when there are none.
   *
   * @public
   */
  items: CurationProposalSummary[] | undefined;

  /**
   * Pagination cursor for the next page. Absent when no more results exist.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOntologiesRequest {
  /**
   * The maximum number of ontology summaries to return in one page, 1–100. Defaults to 50. A value outside this range fails with
   * ValidationException. AWS Context doesn't clamp it.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque continuation token from a prior response's nextToken. Omit on the first page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Identity, status, DEFAULT-version summary and type counts for one ontology, ordered by ontology ID. Doesn't include the template, which
 * can be up to 2,000,000 characters. Call GetOntology for one ontology's detail.
 *
 * @public
 */
export interface OntologySummary {
  /**
   * The ID of the ontology, assigned by AWS Context.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the ontology. Always present: every listed ontology is customer-owned, so its ARN includes the account.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The ontology's current display name. Present on every summary: only customer-owned ontologies are listed, and each has a name.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The description. Absent when the ontology has none.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The ontology's status. PUBLISHED for every ontology CreateOntology made.
   *
   * @public
   */
  status: OntologyStatus | undefined;

  /**
   * When the ontology last changed. Equal to its creation time until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The induction that made the ontology. Absent for an ontology CreateOntology made.
   *
   * @public
   */
  ontologyInductionId?: string | undefined;

  /**
   * The current DEFAULT version. While an induced ontology is DRAFT, its version 1.0.0, which has an empty template and no source until you
   * publish the ontology in the AWS Context console.
   *
   * @public
   */
  defaultVersion?: string | undefined;

  /**
   * When that version was published as the DEFAULT. Absent while the ontology is DRAFT: a DRAFT ontology stays a draft until you publish it
   * in the AWS Context console.
   *
   * @public
   */
  publishedAt?: Date | undefined;

  /**
   * Number of node types in the DEFAULT version's template. Absent for an ontology created before counts were stored.
   *
   * @public
   */
  nodeTypeCount?: number | undefined;

  /**
   * Number of edge types in the DEFAULT version's template. Absent for an ontology created before counts were stored.
   *
   * @public
   */
  edgeTypeCount?: number | undefined;
}

/**
 * @public
 */
export interface ListOntologiesResponse {
  /**
   * One entry for each ontology that you own. Always present, and empty when you have none.
   *
   * @public
   */
  items: OntologySummary[] | undefined;

  /**
   * The token for the next page of results. Pass it as `nextToken` in your next request. Absent on the last page. Treat the token as
   * opaque.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOntologyInductionsRequest {
  /**
   * The maximum number of inductions to return in one page, from 1 to 100. Defaults to 50.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque continuation token from a prior response's nextToken. Omit on the first page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * One induction in a ListOntologyInductions page. Never carries the induced document.
 *
 * @public
 */
export interface OntologyInductionSummary {
  /**
   * The ID of the induction, assigned by AWS Context.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the ontology induction.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name the induction's ontology gets, as StartOntologyInduction took it (`ontologyName`). Renaming the ontology in the AWS Context
   * console does not change this value: GetOntology and ListOntologies return its current name.
   *
   * @public
   */
  ontologyName?: string | undefined;

  /**
   * The description the induction's ontology gets (`ontologyDescription`). Absent when there is none.
   *
   * @public
   */
  ontologyDescription?: string | undefined;

  /**
   * The ontology the induction created. Present exactly when the status is DRAFT: the ontology is created as DRAFT, in the same step that
   * makes the induction DRAFT. Absent while INDUCING, and on a FAILED or CANCELLED induction, which never has an ontology.
   *
   * @public
   */
  ontologyId?: string | undefined;

  /**
   * The ARN of `ontologyId`. Present when it is.
   *
   * @public
   */
  ontologyArn?: string | undefined;

  /**
   * The status of the ontology induction: `INDUCING` while it runs, then `DRAFT` once it has created a draft ontology, or `FAILED`. An
   * induction that CancelOntologyInduction stops is `CANCELLED`. `DRAFT`, `FAILED`, and `CANCELLED` are final.
   *
   * @public
   */
  status: OntologyInductionStatus | undefined;

  /**
   * The date and time when the ontology induction was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the ontology induction was last updated. Set when the induction is created, and updated on every change, such as
   * a change of status.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListOntologyInductionsResponse {
  /**
   * The ontology inductions in your account. Always present, and empty when there are none.
   *
   * @public
   */
  items: OntologyInductionSummary[] | undefined;

  /**
   * The token for the next page of results. Absent on the last page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * The ARN of the resource whose tags you want to list.
   *
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * The resource's tags, including any `aws:` system tags. Empty when the resource has no tags.
   *
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface ListTasksRequest {
  /**
   * The agent context, as an ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * Specify a status to list only the tasks with that status.
   *
   * @public
   */
  status?: TaskStatus | undefined;

  /**
   * Specify a type to list only the tasks of that type.
   *
   * @public
   */
  type?: TaskType | undefined;

  /**
   * The maximum number of tasks to return in one page, from 1–100. The service can return fewer. Defaults to 20. A value outside 1–100
   * fails with `ValidationException`.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token from a previous ListTasks response. Omit it for the first page, and keep the `status` and `type` filters the same
   * on every page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary information about a task, as returned by ListTasks: its ID, ARN, agent context, type, status, description, timestamps, status
 * reason code and message, and statistics. It omits the task's input configuration and outputs, which GetTask returns.
 *
 * @public
 */
export interface TaskSummary {
  /**
   * The ID of the task. Pass it as `taskId` to GetTask or CancelTask.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the task.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The type of the task. It is set by the `inputConfiguration` member that the task was started with: `IMPORT_DATA_DICTIONARY`,
   * `IMPORT_VERIFIED_QUERIES`, or `IMPORT_ONTOLOGY`.
   *
   * @public
   */
  type: TaskType | undefined;

  /**
   * The status of the task. A task moves from `PENDING` to `IN_PROGRESS` and ends `COMPLETED`, `FAILED`, or `CANCELLED`. After CancelTask,
   * it is `CANCELLING` until it stops.
   *
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * The description of the task, as given to StartTask.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The date and time when the task was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the task was last updated, such as when its status changed. Equal to `createdAt` until the task first changes.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The code for why the task failed. Present only when `status` is `FAILED`.
   *
   * Valid values:
   *
   * - `GRAPH_NOT_ACTIVE` - The agent context was deleted, or was not yet available, while the task ran.
   * - `ONTOLOGY_INVALID` - An ontology is missing, has no loadable source, or its source is unsafe or too large.
   * - `ONTOLOGY_IMPORT_UNAVAILABLE` - An ontology couldn't be imported because of a temporary problem. Start a new task.
   * - `ONTOLOGY_ALREADY_IMPORTED` - This ontology version is already imported into the agent context.
   *
   * @public
   */
  statusReasonCode?: TaskStatusReasonCode | undefined;

  /**
   * The reason the task failed. Present only when status is FAILED.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * Counts of the documents that the task analyzed and the change sets that it created. The counts are final once the task is `COMPLETED`,
   * `FAILED`, or `CANCELLED`.
   *
   * @public
   */
  statistics?: TaskStatistics | undefined;
}

/**
 * @public
 */
export interface ListTasksResponse {
  /**
   * The tasks. Always present, and empty when there are none.
   *
   * @public
   */
  items: TaskSummary[] | undefined;

  /**
   * The token for the next page of results. Absent on the last page.
   *
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyRequest {
  /**
   * ARN of the agent context to attach the policy to.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The resource-based policy document.
   *
   * @public
   */
  policy: __AutomaticJsonStringConversion | string | undefined;

  /**
   * The revision that you last read. The write succeeds only if it matches the stored revision.
   *
   * @public
   */
  expectedRevisionId?: string | undefined;
}

/**
 * @public
 */
export interface PutResourcePolicyResponse {
  /**
   * ARN of the agent context.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * Revision of the stored policy after this call.
   *
   * @public
   */
  revisionId: string | undefined;
}

/**
 * @public
 */
export interface PutTraceRequest {
  /**
   * The agent session this trace belongs to and the grouping key: multiple PutTrace calls with the same `sessionId` are one session.
   * Optional. If you omit it, the service generates one and returns it in the response. It is not the `traceId`: an OTLP batch carries many
   * trace_ids under one session.
   *
   * @public
   */
  sessionId?: string | undefined;

  /**
   * Makes the call idempotent. A retry with the same token and the same request returns the same `sessionId` and does not write the traces
   * again. Reusing the token fails with `ValidationException` if the request is different, or if another caller reuses it when
   * `accessControlConfig` names no entries. A token is honored for 8 hours after its first use. When `accessControlConfig` names no entries
   * and the caller's end user cannot be resolved at the time of the retry, the retry fails with `ValidationException` even if the first
   * attempt stored traces. To complete them, resend with explicit entries under a new token.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The format of the documents in `traceDocuments`. Valid values:
   *
   * - `OTEL` - OpenTelemetry traces in OTLP/JSON.
   * - `ANTHROPIC` - Claude Code session logs, one log line per document.
   * - `BEDROCK_CONVERSE` - Amazon Bedrock Converse messages, one message (`role` and `content`) per document, in conversation order.
   * - `KIRO` - Kiro IDE or Kiro CLI session logs.
   *
   * @public
   */
  format: TraceFormat | undefined;

  /**
   * The raw trace documents, in the trace schema that `format` selects. You can send 1–100 documents per call, and each document can be up
   * to 5 MiB (5,242,880 bytes) before encoding. If you use an AWS SDK, pass each document's raw bytes. If you call PutTrace through the
   * agent context's MCP server or another JSON client, send each document as a base64-encoded string.
   *
   * @public
   */
  traceDocuments: Uint8Array[] | undefined;

  /**
   * The ARNs of the agent contexts that the traces are about: 1–10 `agent-context/` ARNs that name at most 5 distinct agent contexts, in
   * this Region and partition, all in your account. If you name more, the request fails with `ValidationException`. AWS Context authorizes
   * `context:PutTrace` once for each agent context. If any authorization is denied, the whole call fails with `AccessDeniedException`, and
   * nothing is stored. After authorization, if trace analysis is disabled for an agent context, the call fails with `ValidationException`,
   * and nothing is stored.
   *
   * @public
   */
  agentContextArns: string[] | undefined;

  /**
   * Client-supplied key-value pairs, stored with the traces as-is. The key `analysisMode` is reserved. A request that sets it fails with
   * `AccessDeniedException`.
   *
   * @public
   */
  traceMetadata?: Record<string, string> | undefined;

  /**
   * The principals who can see the insights that AWS Context generates from the traces. If you provide entries, the caller is not included
   * unless an entry names it.
   *
   * If you provide no entries (`accessControlConfig` absent, or `accessControlList` absent or empty), only the end user that the caller's
   * trusted identity propagation session names can see the insights. If the session names no end user, or there is no session, the call
   * fails with `ValidationException` and stores nothing. In that case, name the principals, or send `ALLOW` for `*` so that every reader of
   * the agent contexts can see the insights.
   *
   * An entry other than `*` without `principalType`, a `principalId` that is not valid Unicode, or entries that total more than 65,536
   * bytes of UTF-8 are rejected with `ValidationException`. AWS Context stores principal IDs as given and does not verify them against a
   * directory. A session's access control is the union of its traces' entries. A call that would take that union over 100 entries, or over
   * 65,536 bytes of UTF-8, fails with `ValidationException` and stores nothing.
   *
   * @public
   */
  accessControlConfig?: AccessControlConfig | undefined;
}

/**
 * @public
 */
export interface PutTraceResponse {
  /**
   * The session ID for the traces: the `sessionId` that you specified, or one that AWS Context generated if you omitted it. A successful
   * response means that AWS Context stored every document. A failed call might leave some documents stored. To store the rest without
   * duplicates, retry with the same `clientToken`.
   *
   * @public
   */
  sessionId: string | undefined;
}

/**
 * @public
 */
export interface RejectCurationProposalRequest {
  /**
   * The ID of the proposal to reject.
   *
   * @public
   */
  curationProposalId: string | undefined;

  /**
   * The agent context that the proposal belongs to, by its ID or ARN. If the proposal belongs to another agent context, the request fails
   * with `ResourceNotFoundException`.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The revisionId the curator observed. A mismatch means a stale view.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to make the request idempotent. For 8 hours, a retry with the same token returns
   * the rejected proposal, and the same token used with another proposal returns a `ValidationException`.
   *
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The proposal after this call, in its new status.
 *
 * @public
 */
export interface RejectCurationProposalResponse {
  /**
   * The change set this proposal reviews. UpdateChangeSet edits that change set in place, so this ID never changes.
   *
   * @public
   */
  changeSetId: string | undefined;

  /**
   * A one-line English title that AWS Context composes for the proposal, at most 1,024 characters. For example,
   * `Add 'orders' and 2 more entities, and 20 relationships`, `Add 'orders → customers' and 2 more relationships`, or
   * `Associate ontology 'my-ontology' version 2`. The title names the lead node (the node that starts the most edges, otherwise the first
   * node) by its name, or by its ID if it has no name. For an edge-only change, it names the lead relationship's two node IDs. For an
   * ontology load, it names the ontology ID and version. The title is for display only. It is not translated and is not meant to be parsed.
   *
   * For an `ACL_RESTRICTED` change set (see `accessControl`), the title contains only the verb and the counts, with no node, edge, type, or
   * ontology. The title is absent when the change set is unreadable or has nothing to describe, such as a change set that records a
   * connection's removal. A node name or ID, ontology ID, or ontology version longer than 128 characters is truncated to 128 characters,
   * ending in `…`.
   *
   * @public
   */
  title?: string | undefined;

  /**
   * The activity that generated the change set (see `Activity`). This member can be absent, so handle a proposal that has no activity. For
   * example, it's absent when the change set is unreadable, when AWS Context wrote the change set to load an ontology's schema, when the
   * change set records a connection's removal, and when this API version doesn't recognize the activity.
   *
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * An opaque revision token. Pass it back as `revisionId` when you accept or reject the proposal.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The status of the curation proposal, such as `PENDING_REVIEW` while it waits for a decision, `APPROVED` or `REJECTED` once it is
   * decided, or `ARCHIVED` when the connection that produced it was removed from the agent context. New values can be added, so handle a
   * status that you don't recognize.
   *
   * Valid values:
   *
   * - `PENDING_REVIEW` - Waiting for a curator's decision. The only status Accept and Reject act on.
   * - `APPROVED` - A curator accepted it. Its change set is published or publishing.
   * - `REJECTED` - Closed without applying its change set: a curator rejected it, or the service did when a holding policy's review window
   *   passed with no decision (`statusReasonCode` REQUEST_EXPIRED).
   * - `SUPERSEDED` - A newer proposal for the same document replaced it.
   * - `FAILED` - The proposal was accepted, but publishing its change set failed. This status is final. To apply the change, submit it
   *   again.
   * - `PUBLISHING` - Accepted and publishing asynchronously (an ontology-schema publish). The status then changes to APPROVED or FAILED.
   * - `ARCHIVED` - The connection that produced it was removed from the agent context. `statusReason.code` is CONNECTION_REMOVED.
   *
   * @public
   */
  status: CurationProposalStatus | undefined;

  /**
   * Why the service decided the proposal, when it did: REQUEST_EXPIRED when a holding policy's auto-reject window passed with no decision.
   * Absent when a curator decided it.
   *
   * Valid values:
   *
   * - `REQUEST_EXPIRED` - The auto-reject window of a policy that held the proposal passed with no decision, so the service rejected it.
   * - `CONNECTION_REMOVED` - The connection was removed from the agent context. AWS Context removes the data that only that connection
   *   produced, and archives the connection's pending proposals.
   *
   * @public
   */
  statusReasonCode?: StatusReasonCode | undefined;

  /**
   * Who can read the authorizing change set's content. See `AccessControl`. If the value is `ACL_RESTRICTED`, `ListChangeSetOperations` on
   * `changeSetId` returns the operations only to an allowed end user. Any other caller gets `AccessDeniedException`, and `GetChangeSet`
   * returns only metadata, and the proposal's title has no node names or edge endpoints. The service returns `accessControl` on every
   * proposal.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The date and time when the review window closes, which is when a holding policy's `autoRejectAfterSeconds` elapses. If no curator has
   * decided the proposal by then, AWS Context rejects it with `statusReasonCode` `REQUEST_EXPIRED`. Present only while `status` is
   * `PENDING_REVIEW` and a holding policy set a window. Absent on every other status.
   *
   * @public
   */
  expiresAt?: Date | undefined;

  /**
   * The date and time when the curation proposal was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the curation proposal was last updated, such as when its change set was edited or the proposal was decided.
   * Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * Why AWS Context closed the proposal. Set on an `ARCHIVED` proposal. Absent otherwise.
   *
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * The proposal's opaque instance ID. Requests take it as `curationProposalId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The policies that routed this change set to review (the `HOLD_FOR_REVIEW` entries in the change set's evaluation). Absent if none held
   * it.
   *
   * @public
   */
  triggeringPolicies?: TriggeringPolicy[] | undefined;
}

/**
 * The value a condition compares with: a list for `in`, a single value otherwise.
 *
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
   * A string, 1 to 2,048 characters.
   *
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
   * A number. It must be finite.
   *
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
   * A Boolean value.
   *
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
   * A list of 1 to 50 strings, each 1 to 2,048 characters. Valid only for an `in` condition.
   *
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
 * An attribute key and the value to compare it with.
 *
 * @public
 */
export interface FilterAttribute {
  /**
   * The name of the attribute to compare. 1 to 128 characters, with no whitespace or backtick characters.
   *
   * @public
   */
  key: string | undefined;

  /**
   * The value to compare the attribute with. Use `stringListValue` for an `in` condition, and `stringValue`, `numberValue`, or
   * `booleanValue` for any other condition.
   *
   * @public
   */
  value: FilterValue | undefined;
}

/**
 * One SearchAgentContext result.
 *
 * @public
 */
export interface SearchAgentContextResultEntity {
  /**
   * Identifier of the matched node. Set when this result is a node (at most one of nodeId or edgeId).
   *
   * @public
   */
  nodeId?: string | undefined;

  /**
   * Identifier of the matched edge, set when this result is an edge (at most one of nodeId or edgeId). Edge search isn't supported, so AWS
   * Context doesn't set this member. An edge document indexed by a custom ontology is returned with neither nodeId nor edgeId set.
   *
   * @public
   */
  edgeId?: EdgeIdentifier | undefined;

  /**
   * Specifies whether this result is a node or an edge. Valid values:
   *
   * - `NODE` - The result is a node. This is the only value that AWS Context returns.
   * - `EDGE` - The result is an edge.
   *
   * @public
   */
  entityType: EntityType | undefined;

  /**
   * Human-readable description or summary of the entity.
   *
   * @public
   */
  summary?: string | undefined;

  /**
   * Relevance score indicating how well this entity matches the query.
   *
   * @public
   */
  score: number | undefined;

  /**
   * Arbitrary key-value properties stored on the entity.
   *
   * @public
   */
  properties?: Record<string, AnyValue> | undefined;
}

/**
 * The response of SearchAgentContext.
 *
 * @public
 */
export interface SearchAgentContextResponse {
  /**
   * Pagination cursor for the next page. Absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The matching entities, ranked by relevance.
   *
   * @public
   */
  items: SearchAgentContextResultEntity[] | undefined;

  /**
   * Present when the end user must authorize access to a third-party resource before the search can run. In that case, `items` is empty.
   * Show `authorizationUrl` to the end user, and retry after the user consents. Through the agent context's MCP server, you receive this as
   * an MCP elicitation request that contains the URL.
   *
   * @public
   */
  authorizationRequired?: AuthorizationRequired | undefined;
}

/**
 * One input document, uploaded in the request. The documents are the material that the ontology is induced from, not an ontology, so they
 * don't use OntologySourceFormat. Only the seed and the induced result are Turtle.
 *
 * @public
 */
export interface OntologyInductionDocument {
  /**
   * The name of the document. Each document in the request needs its own name, and the name only labels the document, whose type
   * `contentType` sets.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The document's type. Its bytes must be a real document of this type. Otherwise the request fails with ValidationException.
   *
   * @public
   */
  contentType: OntologyInductionDocumentContentType | undefined;

  /**
   * The content of the document, of the type that `contentType` specifies. Each document can be up to 10,485,760 bytes (10 MiB), and all
   * the documents in the request together up to 10 MiB.
   *
   * @public
   */
  content: Uint8Array | undefined;
}

/**
 * The input to induce an ontology from. Set exactly one member. Currently, the only member is `documents`, the documents that you upload
 * in the request.
 *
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
   * Documents uploaded in the request.
   *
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
   * A unique, case-sensitive identifier that you provide to make the request idempotent. A retry of the same request with the same token
   * returns the induction that the first request created, and the same token used with a different request returns a `ValidationException`.
   * If that induction, or the ontology it created, was deleted since, a retry with the token fails with `ConflictException`.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The new ontology's display name.
   *
   * @public
   */
  ontologyName: string | undefined;

  /**
   * Optional. The new ontology's description. An empty string is the same as none.
   *
   * @public
   */
  ontologyDescription?: string | undefined;

  /**
   * The input to induce the ontology from. Set exactly one member.
   *
   * @public
   */
  inputConfig: OntologyInductionInputConfig | undefined;

  /**
   * Optional. An existing ontology to start from, by ID or ARN. If you omit it, AWS Context induces the ontology from the documents alone.
   * The seed must be an ontology that you own, it must be `PUBLISHED`, and its current version must be derived from a Turtle source
   * document. You also need `context:GetOntology` permission on the seed. If the seed doesn't exist, the request fails with
   * `ResourceNotFoundException`. If it can't be used, the request fails with `ValidationException`. If the seed's source document is
   * deleted while the induction runs, is larger than 400,000 bytes, or doesn't parse, the induction fails with `SEED_INVALID`.
   *
   * @public
   */
  seedOntologyId?: string | undefined;

  /**
   * Optional. Instructions for the induction.
   *
   * @public
   */
  prompt?: string | undefined;

  /**
   * Tags to add to the induction when you create it: up to 200 in the request, of which at most 50 can be user tags. Keys can't start with
   * `aws:`. To add tags, you also need `context:TagResource` permission on the new induction. If you specify more than 50 user tags, the
   * request fails with `ServiceQuotaExceededException`, as on TagResource. If an AWS Organizations tag policy refuses a tag, the request
   * fails with `ValidationException`. These tags go on the induction only. `ontologyTags` go on the ontology.
   *
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Tags to add to the ontology the induction creates at DRAFT, with the same limits and rules as `tags`. They are checked here, and
   * supplying them also requires `context:TagResource` on the new ontology. These tags go on the ontology only. `tags` go on the induction.
   *
   * @public
   */
  ontologyTags?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface StartOntologyInductionResponse {
  /**
   * The ID of the induction, assigned by AWS Context.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the ontology induction.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * Always INDUCING on a fresh start. The stored status on an idempotent replay. The ontology is created at DRAFT: GetOntologyInduction
   * returns its ID from then on. It stays a draft until you publish it in the AWS Context console.
   *
   * @public
   */
  status: OntologyInductionStatus | undefined;
}

/**
 * A document for a task to read, sent inline in the StartTask request.
 *
 * @public
 */
export interface InputDocument {
  /**
   * The name of the document. The name must be unique within the request.
   *
   * @public
   */
  name: string | undefined;

  /**
   * You must specify a content type that the task configuration accepts. Otherwise, the request fails with ValidationException.
   *
   * @public
   */
  contentType: DocumentContentType | undefined;

  /**
   * The content of the document. All the documents in one request can total at most 10,485,760 bytes (10 MiB).
   *
   * @public
   */
  content: Uint8Array | undefined;
}

/**
 * Documents of type CSV, JSON, YAML, or MARKDOWN.
 *
 * @public
 */
export interface ImportDataDictionaryTaskConfiguration {
  /**
   * The documents to import the data dictionary from, sent inline: 1–10 documents of type `CSV`, `JSON`, `YAML`, or `MARKDOWN`, with at
   * most 10,485,760 bytes (10 MiB) of content in total.
   *
   * @public
   */
  documents: InputDocument[] | undefined;
}

/**
 * An ontology to import into the agent context, and optionally the version of it to import.
 *
 * @public
 */
export interface OntologyReference {
  /**
   * An ontology ID or ARN, in the account that owns the agent context.
   *
   * @public
   */
  ontologyId: string | undefined;

  /**
   * The ontology version to import. If you omit it, the task imports the ontology's default version at the time the import runs.
   *
   * @public
   */
  ontologyVersion?: string | undefined;
}

/**
 * The input of a task that imports ontologies into the agent context: 1 to 10 ontologies, imported in the order given.
 *
 * @public
 */
export interface ImportOntologyTaskConfiguration {
  /**
   * The ontologies to import, in import order. Each ARN can appear only once.
   *
   * @public
   */
  ontologies: OntologyReference[] | undefined;
}

/**
 * Documents of type SQL, CSV, JSON, or TXT.
 *
 * @public
 */
export interface ImportVerifiedQueriesTaskConfiguration {
  /**
   * The documents to import the verified queries from, sent inline: 1–10 documents of type `SQL`, `CSV`, `JSON`, or `TXT`, with at most
   * 10,485,760 bytes (10 MiB) of content in total.
   *
   * @public
   */
  documents: InputDocument[] | undefined;
}

/**
 * What a task does and what it reads: exactly one member, which sets the task's type.
 *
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
   * Imports a data dictionary into the agent context from documents of type `CSV`, `JSON`, `YAML`, or `MARKDOWN`. The task's type is
   * `IMPORT_DATA_DICTIONARY`.
   *
   * @public
   */
  export interface ImportDataDictionaryMember {
    importDataDictionary: ImportDataDictionaryTaskConfiguration;
    importVerifiedQueries?: never;
    importOntology?: never;
    $unknown?: never;
  }

  /**
   * Imports verified queries into the agent context from documents of type `SQL`, `CSV`, `JSON`, or `TXT`. The task's type is
   * `IMPORT_VERIFIED_QUERIES`.
   *
   * @public
   */
  export interface ImportVerifiedQueriesMember {
    importDataDictionary?: never;
    importVerifiedQueries: ImportVerifiedQueriesTaskConfiguration;
    importOntology?: never;
    $unknown?: never;
  }

  /**
   * Imports one or more ontologies into the agent context. The task's type is `IMPORT_ONTOLOGY`.
   *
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
   * The agent context, as an ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to ensure that the request completes no more than one time. The token is scoped to
   * your account and the agent context. If you reuse a token on the same agent context with different parameters, the request fails with
   * `ValidationException`.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * A description of the task. Up to 1,024 characters, with no control characters.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * What the task imports. Set exactly one member. The member that you set determines the task's `type`.
   *
   * @public
   */
  inputConfiguration: TaskInputConfiguration | undefined;

  /**
   * Who can see the content that the task adds to the agent context. AWS Context supports only one entry: `ALLOW` with `principalId` `*`,
   * so that every reader of the agent context can see it. If you omit it or send no entries, AWS Context uses that entry. If you name any
   * other principal, include a `DENY` entry, or send more than one entry, the request fails with `ValidationException`, and no task is
   * started.
   *
   * @public
   */
  accessControlConfig?: AccessControlConfig | undefined;
}

/**
 * @public
 */
export interface StartTaskResponse {
  /**
   * The ID of the task. Pass it as `taskId` to GetTask or CancelTask.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the task.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The type of the task. It is set by the `inputConfiguration` member that the task was started with: `IMPORT_DATA_DICTIONARY`,
   * `IMPORT_VERIFIED_QUERIES`, or `IMPORT_ONTOLOGY`.
   *
   * @public
   */
  type: TaskType | undefined;

  /**
   * The status of the task. A task moves from `PENDING` to `IN_PROGRESS` and ends `COMPLETED`, `FAILED`, or `CANCELLED`. After CancelTask,
   * it is `CANCELLING` until it stops.
   *
   * @public
   */
  status: TaskStatus | undefined;

  /**
   * The description of the task, as given to StartTask.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The date and time when the task was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the task was last updated, such as when its status changed. Equal to `createdAt` until the task first changes.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The code for why the task failed. Present only when `status` is `FAILED`.
   *
   * Valid values:
   *
   * - `GRAPH_NOT_ACTIVE` - The agent context was deleted, or was not yet available, while the task ran.
   * - `ONTOLOGY_INVALID` - An ontology is missing, has no loadable source, or its source is unsafe or too large.
   * - `ONTOLOGY_IMPORT_UNAVAILABLE` - An ontology couldn't be imported because of a temporary problem. Start a new task.
   * - `ONTOLOGY_ALREADY_IMPORTED` - This ontology version is already imported into the agent context.
   *
   * @public
   */
  statusReasonCode?: TaskStatusReasonCode | undefined;

  /**
   * The reason the task failed. Present only when status is FAILED.
   *
   * @public
   */
  statusMessage?: string | undefined;

  /**
   * Counts of the documents that the task analyzed and the change sets that it created. The counts are final once the task is `COMPLETED`,
   * `FAILED`, or `CANCELLED`.
   *
   * @public
   */
  statistics?: TaskStatistics | undefined;

  /**
   * A summary of the input that the task was started with. Each document is returned as its name, size, and content type, not its content,
   * and each ontology is returned as its ARN and, if set, its version.
   *
   * @public
   */
  inputConfiguration: TaskInputConfigurationSummary | undefined;

  /**
   * What the task created, in creation order. Set when it finishes.
   *
   * @public
   */
  outputs?: TaskOutput[] | undefined;
}

/**
 * @public
 */
export interface TagResourceRequest {
  /**
   * The ARN of the resource to tag.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The tags to add, 1–200 per request. Keys must not start with `aws:`.
   *
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface TagResourceResponse {}

/**
 * The traversal settings for TraverseAgentContext: which edge types to follow, in which direction, and how deep.
 *
 * @public
 */
export interface TraversalStrategy {
  /**
   * Edge types to follow. When omitted, all edge types are traversed.
   *
   * @public
   */
  edgeTypes?: string[] | undefined;

  /**
   * Direction of edge traversal.
   *
   * Valid values:
   *
   * - `OUTGOING` - Follow edges pointing away from the current node (source -&gt; target).
   * - `INCOMING` - Follow edges pointing toward the current node (target -&gt; source).
   * - `BOTH` - Follow edges in both directions.
   *
   * @public
   */
  direction: TraversalDirection | undefined;

  /**
   * The maximum traversal depth from the seed node, from 1 to 3.
   *
   * @public
   */
  maxDepth: number | undefined;
}

/**
 * The request for TraverseAgentContext.
 *
 * @public
 */
export interface TraverseAgentContextRequest {
  /**
   * Maximum total neighbors to return per page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque continuation token from a prior response. Omit on the first page.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The agent context to traverse, by ID or full Amazon Resource Name (ARN).
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The ID of the seed node to start traversal from.
   *
   * @public
   */
  nodeId: string | undefined;

  /**
   * Traversal directives: which edge types to follow, direction, and max depth.
   *
   * @public
   */
  traversalStrategy: TraversalStrategy | undefined;
}

/**
 * An edge on the path from the seed node to a neighbor node, with the edge's properties.
 *
 * @public
 */
export interface PathEdge {
  /**
   * Edge identity: the (from, to) node pair. Edges have no standalone ID. The edge type, `edgeType`, is carried in properties.
   *
   * @public
   */
  edgeId: EdgeIdentifier | undefined;

  /**
   * Arbitrary key-value properties stored on this edge.
   *
   * @public
   */
  properties?: Record<string, AnyValue> | undefined;
}

/**
 * A node that the traversal reached from the seed node, with its properties, its depth, and the edges on the path to it from the seed
 * node.
 *
 * @public
 */
export interface NeighborNode {
  /**
   * Unique identifier of the neighbor node.
   *
   * @public
   */
  nodeId: string | undefined;

  /**
   * Arbitrary key-value properties stored on this neighbor node.
   *
   * @public
   */
  properties?: Record<string, AnyValue> | undefined;

  /**
   * The depth at which the traversal found this neighbor (1 = directly connected to seed, 2 = two edges away, and so on).
   *
   * @public
   */
  depth: number | undefined;

  /**
   * The edges along the path from the seed node to this neighbor, preserving traversal order.
   *
   * @public
   */
  pathEdges?: PathEdge[] | undefined;
}

/**
 * The response of TraverseAgentContext.
 *
 * @public
 */
export interface TraverseAgentContextResponse {
  /**
   * Pagination cursor for the next page. Absent when there are no more results.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The neighbors reached from the seed node.
   *
   * @public
   */
  items: NeighborNode[] | undefined;

  /**
   * Present when the end user must authorize access to a third-party resource before the traversal can run. In that case, `items` is empty.
   * Show `authorizationUrl` to the end user, and retry after the user consents. Through the agent context's MCP server, you receive this as
   * an MCP elicitation request that contains the URL.
   *
   * @public
   */
  authorizationRequired?: AuthorizationRequired | undefined;
}

/**
 * @public
 */
export interface UntagResourceRequest {
  /**
   * The ARN of the resource to untag.
   *
   * @public
   */
  resourceArn: string | undefined;

  /**
   * The keys of the tags to remove, 1–200 per request.
   *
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
   * The agent context to update, by its ID or ARN.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The new name. If you omit it, the name is unchanged.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The new description. Absent leaves the description unchanged. An empty string removes it.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The connection mappings for this agent context, 0–20 entries. If you provide a list, it replaces the stored set: AWS Context removes
   * entries that are not in the list, adds new entries, and overwrites retained entries with exactly the values that you provide, without
   * merging fields. An empty list removes all connection links. If you omit this member, the existing links are unchanged.
   *
   * Each newly referenced connection must exist, be owned by your account, and be `ACTIVE`. Order is significant. When several connections
   * reach the same AWS Glue Data Catalog table, AWS Context tries the connection mapped first, with its own access, and then the next.
   *
   * @public
   */
  connectionMappings?: ConnectionMapping[] | undefined;

  /**
   * Merged into the agent context's trace analysis settings: an absent member leaves its stored value unchanged. `status` ENABLED requires
   * a role, supplied here or already on the agent context. A role supplied without `status` requires the agent context's `status` to read
   * ENABLED.
   *
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * Merged into the agent context's workforce sign-in settings: an absent member leaves its stored value unchanged. `signInUrl` replaces
   * the stored URL and reads ENABLED. `status` DISABLED removes the stored URL. `status` ENABLED requires a URL, supplied here or already
   * on the agent context.
   *
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * Merged into the agent context's entity resolution settings: an absent member leaves its stored value unchanged.
   *
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * Identity sources to trust in addition to your account. A present list replaces the stored list, `[]` clears it so only your account is
   * trusted, and an absent field leaves it unchanged. Order is not significant: a list with the stored entries in another order changes
   * nothing. A change takes effect within about a minute.
   *
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * An agent context, as returned by CreateAgentContext, GetAgentContext, and UpdateAgentContext.
 *
 * @public
 */
export interface UpdateAgentContextResponse {
  /**
   * The agent context's opaque ID.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the agent context, in the form `arn:<partition>:context:<region>:<account-id>:agent-context/<id>`.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the agent context. If you didn't specify a name when you created it, the name is `default`.
   *
   * @public
   */
  name: string | undefined;

  /**
   * A human-readable description, if one was set.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The agent context's lifecycle status.
   *
   * Valid values:
   *
   * - `CREATING` - The agent context is being created.
   * - `ACTIVE` - The agent context is ready to use.
   * - `UPDATING` - The agent context is being updated.
   * - `DELETING` - The agent context is being deleted.
   * - `FAILED` - The agent context failed.
   *
   * @public
   */
  status: AgentContextStatus | undefined;

  /**
   * The date and time when the agent context was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The agent context's connection mappings.
   *
   * @public
   */
  connectionMappings?: ConnectionMapping[] | undefined;

  /**
   * The agent context's encryption settings.
   *
   * @public
   */
  encryptionConfig: EncryptionConfig | undefined;

  /**
   * The agent context's trace analysis settings.
   *
   * @public
   */
  traceAnalysisConfig?: TraceAnalysisConfig | undefined;

  /**
   * How your employees sign in to this agent context's MCP server through your identity provider (workforce sign-in). `status` reads
   * ENABLED while a sign-in URL is stored, DISABLED otherwise.
   *
   * @public
   */
  workforceSignInConfig?: WorkforceSignInConfig | undefined;

  /**
   * The agent context's entity resolution settings. Populated on every response path that returns the resource.
   *
   * @public
   */
  entityResolutionConfig?: EntityResolutionConfig | undefined;

  /**
   * The Model Context Protocol (MCP) server URL to give your employees while workforce sign-in is `ENABLED`. The URL is the agent context's
   * MCP endpoint, with `workforceSignInConfig.signInUrl` as its `login_hint` query parameter and the ID that AWS Context assigns to that
   * sign-in URL as its `tenantId` query parameter. Absent while workforce sign-in is `DISABLED`.
   *
   * @public
   */
  mcpServerUrl?: string | undefined;

  /**
   * Identity sources this agent context trusts in addition to its owner's account. Absent or empty: only the owner's account is trusted.
   *
   * @public
   */
  trustedIdentitySources?: TrustedIdentitySource[] | undefined;
}

/**
 * @public
 */
export interface UpdateChangeSetRequest {
  /**
   * The change set to edit: the `changeSetId` that GetCurationProposal returns.
   *
   * @public
   */
  changeSetId: string | undefined;

  /**
   * The agent context that the change set belongs to, by its ID or ARN. AWS Context authorizes the request on this agent context's ARN. If
   * the change set belongs to another agent context, the request fails with `ResourceNotFoundException`.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The change set version that you read with GetChangeSet. The edit applies only if it's still the latest version. Otherwise, the request
   * fails with `ConflictException`.
   *
   * @public
   */
  changeSetVersion: number | undefined;

  /**
   * A unique, case-sensitive identifier that you provide to make the request idempotent. For 8 hours, a retry of the same request with the
   * same token returns the change set's latest version without writing again, and the same token used for another change set or a different
   * request returns a `ValidationException`.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Operations to remove, copied unchanged from `ListChangeSetOperations`. A retry must resend the same list with the same clientToken.
   *
   * @public
   */
  operationsToRemove: ChangeSetOperation[] | undefined;
}

/**
 * The change set version the edit created. Read its operations with ListChangeSetOperations.
 *
 * @public
 */
export interface UpdateChangeSetResponse {
  /**
   * The agent context's ID.
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The status of the change set. Valid values:
   *
   * - `DRAFT` - AWS Context is evaluating the change set against the agent context's curation policies.
   * - `PENDING` - Held for review as a curation proposal. While the change set is `PENDING`, you can remove operations from it with
   *   `UpdateChangeSet`.
   * - `AUTHORIZED` - The change set is approved, and AWS Context is applying it.
   * - `SUPPRESSED` - AWS Context won't apply the change set, because a curation policy denied it or its curation proposal was closed
   *   without approval.
   * - `PUBLISHED` - AWS Context applied the change set to the agent context.
   * - `FAILED` - AWS Context couldn't apply the change set.
   *
   * `SUPPRESSED` and `PUBLISHED` are final. A `FAILED` change set can still change to `PUBLISHED` or `PENDING` if AWS Context retries
   * applying it. New values can be added, so handle a status that you don't recognize.
   *
   * @public
   */
  status: ChangeSetStatus | undefined;

  /**
   * The date and time when the change set was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The date and time when the change set was last updated, such as when its status changed or its operations were edited.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * See `AccessControl`. The service returns it on every item.
   *
   * Valid values:
   *
   * - `ACL_RESTRICTED` - Only an allowed end user can read the content (its operations), and the change set can't be edited. Every caller
   *   can read its metadata, and its proposal's `title` names no nodes or edges.
   * - `NO_ACL` - Every caller can read the content.
   *
   * @public
   */
  accessControl?: AccessControl | undefined;

  /**
   * The activity that generated the change set. A change set that an `IMPORT_ONTOLOGY` task writes carries `IMPORT_ONTOLOGY_TASK`, and one
   * that a `CreateChangeSet` call makes carries `DIRECT_MODIFICATION`. A sync of a connected data source's own metadata, such as an AWS
   * Glue Data Catalog sync, carries `DATA_SOURCE_INGESTION`. To list the change sets that carry a value, filter `ListChangeSets` on it.
   *
   * This member can be absent, so handle a change set that has no activity. For example, it's absent on a change set that records a
   * connection's removal, on a change set that AWS Context wrote when it loaded an ontology's schema, and on a change set whose activity
   * this API version doesn't recognize.
   *
   * @public
   */
  generatedBy?: Activity | undefined;

  /**
   * Why AWS Context created or closed the change set, for example because a connection was removed from the agent context. AWS Context
   * keeps it across later status changes, including a curator's decision. Absent when AWS Context gave no reason.
   *
   * @public
   */
  statusReason?: StatusReason | undefined;

  /**
   * The change set's opaque instance ID. Requests take it as `changeSetId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The version the edit created. Pass it to the next UpdateChangeSet.
   *
   * @public
   */
  changeSetVersion: number | undefined;
}

/**
 * @public
 */
export interface UpdateConnectionRequest {
  /**
   * The connection to update, by its ID (which starts with `conn-`) or its ARN.
   *
   * @public
   */
  connectionId: string | undefined;

  /**
   * The new name. If you omit it, the name is unchanged.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The new ingestion scope for the connection. If you omit it, the existing scope is unchanged. The rules of
   * `CreateConnectionRequest.scope` apply, with the following additions:
   *
   * - A `DATABRICKS` or `SNOWFLAKE` scope names at most one `databricksCatalog` or `snowflakeDatabase`, unless the existing scope already
   *   names each one.
   * - If the stored scope has a selector with a `glueService` segment, the new scope can't be empty. Every selector that it adds must also
   *   have a `glueService` segment. Otherwise, the request fails with `ValidationException`. You can keep a selector that the stored scope
   *   already has, so resending the stored scope unchanged succeeds.
   *
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * The updated access configuration for the data source. If you omit it, the existing configuration is unchanged. If you provide one, it
   * replaces the stored configuration, including its variant.
   *
   * For `DATABRICKS` and `SNOWFLAKE`, a configuration with no variant clears a stored `iamRole`, and the connection is then returned with
   * no `accessConfig`.
   *
   * For `GLUE_DATA_CATALOG` and `BEDROCK_KNOWLEDGE_BASE`, you cannot add or remove the `iamRole`. An update that adds an `iamRole` to a
   * connection stored without one fails with `ValidationException`. So does an update that provides a configuration without `iamRole` for a
   * connection that has one. You can replace a stored role with another role. To change how such a connection reads its data source, delete
   * the connection and create it again.
   *
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * The new sync schedule for a `DATABRICKS` or `SNOWFLAKE` source. If you omit it, the existing schedule is unchanged. Not accepted for
   * `GLUE_DATA_CATALOG` and `BEDROCK_KNOWLEDGE_BASE` connections.
   *
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * The ingestion configuration: the IAM role that a data producer assumes to push data into this connection. Required on every update, so
   * that an existing connection always has an ingestion role that AWS Context can authorize. You must have `iam:PassRole` permission to
   * pass this role to the data producer, and the role must be in your account. You can't clear the role.
   *
   * @public
   */
  ingestionConfig: IngestionConfig | undefined;

  /**
   * The AWS Glue connection for each `redshiftNamespace`, and for each `rdsInstance` and `rdsDatabase` pair, in `scope`. If you omit it,
   * the stored list is kept. A list replaces the stored list, and an empty list clears it. If the update changes `scope`, or changes the
   * role of a connection to another account's catalog, AWS Context validates the kept list again. The rules are those of
   * `CreateConnectionRequest.glueConnectionMappings`. You can't change the list of a `SNOWFLAKE` connection, which is keyed by
   * `snowflakeDatabase`: omit it or send it unchanged.
   *
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * Specifies whether to publish a third-party connection created with `publish: false`. If `true`, AWS Context configures catalog
   * synchronization. The connection moves to ACTIVE when AWS Glue finishes provisioning the managed crawler. This has no effect on an
   * ACTIVE connection. `false` is not accepted, because a connection can't be unpublished. Delete the connection instead.
   *
   * @public
   */
  publish?: boolean | undefined;
}

/**
 * A connection, as returned by CreateConnection, GetConnection, and UpdateConnection. `id`, `arn`, `name`, `dataSource`, `status`,
 * `createdAt`, and `updatedAt` are always present. Every other member is optional.
 *
 * @public
 */
export interface UpdateConnectionResponse {
  /**
   * The ID of the connection.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the connection.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the connection. You set it when you create the connection and can change it with UpdateConnection. Uses the same
   * constraints as an agent context name. Always present.
   *
   * @public
   */
  name: string | undefined;

  /**
   * The typed reference to the external data source that this connection binds to. Its `type`, the authoritative kind of data source, is in
   * `dataSource.type`.
   *
   * @public
   */
  dataSource: DataSourceReference | undefined;

  /**
   * The hierarchical subset of the data source this connection ingests.
   *
   * @public
   */
  scope?: DataSourceScope | undefined;

  /**
   * Per-connection access configuration: the IAM role used for data access.
   *
   * @public
   */
  accessConfig?: AccessConfig | undefined;

  /**
   * The effective sync schedule. Present for `DATABRICKS` and `SNOWFLAKE` connections (`DAILY` if you didn't specify one). Absent for
   * `GLUE_DATA_CATALOG` and `BEDROCK_KNOWLEDGE_BASE` connections, which are event-driven.
   *
   * @public
   */
  syncSchedule?: SyncSchedule | undefined;

  /**
   * The connection's ingestion configuration (the IAM role a data producer assumes to push into this connection). Absent when no ingestion
   * role is configured.
   *
   * @public
   */
  ingestionConfig?: IngestionConfig | undefined;

  /**
   * The AWS Glue connection for each `redshiftNamespace`, each `rdsInstance` and `rdsDatabase` pair, or each `snowflakeDatabase` in
   * `scope`. Absent when none is configured.
   *
   * @public
   */
  glueConnectionMappings?: GlueConnectionMapping[] | undefined;

  /**
   * The connection's status. Valid values:
   *
   * - `CREATING` - Validation or provisioning is still in progress.
   * - `ACTIVE` - The data source is reachable and, for a `DATABRICKS` or `SNOWFLAKE` connection, AWS Glue has provisioned catalog
   *   synchronization and returned its crawler ARN. This doesn't mean that a crawl has started or completed.
   * - `UPDATING` - The connection is being updated.
   * - `DELETING` - The connection is being deleted.
   * - `FAILED` - Validation or provisioning failed, and the connection can't recover.
   *
   * @public
   */
  status: ConnectionStatus | undefined;

  /**
   * The reason the connection is FAILED. Absent in every other status.
   *
   * @public
   */
  failure?: ConnectionFailure | undefined;

  /**
   * The last milestone a third-party connection's lifecycle reached. Present in two statuses: CREATING, where it shows the resources
   * provisioned so far, and DELETING, where it shows the resources removed so far. Absent in every other status and while nothing has been
   * done yet in the current direction. CREATING at GLUE_CONNECTION_VALIDATED on a connection created with `publish: false` means it is
   * waiting for UpdateConnection `publish: true`.
   *
   * @public
   */
  subStatus?: ResourceSubStatus | undefined;

  /**
   * The date and time when the connection was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface UpdateCurationPolicyRequest {
  /**
   * Makes a retry safe: the same token with the same parameters returns the current policy instead of a ConflictException. A token used
   * with different parameters is a ValidationException whose message names `clientToken`, checked first. A retry with the same parameters
   * after the policy was deleted is a ConflictException.
   *
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The ID of the curation policy to update.
   *
   * @public
   */
  curationPolicyId: string | undefined;

  /**
   * The `revisionId` of the working copy that you edited, as you last read it. If a concurrent edit advanced the revision, the request
   * fails with `ConflictException`.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The new name. If you omit it, the name is unchanged. This operation updates only the members that you include. You can't use it to
   * clear an optional member.
   *
   * @public
   */
  name?: string | undefined;

  /**
   * The new description. If you omit it, the description is unchanged.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The new Cedar policy document. If you omit it, the document is unchanged.
   *
   * @public
   */
  policyDocument?: string | undefined;

  /**
   * The new auto-reject window, in seconds, from 86,400 (1 day) to 15,552,000 (180 days). If you omit it, the window is unchanged. You
   * can't clear it with this operation.
   *
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;
}

/**
 * @public
 */
export interface UpdateCurationPolicyResponse {
  /**
   * The ID of the curation policy. Requests take it as `curationPolicyId`.
   *
   * @public
   */
  id: string | undefined;

  /**
   * The ARN of the curation policy.
   *
   * @public
   */
  arn: string | undefined;

  /**
   * The name of the curation policy.
   *
   * @public
   */
  name: string | undefined;

  /**
   * Newest published version. Absent until the policy's first version is created (a DRAFT that has never been published has no version).
   *
   * @public
   */
  lastPublishedVersion?: string | undefined;

  /**
   * An opaque revision token for the working copy. Pass it as `revisionId` on `UpdateCurationPolicy`. The update applies only if the token
   * still matches the current working copy.
   *
   * @public
   */
  revisionId: string | undefined;

  /**
   * The date and time when the curation policy was created.
   *
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the resource last changed. Equal to `createdAt` until the first update.
   *
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The number of seconds that a proposal held for review under this policy can wait for a decision before AWS Context rejects it with
   * `statusReasonCode` `REQUEST_EXPIRED`. From 86,400 seconds (1 day) to 15,552,000 seconds (180 days). Absent if proposals held under this
   * policy are never rejected automatically.
   *
   * @public
   */
  autoRejectAfterSeconds?: number | undefined;

  /**
   * The description of the curation policy.
   *
   * @public
   */
  description?: string | undefined;

  /**
   * The policy's rules, as a Cedar policy document: the rule the engine evaluates. Always present on the resource.
   *
   * @public
   */
  policyDocument: string | undefined;

  /**
   * The policy's status.
   *
   * Valid values:
   *
   * - `DRAFT` - The policy has never been published, so no agent context enforces it.
   * - `ACTIVE` - The policy has a published version, which the agent contexts associated with it enforce.
   * - `DELETED` - The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.
   *
   * @public
   */
  status: CurationPolicyStatus | undefined;
}

/**
 * Filter on entity attributes: a single comparison, or `andAll` of comparisons that must all match.
 *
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
   * Matches entities whose attribute equals the value. The value must be a `stringValue`, `numberValue`, or `booleanValue`.
   *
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
   * Matches entities whose attribute does not equal the value. The value must be a `stringValue`, `numberValue`, or `booleanValue`.
   *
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
   * Matches entities whose attribute is greater than the value. The value must be a `stringValue`, `numberValue`, or `booleanValue`.
   *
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
   * Matches entities whose attribute is greater than or equal to the value. The value must be a `stringValue`, `numberValue`, or
   * `booleanValue`.
   *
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
   * Matches entities whose attribute is less than the value. The value must be a `stringValue`, `numberValue`, or `booleanValue`.
   *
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
   * Matches entities whose attribute is less than or equal to the value. The value must be a `stringValue`, `numberValue`, or
   * `booleanValue`.
   *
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
   * Matches entities whose attribute equals any of the values. The value must be a `stringListValue`.
   *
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
   * Matches entities that match every condition in the list. Specify 2 to 5 conditions. A condition in the list can't itself be an
   * `andAll`.
   *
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
 * The request for SearchAgentContext.
 *
 * @public
 */
export interface SearchAgentContextRequest {
  /**
   * Maximum number of results to return per page.
   *
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque continuation token from a prior response. Omit on the first page.
   *
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The agent context to search, by ID or full Amazon Resource Name (ARN).
   *
   * @public
   */
  agentContextId: string | undefined;

  /**
   * The natural-language query or keywords to search for in the agent context. AWS Context interprets it based on `searchType`: as literal
   * text for `KEYWORD`, as a semantic concept for `SEMANTIC`, or as both for `AUTO`.
   *
   * @public
   */
  query: string | undefined;

  /**
   * Optional filter on node attributes: a single comparison, or `andAll` of comparisons that must all match.
   *
   * @public
   */
  filter?: SearchFilter | undefined;

  /**
   * The search strategy to use. Valid values:
   *
   * - `KEYWORD` - Full-text keyword matching (BM25).
   * - `SEMANTIC` - Vector similarity of embeddings.
   * - `AUTO` - Keyword matches first, then semantic matches for the remaining results.
   *
   * @public
   */
  searchType: SearchAgentContextType | undefined;
}
