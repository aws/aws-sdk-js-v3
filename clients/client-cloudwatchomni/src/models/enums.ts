// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AccessGrantType = {
  /**
   * Created and owned by a customer.
   */
  CUSTOMER_MANAGED: "CUSTOMER_MANAGED",
  /**
   * Provisioned and owned by the service. Cannot be deleted by customers.
   */
  SERVICE_MANAGED: "SERVICE_MANAGED",
} as const;
/**
 * @public
 */
export type AccessGrantType = (typeof AccessGrantType)[keyof typeof AccessGrantType];

/**
 * @public
 * @enum
 */
export const AccessGrantPermission = {
  /**
   * Access limited to an explicit list of actions, specified in scopedActions.
   */
  CUSTOM: "CUSTOM",
  /**
   * Read access.
   */
  READ: "READ",
  /**
   * Read, write, and delete access.
   */
  READ_WRITE_DELETE: "READ_WRITE_DELETE",
  /**
   * Can manage grants within the space but cannot create spaces.
   */
  SPACE_ADMIN: "SPACE_ADMIN",
} as const;
/**
 * @public
 */
export type AccessGrantPermission = (typeof AccessGrantPermission)[keyof typeof AccessGrantPermission];

/**
 * @public
 * @enum
 */
export const AccessGrantPrincipalType = {
  /**
   * An access profile.
   */
  ACCESS_PROFILE: "ACCESS_PROFILE",
  /**
   * An agent workload principal.
   */
  AGENT: "AGENT",
  /**
   * An alert.
   */
  ALERT: "ALERT",
  /**
   * An IAM role.
   */
  IAM_ROLE: "IAM_ROLE",
  /**
   * An AWS account root principal.
   */
  IAM_ROOT: "IAM_ROOT",
  /**
   * An IAM user.
   */
  IAM_USER: "IAM_USER",
  /**
   * An Identity Center group.
   */
  IDC_GROUP: "IDC_GROUP",
  /**
   * An Identity Center user.
   */
  IDC_USER: "IDC_USER",
  /**
   * A service level objective (SLO).
   */
  SLO: "SLO",
} as const;
/**
 * @public
 */
export type AccessGrantPrincipalType = (typeof AccessGrantPrincipalType)[keyof typeof AccessGrantPrincipalType];

/**
 * @public
 * @enum
 */
export const RowScopeOperator = {
  /**
   * The field value must be one of the listed values.
   */
  IN: "IN",
} as const;
/**
 * @public
 */
export type RowScopeOperator = (typeof RowScopeOperator)[keyof typeof RowScopeOperator];

/**
 * @public
 * @enum
 */
export const SignalType = {
  /**
   * Log signal type.
   */
  LOGS: "LOGS",
  /**
   * Trace signal type.
   */
  TRACES: "TRACES",
} as const;
/**
 * @public
 */
export type SignalType = (typeof SignalType)[keyof typeof SignalType];

/**
 * @public
 * @enum
 */
export const AssumeStatus = {
  /**
   * The calling principal is authorized to assume the access profile.
   */
  ALLOWED: "ALLOWED",
  /**
   * The calling principal is not authorized to assume the access profile.
   */
  DENIED: "DENIED",
} as const;
/**
 * @public
 */
export type AssumeStatus = (typeof AssumeStatus)[keyof typeof AssumeStatus];

/**
 * @public
 * @enum
 */
export const AccessProfileType = {
  /**
   * Created and owned by a customer.
   */
  CUSTOMER_MANAGED: "CUSTOMER_MANAGED",
  /**
   * Provisioned and owned by the service. Cannot be deleted by customers.
   */
  SERVICE_MANAGED: "SERVICE_MANAGED",
} as const;
/**
 * @public
 */
export type AccessProfileType = (typeof AccessProfileType)[keyof typeof AccessProfileType];

/**
 * @public
 * @enum
 */
export const NotificationTargetType = {
  /**
   * Investigation target. When the alert enters one of the rule's trigger states,
   * CloudWatch requests an investigation of the alert. While an investigation of the
   * alert is open, later requests for the alert join it instead of starting another. The
   * target's {@code arn} is the ARN of an external agent integration, as returned by
   * {@code ListIntegrations}. When the alert is saved, the integration must be an active
   * external agent integration in the caller's account and this endpoint's Region.
   * {@code trigger.stateValues} must name the states that request an investigation, from
   * {@code WARNING}, {@code CRITICAL} and {@code NODATA}. An omitted or empty list, which
   * means any state, is rejected, as is {@code OK}: a recovery has nothing to investigate.
   * Any metadata key is rejected.
   */
  INVESTIGATION: "investigation",
  /**
   * PagerDuty target.
   */
  PAGERDUTY: "pagerduty",
  /**
   * Slack target.
   */
  SLACK: "slack",
  /**
   * Amazon SNS topic target.
   */
  SNS: "sns",
} as const;
/**
 * @public
 */
export type NotificationTargetType = (typeof NotificationTargetType)[keyof typeof NotificationTargetType];

/**
 * @public
 * @enum
 */
export const AlertState = {
  /**
   * The alert is breaching its critical threshold.
   */
  CRITICAL: "CRITICAL",
  /**
   * The evaluation produced no data. For a telemetry alert, reported only when
   * {@code rule.telemetryRule.noData.treatAs} resolves to {@code NODATA},
   * which is also the behaviour when {@code noData} is omitted. An SLO alert
   * reports NODATA while the SLO has no published measurement for the window.
   */
  NODATA: "NODATA",
  /**
   * The alert is within its normal threshold.
   */
  OK: "OK",
  /**
   * The alert is breaching its warning threshold.
   */
  WARNING: "WARNING",
} as const;
/**
 * @public
 */
export type AlertState = (typeof AlertState)[keyof typeof AlertState];

/**
 * @public
 * @enum
 */
export const NotificationStatus = {
  /**
   * Notifications are suppressed.
   */
  DISABLED: "DISABLED",
  /**
   * Notifications are sent when the alert triggers.
   */
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type NotificationStatus = (typeof NotificationStatus)[keyof typeof NotificationStatus];

/**
 * @public
 * @enum
 */
export const Comparator = {
  /**
   * Greater than.
   */
  GT: "GT",
  /**
   * Greater than or equal to.
   */
  GTE: "GTE",
  /**
   * Less than.
   */
  LT: "LT",
  /**
   * Less than or equal to.
   */
  LTE: "LTE",
} as const;
/**
 * @public
 */
export type Comparator = (typeof Comparator)[keyof typeof Comparator];

/**
 * @public
 * @enum
 */
export const ThresholdMode = {
  /**
   * The threshold is compared against the number of result rows.
   */
  COUNT_OF_RESULTS: "COUNT_OF_RESULTS",
  /**
   * The threshold is compared against a field value per contributor.
   */
  FIELD_VALUE: "FIELD_VALUE",
} as const;
/**
 * @public
 */
export type ThresholdMode = (typeof ThresholdMode)[keyof typeof ThresholdMode];

/**
 * @public
 * @enum
 */
export const QueryLanguage = {
  /**
   * PromQL query language.
   */
  PROMQL: "PROMQL",
  /**
   * SQL query language.
   */
  SQL: "SQL",
} as const;
/**
 * @public
 */
export type QueryLanguage = (typeof QueryLanguage)[keyof typeof QueryLanguage];

/**
 * @public
 * @enum
 */
export const AlertSortField = {
  /**
   * Sort by alert name.
   */
  NAME: "NAME",
  /**
   * Sort by alert state.
   */
  STATE: "STATE",
} as const;
/**
 * @public
 */
export type AlertSortField = (typeof AlertSortField)[keyof typeof AlertSortField];

/**
 * @public
 * @enum
 */
export const AlertSortOrder = {
  /**
   * Ascending order.
   */
  ASC: "ASC",
  /**
   * Descending order.
   */
  DESC: "DESC",
} as const;
/**
 * @public
 */
export type AlertSortOrder = (typeof AlertSortOrder)[keyof typeof AlertSortOrder];

/**
 * @public
 * @enum
 */
export const NodeType = {
  REMOTE_SERVICE: "REMOTE_SERVICE",
  RESOURCE: "RESOURCE",
  SERVICE: "SERVICE",
} as const;
/**
 * @public
 */
export type NodeType = (typeof NodeType)[keyof typeof NodeType];

/**
 * @public
 * @enum
 */
export const Severity = {
  CRITICAL: "critical",
  HIGH: "high",
  INFO: "info",
  LOW: "low",
  MEDIUM: "medium",
} as const;
/**
 * @public
 */
export type Severity = (typeof Severity)[keyof typeof Severity];

/**
 * @public
 * @enum
 */
export const AnomalySignalType = {
  LOGS: "logs",
  METRICS: "metrics",
  TRACES: "traces",
} as const;
/**
 * @public
 */
export type AnomalySignalType = (typeof AnomalySignalType)[keyof typeof AnomalySignalType];

/**
 * @public
 * @enum
 */
export const AuthType = {
  API_KEY: "API_KEY",
  NONE: "NONE",
  OAUTH2: "OAUTH2",
} as const;
/**
 * @public
 */
export type AuthType = (typeof AuthType)[keyof typeof AuthType];

/**
 * @public
 * @enum
 */
export const ObservationSeverity = {
  HIGH: "HIGH",
  LOW: "LOW",
  MEDIUM: "MEDIUM",
} as const;
/**
 * @public
 */
export type ObservationSeverity = (typeof ObservationSeverity)[keyof typeof ObservationSeverity];

/**
 * @public
 * @enum
 */
export const SloReportErrorCode = {
  /**
   * The SLO does not exist in the space: it never existed, was deleted, or
   * belongs to another space.
   */
  NOT_FOUND: "NOT_FOUND",
} as const;
/**
 * @public
 */
export type SloReportErrorCode = (typeof SloReportErrorCode)[keyof typeof SloReportErrorCode];

/**
 * @public
 * @enum
 */
export const SloState = {
  /**
   * The error budget is exhausted, so the target is missed.
   */
  CRITICAL: "CRITICAL",
  /**
   * The SLO cannot be measured. The reason is reported separately.
   */
  NODATA: "NODATA",
  /**
   * The target is met and the error budget consumed is below the warning ratio.
   */
  OK: "OK",
  /**
   * The target is met, but the error budget consumed has reached the warning ratio.
   */
  WARNING: "WARNING",
} as const;
/**
 * @public
 */
export type SloState = (typeof SloState)[keyof typeof SloState];

/**
 * @public
 * @enum
 */
export const ScoringErrorCode = {
  /**
   * The evaluator returned an error.
   */
  EVALUATOR_ERROR: "EVALUATOR_ERROR",
  /**
   * Scoring failed.
   */
  SCORING_ERROR: "SCORING_ERROR",
  /**
   * Scoring was throttled.
   */
  SCORING_THROTTLED: "SCORING_THROTTLED",
  /**
   * No spans were found for the case.
   */
  SPANS_MISSING: "SPANS_MISSING",
} as const;
/**
 * @public
 */
export type ScoringErrorCode = (typeof ScoringErrorCode)[keyof typeof ScoringErrorCode];

/**
 * @public
 * @enum
 */
export const CaseExecutionStatus = {
  /**
   * The case or turn ran to completion.
   */
  COMPLETED: "COMPLETED",
  /**
   * The case or turn was not run, for example because the run was stopped first.
   */
  NOT_RUN: "NOT_RUN",
  /**
   * The target could not be invoked or returned an invalid response.
   */
  TARGET_ERROR: "TARGET_ERROR",
  /**
   * The case or turn exceeded its time limit.
   */
  TIMED_OUT: "TIMED_OUT",
} as const;
/**
 * @public
 */
export type CaseExecutionStatus = (typeof CaseExecutionStatus)[keyof typeof CaseExecutionStatus];

/**
 * @public
 * @enum
 */
export const CaseStatus = {
  /**
   * The case ran and was scored, and the run has no rule to pass or fail it against.
   */
  COMPLETED: "COMPLETED",
  /**
   * The case did not meet at least one case criterion of the run's rule.
   */
  FAILED: "FAILED",
  /**
   * The case was not run.
   */
  NOT_RUN: "NOT_RUN",
  /**
   * The case ran but could not be scored. The status reason gives the cause.
   */
  NOT_SCORED: "NOT_SCORED",
  /**
   * The case met every case criterion of the run's rule.
   */
  PASSED: "PASSED",
  /**
   * The target could not be invoked or returned an invalid response.
   */
  TARGET_ERROR: "TARGET_ERROR",
  /**
   * The case exceeded its time limit.
   */
  TIMED_OUT: "TIMED_OUT",
} as const;
/**
 * @public
 */
export type CaseStatus = (typeof CaseStatus)[keyof typeof CaseStatus];

/**
 * @public
 * @enum
 */
export const CaseStatusReason = {
  /**
   * An evaluator returned an error for the case.
   */
  EVALUATOR_ERROR: "EVALUATOR_ERROR",
  /**
   * The run was stopped before the case finished.
   */
  RUN_STOPPED: "RUN_STOPPED",
  /**
   * Scoring the case failed.
   */
  SCORING_ERROR: "SCORING_ERROR",
  /**
   * Scoring the case was throttled.
   */
  SCORING_THROTTLED: "SCORING_THROTTLED",
  /**
   * No spans were found for the case, so it could not be scored.
   */
  SPANS_MISSING: "SPANS_MISSING",
  /**
   * The target could not be invoked, so no trace exists for the turn.
   */
  TARGET_INVOKE_ERROR: "TARGET_INVOKE_ERROR",
  /**
   * The target responded, but its response could not be used.
   */
  TARGET_RESPONSE_INVALID: "TARGET_RESPONSE_INVALID",
  /**
   * A turn took longer than the turn time limit.
   */
  TURN_TIME_LIMIT: "TURN_TIME_LIMIT",
} as const;
/**
 * @public
 */
export type CaseStatusReason = (typeof CaseStatusReason)[keyof typeof CaseStatusReason];

/**
 * @public
 * @enum
 */
export const TruncatedField = {
  /**
   * The turn input.
   */
  INPUT: "input",
  /**
   * The target's output.
   */
  OUTPUT: "output",
} as const;
/**
 * @public
 */
export type TruncatedField = (typeof TruncatedField)[keyof typeof TruncatedField];

/**
 * @public
 * @enum
 */
export const IdentityProvider = {
  /**
   * IAM-based identity provider.
   */
  IAM: "IAM",
  /**
   * AWS Identity Center identity provider.
   */
  IDC: "IDC",
} as const;
/**
 * @public
 */
export type IdentityProvider = (typeof IdentityProvider)[keyof typeof IdentityProvider];

/**
 * @public
 * @enum
 */
export const DomainStatus = {
  /**
   * The domain is active.
   */
  ACTIVE: "ACTIVE",
} as const;
/**
 * @public
 */
export type DomainStatus = (typeof DomainStatus)[keyof typeof DomainStatus];

/**
 * @public
 * @enum
 */
export const OrganizationGrantPermission = {
  /**
   * Administrative access at domain scope.
   */
  ADMIN: "ADMIN",
} as const;
/**
 * @public
 */
export type OrganizationGrantPermission =
  (typeof OrganizationGrantPermission)[keyof typeof OrganizationGrantPermission];

/**
 * @public
 * @enum
 */
export const OrganizationGrantPrincipalType = {
  /**
   * An IAM role.
   */
  IAM_ROLE: "IAM_ROLE",
  /**
   * An AWS account root principal.
   */
  IAM_ROOT: "IAM_ROOT",
  /**
   * An IAM user.
   */
  IAM_USER: "IAM_USER",
  /**
   * An Identity Center group.
   */
  IDC_GROUP: "IDC_GROUP",
  /**
   * An Identity Center user.
   */
  IDC_USER: "IDC_USER",
} as const;
/**
 * @public
 */
export type OrganizationGrantPrincipalType =
  (typeof OrganizationGrantPrincipalType)[keyof typeof OrganizationGrantPrincipalType];

/**
 * @public
 * @enum
 */
export const IntegrationType = {
  AWS_CONFIG_AZURE_SLREC: "AWS_CONFIG_AZURE_SLREC",
  AWS_CONFIG_SLREC: "AWS_CONFIG_SLREC",
  AWS_INTEGRATION: "AWS_INTEGRATION",
  EXTERNAL_AGENT: "EXTERNAL_AGENT",
  GITHUB: "GITHUB",
  GITHUB_ENTERPRISE: "GITHUB_ENTERPRISE",
  PAGERDUTY: "PAGERDUTY",
  SLACK: "SLACK",
} as const;
/**
 * @public
 */
export type IntegrationType = (typeof IntegrationType)[keyof typeof IntegrationType];

/**
 * @public
 * @enum
 */
export const Scope = {
  ACCOUNT: "ACCOUNT",
  ORGANIZATION: "ORGANIZATION",
} as const;
/**
 * @public
 */
export type Scope = (typeof Scope)[keyof typeof Scope];

/**
 * @public
 * @enum
 */
export const IntegrationStatus = {
  ACTIVE: "ACTIVE",
  DELETED: "DELETED",
  ERROR: "ERROR",
  FAILED: "FAILED",
  PENDING: "PENDING",
  PENDING_OAUTH: "PENDING_OAUTH",
} as const;
/**
 * @public
 */
export type IntegrationStatus = (typeof IntegrationStatus)[keyof typeof IntegrationStatus];

/**
 * @public
 * @enum
 */
export const SloCalendarUnit = {
  /**
   * A calendar month.
   */
  MONTH: "MONTH",
  /**
   * A calendar week.
   */
  WEEK: "WEEK",
} as const;
/**
 * @public
 */
export type SloCalendarUnit = (typeof SloCalendarUnit)[keyof typeof SloCalendarUnit];

/**
 * @public
 * @enum
 */
export const SloWeekDay = {
  /**
   * Weeks start on Friday.
   */
  FRIDAY: "FRIDAY",
  /**
   * Weeks start on Monday.
   */
  MONDAY: "MONDAY",
  /**
   * Weeks start on Saturday.
   */
  SATURDAY: "SATURDAY",
  /**
   * Weeks start on Sunday.
   */
  SUNDAY: "SUNDAY",
  /**
   * Weeks start on Thursday.
   */
  THURSDAY: "THURSDAY",
  /**
   * Weeks start on Tuesday.
   */
  TUESDAY: "TUESDAY",
  /**
   * Weeks start on Wednesday.
   */
  WEDNESDAY: "WEDNESDAY",
} as const;
/**
 * @public
 */
export type SloWeekDay = (typeof SloWeekDay)[keyof typeof SloWeekDay];

/**
 * @public
 * @enum
 */
export const SloBudgetUnit = {
  /**
   * Counted in events, for request-based SLIs.
   */
  EVENTS: "EVENTS",
  /**
   * Counted in periods, for time-slice SLIs.
   */
  PERIODS: "PERIODS",
} as const;
/**
 * @public
 */
export type SloBudgetUnit = (typeof SloBudgetUnit)[keyof typeof SloBudgetUnit];

/**
 * @public
 * @enum
 */
export const SpaceDataAccessRoleManagedPolicy = {
  /**
   * Attaches CloudWatchOmniAWSIntegrationPolicy.
   */
  AWS_INTEGRATION: "AWS_INTEGRATION",
  /**
   * Attaches AIDevOpsAgentFullAccess.
   */
  DEVOPS_AGENT: "DEVOPS_AGENT",
  /**
   * Attaches CloudWatchOmniModelInferencePolicy.
   */
  MODEL_INFERENCE: "MODEL_INFERENCE",
} as const;
/**
 * @public
 */
export type SpaceDataAccessRoleManagedPolicy =
  (typeof SpaceDataAccessRoleManagedPolicy)[keyof typeof SpaceDataAccessRoleManagedPolicy];

/**
 * @public
 * @enum
 */
export const EncryptionStrategy = {
  /**
   * Data is encrypted with a service owned key. No customer configuration or KMS
   * permissions are required. This is the behavior when no encryption is specified.
   */
  AWS_OWNED: "AWS_OWNED",
  /**
   * Data is encrypted with a customer managed KMS key that you supply.
   */
  CUSTOMER_MANAGED: "CUSTOMER_MANAGED",
} as const;
/**
 * @public
 */
export type EncryptionStrategy = (typeof EncryptionStrategy)[keyof typeof EncryptionStrategy];

/**
 * @public
 * @enum
 */
export const SpaceStatus = {
  /**
   * The space is active.
   */
  ACTIVE: "ACTIVE",
  /**
   * The space is being moved.
   */
  MOVING: "MOVING",
  /**
   * The space is suspended.
   */
  SUSPENDED: "SUSPENDED",
} as const;
/**
 * @public
 */
export type SpaceStatus = (typeof SpaceStatus)[keyof typeof SpaceStatus];

/**
 * @public
 * @enum
 */
export const ViewType = {
  /**
   * A view created and maintained by AWS. Managed views are read-only:
   * they cannot be created, updated, or deleted by customers.
   */
  MANAGED: "MANAGED",
  /**
   * A view created and owned by the customer.
   */
  USER: "USER",
} as const;
/**
 * @public
 */
export type ViewType = (typeof ViewType)[keyof typeof ViewType];

/**
 * @public
 * @enum
 */
export const DeltaMode = {
  /**
   * A change in the metric's own units. A pass rate change of 0.02 is 2 points.
   */
  ABSOLUTE: "ABSOLUTE",
  /**
   * A change relative to the control's value. 0.10 is 10%.
   */
  RATIO: "RATIO",
} as const;
/**
 * @public
 */
export type DeltaMode = (typeof DeltaMode)[keyof typeof DeltaMode];

/**
 * @public
 * @enum
 */
export const DatasetSourceType = {
  /**
   * An AgentCore dataset, identified by its ID.
   */
  AGENTCORE: "AGENTCORE",
  /**
   * A dataset file, identified by an ID or a name.
   */
  FILE: "FILE",
  /**
   * Any other source, identified by an ID or a name.
   */
  OTHER: "OTHER",
} as const;
/**
 * @public
 */
export type DatasetSourceType = (typeof DatasetSourceType)[keyof typeof DatasetSourceType];

/**
 * @public
 * @enum
 */
export const RatingScale = {
  /**
   * The evaluator produces a label.
   */
  CATEGORICAL: "CATEGORICAL",
  /**
   * The evaluator produces a numeric score.
   */
  NUMERIC: "NUMERIC",
} as const;
/**
 * @public
 */
export type RatingScale = (typeof RatingScale)[keyof typeof RatingScale];

/**
 * @public
 * @enum
 */
export const ScoreDirection = {
  /**
   * A higher score is a better result.
   */
  HIGHER_IS_BETTER: "HIGHER_IS_BETTER",
  /**
   * A lower score is a better result.
   */
  LOWER_IS_BETTER: "LOWER_IS_BETTER",
} as const;
/**
 * @public
 */
export type ScoreDirection = (typeof ScoreDirection)[keyof typeof ScoreDirection];

/**
 * @public
 * @enum
 */
export const ProducerKind = {
  /**
   * The run's results are reported by a custom producer, such as the caller's own tool or script.
   */
  CUSTOM: "CUSTOM",
  /**
   * The run's results are reported through an SDK.
   */
  SDK: "SDK",
} as const;
/**
 * @public
 */
export type ProducerKind = (typeof ProducerKind)[keyof typeof ProducerKind];

/**
 * @public
 * @enum
 */
export const RunRole = {
  /**
   * A live control run. It keeps the target's full rule but never has a verdict or checks.
   */
  CONTROL: "CONTROL",
  /**
   * The run under test.
   */
  TARGET: "TARGET",
} as const;
/**
 * @public
 */
export type RunRole = (typeof RunRole)[keyof typeof RunRole];

/**
 * @public
 * @enum
 */
export const RuleSource = {
  /**
   * The rule was read from a rule file in the code repository.
   */
  FILE: "FILE",
  /**
   * The rule was defined in the request or in the console.
   */
  INLINE: "INLINE",
} as const;
/**
 * @public
 */
export type RuleSource = (typeof RuleSource)[keyof typeof RuleSource];

/**
 * @public
 * @enum
 */
export const ExperimentRunSource = {
  /**
   * The service runs the dataset against the target with AgentCore batch evaluation. Started with
   * StartExperimentRun.
   */
  HOSTED: "HOSTED",
  /**
   * The caller's code runs the cases and reports them with PutExperimentRunResults. The first
   * PutExperimentRunResults call with a new runId creates the run.
   */
  REPORTED: "REPORTED",
} as const;
/**
 * @public
 */
export type ExperimentRunSource = (typeof ExperimentRunSource)[keyof typeof ExperimentRunSource];

/**
 * @public
 * @enum
 */
export const ExperimentRunStatus = {
  /**
   * The run ended normally.
   */
  COMPLETED: "COMPLETED",
  /**
   * The run ended without finishing. See statusReason.
   */
  DID_NOT_FINISH: "DID_NOT_FINISH",
  /**
   * The run has started and has not ended.
   */
  RUNNING: "RUNNING",
  /**
   * A stop was requested and the hosted run is ending.
   */
  STOPPING: "STOPPING",
} as const;
/**
 * @public
 */
export type ExperimentRunStatus = (typeof ExperimentRunStatus)[keyof typeof ExperimentRunStatus];

/**
 * @public
 * @enum
 */
export const ExperimentRunStatusReason = {
  /**
   * The run ended because of an internal error.
   */
  INTERNAL_ERROR: "INTERNAL_ERROR",
  /**
   * Access was denied when writing the run's records to the results log group.
   */
  RESULTS_WRITE_DENIED: "RESULTS_WRITE_DENIED",
  /**
   * Writing to the results log group failed for a reason other than access and could not be retried.
   * No run record is written.
   */
  RESULTS_WRITE_FAILED: "RESULTS_WRITE_FAILED",
  /**
   * The AgentCore batch evaluation for the hosted run failed. statusDetail contains its error details.
   */
  RUNNER_FAILED: "RUNNER_FAILED",
  /**
   * The run was stopped with StopExperimentRun.
   */
  STOPPED: "STOPPED",
} as const;
/**
 * @public
 */
export type ExperimentRunStatusReason = (typeof ExperimentRunStatusReason)[keyof typeof ExperimentRunStatusReason];

/**
 * @public
 * @enum
 */
export const TraceAttributeName = {
  /**
   * The model of each model call.
   */
  MODEL: "MODEL",
  /**
   * The system instructions, as SHA-256 hashes of their text rather than the text itself. Present only
   * when the instrumentation records them.
   */
  SYSTEM_INSTRUCTIONS: "SYSTEM_INSTRUCTIONS",
  /**
   * The names of the tools the agent called.
   */
  TOOL_NAME: "TOOL_NAME",
} as const;
/**
 * @public
 */
export type TraceAttributeName = (typeof TraceAttributeName)[keyof typeof TraceAttributeName];

/**
 * @public
 * @enum
 */
export const TraceMetricName = {
  /**
   * 1 for a case with a failed span, otherwise 0. The mean is the share of cases that failed.
   */
  FAILED: "FAILED",
  /**
   * The number of input tokens per case.
   */
  INPUT_TOKENS: "INPUT_TOKENS",
  /**
   * The number of model calls per case, with each call counted once.
   */
  MODEL_CALLS: "MODEL_CALLS",
  /**
   * The number of output tokens per case.
   */
  OUTPUT_TOKENS: "OUTPUT_TOKENS",
  /**
   * The number of tool calls per case.
   */
  TOOL_CALLS: "TOOL_CALLS",
  /**
   * The mean latency of a case's turns, in milliseconds.
   */
  TURN_LATENCY_MS: "TURN_LATENCY_MS",
} as const;
/**
 * @public
 */
export type TraceMetricName = (typeof TraceMetricName)[keyof typeof TraceMetricName];

/**
 * @public
 * @enum
 */
export const TraceStatsStatus = {
  /**
   * The stats are computed.
   */
  AVAILABLE: "AVAILABLE",
  /**
   * The run ended and the stats are being computed.
   */
  PENDING: "PENDING",
  /**
   * No stats could be computed. See statusReason.
   */
  UNAVAILABLE: "UNAVAILABLE",
} as const;
/**
 * @public
 */
export type TraceStatsStatus = (typeof TraceStatsStatus)[keyof typeof TraceStatsStatus];

/**
 * @public
 * @enum
 */
export const TraceStatsStatusReason = {
  /**
   * The execution role was denied a telemetry query.
   */
  ACCESS_DENIED: "ACCESS_DENIED",
  /**
   * The stats could not be computed because of an internal error.
   */
  INTERNAL_ERROR: "INTERNAL_ERROR",
  /**
   * No case of the run has a traced turn.
   */
  NO_TRACES: "NO_TRACES",
  /**
   * Telemetry queries kept failing or returned partial results.
   */
  QUERY_FAILED: "QUERY_FAILED",
  /**
   * Reading the spans would scan more than the run's scan budget.
   */
  SCAN_LIMIT: "SCAN_LIMIT",
  /**
   * No spans of the agent were found for the cases read.
   */
  SPANS_NOT_FOUND: "SPANS_NOT_FOUND",
} as const;
/**
 * @public
 */
export type TraceStatsStatusReason = (typeof TraceStatsStatusReason)[keyof typeof TraceStatsStatusReason];

/**
 * @public
 * @enum
 */
export const Verdict = {
  /**
   * No pass or fail was decided because the run did not finish. See verdictReasonCode.
   */
  DID_NOT_FINISH: "DID_NOT_FINISH",
  /**
   * At least one gate of the rule did not hold.
   */
  FAILED: "FAILED",
  /**
   * Every gate of the rule held.
   */
  PASSED: "PASSED",
} as const;
/**
 * @public
 */
export type Verdict = (typeof Verdict)[keyof typeof Verdict];

/**
 * @public
 * @enum
 */
export const VerdictReasonCode = {
  /**
   * The average score of an evaluator whose scoreDirection is LOWER_IS_BETTER was above the gate's
   * maximum.
   */
  AVERAGE_ABOVE_MAX: "AVERAGE_ABOVE_MAX",
  /**
   * An evaluator's average score was below the gate's minimum.
   */
  AVERAGE_BELOW_MIN: "AVERAGE_BELOW_MIN",
  /**
   * A vsControl check failed.
   */
  BELOW_CONTROL: "BELOW_CONTROL",
  /**
   * The control run ended as DID_NOT_FINISH, so there is nothing to compare with.
   */
  CONTROL_DID_NOT_FINISH: "CONTROL_DID_NOT_FINISH",
  /**
   * The number of fixed cases was below the gate's minimum.
   */
  FIXED_CASES_BELOW_MIN: "FIXED_CASES_BELOW_MIN",
  /**
   * The run ended because of an internal error.
   */
  INTERNAL_ERROR: "INTERNAL_ERROR",
  /**
   * The share of cases with no score was above the gate's maximum.
   */
  NOT_SCORED_RATE_ABOVE_MAX: "NOT_SCORED_RATE_ABOVE_MAX",
  /**
   * Every gate of the rule held.
   */
  PASSED: "PASSED",
  /**
   * The share of cases that passed was below the gate's minimum.
   */
  PASS_RATE_BELOW_MIN: "PASS_RATE_BELOW_MIN",
  /**
   * The number of regressed cases was above the gate's maximum.
   */
  REGRESSED_CASES_ABOVE_MAX: "REGRESSED_CASES_ABOVE_MAX",
  /**
   * Access was denied when writing the run's records. Returned by the API only, because no run record
   * can be written.
   */
  RESULTS_WRITE_DENIED: "RESULTS_WRITE_DENIED",
  /**
   * Writing the run's records failed for a reason other than access and could not be retried.
   * Returned by the API only, because no run record can be written.
   */
  RESULTS_WRITE_FAILED: "RESULTS_WRITE_FAILED",
  /**
   * The AgentCore batch evaluation for the hosted run failed.
   */
  RUNNER_FAILED: "RUNNER_FAILED",
  /**
   * A regressedScores check failed: the target scored worse than the control on at least one case
   * and evaluator.
   */
  SCORE_REGRESSED: "SCORE_REGRESSED",
  /**
   * The run was stopped before it finished.
   */
  STOPPED: "STOPPED",
  /**
   * The share of unpaired cases was above the gate's maximum.
   */
  UNPAIRED_CASE_RATE_ABOVE_MAX: "UNPAIRED_CASE_RATE_ABOVE_MAX",
} as const;
/**
 * @public
 */
export type VerdictReasonCode = (typeof VerdictReasonCode)[keyof typeof VerdictReasonCode];

/**
 * @public
 * @enum
 */
export const ExperimentType = {
  /**
   * Runs test the target against the cases of a dataset.
   */
  DATASET: "DATASET",
} as const;
/**
 * @public
 */
export type ExperimentType = (typeof ExperimentType)[keyof typeof ExperimentType];

/**
 * @public
 * @enum
 */
export const EdgeType = {
  ACCESSES: "ACCESSES",
  CALLS: "CALLS",
  RUNS_ON: "RUNS_ON",
} as const;
/**
 * @public
 */
export type EdgeType = (typeof EdgeType)[keyof typeof EdgeType];

/**
 * @public
 * @enum
 */
export const Source = {
  AWS_INTEGRATION: "AWS_INTEGRATION",
  AZURE_VNET_FLOW_LOG: "AZURE_VNET_FLOW_LOG",
  CLOUDFRONT_ACCESS_LOG: "CLOUDFRONT_ACCESS_LOG",
  CLOUDTRAIL: "CLOUDTRAIL",
  CODE_SEMANTICS: "CODE_SEMANTICS",
  CONFIG: "CONFIG",
  ELB_ACCESS_LOG: "ELB_ACCESS_LOG",
  IAM_POLICY: "IAM_POLICY",
  S3_ACCESS_LOG: "S3_ACCESS_LOG",
  TELEMETRY: "TELEMETRY",
  VPC_FLOW_LOG: "VPC_FLOW_LOG",
  WAF_ACCESS_LOG: "WAF_ACCESS_LOG",
} as const;
/**
 * @public
 */
export type Source = (typeof Source)[keyof typeof Source];

/**
 * @public
 * @enum
 */
export const NodeCategory = {
  COMPUTE: "COMPUTE",
  DATABASE: "DATABASE",
  GEN_AI_AGENT: "GEN_AI_AGENT",
  GEN_AI_MODEL: "GEN_AI_MODEL",
  MESSAGING_QUEUE: "MESSAGING_QUEUE",
  NETWORK: "NETWORK",
  STORAGE: "STORAGE",
} as const;
/**
 * @public
 */
export type NodeCategory = (typeof NodeCategory)[keyof typeof NodeCategory];

/**
 * @public
 * @enum
 */
export const MetricAggregationTemporality = {
  /**
   * Each data point contains values accumulated since a fixed start time or stream reset.
   */
  CUMULATIVE: "cumulative",
  /**
   * Each data point contains values accumulated since the preceding reporting interval.
   */
  DELTA: "delta",
} as const;
/**
 * @public
 */
export type MetricAggregationTemporality =
  (typeof MetricAggregationTemporality)[keyof typeof MetricAggregationTemporality];

/**
 * @public
 * @enum
 */
export const MetricMonotonicity = {
  /**
   * Delta values are non-negative; cumulative values do not decrease except at a stream reset.
   */
  MONOTONIC: "monotonic",
  /**
   * Delta values can be negative; cumulative values can increase or decrease.
   */
  NON_MONOTONIC: "non_monotonic",
} as const;
/**
 * @public
 */
export type MetricMonotonicity = (typeof MetricMonotonicity)[keyof typeof MetricMonotonicity];

/**
 * @public
 * @enum
 */
export const Signal = {
  CONFIG: "CONFIG",
  LOGS: "LOGS",
  METRICS: "METRICS",
  /**
   * The element has observed profiling data. Recently ingested profiles may not be queryable yet.
   */
  PROFILES: "PROFILES",
  TRACES: "TRACES",
  UNKNOWN: "UNKNOWN",
} as const;
/**
 * @public
 */
export type Signal = (typeof Signal)[keyof typeof Signal];

/**
 * @public
 * @enum
 */
export const IntelligenceNotificationTargetType = {
  /**
   * PagerDuty target.
   */
  PAGERDUTY: "pagerduty",
  /**
   * Slack target.
   */
  SLACK: "slack",
  /**
   * Amazon SNS topic target: a standard (not FIFO) topic in the partition and Region of
   * the configuration, in any account. arn is the topic ARN. It has no integration and no
   * metadata. When the target is added, the caller needs sns:GetTopicAttributes on the
   * topic, and the topic's access policy must allow the CloudWatch service principal
   * (cloudwatch.amazonaws.com) to call sns:Publish with an aws:SourceAccount condition set
   * to the caller's account. An aws:SourceArn condition is optional, and when the policy
   * sets one it must admit every intelligence-notification-target ARN of the account,
   * because the service assigns the target identifier at save time. A topic encrypted
   * with the AWS managed key alias/aws/sns is rejected; a customer managed key must
   * allow CloudWatch to use it.
   */
  SNS: "sns",
} as const;
/**
 * @public
 */
export type IntelligenceNotificationTargetType =
  (typeof IntelligenceNotificationTargetType)[keyof typeof IntelligenceNotificationTargetType];

/**
 * @public
 * @enum
 */
export const OrganizationCredentialType = {
  /**
   * Credentials for setting up the service in the target member account.
   */
  PROVISIONING: "PROVISIONING",
  /**
   * Credentials for operating on the space.
   */
  SPACE_OPERATION: "SPACE_OPERATION",
} as const;
/**
 * @public
 */
export type OrganizationCredentialType = (typeof OrganizationCredentialType)[keyof typeof OrganizationCredentialType];

/**
 * @public
 * @enum
 */
export const QueryStatus = {
  CANCELLED: "Cancelled",
  COMPLETE: "Complete",
  FAILED: "Failed",
  RUNNING: "Running",
} as const;
/**
 * @public
 */
export type QueryStatus = (typeof QueryStatus)[keyof typeof QueryStatus];

/**
 * @public
 * @enum
 */
export const ObservationStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;
/**
 * @public
 */
export type ObservationStatus = (typeof ObservationStatus)[keyof typeof ObservationStatus];

/**
 * @public
 * @enum
 */
export const RelatedChangeType = {
  CONFIG_CHANGE: "CONFIG_CHANGE",
  DEPLOY: "DEPLOY",
} as const;
/**
 * @public
 */
export type RelatedChangeType = (typeof RelatedChangeType)[keyof typeof RelatedChangeType];

/**
 * @public
 * @enum
 */
export const SloSortField = {
  /**
   * Sort by SLO name.
   */
  NAME: "NAME",
  /**
   * Sort by state. Descending order is CRITICAL, WARNING, NODATA, OK.
   */
  STATE: "STATE",
} as const;
/**
 * @public
 */
export type SloSortField = (typeof SloSortField)[keyof typeof SloSortField];

/**
 * @public
 * @enum
 */
export const SloSortOrder = {
  /**
   * Ascending order.
   */
  ASC: "ASC",
  /**
   * Descending order.
   */
  DESC: "DESC",
} as const;
/**
 * @public
 */
export type SloSortOrder = (typeof SloSortOrder)[keyof typeof SloSortOrder];

/**
 * @public
 * @enum
 */
export const TelemetryType = {
  /**
   * Log telemetry data.
   */
  LOGS: "LOGS",
  /**
   * Trace telemetry data.
   */
  TRACES: "TRACES",
} as const;
/**
 * @public
 */
export type TelemetryType = (typeof TelemetryType)[keyof typeof TelemetryType];

/**
 * @public
 * @enum
 */
export const PrincipalType = {
  /**
   * An Identity Center group.
   */
  GROUP: "GROUP",
  /**
   * An Identity Center user.
   */
  USER: "USER",
} as const;
/**
 * @public
 */
export type PrincipalType = (typeof PrincipalType)[keyof typeof PrincipalType];
