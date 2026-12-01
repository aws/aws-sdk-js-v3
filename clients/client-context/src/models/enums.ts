// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AccessControl = {
  /**
   * The content (its operations) is readable only by an allowed end user, and the ChangeSet cannot be edited; its
   * metadata is readable by every caller, and its proposal's `title` names no nodes or edges.
   */
  ACL_RESTRICTED: "ACL_RESTRICTED",
  /**
   * Every caller may read the content.
   */
  NO_ACL: "NO_ACL",
} as const;
/**
 * @public
 */
export type AccessControl = (typeof AccessControl)[keyof typeof AccessControl];

/**
 * @public
 * @enum
 */
export const Activity = {
  /**
   * Context extracted the content from a connected data source with a model, for example from the documents of an
   * Amazon Bedrock knowledge base.
   */
  DATA_SOURCE_EXTRACTION: "DATA_SOURCE_EXTRACTION",
  /**
   * Context ingested content from a connected data source as a repeatable projection of the source, such as an AWS
   * Glue Data Catalog sync.
   */
  DATA_SOURCE_INGESTION: "DATA_SOURCE_INGESTION",
  /**
   * A change made directly through the `CreateChangeSet` API: by a person, an agent or an application calling it.
   */
  DIRECT_MODIFICATION: "DIRECT_MODIFICATION",
  /**
   * Context merged duplicate entities into one canonical entity.
   */
  ENTITY_RESOLUTION: "ENTITY_RESOLUTION",
  /**
   * A data-dictionary or verified-queries import task wrote the content.
   */
  IMPORT_DATA_DICTIONARY_TASK: "IMPORT_DATA_DICTIONARY_TASK",
  /**
   * An ontology was imported by an `IMPORT_ONTOLOGY` task.
   */
  IMPORT_ONTOLOGY_TASK: "IMPORT_ONTOLOGY_TASK",
  /**
   * Reserved for a verified-queries import task; no ChangeSet carries it yet.
   */
  IMPORT_VERIFIED_QUERIES_TASK: "IMPORT_VERIFIED_QUERIES_TASK",
  /**
   * Context linked an ontology class to the data entities that instantiate it.
   */
  ONTOLOGY_GROUNDING: "ONTOLOGY_GROUNDING",
  /**
   * Context derived skills and instructions from recorded agent sessions.
   */
  TRACE_ANALYSIS: "TRACE_ANALYSIS",
} as const;
/**
 * @public
 */
export type Activity = (typeof Activity)[keyof typeof Activity];

/**
 * @public
 * @enum
 */
export const CurationProposalStatus = {
  /**
   * A curator accepted it; its ChangeSet is published or publishing.
   */
  APPROVED: "APPROVED",
  /**
   * The connection that produced it was removed from the agent context; `statusReason.code` is CONNECTION_REMOVED.
   */
  ARCHIVED: "ARCHIVED",
  /**
   * Accepted, but publishing its ChangeSet failed; returns to APPROVED once the publish succeeds.
   */
  FAILED: "FAILED",
  /**
   * Waiting for a curator's decision. The only status Accept and Reject act on.
   */
  PENDING_REVIEW: "PENDING_REVIEW",
  /**
   * Accepted and publishing asynchronously (an ontology-schema publish); advances to APPROVED or FAILED.
   */
  PUBLISHING: "PUBLISHING",
  /**
   * Closed without applying its ChangeSet: a curator rejected it, or the service did when a holding policy's
   * review window passed with no decision (`statusReasonCode` REQUEST_EXPIRED).
   */
  REJECTED: "REJECTED",
  /**
   * A newer proposal for the same document replaced it.
   */
  SUPERSEDED: "SUPERSEDED",
} as const;
/**
 * @public
 */
export type CurationProposalStatus = (typeof CurationProposalStatus)[keyof typeof CurationProposalStatus];

/**
 * @public
 * @enum
 */
export const StatusReasonCode = {
  /**
   * The connection's link to the agent context was removed. Context removes the data only that connection produced,
   * and archives the connection's pending proposals.
   */
  CONNECTION_REMOVED: "CONNECTION_REMOVED",
  /**
   * The auto-reject window of a policy that held the proposal passed with no decision, so the service rejected it.
   */
  REQUEST_EXPIRED: "REQUEST_EXPIRED",
} as const;
/**
 * @public
 */
export type StatusReasonCode = (typeof StatusReasonCode)[keyof typeof StatusReasonCode];

/**
 * @public
 * @enum
 */
export const ResourceType = {
  AGENT_CONTEXT: "agent-context",
  CONNECTION: "connection",
  CURATION_POLICY: "curation-policy",
  EVALUATION: "evaluation",
  ONTOLOGY: "ontology",
  ONTOLOGY_INDUCTION: "ontology-induction",
  RESOURCE_POLICY: "resource-policy",
} as const;
/**
 * @public
 */
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  CANNOT_PARSE: "cannotParse",
  FIELD_VALIDATION_FAILED: "fieldValidationFailed",
  OTHER: "other",
  UNKNOWN_OPERATION: "unknownOperation",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const AccessEffect = {
  /**
   * Access is allowed.
   */
  ALLOW: "ALLOW",
  /**
   * Access is denied.
   */
  DENY: "DENY",
} as const;
/**
 * @public
 */
export type AccessEffect = (typeof AccessEffect)[keyof typeof AccessEffect];

/**
 * @public
 * @enum
 */
export const PrincipalType = {
  /**
   * A group of end users.
   */
  GROUP: "GROUP",
  /**
   * An end user.
   */
  USER: "USER",
} as const;
/**
 * @public
 */
export type PrincipalType = (typeof PrincipalType)[keyof typeof PrincipalType];

/**
 * @public
 * @enum
 */
export const AgentContextStatus = {
  /**
   * The agent context is ready to use.
   */
  ACTIVE: "ACTIVE",
  /**
   * The agent context is being created.
   */
  CREATING: "CREATING",
  /**
   * The agent context is being deleted.
   */
  DELETING: "DELETING",
  /**
   * The agent context failed.
   */
  FAILED: "FAILED",
  /**
   * The agent context is being updated.
   */
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type AgentContextStatus = (typeof AgentContextStatus)[keyof typeof AgentContextStatus];

/**
 * @public
 * @enum
 */
export const WorkforceSignInStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type WorkforceSignInStatus = (typeof WorkforceSignInStatus)[keyof typeof WorkforceSignInStatus];

/**
 * @public
 * @enum
 */
export const EmitTrace = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type EmitTrace = (typeof EmitTrace)[keyof typeof EmitTrace];

/**
 * @public
 * @enum
 */
export const MessageRole = {
  ASSISTANT: "ASSISTANT",
  USER: "USER",
} as const;
/**
 * @public
 */
export type MessageRole = (typeof MessageRole)[keyof typeof MessageRole];

/**
 * @public
 * @enum
 */
export const RetrievedContextEntityType = {
  DOCUMENT: "DOCUMENT",
  EDGE: "EDGE",
  NODE: "NODE",
} as const;
/**
 * @public
 */
export type RetrievedContextEntityType = (typeof RetrievedContextEntityType)[keyof typeof RetrievedContextEntityType];

/**
 * @public
 * @enum
 */
export const AgenticRetrieveStep = {
  PLANNING: "Planning",
  RETRIEVAL: "Retrieval",
} as const;
/**
 * @public
 */
export type AgenticRetrieveStep = (typeof AgenticRetrieveStep)[keyof typeof AgenticRetrieveStep];

/**
 * @public
 * @enum
 */
export const AgenticRetrieveStepStatus = {
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type AgenticRetrieveStepStatus = (typeof AgenticRetrieveStepStatus)[keyof typeof AgenticRetrieveStepStatus];

/**
 * @public
 * @enum
 */
export const OntologyInductionStatus = {
  CANCELLED: "CANCELLED",
  DRAFT: "DRAFT",
  FAILED: "FAILED",
  INDUCING: "INDUCING",
} as const;
/**
 * @public
 */
export type OntologyInductionStatus = (typeof OntologyInductionStatus)[keyof typeof OntologyInductionStatus];

/**
 * @public
 * @enum
 */
export const DocumentContentType = {
  CSV: "CSV",
  JSON: "JSON",
  MARKDOWN: "MARKDOWN",
  SQL: "SQL",
  TXT: "TXT",
  YAML: "YAML",
} as const;
/**
 * @public
 */
export type DocumentContentType = (typeof DocumentContentType)[keyof typeof DocumentContentType];

/**
 * @public
 * @enum
 */
export const TaskStatus = {
  CANCELLED: "CANCELLED",
  CANCELLING: "CANCELLING",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  PENDING: "PENDING",
} as const;
/**
 * @public
 */
export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];

/**
 * @public
 * @enum
 */
export const TaskStatusReasonCode = {
  /**
   * The graph was deleted or suspended after the Task started.
   */
  GRAPH_NOT_ACTIVE: "GRAPH_NOT_ACTIVE",
  /**
   * This ontology version is already imported into the graph.
   */
  ONTOLOGY_ALREADY_IMPORTED: "ONTOLOGY_ALREADY_IMPORTED",
  /**
   * An ontology could not be imported for a transient reason; start a new Task.
   */
  ONTOLOGY_IMPORT_UNAVAILABLE: "ONTOLOGY_IMPORT_UNAVAILABLE",
  /**
   * An ontology is missing, has no loadable source, or its source is unsafe or too large.
   */
  ONTOLOGY_INVALID: "ONTOLOGY_INVALID",
} as const;
/**
 * @public
 */
export type TaskStatusReasonCode = (typeof TaskStatusReasonCode)[keyof typeof TaskStatusReasonCode];

/**
 * @public
 * @enum
 */
export const TaskType = {
  IMPORT_DATA_DICTIONARY: "IMPORT_DATA_DICTIONARY",
  IMPORT_ONTOLOGY: "IMPORT_ONTOLOGY",
  IMPORT_VERIFIED_QUERIES: "IMPORT_VERIFIED_QUERIES",
} as const;
/**
 * @public
 */
export type TaskType = (typeof TaskType)[keyof typeof TaskType];

/**
 * @public
 * @enum
 */
export const ChangeSetStatus = {
  AUTHORIZED: "AUTHORIZED",
  DRAFT: "DRAFT",
  FAILED: "FAILED",
  PENDING: "PENDING",
  PUBLISHED: "PUBLISHED",
  SUPPRESSED: "SUPPRESSED",
} as const;
/**
 * @public
 */
export type ChangeSetStatus = (typeof ChangeSetStatus)[keyof typeof ChangeSetStatus];

/**
 * @public
 * @enum
 */
export const ConnectionFailureCode = {
  /**
   * The Glue Connection failed Glue validation or no longer exists, or catalog synchronization could not
   * be provisioned. Customer action: check the Glue Connection in the Glue console and recreate.
   */
  GLUE_CONNECTION_UNAVAILABLE: "GLUE_CONNECTION_UNAVAILABLE",
} as const;
/**
 * @public
 */
export type ConnectionFailureCode = (typeof ConnectionFailureCode)[keyof typeof ConnectionFailureCode];

/**
 * @public
 * @enum
 */
export const ConnectionType = {
  /**
   * An Amazon Bedrock Knowledge Base.
   */
  BEDROCK_KNOWLEDGE_BASE: "BEDROCK_KNOWLEDGE_BASE",
  /**
   * A Databricks third-party catalog.
   */
  DATABRICKS: "DATABRICKS",
  /**
   * An AWS Glue Data Catalog, or a Glue Connection that fronts a federated first-party source.
   */
  GLUE_DATA_CATALOG: "GLUE_DATA_CATALOG",
  /**
   * A Snowflake third-party catalog.
   */
  SNOWFLAKE: "SNOWFLAKE",
} as const;
/**
 * @public
 */
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType];

/**
 * @public
 * @enum
 */
export const ConnectionStatus = {
  /**
   * The data source is reachable and, for a third-party connection, Glue has provisioned catalog
   * synchronization. This does not mean a crawl has started or completed.
   */
  ACTIVE: "ACTIVE",
  /**
   * Validation or provisioning is in progress.
   */
  CREATING: "CREATING",
  /**
   * The connection is being deleted.
   */
  DELETING: "DELETING",
  /**
   * Validation or provisioning failed terminally.
   */
  FAILED: "FAILED",
  /**
   * The connection is being updated.
   */
  UPDATING: "UPDATING",
} as const;
/**
 * @public
 */
export type ConnectionStatus = (typeof ConnectionStatus)[keyof typeof ConnectionStatus];

/**
 * @public
 * @enum
 */
export const EntityResolutionStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type EntityResolutionStatus = (typeof EntityResolutionStatus)[keyof typeof EntityResolutionStatus];

/**
 * @public
 * @enum
 */
export const ContextAgentTracesStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type ContextAgentTracesStatus = (typeof ContextAgentTracesStatus)[keyof typeof ContextAgentTracesStatus];

/**
 * @public
 * @enum
 */
export const TraceAnalysisStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type TraceAnalysisStatus = (typeof TraceAnalysisStatus)[keyof typeof TraceAnalysisStatus];

/**
 * @public
 * @enum
 */
export const EncryptionMode = {
  /**
   * Encrypted with an AWS owned key.
   */
  AWS_OWNED: "AWS_OWNED",
  /**
   * Encrypted with the customer managed KMS key given by `keyArn`.
   */
  CUSTOMER_MANAGED: "CUSTOMER_MANAGED",
} as const;
/**
 * @public
 */
export type EncryptionMode = (typeof EncryptionMode)[keyof typeof EncryptionMode];

/**
 * @public
 * @enum
 */
export const SyncFrequency = {
  DAILY: "DAILY",
  HOURLY: "HOURLY",
  MONTHLY: "MONTHLY",
  WEEKLY: "WEEKLY",
} as const;
/**
 * @public
 */
export type SyncFrequency = (typeof SyncFrequency)[keyof typeof SyncFrequency];

/**
 * @public
 * @enum
 */
export const ResourceSubStatus = {
  GLUE_CONNECTION_CREATED: "GLUE_CONNECTION_CREATED",
  GLUE_CONNECTION_VALIDATED: "GLUE_CONNECTION_VALIDATED",
  SYNC_JOB_CREATED: "SYNC_JOB_CREATED",
} as const;
/**
 * @public
 */
export type ResourceSubStatus = (typeof ResourceSubStatus)[keyof typeof ResourceSubStatus];

/**
 * @public
 * @enum
 */
export const CurationPolicyStatus = {
  /**
   * The policy has a published version, which the agent contexts associated with it enforce.
   */
  ACTIVE: "ACTIVE",
  /**
   * The policy is deleted. Nothing enforces it, and only GetCurationPolicy still returns it.
   */
  DELETED: "DELETED",
  /**
   * The policy has never been published, so no agent context enforces it.
   */
  DRAFT: "DRAFT",
} as const;
/**
 * @public
 */
export type CurationPolicyStatus = (typeof CurationPolicyStatus)[keyof typeof CurationPolicyStatus];

/**
 * @public
 * @enum
 */
export const OntologySourceFormat = {
  TURTLE: "TURTLE",
} as const;
/**
 * @public
 */
export type OntologySourceFormat = (typeof OntologySourceFormat)[keyof typeof OntologySourceFormat];

/**
 * @public
 * @enum
 */
export const DeletionMode = {
  DELETE: "DELETE",
  RETAIN: "RETAIN",
} as const;
/**
 * @public
 */
export type DeletionMode = (typeof DeletionMode)[keyof typeof DeletionMode];

/**
 * @public
 * @enum
 */
export const SqlType = {
  ARRAY: "ARRAY",
  BIGINT: "BIGINT",
  BOOLEAN: "BOOLEAN",
  DATE: "DATE",
  DECIMAL: "DECIMAL",
  DOUBLE: "DOUBLE",
  INTEGER: "INTEGER",
  INTERVAL: "INTERVAL",
  MAP: "MAP",
  REAL: "REAL",
  SMALLINT: "SMALLINT",
  STRUCT: "STRUCT",
  TIME: "TIME",
  TIMESTAMP: "TIMESTAMP",
  TINYINT: "TINYINT",
  UNKNOWN: "UNKNOWN",
  VARBINARY: "VARBINARY",
  VARCHAR: "VARCHAR",
} as const;
/**
 * @public
 */
export type SqlType = (typeof SqlType)[keyof typeof SqlType];

/**
 * @public
 * @enum
 */
export const OntologyStatus = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
} as const;
/**
 * @public
 */
export type OntologyStatus = (typeof OntologyStatus)[keyof typeof OntologyStatus];

/**
 * @public
 * @enum
 */
export const OntologyInductionDocumentContentType = {
  CSV: "CSV",
  DOC: "DOC",
  DOCX: "DOCX",
  HTML: "HTML",
  JSON: "JSON",
  MARKDOWN: "MARKDOWN",
  PDF: "PDF",
  TXT: "TXT",
  YAML: "YAML",
} as const;
/**
 * @public
 */
export type OntologyInductionDocumentContentType =
  (typeof OntologyInductionDocumentContentType)[keyof typeof OntologyInductionDocumentContentType];

/**
 * @public
 * @enum
 */
export const CurationPolicyStatusFilter = {
  /**
   * Policies with a published version.
   */
  ACTIVE: "ACTIVE",
  /**
   * Policies that have never been published.
   */
  DRAFT: "DRAFT",
} as const;
/**
 * @public
 */
export type CurationPolicyStatusFilter = (typeof CurationPolicyStatusFilter)[keyof typeof CurationPolicyStatusFilter];

/**
 * @public
 * @enum
 */
export const TraceFormat = {
  ANTHROPIC: "ANTHROPIC",
  BEDROCK_CONVERSE: "BEDROCK_CONVERSE",
  KIRO: "KIRO",
  OTEL: "OTEL",
} as const;
/**
 * @public
 */
export type TraceFormat = (typeof TraceFormat)[keyof typeof TraceFormat];

/**
 * @public
 * @enum
 */
export const SearchAgentContextType = {
  /**
   * Server-side blend of keyword (BM25) and semantic results; keyword matches take priority.
   */
  AUTO: "AUTO",
  /**
   * BM25/full-text keyword search only. No embedding call.
   */
  KEYWORD: "KEYWORD",
  /**
   * Embedding-based vector similarity search.
   */
  SEMANTIC: "SEMANTIC",
} as const;
/**
 * @public
 */
export type SearchAgentContextType = (typeof SearchAgentContextType)[keyof typeof SearchAgentContextType];

/**
 * @public
 * @enum
 */
export const EntityType = {
  EDGE: "EDGE",
  NODE: "NODE",
} as const;
/**
 * @public
 */
export type EntityType = (typeof EntityType)[keyof typeof EntityType];

/**
 * @public
 * @enum
 */
export const TraversalDirection = {
  /**
   * Follow edges in both directions.
   */
  BOTH: "BOTH",
  /**
   * Follow edges pointing toward the current node (target -> source).
   */
  INCOMING: "INCOMING",
  /**
   * Follow edges pointing away from the current node (source -> target).
   */
  OUTGOING: "OUTGOING",
} as const;
/**
 * @public
 */
export type TraversalDirection = (typeof TraversalDirection)[keyof typeof TraversalDirection];
