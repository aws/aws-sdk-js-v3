// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const InvitationStatus = {
  /**
   * Accepted by Account B and the AWS Assurance service-linked role is
   * assumable. The cross-account connection is live.
   */
  ACTIVE: "ACTIVE",
  /**
   * Expired before acceptance (past expiresAt).
   */
  EXPIRED: "EXPIRED",
  /**
   * Created by Account A; awaiting Account B acceptance.
   */
  PENDING: "PENDING",
  /**
   * Declined by Account B.
   */
  REJECTED: "REJECTED",
  /**
   * Withdrawn by Account A before acceptance (or unlinked after).
   */
  REVOKED: "REVOKED",
} as const;
/**
 * @public
 */
export type InvitationStatus = (typeof InvitationStatus)[keyof typeof InvitationStatus];

/**
 * @public
 * @enum
 */
export const ActivityAggregationLevel = {
  /**
   * Per-(service, API) call counts.
   */
  ACTION: "ACTION",
  /**
   * Per-resource breakdown.
   */
  RESOURCE: "RESOURCE",
  /**
   * Per-session listing.
   */
  SESSION: "SESSION",
} as const;
/**
 * @public
 */
export type ActivityAggregationLevel = (typeof ActivityAggregationLevel)[keyof typeof ActivityAggregationLevel];

/**
 * @public
 * @enum
 */
export const AggregationLevel = {
  /**
   * One score per control.
   */
  CONTROL: "CONTROL",
  /**
   * One score for the framework.
   */
  FRAMEWORK: "FRAMEWORK",
} as const;
/**
 * @public
 */
export type AggregationLevel = (typeof AggregationLevel)[keyof typeof AggregationLevel];

/**
 * @public
 * @enum
 */
export const AssessmentFilterName = {
  ASSESSMENT_ID: "assessment-id",
  CONTROL_ID: "control-id",
  FRAMEWORK: "framework",
  FRAMEWORK_VERSION: "framework-version",
  STATUS: "status",
} as const;
/**
 * @public
 */
export type AssessmentFilterName = (typeof AssessmentFilterName)[keyof typeof AssessmentFilterName];

/**
 * @public
 * @enum
 */
export const AssessmentPhase = {
  /**
   * Auditing the evaluation's findings.
   */
  AUDITOR: "auditor",
  /**
   * Scanning environment resources and analysing evidence.
   */
  EVALUATING: "evaluating",
  /**
   * The run failed.
   */
  FAILED: "failed",
  /**
   * Composing and persisting the assessment outcome.
   */
  FINALISING: "finalising",
  /**
   * Resolving the control, its intents, and the evidence available to it.
   */
  GATHERING_CONTEXT: "gathering_context",
  /**
   * The run is blocked awaiting customer input.
   */
  NEEDS_INPUT: "needs_input",
} as const;
/**
 * @public
 */
export type AssessmentPhase = (typeof AssessmentPhase)[keyof typeof AssessmentPhase];

/**
 * @public
 * @enum
 */
export const JournalRecordType = {
  /**
   * The assessment run failed. Always paired with phase `failed`.
   */
  ERROR: "error",
  /**
   * Resource scope covered by an executed scan plan. A single scan emits a
   * manifest record followed by chunk records, correlated by `content.part`.
   */
  EXECUTED_SCAN_PLAN: "executed_scan_plan",
  /**
   * Customer-facing prose for a phase — either its opening intro or its
   * closing conclusion, distinguished by `content.type`.
   */
  NARRATIVE: "narrative",
  /**
   * An assessment phase began. Content carries the originating graph node.
   */
  PHASE_START: "phase_start",
  /**
   * The model's reasoning for a phase, captured on phase completion.
   */
  THINKING: "thinking",
  /**
   * A customer-visible tool call returned, successfully or with an error.
   */
  TOOL_RESULT: "tool_result",
  /**
   * A customer-visible tool call was invoked.
   */
  TOOL_START: "tool_start",
} as const;
/**
 * @public
 */
export type JournalRecordType = (typeof JournalRecordType)[keyof typeof JournalRecordType];

/**
 * @public
 * @enum
 */
export const AssessmentMode = {
  CONTINUOUS: "CONTINUOUS",
  SCHEDULED: "SCHEDULED",
} as const;
/**
 * @public
 */
export type AssessmentMode = (typeof AssessmentMode)[keyof typeof AssessmentMode];

/**
 * @public
 * @enum
 */
export const AssessmentOutcomePeriod = {
  /**
   * One-day buckets.
   */
  ONE_DAY: "ONE_DAY",
  /**
   * One-hour buckets.
   */
  ONE_HOUR: "ONE_HOUR",
} as const;
/**
 * @public
 */
export type AssessmentOutcomePeriod = (typeof AssessmentOutcomePeriod)[keyof typeof AssessmentOutcomePeriod];

/**
 * @public
 * @enum
 */
export const AssessmentOutcomeStat = {
  AVG: "AVG",
  LAST: "LAST",
  MAX: "MAX",
  MIN: "MIN",
} as const;
/**
 * @public
 */
export type AssessmentOutcomeStat = (typeof AssessmentOutcomeStat)[keyof typeof AssessmentOutcomeStat];

/**
 * @public
 * @enum
 */
export const AssessmentReportContentType = {
  /**
   * A PDF document.
   */
  PDF: "application/pdf",
} as const;
/**
 * @public
 */
export type AssessmentReportContentType =
  (typeof AssessmentReportContentType)[keyof typeof AssessmentReportContentType];

/**
 * @public
 * @enum
 */
export const AssessmentStatus = {
  /**
   * Fatal failure of the assessment run itself, from a cause that is not
   * solely yours to fix: a service-side or operational failure, an
   * undetermined cause, a run recorded before this distinction existed, or
   * a multi-account run whose sub-runs failed for mixed causes. Terminal,
   * and not a compliance result. A failure attributable entirely to a cause
   * you own and can act on is USER_ERROR instead.
   */
  ERROR: "ERROR",
  FINISHED: "FINISHED",
  IN_PROGRESS: "IN_PROGRESS",
  NEEDS_ATTENTION: "NEEDS_ATTENTION",
  /**
   * The control does not apply to this environment — there are no in-scope
   * resources of the control's target type. Terminal and deliberately
   * unscored: `outcomePercentage` is absent. This is NOT a compliance grade
   * of 0.
   *
   * This is a completed run with nothing to grade and nothing for you to
   * act on: the run finished establishing what is in scope and the target
   * type is genuinely absent. A run that could not establish what you have
   * in the first place — because the resources it needed had not been
   * discovered yet — is USER_ERROR instead, and that one is actionable.
   */
  NOT_APPLICABLE: "NOT_APPLICABLE",
  SCHEDULED: "SCHEDULED",
  /**
   * The assessment could not be completed because of a cause that is
   * entirely yours to act on — most often a permissions or configuration
   * problem in your own account (for example, the role the run was given
   * lacked a permission the evaluation required), or resources the run
   * needed not having been discovered yet — discovery had not run, or was
   * not ready, so the run could not establish what you have. It can also be
   * something like temporary throttling of API calls made with your own
   * credentials. Fatal and terminal: the run reached no compliance verdict.
   * Deliberately unscored: `outcomePercentage` is absent. This is NOT a
   * compliance grade of 0.
   *
   * Remediation depends on the reported reason, so read it rather than
   * assuming permissions: grant the permission or fix the configuration, or
   * simply wait if the run was throttled. Then start a new assessment.
   *
   * Reserved for failures that are entirely yours to act on and that left
   * the run with no usable evidence. A run that hit a similar problem but
   * still gathered enough evidence to evaluate is scored and reported as
   * NEEDS_ATTENTION instead. A run that established what is in scope and
   * found no resources of the control's target type is NOT_APPLICABLE — a
   * completed run with nothing to grade, and nothing for you to act on.
   */
  USER_ERROR: "USER_ERROR",
} as const;
/**
 * @public
 */
export type AssessmentStatus = (typeof AssessmentStatus)[keyof typeof AssessmentStatus];

/**
 * @public
 * @enum
 */
export const AssessmentTrigger = {
  DETECTED_CHANGE: "DETECTED_CHANGE",
  SCHEDULE: "SCHEDULE",
  USER_ACTION: "USER_ACTION",
} as const;
/**
 * @public
 */
export type AssessmentTrigger = (typeof AssessmentTrigger)[keyof typeof AssessmentTrigger];

/**
 * @public
 * @enum
 */
export const ScopeType = {
  /**
   * The assignment grants its permissions across the whole environment.
   */
  ENVIRONMENT: "ENVIRONMENT",
  /**
   * The assignment grants its permissions within one project, named by the accompanying
   * scope identifier.
   */
  PROJECT: "PROJECT",
} as const;
/**
 * @public
 */
export type ScopeType = (typeof ScopeType)[keyof typeof ScopeType];

/**
 * @public
 * @enum
 */
export const PrincipalType = {
  GROUP: "GROUP",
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
export const ReleaseStatus = {
  ACTIVE: "ACTIVE",
  PENDING: "PENDING",
  PRE_PROD: "PRE_PROD",
} as const;
/**
 * @public
 */
export type ReleaseStatus = (typeof ReleaseStatus)[keyof typeof ReleaseStatus];

/**
 * @public
 * @enum
 */
export const ControlType = {
  CUSTOM: "CUSTOM",
  MANAGED: "MANAGED",
} as const;
/**
 * @public
 */
export type ControlType = (typeof ControlType)[keyof typeof ControlType];

/**
 * @public
 * @enum
 */
export const WorkflowType = {
  AUTOMATED_SCAN: "automated-scan",
  DOCUMENT: "document",
  HYBRID: "hybrid",
} as const;
/**
 * @public
 */
export type WorkflowType = (typeof WorkflowType)[keyof typeof WorkflowType];

/**
 * @public
 * @enum
 */
export const TaskPriority = {
  HIGH: "HIGH",
  LOW: "LOW",
  MEDIUM: "MEDIUM",
} as const;
/**
 * @public
 */
export type TaskPriority = (typeof TaskPriority)[keyof typeof TaskPriority];

/**
 * @public
 * @enum
 */
export const TaskStatus = {
  CANCELLED: "CANCELLED",
  COMPLETED: "COMPLETED",
  OPEN: "OPEN",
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
export const EnvironmentScope = {
  /**
   * Evaluates the member accounts of the AWS Organization that owns the environment.
   * The environment lives in the organization's management account, which must have
   * AWS Assurance trusted access enabled. May be narrowed to specific organizational
   * units with organizationalUnitIds.
   */
  ORGANIZATION: "ORGANIZATION",
  /**
   * Evaluates only the single account that owns the environment.
   */
  SINGLE_ACCOUNT: "SINGLE_ACCOUNT",
} as const;
/**
 * @public
 */
export type EnvironmentScope = (typeof EnvironmentScope)[keyof typeof EnvironmentScope];

/**
 * @public
 * @enum
 */
export const ConnectionStatus = {
  /**
   * Connection is active and usable.
   */
  ACTIVE: "ACTIVE",
  /**
   * OAuth flow is in progress; not yet usable.
   */
  PENDING: "PENDING",
} as const;
/**
 * @public
 */
export type ConnectionStatus = (typeof ConnectionStatus)[keyof typeof ConnectionStatus];

/**
 * @public
 * @enum
 */
export const FrameworkType = {
  CUSTOM: "CUSTOM",
  MANAGED: "MANAGED",
} as const;
/**
 * @public
 */
export type FrameworkType = (typeof FrameworkType)[keyof typeof FrameworkType];

/**
 * @public
 * @enum
 */
export const ExportFailureReason = {
  /**
   * The service could not decrypt the environment's content with its KMS key. Restore access to the key before starting a new export.
   */
  ENCRYPTED_CONTENT_UNREADABLE: "ENCRYPTED_CONTENT_UNREADABLE",
  /**
   * The service could not prepare the report. Start a new export to retry.
   */
  SYSTEM_ERROR: "SYSTEM_ERROR",
} as const;
/**
 * @public
 */
export type ExportFailureReason = (typeof ExportFailureReason)[keyof typeof ExportFailureReason];

/**
 * @public
 * @enum
 */
export const ExportStatus = {
  /**
   * The report is ready to retrieve with `GetAssessmentReportContent`.
   */
  COMPLETED: "COMPLETED",
  /**
   * The report could not be prepared. `failureReason` says why.
   */
  FAILED: "FAILED",
  /**
   * The report is being prepared.
   */
  IN_PROGRESS: "IN_PROGRESS",
  /**
   * The export is accepted and waiting to start.
   */
  QUEUED: "QUEUED",
} as const;
/**
 * @public
 */
export type ExportStatus = (typeof ExportStatus)[keyof typeof ExportStatus];

/**
 * @public
 * @enum
 */
export const ChatAuthor = {
  /**
   * The AWS Assurance agent that produced the message
   */
  AGENT: "agent",
  /**
   * The end user who sent the message
   */
  USER: "user",
} as const;
/**
 * @public
 */
export type ChatAuthor = (typeof ChatAuthor)[keyof typeof ChatAuthor];

/**
 * @public
 * @enum
 */
export const RequirementComplianceStatus = {
  /**
   * The requirement is met.
   */
  MET: "met",
  /**
   * The requirement does not apply to the project.
   */
  NOT_APPLICABLE: "not_applicable",
  /**
   * The requirement is not met.
   */
  NOT_MET: "not_met",
  /**
   * The requirement is partially met.
   */
  PARTIAL: "partial",
  /**
   * The evaluator could not determine an outcome for the requirement.
   */
  UNABLE_TO_ASSESS: "unable_to_assess",
} as const;
/**
 * @public
 */
export type RequirementComplianceStatus =
  (typeof RequirementComplianceStatus)[keyof typeof RequirementComplianceStatus];

/**
 * @public
 * @enum
 */
export const StatusOverrideType = {
  /**
   * Request-only value that removes the decision on the specified node. Never stored or returned.
   */
  NONE: "NONE",
  /**
   * The control or requirement does not apply to the project and is excluded from its outcome.
   */
  NOT_APPLICABLE: "NOT_APPLICABLE",
} as const;
/**
 * @public
 */
export type StatusOverrideType = (typeof StatusOverrideType)[keyof typeof StatusOverrideType];

/**
 * @public
 * @enum
 */
export const ComplianceStatus = {
  /**
   * Every applicable requirement is met.
   */
  COMPLIANT: "COMPLIANT",
  /**
   * At least one applicable requirement is not met.
   */
  NEEDS_ATTENTION: "NEEDS_ATTENTION",
  /**
   * The control is declared not applicable to the project.
   */
  NOT_APPLICABLE: "NOT_APPLICABLE",
  /**
   * No assessment has produced an outcome for the control.
   */
  NOT_ASSESSED: "NOT_ASSESSED",
} as const;
/**
 * @public
 */
export type ComplianceStatus = (typeof ComplianceStatus)[keyof typeof ComplianceStatus];

/**
 * @public
 * @enum
 */
export const EnvironmentStatus = {
  CREATED: "CREATED",
} as const;
/**
 * @public
 */
export type EnvironmentStatus = (typeof EnvironmentStatus)[keyof typeof EnvironmentStatus];

/**
 * @public
 * @enum
 */
export const LinkSource = {
  /**
   * AWS Assurance created the link by analyzing the evidence content: the evidence is relevant to
   * the control. A link does not mean the control is met; an assessment decides that.
   */
  AUTO: "AUTO",
  /**
   * The customer declared the link.
   */
  MANUAL: "MANUAL",
} as const;
/**
 * @public
 */
export type LinkSource = (typeof LinkSource)[keyof typeof LinkSource];

/**
 * @public
 * @enum
 */
export const LinkMode = {
  /**
   * AWS Assurance analyzes the evidence content and links the controls it is relevant to. A link
   * does not mean the control is met; an assessment decides that.
   */
  AUTO: "AUTO",
  /**
   * No control links can be applied to this evidence: AWS Assurance produced it, or its
   * `purpose` is not `CONTROL_EVIDENCE`.
   */
  DISABLED: "DISABLED",
  /**
   * The customer links controls themselves; no analysis runs.
   */
  MANUAL: "MANUAL",
} as const;
/**
 * @public
 */
export type LinkMode = (typeof LinkMode)[keyof typeof LinkMode];

/**
 * @public
 * @enum
 */
export const EvidencePurpose = {
  /**
   * Evidence that supports controls. It can be linked to controls, manually or automatically,
   * and assessments evaluate it against the controls it is linked to.
   */
  CONTROL_EVIDENCE: "CONTROL_EVIDENCE",
  /**
   * A document a custom framework was created from, such as an uploaded standard or control
   * catalog. It is stored so the framework can be read from it, but it cannot be linked to
   * controls.
   */
  FRAMEWORK_SOURCE: "FRAMEWORK_SOURCE",
  /**
   * A scan result that AWS Assurance produced during an assessment. It cannot be linked to
   * controls. Set by AWS Assurance; cannot be requested.
   */
  SCAN_EVIDENCE: "SCAN_EVIDENCE",
} as const;
/**
 * @public
 */
export type EvidencePurpose = (typeof EvidencePurpose)[keyof typeof EvidencePurpose];

/**
 * @public
 * @enum
 */
export const EvidenceStatus = {
  /**
   * Content too large/complex to auto-analyze — stored, downloadable, assessable, manual link only.
   */
  NOT_AUTO_ANALYZED: "NOT_AUTO_ANALYZED",
  /**
   * Malware detected (by the async scan or the lazy GuardDuty tag check) — permanently blocked
   * from download/assess/classify.
   */
  QUARANTINED: "QUARANTINED",
  /**
   * Evidence stored but awaiting malware scan result — blocked from download/assess/classify.
   */
  SCANNING: "SCANNING",
  /**
   * Scan could not complete (e.g. password-protected/unsupported) — downloadable with warning, manual link only.
   */
  SCAN_FAILED: "SCAN_FAILED",
  /**
   * Upload verified and (for scanned paths) clean — downloadable, assessable, classifiable.
   * An auto-link analysis may be in progress.
   */
  VALID: "VALID",
  /**
   * Evidence passed malware scanning AND was auto-analyzed by the classifier (auto control links suggested).
   * Behaves as a valid, downloadable, assessable state — same as VALID.
   */
  VALID_AUTO_ANALYZED: "VALID_AUTO_ANALYZED",
} as const;
/**
 * @public
 */
export type EvidenceStatus = (typeof EvidenceStatus)[keyof typeof EvidenceStatus];

/**
 * @public
 * @enum
 */
export const ResourceAccessType = {
  /**
   * Only read calls were observed.
   */
  READ: "READ",
  /**
   * At least one write/mutating call was observed.
   */
  WRITE: "WRITE",
} as const;
/**
 * @public
 */
export type ResourceAccessType = (typeof ResourceAccessType)[keyof typeof ResourceAccessType];

/**
 * @public
 * @enum
 */
export const ResourceActivitiesQueryStatus = {
  /**
   * The query completed successfully. Results are available.
   */
  COMPLETE: "COMPLETE",
  /**
   * The query and its results have expired. Treat the same as an unknown
   * query — start a new one.
   */
  EXPIRED: "EXPIRED",
  /**
   * The query failed. No results are available.
   */
  FAILED: "FAILED",
  /**
   * The query is executing. Poll again.
   */
  RUNNING: "RUNNING",
} as const;
/**
 * @public
 */
export type ResourceActivitiesQueryStatus =
  (typeof ResourceActivitiesQueryStatus)[keyof typeof ResourceActivitiesQueryStatus];

/**
 * @public
 * @enum
 */
export const CommentFilterName = {
  TASK_ID: "task-id",
} as const;
/**
 * @public
 */
export type CommentFilterName = (typeof CommentFilterName)[keyof typeof CommentFilterName];

/**
 * @public
 * @enum
 */
export const ConnectionItemKind = {
  /**
   * A document, which can be linked as evidence.
   */
  FILE: "FILE",
  /**
   * A folder. Descend to list its contents.
   */
  FOLDER: "FOLDER",
  /**
   * A document library or drive. Descend to list its contents.
   */
  LIBRARY: "LIBRARY",
  /**
   * A source-code repository. Descend to list its default branch contents.
   */
  REPOSITORY: "REPOSITORY",
  /**
   * A container of libraries. Descend to list them.
   */
  SITE: "SITE",
} as const;
/**
 * @public
 */
export type ConnectionItemKind = (typeof ConnectionItemKind)[keyof typeof ConnectionItemKind];

/**
 * @public
 * @enum
 */
export const CoverageStatus = {
  COMPLETE: "COMPLETE",
  PARTIAL: "PARTIAL",
} as const;
/**
 * @public
 */
export type CoverageStatus = (typeof CoverageStatus)[keyof typeof CoverageStatus];

/**
 * @public
 * @enum
 */
export const EnabledFrameworkFilterName = {
  FRAMEWORK: "framework",
  FRAMEWORK_VERSION: "framework-version",
  PROJECT: "project",
  TYPE: "type",
} as const;
/**
 * @public
 */
export type EnabledFrameworkFilterName = (typeof EnabledFrameworkFilterName)[keyof typeof EnabledFrameworkFilterName];

/**
 * @public
 * @enum
 */
export const ConnectionFilterName = {
  /**
   * The provider the connection is to; see `ConnectionType`.
   */
  CONNECTION_TYPE: "connection-type",
} as const;
/**
 * @public
 */
export type ConnectionFilterName = (typeof ConnectionFilterName)[keyof typeof ConnectionFilterName];

/**
 * @public
 * @enum
 */
export const ConnectionType = {
  /**
   * GitHub App installation on an organization or user account.
   */
  GITHUB: "github",
  /**
   * Amazon S3 bucket connection for evidence or artifact storage.
   */
  S3: "s3",
  /**
   * SharePoint Online, authorized by a Microsoft Entra tenant administrator.
   */
  SHAREPOINT: "sharepoint",
} as const;
/**
 * @public
 */
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType];

/**
 * @public
 * @enum
 */
export const EvidenceFilterName = {
  /**
   * The environment connection type used to read reference evidence.
   */
  CONNECTION_TYPE: "connection-type",
  CONTROL_ID: "control-id",
  EVIDENCE_ID: "evidence-id",
  FRAMEWORK: "framework",
  FRAMEWORK_VERSION: "framework-version",
  /**
   * What the evidence is for; see `EvidencePurpose`.
   */
  PURPOSE: "purpose",
  STATUS: "status",
} as const;
/**
 * @public
 */
export type EvidenceFilterName = (typeof EvidenceFilterName)[keyof typeof EvidenceFilterName];

/**
 * @public
 * @enum
 */
export const TaskFilterName = {
  ASSESSMENT_ID: "assessment-id",
  CONTROL_ID: "control-id",
  FRAMEWORK: "framework",
  FRAMEWORK_VERSION: "framework-version",
  PRIORITY: "priority",
  STATUS: "status",
  TASK_ID: "task-id",
} as const;
/**
 * @public
 */
export type TaskFilterName = (typeof TaskFilterName)[keyof typeof TaskFilterName];

/**
 * @public
 * @enum
 */
export const ResourceActivitiesFilterName = {
  SESSION_ID: "sessionId",
} as const;
/**
 * @public
 */
export type ResourceActivitiesFilterName =
  (typeof ResourceActivitiesFilterName)[keyof typeof ResourceActivitiesFilterName];
