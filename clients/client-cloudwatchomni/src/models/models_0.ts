// smithy-typescript generated code
import type {
  AccessGrantPermission,
  AccessGrantPrincipalType,
  AccessGrantType,
  AccessProfileType,
  AlertSortField,
  AlertSortOrder,
  AlertState,
  AnomalySignalType,
  AssumeStatus,
  AuthType,
  CaseExecutionStatus,
  CaseStatus,
  CaseStatusReason,
  Comparator,
  DatasetSourceType,
  DeltaMode,
  DomainStatus,
  EdgeType,
  EncryptionStrategy,
  ExperimentRunSource,
  ExperimentRunStatus,
  ExperimentRunStatusReason,
  ExperimentType,
  IdentityProvider,
  IntegrationStatus,
  IntegrationType,
  IntelligenceNotificationTargetType,
  MetricAggregationTemporality,
  MetricMonotonicity,
  NodeCategory,
  NodeType,
  NotificationStatus,
  NotificationTargetType,
  ObservationSeverity,
  ObservationStatus,
  OrganizationCredentialType,
  OrganizationGrantPermission,
  OrganizationGrantPrincipalType,
  ProducerKind,
  QueryLanguage,
  QueryStatus,
  RatingScale,
  RelatedChangeType,
  RowScopeOperator,
  RuleSource,
  RunRole,
  Scope,
  ScoreDirection,
  ScoringErrorCode,
  Severity,
  Signal,
  SignalType,
  SloBudgetUnit,
  SloCalendarUnit,
  SloReportErrorCode,
  SloSortField,
  SloSortOrder,
  SloState,
  SloWeekDay,
  Source,
  SpaceDataAccessRoleManagedPolicy,
  SpaceStatus,
  ThresholdMode,
  TraceAttributeName,
  TraceMetricName,
  TraceStatsStatus,
  TraceStatsStatusReason,
  TruncatedField,
  Verdict,
  VerdictReasonCode,
  ViewType,
} from "./enums";

/**
 * A single attribute condition used to match principals for attribute-based
 * access.
 * @public
 */
export interface AccessGrantPrincipalAttribute {
  /**
   * The Identity Center user attribute to match on. One of userName, active,
   * userStatus, displayName, email, name.givenName, name.familyName,
   * enterprise.department, enterprise.division, enterprise.organization,
   * enterprise.costCenter, or enterprise.employeeNumber. Each key may appear
   * only once per grant.
   * @public
   */
  key: string | undefined;

  /**
   * The attribute value.
   * @public
   */
  value: string | undefined;
}

/**
 * The principal receiving the grant. Specify principalId, principalAttributes,
 * or both.
 * @public
 */
export interface AccessGrantPrincipal {
  /**
   * The type of principal receiving the grant.
   * @public
   */
  principalType: AccessGrantPrincipalType | undefined;

  /**
   * The ID of the principal receiving the grant.
   * @public
   */
  principalId?: string | undefined;

  /**
   * Attribute conditions for attribute-based access. When provided, the grant
   * targets any principal matching all specified conditions. Supported only for
   * IDC_USER principals.
   * @public
   */
  principalAttributes?: AccessGrantPrincipalAttribute[] | undefined;
}

/**
 * A single additive row-level filter on an AccessGrant. A row is visible when
 * its value for the given field matches the filter's values. Row filters are
 * additive: the visible rows are the union of all row filters across a
 * principal's matching grants.
 * @public
 */
export interface RowScope {
  /**
   * The field (column) the allowlist applies to (e.g., "serviceName", "accountId").
   * @public
   */
  field: string | undefined;

  /**
   * Match operator applied to this filter's values.
   * @public
   */
  operator: RowScopeOperator | undefined;

  /**
   * The values the field is matched against.
   * @public
   */
  values: string[] | undefined;
}

/**
 * A single resource scope entry within an AccessGrant. Associates a resource
 * type with optional ARN patterns, tag conditions, and row-level filters.
 * @public
 */
export interface ResourceScope {
  /**
   * Resource type name (e.g., "DataSet", "OmniDashboard").
   * @public
   */
  resourceType: string | undefined;

  /**
   * Specific resource ARNs or ARN patterns. When set, actions are limited to
   * these resources. When absent, defaults to "*".
   * @public
   */
  resourceArns?: string[] | undefined;

  /**
   * Tag-based conditions for dynamic resource scoping. Access applies only to
   * resources carrying all of the specified tag key/value pairs.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Signal types this scope's row filtering applies to.
   * Required when rowScopeGroups is set.
   * @public
   */
  signalTypes?: SignalType[] | undefined;

  /**
   * Row-level filters for this scope, as an OR of AND-groups: a row is visible
   * when it matches every filter in any one group. Requires signalTypes.
   *
   * Row filters are additive across a principal's matching grants. A signal type
   * with no matching group is unrestricted, and when rowScopeGroups is omitted
   * all rows are visible for all signal types.
   * @public
   */
  rowScopeGroups?: RowScope[][] | undefined;
}

/**
 * A group of actions within an access grant, together with the resource scopes
 * and context conditions that apply to exactly those actions.
 * @public
 */
export interface ScopedActions {
  /**
   * The actions this group applies to.
   * @public
   */
  actions: string[] | undefined;

  /**
   * Optional resource scopes constraining these actions to specific resources.
   * @public
   */
  resources?: ResourceScope[] | undefined;

  /**
   * Optional context conditions for fine-grained access control on these actions.
   * @public
   */
  contextConditions?: Record<string, string[]> | undefined;
}

/**
 * Full AccessGrant structure returned by API operations.
 * @public
 */
export interface AccessGrant {
  /**
   * The unique ID of the access grant.
   * @public
   */
  grantId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the access grant.
   * @public
   */
  grantArn: string | undefined;

  /**
   * A name that identifies the access grant.
   * @public
   */
  name?: string | undefined;

  /**
   * The AWS account ID that owns the grant.
   * @public
   */
  accountId: string | undefined;

  /**
   * The ID of the domain the grant belongs to.
   * @public
   */
  domainId: string | undefined;

  /**
   * The principal receiving the grant.
   * @public
   */
  principal: AccessGrantPrincipal | undefined;

  /**
   * The permission granted.
   * @public
   */
  permission: AccessGrantPermission | undefined;

  /**
   * Who manages the grant.
   * @public
   */
  grantType: AccessGrantType | undefined;

  /**
   * The principal that created the grant.
   * @public
   */
  createdBy: string | undefined;

  /**
   * The timestamp when the grant was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the grant was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The space this grant applies to. Domain-scoped grants are returned by
   * ListDomainAccessGrantsForOrganization instead.
   * @public
   */
  spaceId: string | undefined;

  /**
   * Groups of actions allowed by the grant, each with the resource scopes and
   * conditions that limit those actions.
   * @public
   */
  scopedActions?: ScopedActions[] | undefined;
}

/**
 * Summary of an AccessGrant. Call GetAccessGrant for the full grant.
 * @public
 */
export interface AccessGrantSummary {
  /**
   * The unique ID of the access grant.
   * @public
   */
  grantId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the access grant.
   * @public
   */
  grantArn: string | undefined;

  /**
   * A name that identifies the access grant.
   * @public
   */
  name?: string | undefined;

  /**
   * The ID of the domain the grant belongs to.
   * @public
   */
  domainId: string | undefined;

  /**
   * The principal receiving the grant.
   * @public
   */
  principal: AccessGrantPrincipal | undefined;

  /**
   * The permission granted.
   * @public
   */
  permission: AccessGrantPermission | undefined;

  /**
   * Who manages the grant.
   * @public
   */
  grantType: AccessGrantType | undefined;

  /**
   * The space this grant applies to. Domain-scoped grants are returned by
   * ListDomainAccessGrantsForOrganization instead.
   * @public
   */
  spaceId: string | undefined;
}

/**
 * An Access Profile.
 * @public
 */
export interface AccessProfile {
  /**
   * The unique ID of the access profile.
   * @public
   */
  profileId: string | undefined;

  /**
   * The ID of the space the profile belongs to.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ARN of this access profile.
   * @public
   */
  arn: string | undefined;

  /**
   * A name that identifies the access profile.
   * @public
   */
  name: string | undefined;

  /**
   * An optional description of the access profile.
   * @public
   */
  description?: string | undefined;

  /**
   * The timestamp when the access profile was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the access profile was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The calling principal's authorization to assume this access profile.
   * @public
   */
  assumeStatus?: AssumeStatus | undefined;

  /**
   * Who manages the access profile.
   * @public
   */
  profileType?: AccessProfileType | undefined;
}

/**
 * Summary of an access profile. Call GetAccessProfile for the full profile.
 * @public
 */
export interface AccessProfileSummary {
  /**
   * The unique ID of the access profile.
   * @public
   */
  profileId: string | undefined;

  /**
   * The ARN of this access profile.
   * @public
   */
  arn: string | undefined;

  /**
   * A name that identifies the access profile.
   * @public
   */
  name: string | undefined;

  /**
   * An optional description of the access profile.
   * @public
   */
  description?: string | undefined;

  /**
   * Who manages the access profile.
   * @public
   */
  profileType?: AccessProfileType | undefined;
}

/**
 * The AgentCore evaluation role in an organization member account.
 * @public
 */
export interface AgentCoreEvaluationRole {
  /**
   * The ARN of the AgentCore evaluation role in the target account.
   * @public
   */
  arn: string | undefined;
}

/**
 * Settings for the AgentCore evaluation role to create in an organization member
 * account. Setting this structure requests an AgentCore evaluation role; omit it
 * to create none.
 * @public
 */
export interface AgentCoreEvaluationRoleConfiguration {}

/**
 * An AgentCore Runtime target.
 * @public
 */
export interface AgentCoreRuntimeDefinition {
  /**
   * The ARN of the AgentCore Runtime. Each run specifies one of its endpoints.
   * @public
   */
  runtimeArn: string | undefined;
}

/**
 * An endpoint of the experiment's AgentCore Runtime.
 * @public
 */
export interface AgentCoreRuntimeTarget {
  /**
   * The ARN of the runtime endpoint. Must belong to the experiment's runtimeArn.
   * @public
   */
  endpointArn: string | undefined;

  /**
   * The request sent to the agent for each turn, in the AgentCore datasetExecutionConfig format:
   * a JSON object containing exactly one \{\{turn.input\}\} as a complete string value. The
   * AgentCore default is \{"prompt":"\{\{turn.input\}\}"\}. An invalid template fails with a
   * ValidationException.
   * @public
   */
  requestTemplate?: string | undefined;

  /**
   * The runtime version the endpoint pointed to. For hosted runs, output only and resolved when
   * the run starts. Optional for reported runs.
   * @public
   */
  version?: string | undefined;
}

/**
 * The destination for a notification.
 * @public
 */
export interface NotificationTarget {
  /**
   * The type of notification target.
   * @public
   */
  type: NotificationTargetType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the notification target. For \{@code slack\} and
   * \{@code pagerduty\}, an integration ARN as returned by \{@code ListIntegrations\}.
   * @public
   */
  arn: string | undefined;

  /**
   * Additional target-specific metadata.
   * @public
   */
  metadata?: Record<string, string> | undefined;
}

/**
 * Trigger conditions for a notification rule. \{@code stateValues\} entries
 * combine with OR semantics; empty / omitted = any state.
 * @public
 */
export interface NotificationTrigger {
  /**
   * Alert state(s) that trigger this rule. Empty / omitted = any state.
   * @public
   */
  stateValues?: AlertState[] | undefined;
}

/**
 * Single notification rule: which transitions trigger this rule and
 * where the resulting notification should be sent.
 * @public
 */
export interface NotificationRule {
  /**
   * The conditions that trigger this notification rule.
   * @public
   */
  trigger: NotificationTrigger | undefined;

  /**
   * The destination for notifications from this rule.
   * @public
   */
  target: NotificationTarget | undefined;
}

/**
 * A burn-rate condition. With a single window, the burn rate over
 * windowMinutes is compared with the thresholds. With a short window as well,
 * the lower of the two burn rates is compared, so the alert fires only when
 * both windows breach. At least one threshold is required; each is breached
 * at or above its value. CRITICAL takes precedence over WARNING.
 * @public
 */
export interface SloBurnRateCondition {
  /**
   * The burn-rate window in multiples of 5 minutes, from 5 through 10080 (7 days).
   * @public
   */
  windowMinutes: number | undefined;

  /**
   * The short window of a pair, in multiples of 5 minutes from 5 through 10080 and
   * shorter than windowMinutes. Omit for a single window. Recommended pairs
   * are 60/5, 360/30, 1440/60 and 4320/360.
   * @public
   */
  shortWindowMinutes?: number | undefined;

  /**
   * The alert is WARNING when the burn rate reaches or exceeds this multiple
   * of the sustainable rate. Greater than 0.
   * @public
   */
  warningThreshold?: number | undefined;

  /**
   * The alert is CRITICAL when the burn rate reaches or exceeds this multiple
   * of the sustainable rate. Greater than 0, and greater than
   * warningThreshold when both are set.
   * @public
   */
  criticalThreshold?: number | undefined;
}

/**
 * An error-budget condition on the share of the error budget consumed over the
 * SLO's window, from 0 to 1. At least one threshold is required; each is
 * breached at or above its value. A criticalThreshold of 1 fires when the SLO
 * itself misses its target.
 * @public
 */
export interface SloErrorBudgetCondition {
  /**
   * The alert is WARNING when the consumed ratio reaches or exceeds this
   * value. Greater than 0 and at most 1.
   * @public
   */
  warningThreshold?: number | undefined;

  /**
   * The alert is CRITICAL when the consumed ratio reaches or exceeds this
   * value. Greater than 0 and at most 1, and greater than warningThreshold
   * when both are set.
   * @public
   */
  criticalThreshold?: number | undefined;
}

/**
 * The condition of an SLO alert. Exactly one member is set.
 * @public
 */
export type SloAlertCondition =
  | SloAlertCondition.BurnRateMember
  | SloAlertCondition.ErrorBudgetMember
  | SloAlertCondition.$UnknownMember;

/**
 * @public
 */
export namespace SloAlertCondition {
  /**
   * Fire on how fast the error budget is being spent.
   * @public
   */
  export interface BurnRateMember {
    burnRate: SloBurnRateCondition;
    errorBudget?: never;
    $unknown?: never;
  }

  /**
   * Fire on how much of the error budget has been spent.
   * @public
   */
  export interface ErrorBudgetMember {
    burnRate?: never;
    errorBudget: SloErrorBudgetCondition;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    burnRate?: never;
    errorBudget?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    burnRate: (value: SloBurnRateCondition) => T;
    errorBudget: (value: SloErrorBudgetCondition) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Evaluation cadence. \{@code intervalSeconds\} must be one of
 * \{30, 60, 120, 300, 600, 900, 1800, 3600\}; \{@code pendingDurationSeconds\} and
 * \{@code recoveryDurationSeconds\} must be multiples of \{@code intervalSeconds\}.
 * A duration of 0 means fire/clear immediately with no delay.
 *
 * On UpdateAlert a supplied evaluation block is replaced whole, not merged: an
 * omitted \{@code pendingDurationSeconds\} or \{@code recoveryDurationSeconds\} is
 * cleared to unset (no such duration), not preserved and not defaulted to 0.
 * \{@code intervalSeconds\} is required whenever the block is present. All enforced
 * server-side / by the front-door validator.
 * @public
 */
export interface AlertEvaluation {
  /**
   * The interval between evaluations, in seconds.
   * @public
   */
  intervalSeconds: number | undefined;

  /**
   * The duration a breach must persist before the alert fires, in seconds.
   * @public
   */
  pendingDurationSeconds?: number | undefined;

  /**
   * The duration a recovery must persist before the alert clears, in seconds.
   * @public
   */
  recoveryDurationSeconds?: number | undefined;
}

/**
 * Configures how the alert reacts when an evaluation produces no
 * data. \{@code treatAs\} carries the resulting state; defaults to
 * \{@code NODATA\} when omitted.
 * @public
 */
export interface NoData {
  /**
   * The state to report when an evaluation produces no data.
   * @public
   */
  treatAs: AlertState | undefined;
}

/**
 * An alert built on a service level objective (SLO). The service evaluates the
 * SLO's published burn rates and error budget on the alert's behalf and GetAlert
 * returns the rule as written. CreateAlert requires sloId, condition and
 * evaluation. UpdateAlert applies each supplied member independently and
 * preserves omitted members.
 * @public
 */
export interface SloRule {
  /**
   * The SLO the alert is built on. It must be in the same space as the alert,
   * and the caller must be allowed to read it. Required on create; omit on
   * update to keep the current SLO.
   * @public
   */
  sloId?: string | undefined;

  /**
   * What makes the alert fire. Exactly one member is set. Required on create;
   * omit on update to keep the current condition. When supplied on update,
   * the condition block is replaced whole.
   * @public
   */
  condition?: SloAlertCondition | undefined;

  /**
   * The evaluation cadence and durations. Required on create; omit on update
   * to keep the current evaluation settings. When supplied on update, the
   * evaluation block is replaced whole.
   * @public
   */
  evaluation?: AlertEvaluation | undefined;

  /**
   * How the alert behaves when no fresh SLO measurement is available. Omit on
   * create to use NODATA. Omit on update to keep the current behavior. When
   * supplied on update, the noData block is replaced whole.
   * @public
   */
  noData?: NoData | undefined;
}

/**
 * The condition that determines when the alert fires.
 *
 * On UpdateAlert a supplied condition is replaced whole, not merged: an omitted
 * \{@code warningThreshold\} or \{@code criticalThreshold\} removes that tier, and an
 * omitted \{@code thresholdField\} clears it. A condition must keep at least one
 * tier. \{@code thresholdMode\} and \{@code comparator\} are optional at the Smithy
 * level (so a single-tier condition is expressible) but are required whenever a
 * threshold is present; enforced by the service-side validator.
 * @public
 */
export interface AlertCondition {
  /**
   * How the threshold is applied to query results.
   * @public
   */
  thresholdMode?: ThresholdMode | undefined;

  /**
   * The field the threshold is evaluated against.
   * @public
   */
  thresholdField?: string | undefined;

  /**
   * The comparison operator applied to the threshold.
   * @public
   */
  comparator?: Comparator | undefined;

  /**
   * The value at which the alert enters the WARNING state.
   * @public
   */
  warningThreshold?: number | undefined;

  /**
   * The value at which the alert enters the CRITICAL state.
   * @public
   */
  criticalThreshold?: number | undefined;
}

/**
 * Query expression and the language it's written in.
 * @public
 */
export interface AlertRuleQuery {
  /**
   * The query language of the expression.
   * @public
   */
  language: QueryLanguage | undefined;

  /**
   * The query expression to evaluate.
   * @public
   */
  expression: string | undefined;
}

/**
 * Telemetry-based rule: what to query, how to evaluate the result, what
 * condition makes it fire, and what to do on missing data.
 * @public
 */
export interface TelemetryRule {
  /**
   * The query expression to evaluate.
   * @public
   */
  query?: AlertRuleQuery | undefined;

  /**
   * The condition that determines when the alert fires.
   * @public
   */
  condition?: AlertCondition | undefined;

  /**
   * The evaluation cadence and durations.
   * @public
   */
  evaluation?: AlertEvaluation | undefined;

  /**
   * How the alert behaves when a query produces no data.
   * @public
   */
  noData?: NoData | undefined;
}

/**
 * Top-level rule definition. Exactly one member is set.
 *
 * Rule members are optional at the Smithy level to support PATCH semantics on
 * UpdateAlert. Both rule kinds apply only the sub-blocks supplied; a present
 * block replaces that block whole. CreateAlert requires a complete rule through
 * service-side validation.
 * @public
 */
export type Rule =
  | Rule.SloRuleMember
  | Rule.TelemetryRuleMember
  | Rule.$UnknownMember;

/**
 * @public
 */
export namespace Rule {
  /**
   * The telemetry-based rule definition.
   * @public
   */
  export interface TelemetryRuleMember {
    telemetryRule: TelemetryRule;
    sloRule?: never;
    $unknown?: never;
  }

  /**
   * An alert on the burn rate or the error budget of a service level objective
   * (SLO) in the same space. On UpdateAlert, omitted members stay unchanged and
   * a supplied block replaces that block whole. An alert cannot switch between
   * telemetryRule and sloRule.
   * @public
   */
  export interface SloRuleMember {
    telemetryRule?: never;
    sloRule: SloRule;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    telemetryRule?: never;
    sloRule?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    telemetryRule: (value: TelemetryRule) => T;
    sloRule: (value: SloRule) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Counts of contributors currently breaching each severity threshold.
 * @public
 */
export interface ContributorSummary {
  /**
   * Number of contributors currently breaching the warning threshold.
   * @public
   */
  warningCount?: number | undefined;

  /**
   * Number of contributors currently breaching the critical threshold.
   * @public
   */
  criticalCount?: number | undefined;
}

/**
 * Structured detail about the current evaluation.
 * @public
 */
export interface AlertStateData {
  /**
   * For COUNT_OF_RESULTS alerts, the row count that breached; null for
   * FIELD_VALUE (multi-contributor) alerts.
   * @public
   */
  thresholdBreached?: number | undefined;
}

/**
 * Live evaluation state for an alert. Read-only, system-managed.
 * @public
 */
export interface AlertStateInfo {
  /**
   * Current flat state.
   * @public
   */
  value: AlertState | undefined;

  /**
   * When the alert transitioned to its current state.
   * @public
   */
  transitionedAt?: Date | undefined;

  /**
   * Counts of contributors currently breaching each severity threshold.
   * Present only when contributor-level tracking is active; absent until
   * the first contributor breaches a \{@code WARNING\} or \{@code CRITICAL\}
   * threshold.
   * @public
   */
  contributorSummary?: ContributorSummary | undefined;

  /**
   * Structured detail about why the alert is in its current state.
   * @public
   */
  data?: AlertStateData | undefined;
}

/**
 * Full alert entity, returned by both CreateAlert and GetAlert. A create and a read of the
 * same alert describe it identically except for \{@code state\}, which only the read paths
 * populate. UpdateAlert returns an empty response.
 * @public
 */
export interface Alert {
  /**
   * The name of the alert.
   * @public
   */
  name: string | undefined;

  /**
   * The stable alert identifier (see \{@link AlertId\}), minted on create and
   * immutable across updates. Use it (not \{@code name\}) to address the alert
   * on GetAlert/UpdateAlert/DeleteAlert; it is also the ARN's resource id.
   * @public
   */
  alertId?: string | undefined;

  /**
   * An optional description of the alert.
   * @public
   */
  description?: string | undefined;

  /**
   * The AWS account ID that owns the alert.
   * @public
   */
  accountId: string | undefined;

  /**
   * The ID of the space the alert belongs to.
   * @public
   */
  spaceId?: string | undefined;

  /**
   * The ID of the access profile associated with the alert.
   * @public
   */
  profileId?: string | undefined;

  /**
   * The rule that defines how the alert is evaluated.
   * @public
   */
  rule: Rule | undefined;

  /**
   * Whether notifications are enabled.
   * @public
   */
  notificationStatus?: NotificationStatus | undefined;

  /**
   * Live evaluation state (read-only, system-managed). Populated by GetAlert. ListAlerts
   * reports state on `AlertSummary` instead, where it stays required.
   *
   * Absent on CreateAlert: a newly created alert has never been evaluated, so any state
   * reported there would be a default rather than an observation. Call GetAlert for live
   * state. Not @required for that reason — GetAlert always populates it.
   *
   * `contributorSummary` is nested inside this member, so it too is absent on CreateAlert.
   * @public
   */
  state?: AlertStateInfo | undefined;

  /**
   * The notification rules for the alert.
   * @public
   */
  notificationRules?: NotificationRule[] | undefined;

  /**
   * The timestamp when the alert was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the alert was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the alert.
   * @public
   */
  alertArn: string | undefined;
}

/**
 * Filter criteria for ListAlerts. All members are optional; each omitted
 * member is unconstrained. At most one of \{@code names\}, \{@code namePrefix\},
 * \{@code ids\} may be provided (mutually exclusive; the service rejects more
 * than one). The remaining members combine with AND.
 * @public
 */
export interface AlertFilterCriteria {
  /**
   * Filter to alerts whose name exactly matches any entry (OR semantics).
   * Mutually exclusive with \{@code namePrefix\} and \{@code ids\}.
   * @public
   */
  names?: string[] | undefined;

  /**
   * Filter to alerts whose name starts with this prefix. Mutually exclusive
   * with \{@code names\} and \{@code ids\}.
   * @public
   */
  namePrefix?: string | undefined;

  /**
   * Filter to alerts whose \{@link AlertId\} exactly matches any entry (OR
   * semantics). Mutually exclusive with \{@code names\} and \{@code namePrefix\}.
   * @public
   */
  ids?: string[] | undefined;

  /**
   * Filter to alerts currently in any of these states (OR semantics).
   * @public
   */
  stateValue?: AlertState[] | undefined;

  /**
   * Filter to alerts by whether notifications are enabled.
   * @public
   */
  notificationsEnabled?: boolean | undefined;

  /**
   * Filter to alerts whose \{@code rule.sloRule.sloId\} matches any entry (OR
   * semantics). Alerts with a telemetryRule never match, and an unknown id
   * matches nothing. Combines with the other filters using AND; it is not
   * part of the \{@code names\}, \{@code namePrefix\}, \{@code ids\} exclusion.
   * @public
   */
  sloIds?: string[] | undefined;
}

/**
 * Summary representation of an alert used in list responses.
 * @public
 */
export interface AlertSummary {
  /**
   * The name of the alert.
   * @public
   */
  name: string | undefined;

  /**
   * The stable alert identifier (see \{@link Alert#alertId\}). Use it to address
   * the alert; it is also the ARN's resource id.
   * @public
   */
  alertId?: string | undefined;

  /**
   * The ID of the space the alert belongs to.
   * @public
   */
  spaceId?: string | undefined;

  /**
   * The SLO the alert is built on. Present only for alerts with an sloRule;
   * absent for telemetry alerts.
   * @public
   */
  sloId?: string | undefined;

  /**
   * The ID of the access profile associated with the alert.
   * @public
   */
  profileId?: string | undefined;

  /**
   * Whether notifications are enabled.
   * @public
   */
  notificationStatus?: NotificationStatus | undefined;

  /**
   * Live evaluation state (read-only, system-managed).
   * @public
   */
  state: AlertStateInfo | undefined;

  /**
   * The timestamp when the alert was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the alert was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the alert.
   * @public
   */
  alertArn: string | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * What was measured in an evidence window, and how it compared to the expectation learned
 * for it.
 * @public
 */
export interface EvidenceMeasurement {
  /**
   * What was measured. Absent on a metric anomaly, where the anomaly itself already names
   * the metric.
   * @public
   */
  quantity?: string | undefined;

  /**
   * How the quantity was aggregated, as a CloudWatch statistic name — "Sum", "Average",
   * "Maximum", "Minimum", "SampleCount" or a percentile. Absent when nothing aggregated
   * the figure in CloudWatch's sense, as on a derived error rate or request rate.
   * @public
   */
  statistic?: string | undefined;

  /**
   * Unit of currentValue, expectedValue, expectedLower and expectedUpper. On a metric
   * anomaly this is the unit CloudWatch published the metric as, so it is absent when the
   * metric was published without one, and on a counted statistic, which has no unit.
   * @public
   */
  unit?: string | undefined;

  /**
   * Transform applied before comparison. Absent when the raw value was compared.
   * @public
   */
  transform?: string | undefined;

  /**
   * The value observed in this window.
   * @public
   */
  currentValue?: number | undefined;

  /**
   * The point prediction. Absent when the detector produces a band instead.
   * @public
   */
  expectedValue?: number | undefined;

  /**
   * Lower bound of the expected range. Absent when the detector produces a point
   * prediction instead, or bounds only the other side.
   * @public
   */
  expectedLower?: number | undefined;

  /**
   * Upper bound of the expected range. Absent when the detector produces a point
   * prediction instead, or bounds only the other side.
   * @public
   */
  expectedUpper?: number | undefined;

  /**
   * The value the comparison had to cross for this detector to fire, in the same unit as
   * currentValue. Distinct from expectedLower and expectedUpper, which describe the learned
   * normal range: a detector can fire on a boundary it chose rather than on the edge of
   * that range. Absent whenever the band itself was the boundary, which is every anomaly
   * but a trace one today.
   * @public
   */
  threshold?: number | undefined;

  /**
   * How many units the figures were computed over — calls for an error rate, turns for a
   * per-turn quantity, events for a log count, buckets for a volume drop. A rate alone
   * cannot distinguish 5 failures in 20 calls from 5 in 20,000.
   * @public
   */
  sampleCount?: number | undefined;

  /**
   * Minutes the figures cover: the aggregation bucket width on most detectors, and the
   * elapsed span of the episode so far on detectors that report running totals.
   * @public
   */
  periodMinutes?: number | undefined;

  /**
   * True when the expectation came from a newly learned, still-thin baseline, so the
   * comparison is less reliable than usual.
   * @public
   */
  baselineIsNew?: boolean | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * Fields specific to a log anomaly's evidence window.
 * @public
 */
export interface LogEvidenceDetails {
  /**
   * The class of HTTP status code a status-code anomaly counted: "1xx" through "5xx".
   * Open-ended — treat an unrecognized value as opaque rather than failing.
   * @public
   */
  statusClass?: string | undefined;

  /**
   * The name of the log field the status codes were read from.
   * @public
   */
  statusCodeField?: string | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * A metric whose event volume fell away. The observed and expected volume are in
 * `measurement`; these are the fields specific to how the drop was judged.
 * @public
 */
export interface MetricCountDrop {
  /**
   * Buckets in the examined window that reported exactly zero, out of
   * `measurement.sampleCount`.
   * @public
   */
  zeroCount?: number | undefined;

  /**
   * Probability of seeing this many zero buckets under the learned zero rate.
   * @public
   */
  tailProbability?: number | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * A metric that stopped reporting.
 * @public
 */
export interface MetricSignalLoss {
  /**
   * When the metric last reported a value.
   * @public
   */
  lastReportedAt?: Date | undefined;

  /**
   * Minutes with no data as of this occurrence.
   * @public
   */
  missingMinutes?: number | undefined;

  /**
   * The last value reported before the gap.
   * @public
   */
  lastValue?: number | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * A metric that started reporting after a period of absence.
 * @public
 */
export interface MetricSignalOnset {
  /**
   * The first value reported after the gap.
   * @public
   */
  firstValue?: number | undefined;

  /**
   * Minutes the metric was absent before it returned.
   * @public
   */
  absentMinutes?: number | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * Fields specific to a metric anomaly's evidence window. At most one member is present,
 * matching the family of detector that raised the occurrence; a plain deviation carries
 * none of them and relies on `measurement` alone.
 * @public
 */
export interface MetricEvidenceDetails {
  /**
   * Present when the metric stopped reporting.
   * @public
   */
  signalLoss?: MetricSignalLoss | undefined;

  /**
   * Present when the metric resumed reporting after an absence.
   * @public
   */
  signalOnset?: MetricSignalOnset | undefined;

  /**
   * Present when the metric's event volume fell away.
   * @public
   */
  countDrop?: MetricCountDrop | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * Fields specific to a trace anomaly's evidence window.
 * @public
 */
export interface TraceEvidenceDetails {
  /**
   * Failed calls in this window — the exact numerator behind an error-rate measurement.
   * Kept rather than derived because reconstructing it from a rounded rate loses
   * precision at high call volumes.
   * @public
   */
  errorCount?: number | undefined;

  /**
   * Tools that also crossed their own threshold in this window. See topContributors for
   * what accounted for the excess.
   * @public
   */
  alarmedTools?: string[] | undefined;

  /**
   * Tools that also alarmed beyond those listed in alarmedTools.
   * @public
   */
  alarmedToolsOmitted?: number | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * Fields specific to the signal type an evidence window was recorded for.
 * @public
 */
export type EvidenceDetails =
  | EvidenceDetails.LogMember
  | EvidenceDetails.MetricMember
  | EvidenceDetails.TraceMember
  | EvidenceDetails.$UnknownMember;

/**
 * @public
 */
export namespace EvidenceDetails {
  /**
   * This data type is part of Observations, which is in preview release for Amazon
   * CloudWatch Omni and is subject to change.
   *
   * Fields specific to a log anomaly's evidence window.
   * @public
   */
  export interface LogMember {
    log: LogEvidenceDetails;
    metric?: never;
    trace?: never;
    $unknown?: never;
  }

  /**
   * This data type is part of Observations, which is in preview release for Amazon
   * CloudWatch Omni and is subject to change.
   *
   * Fields specific to a metric anomaly's evidence window. At most one member is present,
   * matching the family of detector that raised the occurrence; a plain deviation carries
   * none of them and relies on `measurement` alone.
   * @public
   */
  export interface MetricMember {
    log?: never;
    metric: MetricEvidenceDetails;
    trace?: never;
    $unknown?: never;
  }

  /**
   * This data type is part of Observations, which is in preview release for Amazon
   * CloudWatch Omni and is subject to change.
   *
   * Fields specific to a trace anomaly's evidence window.
   * @public
   */
  export interface TraceMember {
    log?: never;
    metric?: never;
    trace: TraceEvidenceDetails;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    log?: never;
    metric?: never;
    trace?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    log: (value: LogEvidenceDetails) => T;
    metric: (value: MetricEvidenceDetails) => T;
    trace: (value: TraceEvidenceDetails) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * One sample from a telemetry stream attached to an anomaly.
 *
 * For a log anomaly this is a real log line of the matched pattern. The structure is
 * reused for other anomaly sample types; when a sample type records its own time it
 * populates `recordedAt`, and when it does not (log lines today) the member is absent.
 * @public
 */
export interface TelemetrySample {
  /**
   * Time the sample was recorded. Absent for log samples — the service does not store
   * a per-line time, so the member is omitted. Present when a sample type records one.
   * @public
   */
  recordedAt?: Date | undefined;

  /**
   * The sample text, as it was recorded.
   * @public
   */
  message: string | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * One contributor to the anomalous excess in an evidence window, and the share of that
 * excess it accounts for.
 * @public
 */
export interface TopContributor {
  /**
   * The dimension this contributor is a value of.
   * @public
   */
  dimension?: string | undefined;

  /**
   * The contributor's name.
   * @public
   */
  name?: string | undefined;

  /**
   * Share attributed to this contributor, from 0.0 to 1.0. The basis differs by dimension:
   * a tool share is a share of the anomalous excess, while an error-class or status-code
   * share is a share of the total. The total is not on the response, so the bases cannot be
   * reconciled — compare shares within a dimension, and do not sum across dimensions.
   * @public
   */
  share?: number | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * A single per-occurrence evidence sample retained for an anomaly episode. Sensitive
 * customer content.
 * @public
 */
export interface Evidence {
  /**
   * Start of the window these figures cover.
   * @public
   */
  startedAt?: Date | undefined;

  /**
   * End of the window these figures cover.
   * @public
   */
  endedAt?: Date | undefined;

  /**
   * What was measured in this window and how it compared to expectation.
   * @public
   */
  measurement?: EvidenceMeasurement | undefined;

  /**
   * The rule that raised this occurrence. May differ between occurrences in the same
   * episode.
   * @public
   */
  detector?: string | undefined;

  /**
   * What the figures were computed from.
   * @public
   */
  source?: string | undefined;

  /**
   * The trace sampling rate: the share of the service's calls that its raw spans kept,
   * measured over the last hour against a view that counts every call. When `source` is
   * "raw", this is the lowest share measured against any of the service's views. When
   * `source` names a view, it is the share measured against that view. Absent when the view
   * it is measured against (for raw evidence, every view of the service) counted too few
   * calls in the last hour. Present only on trace evidence.
   * @public
   */
  sampledFraction?: number | undefined;

  /**
   * What accounted for the anomalous excess, by dimension.
   * @public
   */
  topContributors?: TopContributor[] | undefined;

  /**
   * Contributors with excess beyond those listed in topContributors.
   * @public
   */
  omittedContributors?: number | undefined;

  /**
   * Telemetry recorded in this window. May be absent on older occurrences even when the
   * signal type produces samples, because the total retained per anomaly is bounded and
   * the most recent occurrences are kept.
   * @public
   */
  telemetrySamples?: TelemetrySample[] | undefined;

  /**
   * Fields specific to the signal type.
   * @public
   */
  signalDetails?: EvidenceDetails | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * An anomaly detected for a monitored service.
 * @public
 */
export interface Anomaly {
  /**
   * The unique identifier of the anomaly episode.
   * @public
   */
  anomalyId: string | undefined;

  /**
   * The monitored service the anomaly was detected on.
   * @public
   */
  service: string | undefined;

  /**
   * The kind of telemetry signal the anomaly was detected in.
   * @public
   */
  signalType: AnomalySignalType | undefined;

  /**
   * The analyzer-specific classification of what kind of anomaly this is.
   * @public
   */
  anomalyType?: string | undefined;

  /**
   * The severity of the anomaly as most recently evaluated.
   * @public
   */
  severity?: Severity | undefined;

  /**
   * A human-readable description of the detected behavior. Sensitive customer content.
   * @public
   */
  description?: string | undefined;

  /**
   * Timestamp of the most recent occurrence in this episode, serialized as epoch seconds.
   * @public
   */
  lastSeenAt?: Date | undefined;

  /**
   * Timestamp of the first occurrence in this episode, serialized as epoch seconds.
   * @public
   */
  firstSeenAt?: Date | undefined;

  /**
   * Arbitrary key-value details. Nested values are flattened to strings. Sensitive customer content.
   * @public
   */
  details?: Record<string, string> | undefined;

  /**
   * Short human-readable label assigned by the analyzer. Sensitive customer content.
   * @public
   */
  title?: string | undefined;

  /**
   * Total occurrences merged into this anomaly episode.
   * @public
   */
  occurrenceCount?: number | undefined;

  /**
   * Account that produced the signal (may differ from owner for centralized monitoring).
   * @public
   */
  sourceAccountId?: string | undefined;

  /**
   * Region where the source signal was produced.
   * @public
   */
  sourceRegion?: string | undefined;

  /**
   * Topology graph node ID resolved at write time. Absent when the topology
   * resolver could not match the service to a graph node.
   * @public
   */
  nodeId?: string | undefined;

  /**
   * Whether the node is a service, a resource, or a remote service.
   * @public
   */
  nodeType?: NodeType | undefined;

  /**
   * Cloud provider from the topology node identity (e.g. "aws", "azure").
   * @public
   */
  cloudProvider?: string | undefined;

  /**
   * Up to 100 timestamped per-occurrence samples.
   * @public
   */
  evidenceSamples?: Evidence[] | undefined;
}

/**
 * An API key used to authenticate an integration with its external system.
 * @public
 */
export interface ApiKeyCredential {
  /**
   * The API key value used to authenticate with the external system.
   * @public
   */
  apiKeyValue: string | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * One automatic-investigation entry: the integration that investigates observations,
 * and the lowest severity it investigates. An entry covers the entire account.
 * @public
 */
export interface AutoInvestigationEntry {
  /**
   * The ARN of an active AWS DevOps Agent integration in the account and Region of the
   * configuration. At most 1011 characters, the AWS-wide ARN limit.
   * @public
   */
  integrationArn: string | undefined;

  /**
   * The lowest observation severity that starts an investigation. An investigation
   * starts only for an observation whose severity, ranked LOW below MEDIUM below HIGH,
   * is at or above this value. In a PutIntelligenceConfiguration request, an entry for the
   * stored entry's integration sent without this member keeps the stored value. A new
   * entry, or an entry for another integration, sent without it gets HIGH, so only HIGH
   * observations start an investigation. GetIntelligenceConfiguration and the
   * PutIntelligenceConfiguration output always show the value in effect, HIGH for an entry
   * stored without one.
   * @public
   */
  minimumSeverity?: ObservationSeverity | undefined;
}

/**
 * A set of temporary AWS credentials.
 * @public
 */
export interface AwsCredentials {
  /**
   * The AWS access key ID.
   * @public
   */
  accessKeyId: string | undefined;

  /**
   * The AWS secret access key.
   * @public
   */
  secretAccessKey: string | undefined;

  /**
   * The AWS session token.
   * @public
   */
  sessionToken: string | undefined;

  /**
   * The timestamp when the credentials expire.
   * @public
   */
  expiration: Date | undefined;
}

/**
 * Progress of the AgentCore batch evaluation for a hosted run.
 * @public
 */
export interface BatchEvaluationProgress {
  /**
   * The ARN of the AgentCore batch evaluation that runs the hosted run. Absent until AgentCore accepts
   * the start of the hosted run.
   * @public
   */
  batchEvaluationArn?: string | undefined;

  /**
   * The total number of sessions in the batch evaluation.
   * @public
   */
  totalSessions?: number | undefined;

  /**
   * The number of sessions that have completed.
   * @public
   */
  sessionsCompleted?: number | undefined;

  /**
   * The number of sessions in progress.
   * @public
   */
  sessionsInProgress?: number | undefined;

  /**
   * The number of sessions that failed.
   * @public
   */
  sessionsFailed?: number | undefined;

  /**
   * The number of sessions the batch evaluation ignored.
   * @public
   */
  sessionsIgnored?: number | undefined;
}

/**
 * The burn-rate window a BatchGetOmniSloReport request asks for.
 * @public
 */
export interface SloReportBurnRateInput {
  /**
   * The window in minutes: 10 to 10080 (7 days), a multiple of 5. Defaults
   * to 60.
   * @public
   */
  windowMinutes?: number | undefined;
}

/**
 * @public
 */
export interface BatchGetOmniSloReportInput {
  /**
   * The unique ID of the space that owns the SLOs.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The SLOs to report on: 1 to 50 identifiers, each at most once.
   * @public
   */
  sloIds: string[] | undefined;

  /**
   * The burn-rate window. Omitted means a 60-minute window.
   * @public
   */
  burnRate?: SloReportBurnRateInput | undefined;
}

/**
 * An SLO a BatchGetOmniSloReport request could not report on.
 * @public
 */
export interface SloReportError {
  /**
   * The identifier of the SLO, as requested.
   * @public
   */
  sloId: string | undefined;

  /**
   * Why the SLO could not be reported on.
   * @public
   */
  errorCode: SloReportErrorCode | undefined;

  /**
   * A description of the error.
   * @public
   */
  message: string | undefined;
}

/**
 * The rate at which an SLO is spending its error budget over a recent window.
 * @public
 */
export interface SloReportBurnRate {
  /**
   * The window actually used, in minutes: the requested window, shortened to
   * the time the SLO's current SLI took effect when it reaches back before it.
   * @public
   */
  windowMinutes: number | undefined;

  /**
   * The rate of budget spend over the window. 1 means on pace to use exactly
   * the budget over the SLO's window. Absent when there was no traffic in it.
   * @public
   */
  value?: number | undefined;

  /**
   * When the error budget runs out if this burn rate continues. A projection,
   * not a guarantee. Absent when the budget is used up or the rate does not
   * exhaust it before the window ends.
   * @public
   */
  estimatedExhaustionTime?: Date | undefined;
}

/**
 * The current state of an SLO, without the measurement at its last change.
 * @public
 */
export interface SloReportState {
  /**
   * The current state of the SLO.
   * @public
   */
  value: SloState | undefined;

  /**
   * Why the SLO cannot be measured. Set only when the state is NODATA.
   * @public
   */
  noDataReason?: string | undefined;

  /**
   * When the state last changed. Absent when the SLO has not been evaluated
   * yet.
   * @public
   */
  transitionedAt?: Date | undefined;
}

/**
 * The current measurements of one SLO. The figures are absent when the SLO is
 * in the NODATA state, when nothing was counted in its window, or when its
 * figures are not fresh; the state and measuredAt are always present.
 * @public
 */
export interface SloReport {
  /**
   * The identifier of the SLO, as requested.
   * @public
   */
  sloId: string | undefined;

  /**
   * The current state of the SLO.
   * @public
   */
  state: SloReportState | undefined;

  /**
   * The time the report was computed. The same for every report in a
   * response. The figures reflect readings published shortly before this time;
   * a reading too old to use leaves the figures absent rather than reporting a
   * stale value.
   * @public
   */
  measuredAt: Date | undefined;

  /**
   * The percentage of good events or good periods over the SLO's own window,
   * from 0 to 100.
   * @public
   */
  attainment?: number | undefined;

  /**
   * The share of the error budget consumed over the window: 0 means untouched,
   * 1 means used up, and above 1 means overspent.
   * @public
   */
  errorBudgetConsumedRatio?: number | undefined;

  /**
   * The burn rate over the requested window.
   * @public
   */
  burnRate?: SloReportBurnRate | undefined;
}

/**
 * @public
 */
export interface BatchGetOmniSloReportOutput {
  /**
   * One report for each requested SLO that exists in the space.
   * @public
   */
  reports: SloReport[] | undefined;

  /**
   * One entry for each requested SLO that could not be reported on.
   * @public
   */
  errors: SloReportError[] | undefined;
}

/**
 * The pass threshold for an evaluator. Specify exactly one of minScore, for a numeric evaluator whose
 * scoreDirection is HIGHER_IS_BETTER, maxScore, for a numeric evaluator whose scoreDirection is
 * LOWER_IS_BETTER, or passLabels, for a categorical evaluator.
 * @public
 */
export type RuleThreshold =
  | RuleThreshold.MaxScoreMember
  | RuleThreshold.MinScoreMember
  | RuleThreshold.PassLabelsMember
  | RuleThreshold.$UnknownMember;

/**
 * @public
 */
export namespace RuleThreshold {
  /**
   * The minimum passing score, for a numeric evaluator. A finite number from -1e9 to 1e9.
   * @public
   */
  export interface MinScoreMember {
    minScore: number;
    maxScore?: never;
    passLabels?: never;
    $unknown?: never;
  }

  /**
   * The maximum passing score, for a numeric evaluator whose scoreDirection is LOWER_IS_BETTER. A
   * finite number from -1e9 to 1e9.
   * @public
   */
  export interface MaxScoreMember {
    minScore?: never;
    maxScore: number;
    passLabels?: never;
    $unknown?: never;
  }

  /**
   * The labels that pass, for a categorical evaluator. From 1 to 16 labels, each up to 256 characters.
   * @public
   */
  export interface PassLabelsMember {
    minScore?: never;
    maxScore?: never;
    passLabels: string[];
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    minScore?: never;
    maxScore?: never;
    passLabels?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    minScore: (value: number) => T;
    maxScore: (value: number) => T;
    passLabels: (value: string[]) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A condition that a case meets when its score for the evaluator is at least minScore, at most maxScore,
 * or its label is one of passLabels.
 * @public
 */
export interface EvaluatorCriterion {
  /**
   * The ID of the evaluator to check. Must be one of the run's evaluators.
   * @public
   */
  evaluatorId: string | undefined;

  /**
   * The minimum score, the maximum score or the passing labels for the evaluator.
   * @public
   */
  threshold: RuleThreshold | undefined;
}

/**
 * A condition a case must meet to pass.
 * @public
 */
export type CaseCriterion =
  | CaseCriterion.EvaluatorMember
  | CaseCriterion.$UnknownMember;

/**
 * @public
 */
export namespace CaseCriterion {
  /**
   * A condition on the case's result for one of the run's evaluators.
   * @public
   */
  export interface EvaluatorMember {
    evaluator: EvaluatorCriterion;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    evaluator?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    evaluator: (value: EvaluatorCriterion) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Why an evaluator produced no result for a case.
 * @public
 */
export interface ScoringError {
  /**
   * The reason the evaluator produced no result.
   * @public
   */
  code: ScoringErrorCode | undefined;
}

/**
 * One evaluator's result for a case: a score or label, or an error.
 * @public
 */
export interface CaseEvaluatorResult {
  /**
   * The ID of the evaluator that produced this result. Must be one of the run's evaluators.
   * @public
   */
  evaluatorId: string | undefined;

  /**
   * The numeric score, a finite number from -1e9 to 1e9. The service keeps up to 12 decimal
   * places.
   * @public
   */
  score?: number | undefined;

  /**
   * The categorical label the evaluator assigned to the case.
   * @public
   */
  label?: string | undefined;

  /**
   * The evaluator's explanation of the result. Truncated above 4 KB, in which case
   * explanationTruncated is true.
   * @public
   */
  explanation?: string | undefined;

  /**
   * Whether explanation was truncated.
   * @public
   */
  explanationTruncated?: boolean | undefined;

  /**
   * The error, when the evaluator produced no result for the case. Cannot be set together with
   * score or label.
   * @public
   */
  error?: ScoringError | undefined;
}

/**
 * One turn of a case: an input sent to the target and the target's response. Turns are ordered by
 * their position in the list.
 * @public
 */
export interface CaseTurn {
  /**
   * The trace ID of the turn. Required on every turn of a COMPLETED case. A case that didn't
   * complete may end in turns without a trace ID, such as turns that weren't run; every turn
   * before them must have one.
   * @public
   */
  traceId?: string | undefined;

  /**
   * The input sent to the target for the turn. Truncated above 16 KB (UTF-8) in the case record,
   * and then listed in truncated.
   * @public
   */
  input?: string | undefined;

  /**
   * The target's response to the turn. Truncated above 16 KB (UTF-8) in the case record.
   * @public
   */
  output?: string | undefined;

  /**
   * The fields that were truncated. List the fields shortened before sending; the service adds
   * the fields it truncates.
   * @public
   */
  truncated?: TruncatedField[] | undefined;
}

/**
 * The result of writing one case with PutExperimentRunResults.
 * @public
 */
export interface CaseWriteResult {
  /**
   * The ID of the case that was written.
   * @public
   */
  caseId: string | undefined;

  /**
   * The status of the case, derived from its scores and the run's rule, if the run has one.
   * @public
   */
  status: CaseStatus | undefined;

  /**
   * The reason for the status. Present only for statuses that have a reason.
   * @public
   */
  statusReason?: CaseStatusReason | undefined;
}

/**
 * @public
 */
export interface CreateAccessGrantInput {
  /**
   * The ID of the domain that contains the space.
   * @public
   */
  domainId: string | undefined;

  /**
   * The ID of the space to scope the grant to.
   * @public
   */
  spaceId: string | undefined;

  /**
   * A name that identifies the access grant.
   * @public
   */
  name: string | undefined;

  /**
   * The principal receiving the grant.
   * @public
   */
  principal: AccessGrantPrincipal | undefined;

  /**
   * The permission to grant. Exactly one permission is granted per request.
   * @public
   */
  permission: AccessGrantPermission | undefined;

  /**
   * Groups of actions to allow, each with the resource scopes and conditions
   * that limit those actions.
   * @public
   */
  scopedActions?: ScopedActions[] | undefined;

  /**
   * The tags to associate with the access grant.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Repeated requests with the same
   * token return the original result instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateAccessGrantOutput {
  /**
   * The details of the created access grant.
   * @public
   */
  accessGrant: AccessGrant | undefined;
}

/**
 * @public
 */
export interface CreateAccessProfileInput {
  /**
   * The unique ID of the space to create the profile in.
   * @public
   */
  spaceId: string | undefined;

  /**
   * A name that identifies the access profile.
   * @public
   */
  name: string | undefined;

  /**
   * An optional description of the access profile.
   * @public
   */
  description?: string | undefined;

  /**
   * The tags to associate with the access profile.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Repeated requests with the same
   * token return the original result instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateAccessProfileOutput {
  /**
   * The access profile.
   * @public
   */
  accessProfile: AccessProfile | undefined;
}

/**
 * @public
 */
export interface CreateAlertInput {
  /**
   * The unique ID of the space to create the alert in.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The ID of the access profile the alert uses to evaluate its query and
   * execute notifications. The caller supplies it: there is no managed
   * alert profile, and the service does not pick one on the caller's behalf.
   * @public
   */
  profileId: string | undefined;

  /**
   * Alert name, for display. Max 256 (the AlarmName budget). Not the alert's
   * identity: the backend mints a separate uuid as the \{@link AlertId\}, so the
   * name need not be unique within a space and addressing an alert never
   * depends on it. UpdateAlert accepts a new name to rename the alert.
   * @public
   */
  name: string | undefined;

  /**
   * An optional description of the alert.
   * @public
   */
  description?: string | undefined;

  /**
   * The rule that defines how the alert is evaluated.
   * @public
   */
  rule: Rule | undefined;

  /**
   * Whether actions (notifications) are enabled for this alert.
   * Defaults to true when omitted.
   * @public
   */
  notificationsEnabled?: boolean | undefined;

  /**
   * The tags to associate with the alert.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The notification rules that determine when and where notifications are sent.
   * @public
   */
  notificationRules?: NotificationRule[] | undefined;

  /**
   * Idempotency token for safe retries. Retrying with the same token
   * within the idempotency window returns the original alert instead
   * of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateAlertOutput {
  /**
   * Deprecated. Use `alert.alertArn`, which carries the same value. Kept so an existing
   * caller keeps working while it moves to `alert`.
   * @public
   */
  alertArn?: string | undefined;

  /**
   * The alert that was created. The same `Alert` shape GetAlert returns, so a caller need
   * not read the alert back to learn its timestamps or its minted alert id.
   *
   * \{@code alert.state\} is absent here — see the `state` member of `Alert`. Every other
   * member is populated exactly as GetAlert populates it.
   * @public
   */
  alert: Alert | undefined;
}

/**
 * Cross-Region Identity Center settings for Spaces in a domain.
 * @public
 */
export interface IdentityCenterCrossRegionConfiguration {
  /**
   * Whether Spaces in this domain may use Identity Center in a different Region.
   * @public
   */
  enabled: boolean | undefined;
}

/**
 * Identity Center specific configuration.
 * @public
 */
export interface IdentityCenterConfiguration {
  /**
   * Identity Center instance ARN
   * @public
   */
  identityCenterInstanceArn?: string | undefined;

  /**
   * Cross-Region Identity Center access for Spaces in this domain.
   * @public
   */
  crossRegionConfiguration?: IdentityCenterCrossRegionConfiguration | undefined;
}

/**
 * Identity provider configuration for domain authentication.
 * Contains provider-specific configuration blocks.
 * @public
 */
export interface IdentityProviderConfiguration {
  /**
   * Identity Center configuration. Required when identityProviders includes IDC.
   * @public
   */
  identityCenterConfiguration?: IdentityCenterConfiguration | undefined;
}

/**
 * @public
 */
export interface CreateDomainInput {
  /**
   * A name that identifies the domain. Must be 3-63 characters: lowercase letters,
   * numbers, and hyphens. It must begin and end with a letter or number and cannot
   * contain consecutive hyphens.
   * @public
   */
  name: string | undefined;

  /**
   * The identity providers to configure for the domain.
   * @public
   */
  identityProviders: IdentityProvider[] | undefined;

  /**
   * Identity provider configuration for the domain.
   * @public
   */
  identityProviderConfiguration?: IdentityProviderConfiguration | undefined;

  /**
   * The tags to associate with the domain.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Repeated requests with the same
   * token return the original result instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Detailed information about a domain.
 * @public
 */
export interface Domain {
  /**
   * The unique ID of the domain.
   * @public
   */
  domainId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the domain.
   * @public
   */
  domainArn: string | undefined;

  /**
   * A name that identifies the domain.
   * @public
   */
  name?: string | undefined;

  /**
   * The identity providers configured for the domain.
   * @public
   */
  identityProviders: IdentityProvider[] | undefined;

  /**
   * Identity provider configuration for the domain.
   * @public
   */
  identityProviderConfiguration?: IdentityProviderConfiguration | undefined;

  /**
   * The HTTPS endpoint URL for accessing the domain.
   * @public
   */
  domainEndpointUrl: string | undefined;

  /**
   * Additional endpoint URLs derived from the domain name.
   * @public
   */
  customEndpointUrls?: string[] | undefined;

  /**
   * The ARN of the Identity Center application. Absent for IAM-only domains.
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * The Region where this domain was created.
   * @public
   */
  region: string | undefined;

  /**
   * The timestamp when the domain was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the domain was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * Current status of the domain.
   * @public
   */
  status: DomainStatus | undefined;
}

/**
 * @public
 */
export interface CreateDomainOutput {
  /**
   * The details of the created domain.
   * @public
   */
  domain: Domain | undefined;
}

/**
 * The principal receiving an organization-level domain access grant. Specify
 * principalId, principalAttributes, or both.
 * @public
 */
export interface OrganizationAccessGrantPrincipal {
  /**
   * The type of principal receiving the grant.
   * @public
   */
  principalType: OrganizationGrantPrincipalType | undefined;

  /**
   * The ID of the principal receiving the grant.
   * @public
   */
  principalId?: string | undefined;

  /**
   * Attribute conditions for attribute-based access. When provided, the grant
   * targets any principal matching all specified conditions. Supported only for
   * IDC_USER principals.
   * @public
   */
  principalAttributes?: AccessGrantPrincipalAttribute[] | undefined;
}

/**
 * @public
 */
export interface CreateDomainAccessGrantForOrganizationInput {
  /**
   * The ID of the organization domain to create the grant on.
   * @public
   */
  domainId: string | undefined;

  /**
   * A name that identifies the access grant.
   * @public
   */
  name: string | undefined;

  /**
   * The principal receiving the grant.
   * @public
   */
  principal: OrganizationAccessGrantPrincipal | undefined;

  /**
   * The permission to grant.
   * @public
   */
  permission: OrganizationGrantPermission | undefined;

  /**
   * The tags to associate with the access grant.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Repeated requests with the same
   * token return the original result instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * An organization-scoped access grant.
 * @public
 */
export interface OrganizationAccessGrant {
  /**
   * The unique ID of the access grant.
   * @public
   */
  grantId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the access grant.
   * @public
   */
  grantArn: string | undefined;

  /**
   * A name that identifies the access grant.
   * @public
   */
  name?: string | undefined;

  /**
   * The ID of the organization domain the grant belongs to.
   * @public
   */
  domainId: string | undefined;

  /**
   * The principal receiving the grant.
   * @public
   */
  principal: OrganizationAccessGrantPrincipal | undefined;

  /**
   * The permission granted.
   * @public
   */
  permission: OrganizationGrantPermission | undefined;

  /**
   * Who manages the grant.
   * @public
   */
  grantType: AccessGrantType | undefined;

  /**
   * The principal that created the grant.
   * @public
   */
  createdBy: string | undefined;

  /**
   * The timestamp when the grant was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the grant was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateDomainAccessGrantForOrganizationOutput {
  /**
   * The details of the created organization access grant.
   * @public
   */
  accessGrant: OrganizationAccessGrant | undefined;
}

/**
 * @public
 */
export interface CreateDomainForOrganizationInput {
  /**
   * A name that identifies the organization domain. Must be 3-63 characters:
   * lowercase letters, numbers, and hyphens. It must begin and end with a letter or
   * number and cannot contain consecutive hyphens.
   * @public
   */
  name: string | undefined;

  /**
   * The identity providers to configure for the domain.
   * @public
   */
  identityProviders: IdentityProvider[] | undefined;

  /**
   * Identity provider configuration for the domain.
   * @public
   */
  identityProviderConfiguration?: IdentityProviderConfiguration | undefined;

  /**
   * The ARN of an IAM role in the management account used for domain access. You must
   * create this role, and its trust policy must allow the service principal to assume it.
   * @public
   */
  domainAccessRoleArn: string | undefined;

  /**
   * The tags to associate with the domain.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Repeated requests with the same
   * token return the original result instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Detailed information about an organization domain.
 * @public
 */
export interface OrganizationDomain {
  /**
   * The unique ID of the organization domain.
   * @public
   */
  domainId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the organization domain.
   * @public
   */
  domainArn: string | undefined;

  /**
   * A name that identifies the organization domain.
   * @public
   */
  name?: string | undefined;

  /**
   * The HTTPS endpoint URL for accessing the organization domain.
   * @public
   */
  domainEndpointUrl: string | undefined;

  /**
   * Additional endpoint URLs derived from the domain name.
   * @public
   */
  customEndpointUrls?: string[] | undefined;

  /**
   * The ID of the AWS Organization that owns the domain.
   * @public
   */
  organizationId: string | undefined;

  /**
   * The AWS account ID that owns the organization domain.
   * @public
   */
  ownerAccountId: string | undefined;

  /**
   * The identity providers configured for the organization domain.
   * @public
   */
  identityProviders: IdentityProvider[] | undefined;

  /**
   * Identity provider configuration for the organization domain.
   * @public
   */
  identityProviderConfiguration?: IdentityProviderConfiguration | undefined;

  /**
   * The ARN of the Identity Center application. Absent for IAM-only domains.
   * @public
   */
  identityCenterApplicationArn?: string | undefined;

  /**
   * The Region where this organization domain was created.
   * @public
   */
  region: string | undefined;

  /**
   * Current status of the organization domain.
   * @public
   */
  status: DomainStatus | undefined;

  /**
   * The ARN of the customer-provided IAM role in the management account used for
   * domain access.
   * @public
   */
  domainAccessRoleArn?: string | undefined;

  /**
   * The timestamp when the organization domain was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the organization domain was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateDomainForOrganizationOutput {
  /**
   * The details of the created organization domain.
   * @public
   */
  organizationDomain: OrganizationDomain | undefined;
}

/**
 * Credentials for an OAuth 2.0 client-credentials grant used to authenticate
 * an integration with its external system.
 * @public
 */
export interface OAuthClientCredential {
  /**
   * The OAuth 2.0 client identifier registered with the external system.
   * @public
   */
  clientId: string | undefined;

  /**
   * The OAuth 2.0 client secret that pairs with the client identifier.
   * @public
   */
  clientSecret: string | undefined;

  /**
   * The identifier of the OAuth provider that issued the client credentials.
   * @public
   */
  providerId?: string | undefined;
}

/**
 * Credentials for an OAuth 2.0 authorization-code grant, supplied when
 * completing the authorization of an integration.
 * @public
 */
export interface OAuthCodeCredential {
  /**
   * The OAuth 2.0 authorization code returned by the external system's
   * authorization endpoint.
   * @public
   */
  authCode: string | undefined;
}

/**
 * The credential that an integration uses to authenticate with its external
 * system. Exactly one member is set, matching the integration's authentication type.
 * @public
 */
export type IntegrationCredential =
  | IntegrationCredential.ApiKeyCredentialMember
  | IntegrationCredential.OauthClientCredentialMember
  | IntegrationCredential.OauthCodeCredentialMember
  | IntegrationCredential.$UnknownMember;

/**
 * @public
 */
export namespace IntegrationCredential {
  /**
   * Credentials for an OAuth 2.0 authorization-code grant.
   * @public
   */
  export interface OauthCodeCredentialMember {
    oauthCodeCredential: OAuthCodeCredential;
    oauthClientCredential?: never;
    apiKeyCredential?: never;
    $unknown?: never;
  }

  /**
   * Credentials for an OAuth 2.0 client-credentials grant.
   * @public
   */
  export interface OauthClientCredentialMember {
    oauthCodeCredential?: never;
    oauthClientCredential: OAuthClientCredential;
    apiKeyCredential?: never;
    $unknown?: never;
  }

  /**
   * An API key credential.
   * @public
   */
  export interface ApiKeyCredentialMember {
    oauthCodeCredential?: never;
    oauthClientCredential?: never;
    apiKeyCredential: ApiKeyCredential;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    oauthCodeCredential?: never;
    oauthClientCredential?: never;
    apiKeyCredential?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    oauthCodeCredential: (value: OAuthCodeCredential) => T;
    oauthClientCredential: (value: OAuthClientCredential) => T;
    apiKeyCredential: (value: ApiKeyCredential) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The request for creating an integration with a third-party provider.
 * @public
 */
export interface CreateIntegrationInput {
  /**
   * The type of third-party provider to integrate with.
   * @public
   */
  integrationType: IntegrationType | undefined;

  /**
   * The name for the new integration; unique within the account.
   * @public
   */
  name: string | undefined;

  /**
   * The credential used to authenticate with the third-party provider.
   * @public
   */
  credential?: IntegrationCredential | undefined;

  /**
   * Provider-specific attributes to associate with the integration.
   * @public
   */
  integrationAttributes?: Record<string, string> | undefined;

  /**
   * The Amazon Resource Name of the IAM role assumed to access the integration.
   * @public
   */
  roleArn?: string | undefined;

  /**
   * Tags to apply to the integration at creation time (Tagris tag-on-create).
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Retrying with the same token
   * returns the original integration instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * A connection between CloudWatch and an external system — such as a source of
 * telemetry or configuration data, a messaging destination, or a model provider.
 * @public
 */
export interface Integration {
  /**
   * The unique identifier of the integration.
   * @public
   */
  integrationId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the integration.
   * @public
   */
  integrationArn?: string | undefined;

  /**
   * The type of external system that an integration connects to, such as a
   * source of configuration data, a messaging destination, or a model provider.
   * @public
   */
  integrationType: IntegrationType | undefined;

  /**
   * The customer-provided name of the integration.
   * @public
   */
  name: string | undefined;

  /**
   * The current lifecycle state of an integration.
   * @public
   */
  status: IntegrationStatus | undefined;

  /**
   * The authentication method that an integration uses to connect to its
   * external system.
   * @public
   */
  authType?: AuthType | undefined;

  /**
   * The Amazon Resource Name (ARN) of the secret that stores the integration's
   * credentials.
   * @public
   */
  credentialArn?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the IAM role that CloudWatch assumes to
   * access the external system.
   * @public
   */
  roleArn?: string | undefined;

  /**
   * Provider-specific key/value attributes that configure the integration.
   * @public
   */
  integrationAttributes?: Record<string, string> | undefined;

  /**
   * The URL the customer visits to authorize the integration. Present while an
   * OAuth authorization is pending.
   * @public
   */
  authorizationUrl?: string | undefined;

  /**
   * A human-readable description of why the integration is in an ERROR or FAILED
   * state. Present only when the integration has failed.
   * @public
   */
  errorMessage?: string | undefined;

  /**
   * The time at which the integration was created.
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The time at which the integration was last updated.
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * Whether this integration is account-scoped (ACCOUNT, customer-created) or organization-scoped
   * (ORGANIZATION, created by an org-enablement rule). Absent on legacy records is treated as ACCOUNT.
   * @public
   */
  scope?: Scope | undefined;
}

/**
 * The response from creating an integration.
 * @public
 */
export interface CreateIntegrationOutput {
  /**
   * The details of the created integration. This is the same object returned by
   * GetIntegration and UpdateIntegration.
   * @public
   */
  integration: Integration | undefined;
}

/**
 * @public
 */
export interface CreateLookupRequest {
  /**
   * The name of the lookup table. Lookup table names must be unique within
   * the account and Region.
   * @public
   */
  name: string | undefined;

  /**
   * A description of the lookup table. An empty string is equivalent to
   * omitting this field: the table is created with no description.
   * @public
   */
  description?: string | undefined;

  /**
   * The CSV content of the lookup table. Exactly one of body and queryId
   * must be specified.
   * @public
   */
  body?: string | undefined;

  /**
   * The identifier of a query whose results become the lookup table's
   * content.
   * @public
   */
  queryId?: string | undefined;

  /**
   * The ARN of a customer managed KMS key used to encrypt the lookup
   * table's content.
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * Resource tags.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Retrying with the same token
   * returns the original lookup table instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateLookupResponse {
  /**
   * The ARN of the lookup table.
   * @public
   */
  arn: string | undefined;

  /**
   * The timestamp when the lookup table was created.
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateOmniDashboardInput {
  /**
   * The unique ID of the space to create the dashboard in.
   * @public
   */
  spaceId: string | undefined;

  /**
   * A name that identifies the dashboard.
   * @public
   */
  name: string | undefined;

  /**
   * The dashboard definition, as a JSON document. Maximum 1 MiB.
   * @public
   */
  body: string | undefined;

  /**
   * An optional description of the dashboard.
   * @public
   */
  description?: string | undefined;

  /**
   * The tags to associate with the dashboard.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Repeated requests with the same
   * token return the original result instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * A dashboard within a space, including its body.
 * @public
 */
export interface OmniDashboard {
  /**
   * The unique ID of the dashboard.
   * @public
   */
  dashboardId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the dashboard.
   * @public
   */
  arn: string | undefined;

  /**
   * A name that identifies the dashboard.
   * @public
   */
  name: string | undefined;

  /**
   * The dashboard definition.
   * @public
   */
  body: string | undefined;

  /**
   * The principal that created the dashboard.
   * @public
   */
  createdBy: string | undefined;

  /**
   * An optional description of the dashboard.
   * @public
   */
  description?: string | undefined;

  /**
   * The tags associated with the dashboard.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The timestamp when the dashboard was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the dashboard was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateOmniDashboardOutput {
  /**
   * The dashboard.
   * @public
   */
  omniDashboard: OmniDashboard | undefined;
}

/**
 * A calendar window that restarts at each week or month boundary.
 * @public
 */
export interface SloCalendarWindow {
  /**
   * The calendar unit of the window.
   * @public
   */
  unit: SloCalendarUnit | undefined;

  /**
   * The day a week starts on. Allowed only when the unit is WEEK. Defaults
   * to MONDAY.
   * @public
   */
  weekStartDay?: SloWeekDay | undefined;

  /**
   * The IANA time zone that defines the period boundaries, such as
   * Europe/London. Defaults to UTC.
   * @public
   */
  timeZone?: string | undefined;
}

/**
 * A rolling window covering the most recent days.
 * @public
 */
export interface SloRollingWindow {
  /**
   * The length of the window in days: 1, 7, 28 or 30.
   * @public
   */
  days: number | undefined;
}

/**
 * The window an SLO's objective is measured over. Exactly one member is set.
 * @public
 */
export type SloTimeWindow =
  | SloTimeWindow.CalendarMember
  | SloTimeWindow.RollingMember
  | SloTimeWindow.$UnknownMember;

/**
 * @public
 */
export namespace SloTimeWindow {
  /**
   * A window covering the most recent days, moving with every evaluation.
   * @public
   */
  export interface RollingMember {
    rolling: SloRollingWindow;
    calendar?: never;
    $unknown?: never;
  }

  /**
   * A calendar week or month. The totals restart at each boundary.
   * @public
   */
  export interface CalendarMember {
    rolling?: never;
    calendar: SloCalendarWindow;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    rolling?: never;
    calendar?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    rolling: (value: SloRollingWindow) => T;
    calendar: (value: SloCalendarWindow) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The reliability target of an SLO.
 * @public
 */
export interface SloObjective {
  /**
   * The target attainment as a percentage, greater than 0 and less than 100,
   * with at most three decimal places. For example, 99.9.
   * @public
   */
  target: number | undefined;

  /**
   * The share of the error budget consumed at which the SLO enters the
   * WARNING state, greater than 0 and less than 1. There is no default: when
   * absent, the SLO is never WARNING.
   * @public
   */
  warningBudgetConsumedRatio?: number | undefined;

  /**
   * The window the target is measured over. Together with the target it
   * defines the error budget.
   * @public
   */
  timeWindow: SloTimeWindow | undefined;
}

/**
 * The service an SLO is about, as OpenTelemetry resource attributes. Only
 * serviceName is required; set the other members to tell apart services that
 * share a name.
 * @public
 */
export interface SloServiceAttributes {
  /**
   * The name of the service, the OpenTelemetry service.name attribute.
   * @public
   */
  serviceName: string | undefined;

  /**
   * The namespace of the service, the OpenTelemetry service.namespace attribute.
   * @public
   */
  serviceNamespace?: string | undefined;

  /**
   * The cloud provider the service runs on, the OpenTelemetry cloud.provider
   * attribute, such as aws.
   * @public
   */
  cloudProvider?: string | undefined;

  /**
   * The cloud account the service runs in, the OpenTelemetry cloud.account.id
   * attribute.
   * @public
   */
  cloudAccountId?: string | undefined;

  /**
   * The cloud region the service runs in, the OpenTelemetry cloud.region
   * attribute, such as us-east-1.
   * @public
   */
  cloudRegion?: string | undefined;

  /**
   * The deployment environment of the service, the OpenTelemetry
   * deployment.environment.name attribute, such as prod.
   * @public
   */
  deploymentEnvironmentName?: string | undefined;
}

/**
 * A request-based SLI. Provide total and exactly one of bad or good. When good
 * is provided, bad is derived as total minus good. Each query must aggregate to a
 * single series and count events over whatever range it is given, because the
 * service chooses the range it substitutes for the interval placeholder.
 * @public
 */
export interface SliEvents {
  /**
   * Query counting bad events over the given range.
   * @public
   */
  bad?: AlertRuleQuery | undefined;

  /**
   * Query counting good events over the given range.
   * @public
   */
  good?: AlertRuleQuery | undefined;

  /**
   * Query counting all events over the given range.
   * @public
   */
  total: AlertRuleQuery | undefined;
}

/**
 * The comparison that judges one period of a time-slice SLI.
 * @public
 */
export interface SliPeriodCondition {
  /**
   * The comparison applied to the period's value.
   * @public
   */
  comparator: Comparator | undefined;

  /**
   * The value the period's result is compared against.
   * @public
   */
  threshold: number | undefined;
}

/**
 * A time-slice SLI. The query produces one value per period, and each period is
 * judged good or bad against a threshold. Provide exactly one of good or bad.
 * A period whose query returns no data is held for up to an hour in case its
 * data arrives late. If it is still empty after that, it counts as good and is
 * added to the total. Periods that are never evaluated, because evaluation
 * stopped for longer than the catch-up limit, count as neither good nor bad.
 * @public
 */
export interface SliPeriods {
  /**
   * The length of each period in minutes, aligned to the clock: 1 or 5.
   * Defaults to 1. The error budget is counted in periods.
   * @public
   */
  periodMinutes?: number | undefined;

  /**
   * Query for the per-period value, such as a p99 latency or a success ratio,
   * evaluated once per period over that period's data only.
   * @public
   */
  query: AlertRuleQuery | undefined;

  /**
   * A period is good when its value meets this condition.
   * @public
   */
  good?: SliPeriodCondition | undefined;

  /**
   * A period is bad when its value meets this condition.
   * @public
   */
  bad?: SliPeriodCondition | undefined;
}

/**
 * What an SLO measures. Exactly one member is set.
 * @public
 */
export type Sli =
  | Sli.EventsMember
  | Sli.PeriodsMember
  | Sli.$UnknownMember;

/**
 * @public
 */
export namespace Sli {
  /**
   * Request-based: the share of events that were good, out of all events.
   * @public
   */
  export interface EventsMember {
    events: SliEvents;
    periods?: never;
    $unknown?: never;
  }

  /**
   * Time-slice: the share of periods that were good.
   * @public
   */
  export interface PeriodsMember {
    events?: never;
    periods: SliPeriods;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    events?: never;
    periods?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    events: (value: SliEvents) => T;
    periods: (value: SliPeriods) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface CreateOmniSloInput {
  /**
   * The unique ID of the space to create the SLO in.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The display name of the SLO. Not unique within a space; the sloId
   * returned in the response identifies the SLO.
   * @public
   */
  name: string | undefined;

  /**
   * An optional description of the SLO.
   * @public
   */
  description?: string | undefined;

  /**
   * The service the SLO is about. Descriptive only: it is not checked
   * against the SLI and never used for authorization.
   * @public
   */
  serviceAttributes: SloServiceAttributes | undefined;

  /**
   * What the SLO measures.
   * @public
   */
  sli: Sli | undefined;

  /**
   * The reliability target, the warning threshold and the window the target
   * is measured over.
   * @public
   */
  objective: SloObjective | undefined;

  /**
   * The tags to associate with the SLO.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Retrying with the same token returns
   * the original SLO instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The error budget of an SLO over its window so far.
 * @public
 */
export interface SloErrorBudget {
  /**
   * Whether the budget is counted in events or in periods.
   * @public
   */
  unit: SloBudgetUnit | undefined;

  /**
   * The budget allowed in the window so far.
   * @public
   */
  total?: number | undefined;

  /**
   * The budget spent in the window so far.
   * @public
   */
  consumed?: number | undefined;
}

/**
 * The attainment and error budget of an SLO at the time its state last changed.
 * @public
 */
export interface SloStateTransitionMeasurement {
  /**
   * The percentage of good events or good periods over the window, from 0 to 100.
   * @public
   */
  attainment?: number | undefined;

  /**
   * The share of the error budget consumed. Greater than 1 when the state is
   * CRITICAL.
   * @public
   */
  errorBudgetConsumedRatio?: number | undefined;

  /**
   * The error budget allowed and consumed over the window so far.
   * @public
   */
  errorBudget?: SloErrorBudget | undefined;
}

/**
 * The current state of an SLO, with the measurement taken when the state last
 * changed.
 * @public
 */
export interface SloStateInfo {
  /**
   * The current state of the SLO.
   * @public
   */
  value: SloState | undefined;

  /**
   * Why the SLO cannot be measured. Set only when the state is NODATA.
   * @public
   */
  noDataReason?: string | undefined;

  /**
   * When the state last changed.
   * @public
   */
  transitionedAt?: Date | undefined;

  /**
   * The measurement at the time the state last changed. Not a live figure.
   * @public
   */
  stateTransitionMeasurement?: SloStateTransitionMeasurement | undefined;
}

/**
 * A service level objective: a reliability target for a service, measured over
 * a time window, for example 99.9 percent of checkout requests succeed over a
 * rolling 30 days.
 * @public
 */
export interface OmniSlo {
  /**
   * The display name of the SLO.
   * @public
   */
  name: string | undefined;

  /**
   * The stable identifier of the SLO, used to address it in every operation.
   * @public
   */
  sloId: string | undefined;

  /**
   * An optional description of the SLO.
   * @public
   */
  description?: string | undefined;

  /**
   * The AWS account ID that owns the SLO.
   * @public
   */
  accountId: string | undefined;

  /**
   * The ID of the space that owns the SLO.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The service the SLO is about. Absent when the SLO has none.
   * Descriptive only: never used for authorization.
   * @public
   */
  serviceAttributes?: SloServiceAttributes | undefined;

  /**
   * What the SLO measures.
   * @public
   */
  sli: Sli | undefined;

  /**
   * The reliability target, the warning threshold and the window the target is
   * measured over.
   * @public
   */
  objective: SloObjective | undefined;

  /**
   * Increments when the SLI changes, including its period length. Marks the
   * point at which the window totals restarted.
   * @public
   */
  revision: number | undefined;

  /**
   * The current state of the SLO. Read-only and system-managed. Absent when
   * the SLO has not been evaluated yet.
   * @public
   */
  state?: SloStateInfo | undefined;

  /**
   * The timestamp when the SLO was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the SLO.
   * @public
   */
  sloArn: string | undefined;
}

/**
 * @public
 */
export interface CreateOmniSloOutput {
  /**
   * The SLO that was created, in the same shape GetOmniSlo returns. The state
   * is absent, because a new SLO has not been evaluated yet.
   * @public
   */
  slo: OmniSlo | undefined;
}

/**
 * @public
 */
export interface CreateOneTimeDeepLinkCodeInput {
  /**
   * The ID of the domain to generate the code for.
   * @public
   */
  domainId: string | undefined;

  /**
   * How long the code remains valid, in seconds. Defaults to 300.
   * @public
   */
  ttlSeconds?: number | undefined;

  /**
   * The URL to redirect to after the deep-link code is used. Must be an HTTPS URL in the
   * domain with a path of /auth/callback, and cannot include a query
   * string or fragment. If omitted, no redirect is applied.
   * @public
   */
  redirectUrl?: string | undefined;
}

/**
 * @public
 */
export interface CreateOneTimeDeepLinkCodeOutput {
  /**
   * The one-time deep-link code.
   * @public
   */
  code: string | undefined;

  /**
   * The deep-link URL containing the one-time code.
   * @public
   */
  deepLinkUrl: string | undefined;

  /**
   * The timestamp when the code expires.
   * @public
   */
  expiresAt: Date | undefined;
}

/**
 * Settings for the space data access role created by
 * CreateProvisioningRolesForOrganization.
 * @public
 */
export interface SpaceDataAccessRoleConfiguration {
  /**
   * Optional AWS managed policies to attach to the space data access role. Omit
   * or leave empty for none.
   * @public
   */
  includePolicies?: SpaceDataAccessRoleManagedPolicy[] | undefined;
}

/**
 * @public
 */
export interface CreateProvisioningRolesForOrganizationInput {
  /**
   * The ID of the organization domain.
   * @public
   */
  domainId: string | undefined;

  /**
   * The ID of the member account to create the roles in.
   * @public
   */
  targetAccountId: string | undefined;

  /**
   * Settings for the space data access role, which is always created. Omit
   * for the default: only CloudWatchOmniSpaceAccessPolicy is attached.
   * @public
   */
  spaceDataAccessRoleConfiguration?: SpaceDataAccessRoleConfiguration | undefined;

  /**
   * Settings for the AgentCore evaluation role. Omit this to create none.
   * @public
   */
  agentCoreEvaluationRoleConfiguration?: AgentCoreEvaluationRoleConfiguration | undefined;

  /**
   * A unique token that makes retries create a single set of roles. Reusing
   * a token with different input is an error. A concurrent request with the
   * same token returns a ConflictException and can be retried.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * The dataset integration role in an organization member account.
 * @public
 */
export interface DatasetIntegrationRole {
  /**
   * The ARN of the dataset integration role in the target account.
   * @public
   */
  arn: string | undefined;
}

/**
 * The provisioning role in an organization member account.
 * @public
 */
export interface ProvisioningRole {
  /**
   * The ARN of the provisioning role in the target account.
   * @public
   */
  arn: string | undefined;
}

/**
 * The space data access role in an organization member account.
 * @public
 */
export interface SpaceDataAccessRole {
  /**
   * The ARN of the space data access role in the target account.
   * @public
   */
  arn: string | undefined;
}

/**
 * @public
 */
export interface CreateProvisioningRolesForOrganizationOutput {
  /**
   * The provisioning role in the target account.
   * @public
   */
  provisioningRole: ProvisioningRole | undefined;

  /**
   * The space data access role in the target account.
   * @public
   */
  spaceDataAccessRole: SpaceDataAccessRole | undefined;

  /**
   * The dataset integration role in the target account.
   * @public
   */
  datasetIntegrationRole: DatasetIntegrationRole | undefined;

  /**
   * The AgentCore evaluation role in the target account, for the service's
   * Region. Present only when `agentCoreEvaluationRoleConfiguration` is set.
   * @public
   */
  agentCoreEvaluationRole?: AgentCoreEvaluationRole | undefined;
}

/**
 * How a resource's data at rest is encrypted.
 *
 * `kmsKeyArn` is required when `encryptionStrategy` is CUSTOMER_MANAGED and must be
 * absent when it is AWS_OWNED; a mismatch is a ValidationException rather than a
 * silently ignored field, so a caller that selects AWS_OWNED while still passing a key
 * learns that the key was not applied.
 * @public
 */
export interface EncryptionConfiguration {
  /**
   * Which kind of key to use. Required.
   * @public
   */
  encryptionStrategy: EncryptionStrategy | undefined;

  /**
   * Customer managed KMS key ARN. Required when `encryptionStrategy` is
   * CUSTOMER_MANAGED, and must be omitted when it is AWS_OWNED. Must be a symmetric
   * ENCRYPT_DECRYPT key in the caller's account and region.
   * @public
   */
  kmsKeyArn?: string | undefined;
}

/**
 * Identity Center settings for a space.
 * @public
 */
export interface SpaceIdentityCenterConfiguration {
  /**
   * The Region where this space sends Identity Center requests.
   * @public
   */
  region: string | undefined;
}

/**
 * @public
 */
export interface CreateSpaceInput {
  /**
   * A name that identifies the space. Must be 3-64 characters: lowercase letters,
   * numbers, and hyphens. It must begin and end with a letter or number and cannot
   * contain consecutive hyphens.
   * @public
   */
  name: string | undefined;

  /**
   * The ID of the domain to create the space in.
   * @public
   */
  domainId: string | undefined;

  /**
   * Identity Center settings for this space. Omit to use the space's Region.
   * @public
   */
  identityCenterConfiguration?: SpaceIdentityCenterConfiguration | undefined;

  /**
   * The ARN of the IAM role used for data access. The role must be in the caller's
   * account.
   * @public
   */
  dataAccessRoleArn: string | undefined;

  /**
   * The ARN of the IAM role used by AgentCore online evaluation. Must be in the
   * caller's account. Omit if the space does not use AgentCore online evaluation.
   * @public
   */
  agentCoreEvaluationRoleArn?: string | undefined;

  /**
   * How to encrypt the space's data at rest. Omit for service owned encryption,
   * which is equivalent to passing `encryptionStrategy` AWS_OWNED.
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;

  /**
   * The tags to associate with the space.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Repeated requests with the same
   * token return the original result instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Detailed information about a space.
 * @public
 */
export interface Space {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * A name that identifies the space.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the space.
   * @public
   */
  spaceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the domain the space belongs to. Absent when
   * the space is not associated with a domain, so callers must tolerate its absence.
   * @public
   */
  domainArn?: string | undefined;

  /**
   * The region where this space was created.
   * @public
   */
  region: string | undefined;

  /**
   * Identity Center settings for this space. Absent for IAM-only spaces.
   * @public
   */
  identityCenterConfiguration?: SpaceIdentityCenterConfiguration | undefined;

  /**
   * AWS account ID that owns this space.
   * @public
   */
  ownerAccountId: string | undefined;

  /**
   * The ARN of the IAM role used for data access.
   * @public
   */
  dataAccessRoleArn: string | undefined;

  /**
   * The timestamp when the space was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the space was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The ARN of the IAM role used by AgentCore online evaluation. Absent when the space
   * was created without one.
   * @public
   */
  agentCoreEvaluationRoleArn?: string | undefined;

  /**
   * The status of the space.
   * @public
   */
  status: SpaceStatus | undefined;

  /**
   * Reason for the current space status.
   * @public
   */
  statusReason?: string | undefined;

  /**
   * How the space's data at rest is encrypted. Always populated: a space with no
   * customer managed key reports `encryptionStrategy` AWS_OWNED and no `kmsKeyArn`.
   * @public
   */
  encryptionConfiguration?: EncryptionConfiguration | undefined;
}

/**
 * @public
 */
export interface CreateSpaceOutput {
  /**
   * The details of the created space.
   * @public
   */
  space: Space | undefined;
}

/**
 * @public
 */
export interface CreateViewRequest {
  /**
   * The name of the view. Must begin with the "view." prefix. View names
   * must be unique within the account and region.
   * @public
   */
  name: string | undefined;

  /**
   * The SQL query that defines the view.
   * @public
   */
  definition: string | undefined;

  /**
   * A description of the view.
   * @public
   */
  description?: string | undefined;

  /**
   * Resource tags.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Idempotency token for safe retries. Retrying with the same token
   * returns the original view instead of creating a duplicate.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * @public
 */
export interface CreateViewResponse {
  /**
   * The name of the view.
   * @public
   */
  name: string | undefined;

  /**
   * The ownership category of the view.
   * @public
   */
  type: ViewType | undefined;

  /**
   * The description of the view.
   * @public
   */
  description?: string | undefined;

  /**
   * The SQL query that defines the view.
   * @public
   */
  definition: string | undefined;

  /**
   * The timestamp when the view was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the view was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The ARN of the view.
   * @public
   */
  arn: string | undefined;
}

/**
 * @public
 */
export interface DeleteAccessGrantInput {
  /**
   * The ID of the access grant to delete.
   * @public
   */
  grantId: string | undefined;
}

/**
 * @public
 */
export interface DeleteAccessGrantOutput {}

/**
 * @public
 */
export interface DeleteAccessProfileInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The unique ID of the access profile to delete.
   * @public
   */
  profileId: string | undefined;
}

/**
 * @public
 */
export interface DeleteAccessProfileOutput {}

/**
 * @public
 */
export interface DeleteAlertInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The alert to delete.
   * @public
   */
  alertId: string | undefined;
}

/**
 * @public
 */
export interface DeleteAlertOutput {}

/**
 * @public
 */
export interface DeleteDomainInput {
  /**
   * The unique ID of the domain to delete.
   * @public
   */
  domainId: string | undefined;
}

/**
 * @public
 */
export interface DeleteDomainOutput {}

/**
 * @public
 */
export interface DeleteDomainAccessGrantForOrganizationInput {
  /**
   * The ID of the access grant to delete.
   * @public
   */
  grantId: string | undefined;
}

/**
 * @public
 */
export interface DeleteDomainAccessGrantForOrganizationOutput {}

/**
 * @public
 */
export interface DeleteDomainForOrganizationInput {
  /**
   * The ID of the organization domain to delete.
   * @public
   */
  domainId: string | undefined;
}

/**
 * @public
 */
export interface DeleteDomainForOrganizationOutput {}

/**
 * Identifies a single integration by exactly one of its unique keys: the
 * integration id, the integration ARN, or the integration name.
 * @public
 */
export type IntegrationIdentifier =
  | IntegrationIdentifier.IntegrationArnMember
  | IntegrationIdentifier.IntegrationIdMember
  | IntegrationIdentifier.IntegrationNameMember
  | IntegrationIdentifier.$UnknownMember;

/**
 * @public
 */
export namespace IntegrationIdentifier {
  /**
   * The unique identifier of the integration.
   * @public
   */
  export interface IntegrationIdMember {
    integrationId: string;
    integrationArn?: never;
    integrationName?: never;
    $unknown?: never;
  }

  /**
   * The Amazon Resource Name of the integration.
   * @public
   */
  export interface IntegrationArnMember {
    integrationId?: never;
    integrationArn: string;
    integrationName?: never;
    $unknown?: never;
  }

  /**
   * The name of the integration; unique within the account.
   * @public
   */
  export interface IntegrationNameMember {
    integrationId?: never;
    integrationArn?: never;
    integrationName: string;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    integrationId?: never;
    integrationArn?: never;
    integrationName?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    integrationId: (value: string) => T;
    integrationArn: (value: string) => T;
    integrationName: (value: string) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The request for deleting an integration.
 * @public
 */
export interface DeleteIntegrationInput {
  /**
   * Identifies the integration to delete — exactly one of integrationId,
   * integrationArn, or integrationName.
   * @public
   */
  identifier: IntegrationIdentifier | undefined;
}

/**
 * The response from deleting an integration. Empty by contract — a successful
 * call indicates the deletion was accepted (DeleteIntegration is idempotent).
 * @public
 */
export interface DeleteIntegrationOutput {}

/**
 * @public
 */
export interface DeleteLookupRequest {
  /**
   * The id of the lookup table to delete.
   * @public
   */
  identifier: string | undefined;
}

/**
 * @public
 */
export interface DeleteLookupResponse {}

/**
 * @public
 */
export interface DeleteOmniDashboardInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The unique ID of the dashboard.
   * @public
   */
  dashboardId: string | undefined;
}

/**
 * @public
 */
export interface DeleteOmniDashboardOutput {}

/**
 * @public
 */
export interface DeleteOmniSloInput {
  /**
   * The unique ID of the space that owns the SLO.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The SLO to delete.
   * @public
   */
  sloId: string | undefined;

  /**
   * Delete the SLO even when alerts reference it. Those alerts go to their
   * noData state. Defaults to false.
   * @public
   */
  force?: boolean | undefined;
}

/**
 * @public
 */
export interface DeleteOmniSloOutput {}

/**
 * @public
 */
export interface DeleteSpaceInput {
  /**
   * The unique ID of the space to delete.
   * @public
   */
  spaceId: string | undefined;
}

/**
 * @public
 */
export interface DeleteSpaceOutput {}

/**
 * @public
 */
export interface DeleteViewRequest {
  /**
   * The name of the view to delete.
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface DeleteViewResponse {}

/**
 * @public
 */
export interface CompleteExperimentRunInput {
  /**
   * The ID of the experiment the run belongs to.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The ID of the run to complete.
   * @public
   */
  runId: string | undefined;
}

/**
 * How much worse than the control a metric may be, or how much better it must be.
 * @public
 */
export interface ControlBound {
  /**
   * The least acceptable change, where positive is always better. For example, -0.02 allows at most
   * 0.02 worse, 0 requires no worse, and 0.01 requires at least 0.01 better.
   * @public
   */
  minDelta: number | undefined;

  /**
   * Whether minDelta is an absolute change or a change relative to the control's value.
   * @public
   */
  mode: DeltaMode | undefined;
}

/**
 * The bound a gate's metric must meet. Specify exactly one.
 * @public
 */
export type GateBound =
  | GateBound.MaxMember
  | GateBound.MinMember
  | GateBound.VsControlMember
  | GateBound.$UnknownMember;

/**
 * @public
 */
export namespace GateBound {
  /**
   * The minimum value of the metric. A finite number from 0 to 1 for a rate, or from -1e9 to 1e9 for
   * an evaluator average.
   * @public
   */
  export interface MinMember {
    min: number;
    max?: never;
    vsControl?: never;
    $unknown?: never;
  }

  /**
   * The maximum value of the metric. A finite number from 0 to 1.
   * @public
   */
  export interface MaxMember {
    min?: never;
    max: number;
    vsControl?: never;
    $unknown?: never;
  }

  /**
   * A bound relative to the control's value of the same metric, both over the cases both runs have:
   * passRate and notScoredRate judged by the rule's criteria on the evaluators both runs have,
   * evaluatorAverage over the cases both runs scored on it. A check with nothing to compare (an
   * evaluator the control doesn't have, or no such cases) is skipped and left out of the checks.
   * Not valid on regressedCases, fixedCases, regressedScores or unpairedCaseRate, which already
   * compare with the control (RULE_BOUND_INVALID). Requires a control (RULE_CONTROL_REQUIRED).
   * @public
   */
  export interface VsControlMember {
    min?: never;
    max?: never;
    vsControl: ControlBound;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    min?: never;
    max?: never;
    vsControl?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    min: (value: number) => T;
    max: (value: number) => T;
    vsControl: (value: ControlBound) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A reference to one of the run's evaluators.
 * @public
 */
export interface EvaluatorRef {
  /**
   * The ID of the evaluator. Must be one of the run's evaluators.
   * @public
   */
  evaluatorId: string | undefined;
}

/**
 * @public
 */
export interface Unit {}

/**
 * A metric that a gate measures over the run's cases.
 * @public
 */
export type RunMetric =
  | RunMetric.EvaluatorAverageMember
  | RunMetric.FixedCasesMember
  | RunMetric.NotScoredRateMember
  | RunMetric.PassRateMember
  | RunMetric.RegressedCasesMember
  | RunMetric.RegressedScoresMember
  | RunMetric.UnpairedCaseRateMember
  | RunMetric.$UnknownMember;

/**
 * @public
 */
export namespace RunMetric {
  /**
   * The share of cases that pass. Higher is better.
   * @public
   */
  export interface PassRateMember {
    passRate: Unit;
    notScoredRate?: never;
    evaluatorAverage?: never;
    regressedCases?: never;
    fixedCases?: never;
    regressedScores?: never;
    unpairedCaseRate?: never;
    $unknown?: never;
  }

  /**
   * The share of cases with no score. Lower is better. When no min or max gate names this metric, a
   * max of 0.05 applies; a vsControl gate on it does not replace that default.
   * @public
   */
  export interface NotScoredRateMember {
    passRate?: never;
    notScoredRate: Unit;
    evaluatorAverage?: never;
    regressedCases?: never;
    fixedCases?: never;
    regressedScores?: never;
    unpairedCaseRate?: never;
    $unknown?: never;
  }

  /**
   * The average score of a numeric evaluator. Higher is better, so the gate takes min, unless the
   * evaluator's scoreDirection is LOWER_IS_BETTER, when it takes max.
   * @public
   */
  export interface EvaluatorAverageMember {
    passRate?: never;
    notScoredRate?: never;
    evaluatorAverage: EvaluatorRef;
    regressedCases?: never;
    fixedCases?: never;
    regressedScores?: never;
    unpairedCaseRate?: never;
    $unknown?: never;
  }

  /**
   * The cases that pass on the control and fail on the target, of the cases both runs have, each
   * judged on both sides by the rule's criteria on the evaluators both runs have. Lower is better.
   * Requires a control (RULE_CONTROL_REQUIRED).
   * @public
   */
  export interface RegressedCasesMember {
    passRate?: never;
    notScoredRate?: never;
    evaluatorAverage?: never;
    regressedCases: Unit;
    fixedCases?: never;
    regressedScores?: never;
    unpairedCaseRate?: never;
    $unknown?: never;
  }

  /**
   * The cases that fail on the control and pass on the target, of the cases both runs have, each
   * judged on both sides by the rule's criteria on the evaluators both runs have. Higher is better.
   * Requires a control (RULE_CONTROL_REQUIRED).
   * @public
   */
  export interface FixedCasesMember {
    passRate?: never;
    notScoredRate?: never;
    evaluatorAverage?: never;
    regressedCases?: never;
    fixedCases: Unit;
    regressedScores?: never;
    unpairedCaseRate?: never;
    $unknown?: never;
  }

  /**
   * Fails the run when, for any case that both runs scored, on any evaluator that both runs have,
   * the target scored worse than the control: lower, or higher for an evaluator whose scoreDirection
   * is LOWER_IS_BETTER on the target run. Requires a control (RULE_CONTROL_REQUIRED). Takes no bound.
   * @public
   */
  export interface RegressedScoresMember {
    passRate?: never;
    notScoredRate?: never;
    evaluatorAverage?: never;
    regressedCases?: never;
    fixedCases?: never;
    regressedScores: Unit;
    unpairedCaseRate?: never;
    $unknown?: never;
  }

  /**
   * The share of cases that are not judged on both the target and the control. Lower is better.
   * Requires a control (RULE_CONTROL_REQUIRED). Checked only when the rule has a gate on it:
   * comparing with a control adds no gate.
   * @public
   */
  export interface UnpairedCaseRateMember {
    passRate?: never;
    notScoredRate?: never;
    evaluatorAverage?: never;
    regressedCases?: never;
    fixedCases?: never;
    regressedScores?: never;
    unpairedCaseRate: Unit;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    passRate?: never;
    notScoredRate?: never;
    evaluatorAverage?: never;
    regressedCases?: never;
    fixedCases?: never;
    regressedScores?: never;
    unpairedCaseRate?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    passRate: (value: Unit) => T;
    notScoredRate: (value: Unit) => T;
    evaluatorAverage: (value: EvaluatorRef) => T;
    regressedCases: (value: Unit) => T;
    fixedCases: (value: Unit) => T;
    regressedScores: (value: Unit) => T;
    unpairedCaseRate: (value: Unit) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A check's count for one evaluator.
 * @public
 */
export interface EvaluatorCount {
  /**
   * The ID of the evaluator.
   * @public
   */
  evaluatorId: string | undefined;

  /**
   * For regressedScores, the number of cases the target scored worse than the control on this evaluator.
   * @public
   */
  count: number | undefined;
}

/**
 * The result of checking one of the rule's gates when the run ended.
 * @public
 */
export interface VerdictCheck {
  /**
   * The gate's metric.
   * @public
   */
  metric: RunMetric | undefined;

  /**
   * The gate's bound. Absent for regressedScores, which takes none.
   * @public
   */
  bound?: GateBound | undefined;

  /**
   * The metric's value for this run.
   * @public
   */
  observed?: number | undefined;

  /**
   * The control's value of the metric. Present for vsControl checks.
   * @public
   */
  controlObserved?: number | undefined;

  /**
   * The change from the control, in the bound's mode, signed so that positive is better. Absent when
   * the change is not finite, such as in RATIO mode against a control value of 0.
   * @public
   */
  delta?: number | undefined;

  /**
   * Whether the gate held.
   * @public
   */
  passed: boolean | undefined;

  /**
   * Whether this check decided a FAILED verdict.
   * @public
   */
  decisive: boolean | undefined;

  /**
   * The regressed scores for each evaluator: one entry for each evaluator both runs have on which the
   * target scored at least one case worse than the control. Present only on a regressedScores check,
   * where it's empty when nothing regressed.
   * @public
   */
  observedByEvaluator?: EvaluatorCount[] | undefined;
}

/**
 * A filter for the run that latestPassed selects. When empty, selects the newest PASSED target run of
 * the experiment on any endpoint.
 * @public
 */
export interface LatestPassedFilter {
  /**
   * The ARN of an endpoint of the experiment's AgentCore runtime. Selects only runs whose target is
   * this endpoint (TARGET_MISMATCH otherwise).
   * @public
   */
  endpointArn?: string | undefined;
}

/**
 * A label for what was tried, for a custom target.
 * @public
 */
export interface CustomTarget {
  /**
   * A label for the version that was tried, for example "sonnet-5.5 + prompt-v3".
   * @public
   */
  version?: string | undefined;

  /**
   * A free-form description of where or how the custom target was invoked, for example a URL or
   * a prompt name.
   * @public
   */
  endpoint?: string | undefined;
}

/**
 * A URL of the experiment's HTTPS service.
 * @public
 */
export interface HttpsEndpointTarget {
  /**
   * The URL of the service that the run tests. Userinfo and the query string are removed when it
   * is stored.
   * @public
   */
  url?: string | undefined;

  /**
   * The build or release deployed at url.
   * @public
   */
  version?: string | undefined;
}

/**
 * The version of the experiment's target that a run tests. The member must match the
 * experiment's target definition.
 * @public
 */
export type TargetConfig =
  | TargetConfig.AgentCoreRuntimeMember
  | TargetConfig.CustomMember
  | TargetConfig.HttpsEndpointMember
  | TargetConfig.$UnknownMember;

/**
 * @public
 */
export namespace TargetConfig {
  /**
   * An endpoint of the experiment's AgentCore Runtime.
   * @public
   */
  export interface AgentCoreRuntimeMember {
    agentCoreRuntime: AgentCoreRuntimeTarget;
    httpsEndpoint?: never;
    custom?: never;
    $unknown?: never;
  }

  /**
   * A URL of the experiment's HTTPS service.
   * @public
   */
  export interface HttpsEndpointMember {
    agentCoreRuntime?: never;
    httpsEndpoint: HttpsEndpointTarget;
    custom?: never;
    $unknown?: never;
  }

  /**
   * A label for what was tried, for a custom target.
   * @public
   */
  export interface CustomMember {
    agentCoreRuntime?: never;
    httpsEndpoint?: never;
    custom: CustomTarget;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    agentCoreRuntime?: never;
    httpsEndpoint?: never;
    custom?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    agentCoreRuntime: (value: AgentCoreRuntimeTarget) => T;
    httpsEndpoint: (value: HttpsEndpointTarget) => T;
    custom: (value: CustomTarget) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * What a run is compared against. Specify exactly one.
 * @public
 */
export type ControlSource =
  | ControlSource.LatestPassedMember
  | ControlSource.RunIdMember
  | ControlSource.TargetMember
  | ControlSource.$UnknownMember;

/**
 * @public
 */
export namespace ControlSource {
  /**
   * A version of the experiment's target to run alongside the run as a live control. Hosted runs
   * only. Must be the same kind as the experiment's target (TARGET_MISMATCH); not supported on
   * reported runs (CONTROL_TARGET_UNSUPPORTED).
   * @public
   */
  export interface TargetMember {
    target: TargetConfig;
    runId?: never;
    latestPassed?: never;
    $unknown?: never;
  }

  /**
   * The ID of an earlier run of this experiment. The run must be COMPLETED, must not be a CONTROL run,
   * and must match this run: the same dataset at the same dataset version (a run with no version
   * matches only a run with no version), and the same set of evaluator IDs, in any order. Fails with
   * CONTROL_RUN_INVALID otherwise, naming what differs: the dataset version expected and found, or the
   * evaluators the control is missing or has in extra.
   * @public
   */
  export interface RunIdMember {
    target?: never;
    runId: string;
    latestPassed?: never;
    $unknown?: never;
  }

  /**
   * Uses the newest earlier run of this experiment with verdict PASSED that matches this run: the same
   * dataset at the same dataset version (a run with no version matches only a run with no version), and
   * the same set of evaluator IDs, in any order. Resolved when the run starts, with the endpointArn
   * filter when given. Fails with CONTROL_RUN_NOT_FOUND if there is none.
   * @public
   */
  export interface LatestPassedMember {
    target?: never;
    runId?: never;
    latestPassed: LatestPassedFilter;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    target?: never;
    runId?: never;
    latestPassed?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    target: (value: TargetConfig) => T;
    runId: (value: string) => T;
    latestPassed: (value: LatestPassedFilter) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The dataset a run tested. Runs of one experiment can test different datasets.
 * @public
 */
export interface ExperimentRunDataset {
  /**
   * Where the dataset comes from.
   * @public
   */
  source: DatasetSourceType | undefined;

  /**
   * The ID of the dataset, from 1 to 256 characters. Required for AGENTCORE datasets. FILE and OTHER
   * datasets require an id or a name (DATASET_ID_REQUIRED).
   * @public
   */
  id?: string | undefined;

  /**
   * The name of the dataset, from 1 to 256 characters. FILE and OTHER datasets require an id or a name.
   * @public
   */
  name?: string | undefined;

  /**
   * The version of the dataset. For AGENTCORE datasets, a published version number. Required for
   * hosted runs (FIELD_REQUIRED without it), and DRAFT is rejected. Optional and informational for
   * reported runs.
   * @public
   */
  version?: string | undefined;

  /**
   * The number of cases the run will report. Cases that are never reported count as not run. Output
   * only for hosted runs.
   * @public
   */
  caseCount?: number | undefined;

  /**
   * A SHA-256 hash of the dataset's content, in the form sha256:&lt;64 hex digits&gt;. Output only for
   * hosted runs.
   * @public
   */
  contentHash?: string | undefined;
}

/**
 * An evaluator that a run is scored with.
 * @public
 */
export interface ExperimentEvaluator {
  /**
   * The ID of the evaluator, unique among the run's evaluators. The run's rule and case results
   * refer to the evaluator by this ID.
   * @public
   */
  evaluatorId: string | undefined;

  /**
   * The kind of result the evaluator produces. Must be NUMERIC when the run's rule has an
   * evaluatorAverage gate on this evaluator. When set, a case criterion's threshold must match
   * it: minScore or maxScore for NUMERIC, passLabels for CATEGORICAL.
   * @public
   */
  ratingScale?: RatingScale | undefined;

  /**
   * Whether a higher or a lower score is better for the evaluator. The default is HIGHER_IS_BETTER.
   * A case criterion and an evaluatorAverage gate on this evaluator must follow it: minScore and min
   * for HIGHER_IS_BETTER, maxScore and max for LOWER_IS_BETTER. When the run is compared with a
   * control, a score that moves the other way counts as a regression. Not valid when ratingScale is
   * CATEGORICAL.
   * @public
   */
  scoreDirection?: ScoreDirection | undefined;
}

/**
 * Statistics for one of the run's evaluators across the run's cases.
 * @public
 */
export interface EvaluatorMetric {
  /**
   * The ID of the evaluator.
   * @public
   */
  evaluatorId: string | undefined;

  /**
   * The average score across the scored cases, for a numeric evaluator.
   * @public
   */
  average?: number | undefined;

  /**
   * The lowest score across the scored cases, for a numeric evaluator.
   * @public
   */
  min?: number | undefined;

  /**
   * The highest score across the scored cases, for a numeric evaluator.
   * @public
   */
  max?: number | undefined;

  /**
   * The number of cases with each label, for a categorical evaluator.
   * @public
   */
  labelCounts?: Record<string, number> | undefined;

  /**
   * The number of cases the evaluator scored.
   * @public
   */
  scoredCount?: number | undefined;

  /**
   * The number of cases that met the rule's criterion for this evaluator. Runs with a rule only.
   * @public
   */
  passedCount?: number | undefined;
}

/**
 * The tool or system that runs a reported run's cases and reports their results.
 * @public
 */
export interface ExperimentProducer {
  /**
   * The kind of producer.
   * @public
   */
  kind: ProducerKind | undefined;

  /**
   * The name of the producer, from 1 to 128 characters.
   * @public
   */
  name: string | undefined;

  /**
   * The version of the producer, from 1 to 64 characters.
   * @public
   */
  version?: string | undefined;

  /**
   * The ID of the job in the producing system, such as a CI run ID.
   * @public
   */
  externalId?: string | undefined;
}

/**
 * A run-level check, made of a metric and the bound it must meet.
 * @public
 */
export interface RunGate {
  /**
   * The metric the gate measures over the run's cases.
   * @public
   */
  metric: RunMetric | undefined;

  /**
   * The bound the metric must meet for the gate to hold. Required for every metric except
   * regressedScores, which takes no bound (RULE_BOUND_INVALID if it has one, FIELD_REQUIRED if
   * another metric has none).
   * @public
   */
  bound?: GateBound | undefined;
}

/**
 * The pass criteria for a run, set on StartExperimentRun or on the PutExperimentRunResults call that
 * creates the run.
 *
 * A case passes when every case criterion holds; the run passes when every gate holds.
 * @public
 */
export interface ExperimentRule {
  /**
   * The origin of the rule. Informational only; it does not change how the rule is applied.
   * @public
   */
  source: RuleSource | undefined;

  /**
   * The name of the rule, from 1 to 256 characters.
   * @public
   */
  name?: string | undefined;

  /**
   * The conditions each case must meet to pass, up to 20. May be empty when the rule gates only on
   * run-level metrics.
   * @public
   */
  caseCriteria?: CaseCriterion[] | undefined;

  /**
   * The run-level checks the run must meet to pass, from 1 to 20.
   * @public
   */
  gates: RunGate[] | undefined;

  /**
   * A SHA-256 hash of the rule's caseCriteria and gates, in the form sha256:&lt;64 hex digits&gt;. Output
   * only; ignored on input. Member order and explicit default values do not affect the hash; list
   * order does.
   * @public
   */
  contentHash?: string | undefined;
}

/**
 * Case counts and rates for a run.
 *
 * Rates use casesTotal as the denominator once the run is COMPLETED, and casesDone while it is RUNNING
 * or STOPPING or when it is DID_NOT_FINISH. A rate is absent when its denominator is 0.
 * @public
 */
export interface ExperimentCaseSummary {
  /**
   * The total number of cases in the run.
   * @public
   */
  casesTotal?: number | undefined;

  /**
   * The number of cases reported so far.
   * @public
   */
  casesReported?: number | undefined;

  /**
   * The number of cases that have reached a final status.
   * @public
   */
  casesDone?: number | undefined;

  /**
   * The number of cases with status PASSED.
   * @public
   */
  passed?: number | undefined;

  /**
   * The number of cases with status FAILED.
   * @public
   */
  failed?: number | undefined;

  /**
   * The number of cases with status COMPLETED.
   * @public
   */
  completed?: number | undefined;

  /**
   * The number of cases with status TARGET_ERROR.
   * @public
   */
  targetError?: number | undefined;

  /**
   * The number of cases with status TIMED_OUT.
   * @public
   */
  timedOut?: number | undefined;

  /**
   * The number of cases with status NOT_SCORED.
   * @public
   */
  notScored?: number | undefined;

  /**
   * The number of cases with status NOT_RUN, including cases that were never reported.
   * @public
   */
  notRun?: number | undefined;

  /**
   * The share of cases that passed, from 0 to 1. Present only for runs with a rule.
   * @public
   */
  passRate?: number | undefined;

  /**
   * The share of cases with no score, from 0 to 1.
   * @public
   */
  notScoredRate?: number | undefined;
}

/**
 * One value of a span attribute and the number of cases it appeared in.
 * @public
 */
export interface TraceAttributeValue {
  /**
   * The value, as the spans carry it.
   * @public
   */
  value: string | undefined;

  /**
   * The number of cases with spans that had this value.
   * @public
   */
  cases: number | undefined;
}

/**
 * The values one span attribute took across the cases with spans.
 * @public
 */
export interface TraceAttributeStats {
  /**
   * The span attribute these values are for.
   * @public
   */
  name: TraceAttributeName | undefined;

  /**
   * The version of the attribute's definition. Two runs' stats are comparable only at equal versions.
   * @public
   */
  version: number | undefined;

  /**
   * The number of distinct values across the cases.
   * @public
   */
  distinct: number | undefined;

  /**
   * A SHA-256 hash of the sorted distinct values, one per line, in the form sha256:&lt;64 hex digits&gt;.
   * Equal sets of values have equal hashes, even when values is truncated.
   * @public
   */
  valuesHash: string | undefined;

  /**
   * The most common values, up to 10, ordered by number of cases (most first) and then by value.
   * @public
   */
  values: TraceAttributeValue[] | undefined;
}

/**
 * A per-case metric, with its statistics across the cases with spans.
 * @public
 */
export interface TraceMetricStats {
  /**
   * The metric these statistics are for.
   * @public
   */
  name: TraceMetricName | undefined;

  /**
   * The version of the metric's definition. Two runs' stats are comparable only at equal versions.
   * @public
   */
  version: number | undefined;

  /**
   * The number of cases with spans that had a value. The statistics are computed over these cases.
   * @public
   */
  count: number | undefined;

  /**
   * The mean across the cases. Absent when count is 0.
   * @public
   */
  mean?: number | undefined;

  /**
   * The median across the cases. Absent when count is 0.
   * @public
   */
  p50?: number | undefined;

  /**
   * The 90th percentile across the cases. Absent when count is 0.
   * @public
   */
  p90?: number | undefined;
}

/**
 * Statistics from the agent's spans for a run's cases, read after the run ended.
 *
 * Informational only; it is never used for the verdict or for access control. Only spans from the
 * service of the experiment's target are read, and for reported runs, only from its environment.
 * @public
 */
export interface RunTraceStats {
  /**
   * The status of the stats. PENDING from the end of the run until they are computed, usually
   * a minute or two and up to about 15 minutes while the run's spans are still arriving.
   * @public
   */
  status: TraceStatsStatus | undefined;

  /**
   * Why the stats are UNAVAILABLE. Absent otherwise.
   * @public
   */
  statusReason?: TraceStatsStatusReason | undefined;

  /**
   * The number of cases with a traced turn that were read. All such cases, up to 1,000; beyond that,
   * the 1,000 whose caseId has the smallest SHA-256 hash, or fewer when their turns exceed 10,000
   * traces.
   * @public
   */
  casesRead?: number | undefined;

  /**
   * Whether the run had more cases with a traced turn than casesRead.
   * @public
   */
  sampled?: boolean | undefined;

  /**
   * The number of cases read that had at least one of the agent's spans. Every value in attributes and
   * metrics is computed over these cases.
   * @public
   */
  casesWithSpans?: number | undefined;

  /**
   * The values each span attribute took across the cases with spans, up to 20 attributes.
   * @public
   */
  attributes?: TraceAttributeStats[] | undefined;

  /**
   * Per-case metrics, with their statistics across the cases with spans, up to 20 metrics.
   * @public
   */
  metrics?: TraceMetricStats[] | undefined;

  /**
   * The time when the stats were computed.
   * @public
   */
  computedAt?: Date | undefined;
}

/**
 * Detailed information about a run of an experiment.
 * @public
 */
export interface ExperimentRunDetails {
  /**
   * The ID of the experiment the run belongs to.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The ID of the run.
   * @public
   */
  runId: string | undefined;

  /**
   * Whether the run is reported by the caller's code or hosted by the service.
   * @public
   */
  source: ExperimentRunSource | undefined;

  /**
   * The status of the run.
   * @public
   */
  status: ExperimentRunStatus | undefined;

  /**
   * Why the run did not finish. Present when status is DID_NOT_FINISH.
   * @public
   */
  statusReason?: ExperimentRunStatusReason | undefined;

  /**
   * Additional detail about the status: the StopExperimentRun detail, or for RUNNER_FAILED, the
   * AgentCore error details as one string of up to 1,000 characters.
   * @public
   */
  statusDetail?: string | undefined;

  /**
   * The producer that reports the run. Reported runs only.
   * @public
   */
  producer?: ExperimentProducer | undefined;

  /**
   * The IAM principal that started the run, without the session name.
   * @public
   */
  producerPrincipal: string | undefined;

  /**
   * The version of the experiment's target that the run tested, as given when the run was started or
   * created.
   * @public
   */
  target: TargetConfig | undefined;

  /**
   * What the run is compared against, as given.
   * @public
   */
  control?: ControlSource | undefined;

  /**
   * The ID of the run this run is compared with, resolved when the run starts: either the live control
   * run or the earlier run.
   * @public
   */
  controlRunId?: string | undefined;

  /**
   * The role of the run: TARGET, or CONTROL for a live control run.
   * @public
   */
  role: RunRole | undefined;

  /**
   * For a CONTROL run, the ID of the run it is the control for.
   * @public
   */
  targetRunId?: string | undefined;

  /**
   * The dataset the run tested.
   * @public
   */
  dataset?: ExperimentRunDataset | undefined;

  /**
   * The evaluators the run is scored with, as given to StartExperimentRun for hosted runs or to the
   * creating PutExperimentRunResults call for reported runs.
   * @public
   */
  evaluators?: ExperimentEvaluator[] | undefined;

  /**
   * The rule the run is checked against, as given to StartExperimentRun for hosted runs or to the
   * creating PutExperimentRunResults call for reported runs. Absent when the run has no rule, in which
   * case the run has no verdict.
   * @public
   */
  rule?: ExperimentRule | undefined;

  /**
   * Key-value facts about what the run tested, as given when the run was created.
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * The description of the run, as given to StartExperimentRun for hosted runs or to the creating
   * PutExperimentRunResults call for reported runs. Absent when none was given.
   * @public
   */
  description?: string | undefined;

  /**
   * Statistics from the agent's spans for the run, read after the run ended. Present once collection
   * has started, which happens for a run that ends while its experiment has collectTraceStats enabled.
   * Absent otherwise, including while the run is open.
   * @public
   */
  traceStats?: RunTraceStats | undefined;

  /**
   * The progress of the hosted run's batch evaluation. Hosted runs only.
   * @public
   */
  batchEvaluation?: BatchEvaluationProgress | undefined;

  /**
   * Case counts and rates for the run. Updated live for reported runs; for hosted runs, filled in when
   * the AgentCore batch evaluation finishes.
   * @public
   */
  summary?: ExperimentCaseSummary | undefined;

  /**
   * Statistics for each of the run's evaluators.
   * @public
   */
  metrics?: EvaluatorMetric[] | undefined;

  /**
   * The number of case records written, across every attempt and revision.
   * @public
   */
  caseRecordsWritten?: number | undefined;

  /**
   * The verdict of the run. Present only for runs with a rule, once the run has ended.
   * @public
   */
  verdict?: Verdict | undefined;

  /**
   * The reason for the run's verdict.
   * @public
   */
  verdictReasonCode?: VerdictReasonCode | undefined;

  /**
   * A readable explanation of verdictReasonCode, such as "pass rate 82% (required 90%)".
   * @public
   */
  verdictReason?: string | undefined;

  /**
   * The result of checking each of the rule's gates.
   * @public
   */
  checks?: VerdictCheck[] | undefined;

  /**
   * The time when the run was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time when the run started. For reported runs, the declared run.startedAt, or createdAt if none
   * was declared. For hosted runs, the time when the batch evaluation was created.
   * @public
   */
  startedAt?: Date | undefined;

  /**
   * The time when the run ended.
   * @public
   */
  completedAt?: Date | undefined;

  /**
   * The time when the run was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CompleteExperimentRunOutput {
  /**
   * The details of the completed run, with its summary, evaluator metrics, and its verdict
   * when it has a rule.
   * @public
   */
  run: ExperimentRunDetails | undefined;
}

/**
 * Configuration for a DATASET experiment, whose runs test the target against a dataset's cases.
 * Each run specifies the dataset it tests.
 * @public
 */
export interface DatasetExperimentConfig {
  /**
   * The ARN of the IAM role that the service assumes to perform hosted runs and write run
   * records.
   * @public
   */
  executionRoleArn: string | undefined;

  /**
   * The name of a Standard-class log group in the caller's account for run results. Each run
   * writes to its own log stream in it.
   * @public
   */
  resultsLogGroup: string | undefined;

  /**
   * The log groups that contain the target's spans, if they are not in aws/spans. 1 to 10 log
   * groups.
   * @public
   */
  traceLogGroups?: string[] | undefined;

  /**
   * Whether to collect statistics from the agent's spans after each run ends. When true, the
   * service collects them for the run's cases (models, tools, calls, tokens, latency, and
   * failures) and includes them on the run as traceStats. When absent or false, runs have no
   * trace stats.
   *
   * When true, the execution role needs telemetry query permissions, and the queries are billed
   * to the caller's account. The service verifies the role's access when this is set: the call
   * fails with TRACE_STATS_ACCESS_DENIED if access is denied, with TRACE_STATS_CHECK_FAILED if
   * the check fails for another reason, and with TRACE_STATS_UNAVAILABLE where trace stats
   * are not yet available.
   * @public
   */
  collectTraceStats?: boolean | undefined;
}

/**
 * The configuration for an experiment's type. Set exactly one member, matching experimentType.
 * @public
 */
export type ExperimentConfig =
  | ExperimentConfig.DatasetMember
  | ExperimentConfig.$UnknownMember;

/**
 * @public
 */
export namespace ExperimentConfig {
  /**
   * The configuration of a DATASET experiment.
   * @public
   */
  export interface DatasetMember {
    dataset: DatasetExperimentConfig;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    dataset?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    dataset: (value: DatasetExperimentConfig) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * A service target reached over HTTPS.
 * @public
 */
export interface HttpsEndpointDefinition {
  /**
   * The base URL of the service. Must use https:// and cannot include userinfo, a query, or a
   * fragment.
   * @public
   */
  baseUrl: string | undefined;
}

/**
 * The kind of target, with its identity.
 * @public
 */
export type TargetDefinition =
  | TargetDefinition.AgentCoreRuntimeMember
  | TargetDefinition.CustomMember
  | TargetDefinition.HttpsEndpointMember
  | TargetDefinition.$UnknownMember;

/**
 * @public
 */
export namespace TargetDefinition {
  /**
   * An AgentCore Runtime, identified by its ARN.
   * @public
   */
  export interface AgentCoreRuntimeMember {
    agentCoreRuntime: AgentCoreRuntimeDefinition;
    httpsEndpoint?: never;
    custom?: never;
    $unknown?: never;
  }

  /**
   * A service reached over HTTPS, identified by its base URL.
   * @public
   */
  export interface HttpsEndpointMember {
    agentCoreRuntime?: never;
    httpsEndpoint: HttpsEndpointDefinition;
    custom?: never;
    $unknown?: never;
  }

  /**
   * Any other target, such as a prompt, a model, or a script. Reported runs only.
   * @public
   */
  export interface CustomMember {
    agentCoreRuntime?: never;
    httpsEndpoint?: never;
    custom: Unit;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    agentCoreRuntime?: never;
    httpsEndpoint?: never;
    custom?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    agentCoreRuntime: (value: AgentCoreRuntimeDefinition) => T;
    httpsEndpoint: (value: HttpsEndpointDefinition) => T;
    custom: (value: Unit) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The target that an experiment tests. Each run specifies the version of the target it tests.
 * @public
 */
export interface ExperimentTarget {
  /**
   * A display name for the target.
   * @public
   */
  name?: string | undefined;

  /**
   * The service.name of the target's spans. Copied, with environment, into every case and run
   * record. Control characters, apostrophes and backslashes are not allowed, because this value
   * and environment are matched against span attributes and interpolated into telemetry query
   * filters.
   * @public
   */
  serviceName: string | undefined;

  /**
   * The environment the target runs in, for example beta or prod. Copied, with serviceName, into
   * every case and run record.
   * @public
   */
  environment: string | undefined;

  /**
   * The kind of target and its identity. Cannot be changed after the experiment is created.
   * @public
   */
  definition: TargetDefinition | undefined;
}

/**
 * @public
 */
export interface CreateExperimentInput {
  /**
   * Idempotency token for safe retries. Repeated requests with the same token return the original result
   * instead of creating a second experiment.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The name of the experiment.
   * @public
   */
  name?: string | undefined;

  /**
   * An optional description of the experiment. Up to 1,024 characters, with no control characters.
   * @public
   */
  description?: string | undefined;

  /**
   * The target that the experiment tests, including its service name, environment, and definition. Cannot
   * be changed after the experiment is created.
   * @public
   */
  target: ExperimentTarget | undefined;

  /**
   * The type of the experiment. Cannot be changed after the experiment is created.
   * @public
   */
  experimentType: ExperimentType | undefined;

  /**
   * The configuration for the experiment's type. Its member must match experimentType: a DATASET experiment
   * takes experimentConfig.dataset. The caller must have iam:PassRole on the execution role, the role must be
   * assumable, and the results log group must exist and use the Standard log class.
   * @public
   */
  experimentConfig: ExperimentConfig | undefined;

  /**
   * The tags to associate with the experiment. Tag keys that begin with the reserved `aws:` prefix are
   * rejected with a ValidationException.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * Summary of a run, as returned by ListExperimentRuns. Call GetExperimentRun for the full run.
 * @public
 */
export interface ExperimentRunSummary {
  /**
   * The ID of the run.
   * @public
   */
  runId: string | undefined;

  /**
   * Whether the run is reported by the caller's code or hosted by the service.
   * @public
   */
  source: ExperimentRunSource | undefined;

  /**
   * The status of the run.
   * @public
   */
  status: ExperimentRunStatus | undefined;

  /**
   * Why the run did not finish. Present when status is DID_NOT_FINISH.
   * @public
   */
  statusReason?: ExperimentRunStatusReason | undefined;

  /**
   * The kind of producer that reports the run. Reported runs only.
   * @public
   */
  producerKind?: ProducerKind | undefined;

  /**
   * The version of the run's target.
   * @public
   */
  targetVersion?: string | undefined;

  /**
   * The source of the run's dataset. FILE and OTHER datasets might have only a name, without an ID.
   * @public
   */
  datasetSource?: DatasetSourceType | undefined;

  /**
   * The ID of the run's dataset.
   * @public
   */
  datasetId?: string | undefined;

  /**
   * The name of the run's dataset.
   * @public
   */
  datasetName?: string | undefined;

  /**
   * The version of the run's dataset.
   * @public
   */
  datasetVersion?: string | undefined;

  /**
   * The name of the run's rule.
   * @public
   */
  ruleName?: string | undefined;

  /**
   * The contentHash of the run's rule. Runs with equal hashes have the same case criteria and gates.
   * @public
   */
  ruleContentHash?: string | undefined;

  /**
   * Key-value facts about what the run tested.
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * The description of the run.
   * @public
   */
  description?: string | undefined;

  /**
   * The trace stats of the run. Absent on an experiment's latestRun.
   * @public
   */
  traceStats?: RunTraceStats | undefined;

  /**
   * The verdict of the run. Present only for runs with a rule, once the run has ended.
   * @public
   */
  verdict?: Verdict | undefined;

  /**
   * The reason for the run's verdict.
   * @public
   */
  verdictReasonCode?: VerdictReasonCode | undefined;

  /**
   * A readable explanation of verdictReasonCode, such as "pass rate 82% (required 90%)".
   * @public
   */
  verdictReason?: string | undefined;

  /**
   * The share of the run's cases that passed, from 0 to 1. Runs with a rule only.
   * @public
   */
  passRate?: number | undefined;

  /**
   * The control's pass rate under this run's caseCriteria, set when the run ends.
   * @public
   */
  controlPassRate?: number | undefined;

  /**
   * The role of the run: TARGET, or CONTROL for a live control run.
   * @public
   */
  role: RunRole | undefined;

  /**
   * The ID of the run this run is compared with.
   * @public
   */
  controlRunId?: string | undefined;

  /**
   * The total number of cases in the run.
   * @public
   */
  casesTotal?: number | undefined;

  /**
   * The number of cases that passed.
   * @public
   */
  passed?: number | undefined;

  /**
   * The time when the run was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time when the run ended.
   * @public
   */
  completedAt?: Date | undefined;
}

/**
 * Detailed information about an experiment.
 * @public
 */
export interface ExperimentDetails {
  /**
   * The ID of the experiment.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The ARN of the experiment.
   * @public
   */
  experimentArn: string | undefined;

  /**
   * The name of the experiment.
   * @public
   */
  name?: string | undefined;

  /**
   * The description of the experiment.
   * @public
   */
  description?: string | undefined;

  /**
   * What the experiment tests.
   * @public
   */
  target: ExperimentTarget | undefined;

  /**
   * The type of the experiment.
   * @public
   */
  experimentType: ExperimentType | undefined;

  /**
   * The configuration for the experiment's type.
   * @public
   */
  experimentConfig: ExperimentConfig | undefined;

  /**
   * The number of runs of the experiment, including live control runs.
   * @public
   */
  runCount: number | undefined;

  /**
   * The number of runs of the experiment, excluding live control runs, which share the number of their
   * target run.
   * @public
   */
  targetRunCount: number | undefined;

  /**
   * The most recently started run, including its verdict when it has a rule.
   * @public
   */
  latestRun?: ExperimentRunSummary | undefined;

  /**
   * The ID of the run chosen as the experiment's baseline with UpdateExperiment. Always a COMPLETED
   * target run, never a live control run. Absent when no baseline is set; deleting that run clears it.
   * @public
   */
  baselineRunId?: string | undefined;

  /**
   * The time when the experiment was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time when the experiment was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface CreateExperimentOutput {
  /**
   * The details of the created experiment.
   * @public
   */
  experiment: ExperimentDetails | undefined;
}

/**
 * @public
 */
export interface DeleteExperimentInput {
  /**
   * The ID of the experiment to delete.
   * @public
   */
  experimentId: string | undefined;
}

/**
 * @public
 */
export interface DeleteExperimentOutput {}

/**
 * @public
 */
export interface DeleteExperimentRunInput {
  /**
   * The ID of the experiment the run belongs to. The experiment must exist.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The ID of the run to delete.
   * @public
   */
  runId: string | undefined;
}

/**
 * @public
 */
export interface DeleteExperimentRunOutput {}

/**
 * @public
 */
export interface GetExperimentInput {
  /**
   * The ID of the experiment.
   * @public
   */
  experimentId: string | undefined;
}

/**
 * @public
 */
export interface GetExperimentOutput {
  /**
   * The details of the experiment, including its run count and latest run.
   * @public
   */
  experiment: ExperimentDetails | undefined;
}

/**
 * @public
 */
export interface GetExperimentRunInput {
  /**
   * The ID of the experiment the run belongs to.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The ID of the run to retrieve.
   * @public
   */
  runId: string | undefined;
}

/**
 * @public
 */
export interface GetExperimentRunOutput {
  /**
   * The details of the run in its current state.
   * @public
   */
  run: ExperimentRunDetails | undefined;
}

/**
 * @public
 */
export interface ListExperimentRunsInput {
  /**
   * The ID of the experiment to list runs for.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The maximum number of runs to return in one page, from 1 to 100. Defaults to 50.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListExperimentRunsOutput {
  /**
   * The summaries of the experiment's runs on this page, newest first.
   * @public
   */
  items: ExperimentRunSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListExperimentsInput {
  /**
   * The maximum number of experiments to return in one page, from 1 to 100. Defaults to 50.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Filter by experiment type.
   * @public
   */
  experimentType?: ExperimentType | undefined;

  /**
   * Filter by target service name.
   * @public
   */
  targetServiceName?: string | undefined;

  /**
   * Returns only experiments created after this time.
   * @public
   */
  createdAfter?: Date | undefined;

  /**
   * Returns only experiments created before this time.
   * @public
   */
  createdBefore?: Date | undefined;
}

/**
 * Summary of an experiment, as returned by ListExperiments. Call GetExperiment for the full experiment.
 * @public
 */
export interface ExperimentSummary {
  /**
   * The ID of the experiment.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The ARN of the experiment.
   * @public
   */
  experimentArn: string | undefined;

  /**
   * The name of the experiment.
   * @public
   */
  name?: string | undefined;

  /**
   * What the experiment tests.
   * @public
   */
  target: ExperimentTarget | undefined;

  /**
   * The type of the experiment.
   * @public
   */
  experimentType: ExperimentType | undefined;

  /**
   * The configuration for the experiment's type.
   * @public
   */
  experimentConfig: ExperimentConfig | undefined;

  /**
   * The number of runs of the experiment, including live control runs.
   * @public
   */
  runCount: number | undefined;

  /**
   * The number of runs of the experiment, excluding live control runs, which share the number of their
   * target run.
   * @public
   */
  targetRunCount: number | undefined;

  /**
   * The most recently started run, including its verdict when it has a rule.
   * @public
   */
  latestRun?: ExperimentRunSummary | undefined;

  /**
   * The ID of the run chosen as the experiment's baseline with UpdateExperiment. Always a COMPLETED
   * target run, never a live control run. Absent when no baseline is set; deleting that run clears it.
   * @public
   */
  baselineRunId?: string | undefined;

  /**
   * The time when the experiment was created.
   * @public
   */
  createdAt: Date | undefined;
}

/**
 * @public
 */
export interface ListExperimentsOutput {
  /**
   * The list of experiment summaries on this page, newest first.
   * @public
   */
  items: ExperimentSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The result of running and scoring one dataset case in a run, as reported with
 * PutExperimentRunResults.
 * @public
 */
export interface ExperimentCaseResult {
  /**
   * The ID of the dataset case. Each case can appear at most once in a request.
   * @public
   */
  caseId: string | undefined;

  /**
   * The ID of the session in which the target ran the case.
   * @public
   */
  sessionId?: string | undefined;

  /**
   * The outcome of running the case against the target, before scoring.
   * @public
   */
  executionStatus: CaseExecutionStatus | undefined;

  /**
   * The reason for the execution status. Required when executionStatus is TARGET_ERROR or
   * TIMED_OUT, optional for NOT_RUN, and absent for COMPLETED.
   * @public
   */
  statusReason?: CaseStatusReason | undefined;

  /**
   * The turns of the case, up to 50, in the order they ran.
   * @public
   */
  turns?: CaseTurn[] | undefined;

  /**
   * The evaluator results for the case, up to 20. Each entry refers to one of the run's
   * evaluators.
   * @public
   */
  evaluators?: CaseEvaluatorResult[] | undefined;
}

/**
 * The definition of a reported run. Required on the PutExperimentRunResults call that creates the run;
 * optional on later calls, where it must match (RUN_DEFINITION_MISMATCH).
 * @public
 */
export interface ReportedRunInfo {
  /**
   * The tool or system that runs the cases and reports their results.
   * @public
   */
  producer: ExperimentProducer | undefined;

  /**
   * The rule to check the run against. Optional; with a rule, the run gets a verdict when it completes.
   * @public
   */
  rule?: ExperimentRule | undefined;

  /**
   * An earlier run to compare this run with. Only runId or latestPassed is supported
   * (CONTROL_TARGET_UNSUPPORTED for target). Required by rules that use vsControl bounds or paired
   * metrics.
   * @public
   */
  control?: ControlSource | undefined;

  /**
   * The evaluators the run is scored with, from 1 to 20. Required on the creating call. The rule and
   * every reported case can name only these evaluators. Later calls must repeat it exactly or omit the
   * run block (RUN_DEFINITION_MISMATCH).
   * @public
   */
  evaluators?: ExperimentEvaluator[] | undefined;

  /**
   * The version of the experiment's target that the run tested. Must be the same kind as the
   * experiment's target.
   * @public
   */
  target?: TargetConfig | undefined;

  /**
   * The dataset the run tested. Required on the creating call, with its identity and caseCount. Later
   * calls must repeat it exactly or omit the run block (RUN_DEFINITION_MISMATCH).
   * @public
   */
  dataset: ExperimentRunDataset | undefined;

  /**
   * Key-value facts about what the run tested, beyond the target and dataset versions.
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * A description of what the run is for, up to 1024 characters with no control characters. Later
   * calls must repeat it exactly or omit the run block (RUN_DEFINITION_MISMATCH).
   * @public
   */
  description?: string | undefined;

  /**
   * The time when the producer started the run, if it began before the first PutExperimentRunResults
   * call.
   * @public
   */
  startedAt?: Date | undefined;
}

/**
 * @public
 */
export interface PutExperimentRunResultsInput {
  /**
   * The ID of the experiment the run belongs to.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The ID of the run, chosen by the caller. A runId that is new to the experiment creates a
   * run. A call that fails validation does not create the run.
   * @public
   */
  runId: string | undefined;

  /**
   * Idempotency token for safe retries. Repeated requests with the same token and identical
   * input return the recorded response. A call that fails validation frees the token, so the
   * corrected batch can be resent with the same token.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The details of the run. Required on the call that creates the run; optional afterwards,
   * and must match the run when present.
   * @public
   */
  run?: ReportedRunInfo | undefined;

  /**
   * The cases to report: up to 25 distinct cases, written atomically so that all are accepted
   * or none are. Each item is at most 256 KB as canonical JSON.
   * @public
   */
  results: ExperimentCaseResult[] | undefined;
}

/**
 * @public
 */
export interface PutExperimentRunResultsOutput {
  /**
   * The ID of the experiment the run belongs to.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The ID of the run the cases were reported for.
   * @public
   */
  runId: string | undefined;

  /**
   * One entry for each reported case, with the status the service derived from its scores
   * and the run's rule.
   * @public
   */
  caseWrites: CaseWriteResult[] | undefined;

  /**
   * Whether this call created the run.
   * @public
   */
  runCreated: boolean | undefined;
}

/**
 * @public
 */
export interface StartExperimentRunInput {
  /**
   * The ID of the experiment to start the run in.
   * @public
   */
  experimentId: string | undefined;

  /**
   * Idempotency token for safe retries. Repeated requests with the same token return the
   * original run instead of starting another.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * An optional rule. When present, the run gets a verdict when it ends.
   * @public
   */
  rule?: ExperimentRule | undefined;

  /**
   * The evaluators to score the run with, from 1 to 10 for a hosted run. The run's rule can
   * reference only these evaluators.
   * @public
   */
  evaluators: ExperimentEvaluator[] | undefined;

  /**
   * The version of the experiment's target to run. Hosted runs support only agentCoreRuntime.
   * @public
   */
  target: TargetConfig | undefined;

  /**
   * The dataset to run, with source AGENTCORE, an id and a published version. Fails with
   * FIELD_REQUIRED without a version, and the version cannot be DRAFT. Omit caseCount and
   * contentHash.
   * @public
   */
  dataset: ExperimentRunDataset | undefined;

  /**
   * An optional control to compare the run with. A target control starts a second run on the
   * same dataset alongside this one, which uses a second AgentCore batch evaluation and counts
   * toward the experiment's run quota. Required by rules that use vsControl or paired metrics
   * (RULE_CONTROL_REQUIRED).
   * @public
   */
  control?: ControlSource | undefined;

  /**
   * Additional details about what the run tested, beyond the target and dataset versions.
   * @public
   */
  metadata?: Record<string, string> | undefined;

  /**
   * An optional description of the run, up to 1024 characters with no control characters.
   * Cannot be changed after the run starts.
   * @public
   */
  description?: string | undefined;
}

/**
 * @public
 */
export interface StartExperimentRunOutput {
  /**
   * The details of the started run, including its service-generated runId.
   * @public
   */
  run: ExperimentRunDetails | undefined;
}

/**
 * @public
 */
export interface StopExperimentRunInput {
  /**
   * The ID of the experiment the run belongs to.
   * @public
   */
  experimentId: string | undefined;

  /**
   * The ID of the run to stop.
   * @public
   */
  runId: string | undefined;

  /**
   * An optional reason for stopping the run, stored as the run's statusDetail. For example,
   * "agent unreachable after 5 consecutive errors".
   * @public
   */
  detail?: string | undefined;
}

/**
 * @public
 */
export interface StopExperimentRunOutput {
  /**
   * The details of the run after the stop request.
   * @public
   */
  run: ExperimentRunDetails | undefined;
}

/**
 * @public
 */
export interface UpdateExperimentInput {
  /**
   * The ID of the experiment to update.
   * @public
   */
  experimentId: string | undefined;

  /**
   * A new name for the experiment. Omit to leave unchanged.
   * @public
   */
  name?: string | undefined;

  /**
   * A new description of the experiment. Omit to leave unchanged; an empty string clears it.
   * @public
   */
  description?: string | undefined;

  /**
   * A new configuration for the experiment. Omit to leave unchanged. Replaces the configuration in full, and
   * its member must match the experiment's type: a DATASET experiment takes only experimentConfig.dataset.
   * The configuration is validated as in CreateExperiment: a new execution role requires iam:PassRole, the
   * role must be assumable, and the results log group must exist and use the Standard log class. Applies to
   * runs started after the update.
   * @public
   */
  experimentConfig?: ExperimentConfig | undefined;

  /**
   * The ID of the run to make the experiment's baseline. Omit to leave unchanged; an empty string clears it.
   * The run must be a COMPLETED target run of this experiment. A live control's run is rejected whether or
   * not it has ended, but a run used as another run's historical control is a target run and is accepted.
   * Otherwise fails with a ValidationException. Deleting the baseline run clears the baseline.
   * @public
   */
  baselineRunId?: string | undefined;
}

/**
 * @public
 */
export interface UpdateExperimentOutput {
  /**
   * The updated details of the experiment.
   * @public
   */
  experiment: ExperimentDetails | undefined;
}

/**
 * @public
 */
export interface GetAccessGrantInput {
  /**
   * The ID of the access grant to retrieve.
   * @public
   */
  grantId: string | undefined;
}

/**
 * @public
 */
export interface GetAccessGrantOutput {
  /**
   * The full details of the access grant.
   * @public
   */
  accessGrant: AccessGrant | undefined;
}

/**
 * @public
 */
export interface GetAccessProfileInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The unique ID of the access profile.
   * @public
   */
  profileId: string | undefined;
}

/**
 * @public
 */
export interface GetAccessProfileOutput {
  /**
   * The access profile.
   * @public
   */
  accessProfile: AccessProfile | undefined;
}

/**
 * @public
 */
export interface GetAlertInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The alert to retrieve.
   * @public
   */
  alertId: string | undefined;
}

/**
 * @public
 */
export interface GetAlertOutput {
  /**
   * The full alert entity.
   * @public
   */
  alert: Alert | undefined;
}

/**
 * Key-value filter used for tags and attributes filtering.
 * Multiple KeyFilters are AND'ed. Multiple values within a single KeyFilter are OR'ed.
 * Values support pattern syntax: exact, negation (!value), wildcard (*value*, value*, *value).
 * @public
 */
export interface KeyFilter {
  /**
   * The tag or attribute key to filter on.
   * @public
   */
  key: string | undefined;

  /**
   * The values to match for this key, OR'ed together. Each supports exact,
   * negation (!value), and wildcard (*value*, value*, *value) syntax.
   * @public
   */
  values?: string[] | undefined;
}

/**
 * Criteria for filtering edges in a context graph query.
 * @public
 */
export interface EdgeFilters {
  /**
   * Match only the edge with this identifier.
   * @public
   */
  edgeId?: string | undefined;

  /**
   * Match only edges originating from this node identifier.
   * @public
   */
  from?: string | undefined;

  /**
   * Match only edges pointing to this node identifier.
   * @public
   */
  to?: string | undefined;

  /**
   * Match only edges of this relationship kind.
   * @public
   */
  edgeType?: EdgeType | undefined;

  /**
   * Match edges carrying any of these operations.
   * @public
   */
  operations?: string[] | undefined;

  /**
   * Match edges by their OpenTelemetry (OTel) telemetry attributes. Not yet enforced:
   * currently accepted but ignored (does not filter), matching
   * nodeFilters.telemetryAttributes.
   * @public
   */
  telemetryAttributes?: KeyFilter[] | undefined;

  /**
   * Match edges contributed by any of these discovery sources.
   * @public
   */
  sources?: Source[] | undefined;
}

/**
 * Criteria for selecting nodes in a context graph query.
 * @public
 */
export interface NodeFilters {
  /**
   * Match only the node with this identifier.
   * @public
   */
  nodeId?: string | undefined;

  /**
   * Match only nodes of this type.
   * @public
   */
  nodeType?: NodeType | undefined;

  /**
   * Match only nodes with this name.
   * @public
   */
  name?: string | undefined;

  /**
   * Match nodes by the tags on the underlying resource.
   * @public
   */
  tags?: KeyFilter[] | undefined;

  /**
   * Match nodes by their OpenTelemetry (OTel) telemetry attributes.
   * @public
   */
  telemetryAttributes?: KeyFilter[] | undefined;

  /**
   * Match nodes in any of these regions.
   * @public
   */
  region?: string[] | undefined;

  /**
   * Match nodes on any of these cloud providers.
   * @public
   */
  cloudProvider?: string[] | undefined;

  /**
   * Match nodes discovered from telemetry produced by any of these accounts.
   * @public
   */
  sourceAccountId?: string[] | undefined;

  /**
   * Match nodes in any of these logical service groupings.
   * @public
   */
  namespace?: string[] | undefined;

  /**
   * Match nodes of any of these categories.
   * @public
   */
  category?: NodeCategory[] | undefined;

  /**
   * Match nodes observed in any of these deployment environments.
   * @public
   */
  stage?: string[] | undefined;

  /**
   * Match nodes contributed by any of these discovery sources.
   * @public
   */
  sources?: Source[] | undefined;
}

/**
 * The request for retrieving a slice of the context graph.
 * @public
 */
export interface GetContextGraphInput {
  /**
   * Criteria restricting which nodes are returned.
   * @public
   */
  nodeFilters?: NodeFilters | undefined;

  /**
   * Criteria restricting which edges are returned.
   * @public
   */
  edgeFilters?: EdgeFilters | undefined;

  /**
   * Start of the time range (UTC), inclusive.
   * @public
   */
  startTime: Date | undefined;

  /**
   * End of the time range (UTC), inclusive.
   * @public
   */
  endTime: Date | undefined;

  /**
   * How many hops to traverse out from the nodes matched by nodeFilters. 0 returns
   * only the matched nodes themselves.
   * @public
   */
  depth?: number | undefined;

  /**
   * The maximum number of nodes to return in a single page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The maximum number of edges to return per node, bounding the fan-out of a
   * densely connected node.
   * @public
   */
  maxEdgesPerNode?: number | undefined;

  /**
   * Whether to return the metadata block, semantics included, on each node and
   * edge. Off by default because it costs an extra lookup per returned node.
   * @public
   */
  includeMetadata?: boolean | undefined;

  /**
   * Pagination token from a previous response, to retrieve the next page.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Additive traffic counters accumulated over an edge's observation window. Which
 * counters are populated depends on what produced the edge.
 * @public
 */
export interface EdgeTrafficStats {
  /**
   * Total bytes observed across the edge.
   * @public
   */
  bytes?: number | undefined;

  /**
   * Total packets observed across the edge.
   * @public
   */
  packets?: number | undefined;

  /**
   * Total network flows observed across the edge.
   * @public
   */
  flows?: number | undefined;

  /**
   * Total bytes sent to the destination.
   * @public
   */
  sentBytes?: number | undefined;

  /**
   * Total bytes received from the destination.
   * @public
   */
  receivedBytes?: number | undefined;
}

/**
 * Edge attributes promoted out of the flat attribute map onto typed members.
 * Which members are present depends entirely on what produced the edge, so most
 * edges carry only a few of them.
 * @public
 */
export interface EdgeProperties {
  /**
   * The IANA protocol name for the observed network traffic, such as "tcp".
   * @public
   */
  protocol?: string | undefined;

  /**
   * The source port of the observed traffic. May be a placeholder when the
   * port is unknown.
   * @public
   */
  sourcePort?: string | undefined;

  /**
   * The destination port of the observed traffic. May be a placeholder when
   * the port is unknown.
   * @public
   */
  destinationPort?: string | undefined;

  /**
   * Whether the observed network flow was denied. Absent means the edge was
   * not derived from network flow data, which is not the same as allowed.
   * @public
   */
  blocked?: boolean | undefined;

  /**
   * The error code returned when the call was attempted and refused. Its
   * presence means the edge exists but the dependency is failing.
   * @public
   */
  errorCode?: string | undefined;

  /**
   * The HTTP status code observed on the request. Distinct from errorCode.
   * @public
   */
  httpStatusCode?: string | undefined;

  /**
   * The HTTP method observed on the request.
   * @public
   */
  httpMethod?: string | undefined;

  /**
   * Whether the caller was an AWS service principal rather than a user or
   * role. Absent means the edge was not derived from a source that reports it.
   * @public
   */
  serviceInitiated?: boolean | undefined;

  /**
   * Traffic counters accumulated over the edge's observation window.
   * @public
   */
  trafficStats?: EdgeTrafficStats | undefined;
}

/**
 * One LOGS query selector block on a node. The `attributes` map's keys are AND'd; each selects with
 * `col = value`. Deliberately RAW/un-normalized so the selector matches the store, not the node's
 * merged identity.
 * @public
 */
export interface LogMetadata {
  /**
   * One LOGS query-selector block: an exact log-store column mapped to the raw value it carries,
   * so the selector matches the emitted signal. Keys are store column names, not bare attribute
   * names. Every block carries "@logGroupName"; alongside it a block carries either the entity
   * columns ("`@entities`.KeyAttributes.Name", ".Type", ".Environment",
   * "`@entities`.Attributes.PlatformType") or OTel columns
   * ("resource.attributes['service.name']", "resource.attributes['service.namespace']",
   * "resource.attributes['cloud.provider'|'cloud.account.id'|'cloud.region']"). A dimension seen
   * under several values — several log groups, or a service under two namespaces — becomes
   * several blocks with the same columns and different values, to be OR'd together.
   * @public
   */
  attributes?: Record<string, string> | undefined;
}

/**
 * The meaning and unit of a single metric.
 * @public
 */
export interface MetricSemantics {
  /**
   * Human-readable description of what the metric measures.
   * @public
   */
  description?: string | undefined;

  /**
   * The unit the metric is reported in.
   * @public
   */
  unit?: string | undefined;
}

/**
 * A single metric observed on a context graph node or edge.
 * @public
 */
export interface MetricMetadata {
  /**
   * The metric name as emitted, such as "Duration".
   * @public
   */
  name?: string | undefined;

  /**
   * The statistic to chart or alarm on, such as "p99" or "Sum". Free-form and
   * frequently absent.
   * @public
   */
  preferredStat?: string | undefined;

  /**
   * OTel metric kind: "gauge", "sum", "histogram", "exponential_histogram", or "summary"
   * (CloudWatch-vended metrics carry the same kinds). Absent when the producer did not
   * report one.
   * @public
   */
  metricType?: string | undefined;

  /**
   * Per-metric qualifying attributes used to query this metric's telemetry. Keys are the
   * metric store's own label names, not bare OTel attribute names: service identity arrives
   * as "@resource.service.name" and "@resource.service.namespace", and the instrumentation
   * scope as "@instrumentation.@name". Span-derived metrics can additionally carry the service
   * as a bare data point "service.name" label. Cloud provider, account and region are not
   * repeated per metric — read those from the node. Values are RAW, deliberately NOT the node's
   * merged identity, so a selector built from them matches the emitted series. A merged node
   * can carry different values per metric, which is why these live here rather than on the
   * node.
   * @public
   */
  attributes?: Record<string, string> | undefined;

  /**
   * What the metric means and the unit it is reported in.
   * @public
   */
  semantics?: MetricSemantics | undefined;

  /**
   * Aggregation temporality for the selected metric stream represented by this metadata entry.
   * Present when known, including cumulative for OTel Summary metrics. Absent for Gauge metrics
   * or when the information is unavailable.
   * @public
   */
  aggregationTemporality?: MetricAggregationTemporality | undefined;

  /**
   * Whether the selected Sum metric stream represented by this metadata entry is a non-negative
   * accumulation. Absent for metrics other than Sum or when the information is unavailable.
   * @public
   */
  monotonicity?: MetricMonotonicity | undefined;

  /**
   * Names of the operations this metric measures. Each is a key in the node's
   * `operationDetails`, whose identifier sets select that operation on this metric.
   * Absent when the metric measures no operation or when the association is unknown.
   * @public
   */
  operations?: string[] | undefined;
}

/**
 * One exact Profile query selector on a context graph node.
 * @public
 */
export interface ProfileMetadata {
  /**
   * One Profile query selector block. The Profile query API ANDs all attributes in the block.
   * @public
   */
  attributes?: Record<string, string> | undefined;
}

/**
 * Semantic description of the service a context graph node represents.
 * @public
 */
export interface NodeSemantics {
  /**
   * What the service does.
   * @public
   */
  purpose?: string | undefined;

  /**
   * The primary programming language the service is written in.
   * @public
   */
  language?: string | undefined;

  /**
   * The application framework the service is built on.
   * @public
   */
  framework?: string | undefined;

  /**
   * The kind of workload the service is.
   * @public
   */
  kind?: string | undefined;

  /**
   * The source repository the service is built from.
   * @public
   */
  repository?: string | undefined;
}

/**
 * One TRACES query selector block on a node/edge (see LogMetadata).
 * @public
 */
export interface TraceMetadata {
  /**
   * One TRACES query-selector block: an exact span-store column mapped to the raw value it
   * carries. Keys are store column names, not bare attribute names — the service identity and
   * cloud dimensions arrive as "resource.attributes['service.name']",
   * "resource.attributes['service.namespace']", "resource.attributes['cloud.provider']",
   * "resource.attributes['cloud.account.id']", "resource.attributes['cloud.region']" and
   * "resource.attributes['deployment.environment']", and span-level identity as
   * "attributes['aws.local.service']" and "attributes['aws.local.environment']". Not every
   * column is present on every block; which ones appear depends on what the span carried.
   * @public
   */
  attributes?: Record<string, string> | undefined;
}

/**
 * Descriptive information about a context graph node or edge, as opposed to its
 * identity and structure. Returned only when the request sets includeMetadata.
 * @public
 */
export interface Metadata {
  /**
   * The metrics observed on the element.
   * @public
   */
  metrics?: MetricMetadata[] | undefined;

  /**
   * Semantic description of the node. Absent on an edge, because semantics
   * describe a service rather than a relationship.
   * @public
   */
  semantics?: NodeSemantics | undefined;

  /**
   * LOGS query selectors: a list of blocks to OR together, each block an AND of exact store
   * column to raw value. Present on node metadata only — edges carry trace selectors. Returned
   * when the request sets includeMetadata.
   * @public
   */
  logs?: LogMetadata[] | undefined;

  /**
   * TRACES query selectors, same block shape as the logs selectors. Present on both node and
   * edge metadata. Returned when the request sets includeMetadata.
   * @public
   */
  traces?: TraceMetadata[] | undefined;

  /**
   * Profile query selectors. Attributes within one block are ANDed, and blocks are ORed.
   * Present on nodes only. Label names and values match the Profile query API exactly.
   * Returned when the request sets includeMetadata.
   * @public
   */
  profiles?: ProfileMetadata[] | undefined;
}

/**
 * A directed edge in the context graph connecting two nodes.
 * @public
 */
export interface Edge {
  /**
   * The unique identifier of the edge within the context graph.
   * @public
   */
  edgeId?: string | undefined;

  /**
   * The node identifier the edge originates from.
   * @public
   */
  from?: string | undefined;

  /**
   * The node identifier the edge points to.
   * @public
   */
  to?: string | undefined;

  /**
   * The kind of relationship the edge represents.
   * @public
   */
  edgeType?: EdgeType | undefined;

  /**
   * The operations observed on this edge.
   * @public
   */
  operations?: string[] | undefined;

  /**
   * Attributes promoted out of the flat attribute map onto typed members. Which
   * members are present depends on what produced the edge.
   * @public
   */
  edgeProperties?: EdgeProperties | undefined;

  /**
   * The edge's OpenTelemetry (OTel) attributes, as emitted by telemetry. A key
   * promoted onto an `edgeProperties` member is removed here, so no value appears twice.
   * @public
   */
  telemetryAttributes?: Record<string, string> | undefined;

  /**
   * The kinds of telemetry signal observed on this edge.
   * @public
   */
  signalTypes?: Signal[] | undefined;

  /**
   * The discovery sources that contributed this edge.
   * @public
   */
  sources?: Source[] | undefined;

  /**
   * Descriptive metadata about the edge. Present only when the request sets
   * includeMetadata.
   * @public
   */
  metadata?: Metadata | undefined;

  /**
   * When this edge was first observed (UTC), at minute granularity. For an edge
   * that merged across sources, this is the earliest value any source reported.
   * @public
   */
  firstObservedAt?: Date | undefined;

  /**
   * When this edge was most recently observed (UTC), at minute granularity. For an
   * edge that merged across sources, this is the latest value any source reported.
   * @public
   */
  lastObservedAt?: Date | undefined;
}

/**
 * Node identity attributes promoted out of the flat attribute map onto typed
 * members. The first four are part of the node's merge key, so a node that merged
 * across sources reports one resolved value for each.
 * @public
 */
export interface NodeProperties {
  /**
   * The region the node runs in. Falls back to the region the telemetry was
   * ingested from when the node does not report one.
   * @public
   */
  region?: string | undefined;

  /**
   * The cloud provider hosting the node, resolved from the reported provider,
   * platform, or vendor namespace, and defaulting to "aws".
   * @public
   */
  cloudProvider?: string | undefined;

  /**
   * The account that produced the telemetry this node was discovered from.
   * @public
   */
  sourceAccountId?: string | undefined;

  /**
   * The logical service grouping the node belongs to. This is not a metric
   * namespace.
   * @public
   */
  namespace?: string | undefined;

  /**
   * What kind of thing the node is, coarser than nodeType.
   * @public
   */
  category?: NodeCategory | undefined;

  /**
   * The node's deployment environment. A node may be observed in several; this is
   * the highest-precedence one. Match any of them with NodeFilters.stage.
   * @public
   */
  stage?: string | undefined;
}

/**
 * A node in the context graph representing a service, resource, or remote service.
 * @public
 */
export interface Node {
  /**
   * The unique identifier of the node within the context graph.
   * @public
   */
  nodeId?: string | undefined;

  /**
   * Whether the node is a service, a resource, or a remote service.
   * @public
   */
  nodeType?: NodeType | undefined;

  /**
   * The primary display name of the node.
   * @public
   */
  name?: string | undefined;

  /**
   * Other names this node was observed under. A node that merged across sources
   * reports one resolved name, and the names it was merged away from appear here.
   * @public
   */
  alternateNames?: string[] | undefined;

  /**
   * The tags observed on the underlying resource.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Identity attributes promoted out of the flat attribute map onto typed members.
   * @public
   */
  nodeProperties?: NodeProperties | undefined;

  /**
   * The node's OpenTelemetry (OTel) attributes, as emitted by telemetry — the raw
   * values, as opposed to the normalized `nodeProperties`. A key promoted onto a
   * `nodeProperties` member is removed here, so no value appears twice.
   * @public
   */
  telemetryAttributes?: Record<string, string> | undefined;

  /**
   * The operations observed on this node, keyed by operation name. Each value
   * lists the dimension sets that identify the metric series for that operation.
   * @public
   */
  operationDetails?: Record<string, Record<string, string>[]> | undefined;

  /**
   * The kinds of telemetry signal observed on this node.
   * @public
   */
  signalTypes?: Signal[] | undefined;

  /**
   * The discovery sources that contributed this node.
   * @public
   */
  sources?: Source[] | undefined;

  /**
   * Descriptive metadata about the node. Present only when the request sets
   * includeMetadata.
   * @public
   */
  metadata?: Metadata | undefined;

  /**
   * When this node was first observed (UTC), at minute granularity. For a node
   * that merged across sources, this is the earliest value any source reported.
   * @public
   */
  firstObservedAt?: Date | undefined;

  /**
   * When this node was most recently observed (UTC), at minute granularity. For a
   * node that merged across sources, this is the latest value any source reported.
   * @public
   */
  lastObservedAt?: Date | undefined;

  /**
   * Outbound edges originating from this node. Each edge carries its `from`.
   * @public
   */
  edges?: Edge[] | undefined;
}

/**
 * The response containing the requested slice of the context graph.
 * @public
 */
export interface GetContextGraphOutput {
  /**
   * The page of nodes matching the request. This is the paginated collection.
   * @public
   */
  nodes: Node[] | undefined;

  /**
   * Pagination token for the next page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface GetDomainInput {
  /**
   * The unique ID of the domain.
   * @public
   */
  domainId: string | undefined;
}

/**
 * @public
 */
export interface GetDomainOutput {
  /**
   * The details of the domain.
   * @public
   */
  domain: Domain | undefined;
}

/**
 * @public
 */
export interface GetDomainAccessGrantForOrganizationInput {
  /**
   * The ID of the access grant to retrieve.
   * @public
   */
  grantId: string | undefined;
}

/**
 * @public
 */
export interface GetDomainAccessGrantForOrganizationOutput {
  /**
   * The retrieved organization access grant.
   * @public
   */
  accessGrant: OrganizationAccessGrant | undefined;
}

/**
 * @public
 */
export interface GetDomainForOrganizationInput {
  /**
   * The ID of the organization domain.
   * @public
   */
  domainId: string | undefined;
}

/**
 * @public
 */
export interface GetDomainForOrganizationOutput {
  /**
   * The details of the organization domain.
   * @public
   */
  organizationDomain: OrganizationDomain | undefined;
}

/**
 * The request for retrieving a single integration.
 * @public
 */
export interface GetIntegrationInput {
  /**
   * Identifies the integration to return — exactly one of integrationId,
   * integrationArn, or integrationName.
   * @public
   */
  identifier: IntegrationIdentifier | undefined;
}

/**
 * The response containing the requested integration.
 * @public
 */
export interface GetIntegrationOutput {
  /**
   * The details of the requested integration.
   * @public
   */
  integration: Integration | undefined;
}

/**
 * The request for retrieving the intelligence configuration of the calling account.
 * @public
 */
export interface GetIntelligenceConfigurationInput {}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * The routing filter of a notification target, a list of services and a minimum
 * severity. An observation reaches the target only when the service list is empty or
 * absent or the observation names a listed service, and the minimum is absent or the
 * observation's severity is at or above it. An absent filter, or a filter with neither
 * member set, places no restriction on the target. Any other member is rejected.
 * @public
 */
export interface IntelligenceNotificationFilter {
  /**
   * The services whose observations reach this target. The observation reaches the
   * target when any of its affected service names equals a listed name, ignoring case.
   * An observation can name several services, and one match is enough. An observation
   * with no affected services matches no list. Empty or absent means all services.
   * Each name is 1 to 256 characters with no leading or trailing whitespace, and two
   * names that differ only in case are rejected as duplicates. Names are stored as
   * given and are not checked against the account's services.
   * @public
   */
  services?: string[] | undefined;

  /**
   * The lowest severity that reaches this target. The observation reaches the target
   * when its severity, ranked LOW below MEDIUM below HIGH, is at or above this value. Absent means all severities. LOW has the same effect
   * as absent.
   * @public
   */
  minimumSeverity?: ObservationSeverity | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * A destination for Intelligence notifications.
 * @public
 */
export interface IntelligenceNotificationTarget {
  /**
   * The kind of destination.
   * @public
   */
  type: IntelligenceNotificationTargetType | undefined;

  /**
   * For slack and pagerduty, the ARN of the connected integration, as returned by
   * ListIntegrations, in the account and Region of the configuration. This is the
   * integration ARN, not a channel or service ARN. For sns, the ARN of a standard SNS
   * topic in the same partition and Region, in any account. At most 1011 characters, the
   * AWS-wide ARN limit.
   * @public
   */
  arn: string | undefined;

  /**
   * Target-specific metadata. The accepted keys depend on type, and any other key
   * is rejected with ValidationException.
   *
   * - slack: channel (required), the Slack channel name, and channelId (optional), the
   *   Slack channel identifier. When a target is added, the service resolves the channel
   *   name to its identifier and stores it as channelId, and notifications are posted to
   *   that identifier, so renaming the channel does not break the target. A channel the
   *   integration's app cannot see is rejected. A channelId sent with a new target must
   *   identify the named channel. No other key is accepted.
   * - pagerduty: service_name (required), the exact, case-sensitive name of the
   *   PagerDuty service or event orchestration to page, and the optional keys
   *   serviceId (the PagerDuty service identifier), class, group, and component. No
   *   other key is accepted.
   * - sns: absent or empty. No key is accepted.
   * @public
   */
  metadata?: Record<string, string> | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * One notification target stored on the Intelligence configuration, with its
 * service-assigned identifier.
 * @public
 */
export interface IntelligenceNotificationTargetEntry {
  /**
   * The identifier the service assigns to the entry when it is first saved. Omit it
   * on a new entry. To keep an existing entry, echo its targetId and its target
   * unchanged; its filter may change. An entry whose targetId is not stored on the
   * configuration, or whose target differs from the stored target for that targetId,
   * is rejected.
   * @public
   */
  targetId?: string | undefined;

  /**
   * The destination.
   * @public
   */
  target: IntelligenceNotificationTarget | undefined;

  /**
   * The routing filter that selects which notifications reach this target. Optional.
   * The filter sent with an entry replaces the stored one, and an entry sent without
   * filter has no filter, so to keep an existing entry's filter, send it back with the
   * entry. Unlike target, the filter of an existing entry may change, and a change to
   * it is a change to notificationTargets.
   * @public
   */
  filter?: IntelligenceNotificationFilter | undefined;
}

/**
 * The intelligence configuration for the calling account.
 * @public
 */
export interface GetIntelligenceConfigurationOutput {
  /**
   * The AWS account ID this configuration applies to.
   * @public
   */
  accountId: string | undefined;

  /**
   * Whether Observations, which detects anomalies and correlates them into observations,
   * is enabled for the account. It is false when the account has not enabled it.
   *
   * Observations is in preview release and is subject to change.
   * @public
   */
  intelligenceEnabled?: boolean | undefined;

  /**
   * The currently active KMS key ARN for customer-managed encryption, if configured.
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * ISO-8601 timestamp of the last update.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * ISO-8601 timestamp of initial creation.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The destinations Intelligence notifications are sent to. Every entry carries
   * its service-assigned targetId.
   *
   * Observations is in preview release and is subject to change.
   * @public
   */
  notificationTargets?: IntelligenceNotificationTargetEntry[] | undefined;

  /**
   * The automatic-investigation entries for the account in this Region. Absent or
   * empty means automatic investigations are off.
   *
   * Observations is in preview release and is subject to change.
   * @public
   */
  autoInvestigations?: AutoInvestigationEntry[] | undefined;
}

/**
 * @public
 */
export interface GetLookupRequest {
  /**
   * The id of the lookup table to return.
   * @public
   */
  identifier: string | undefined;
}

/**
 * @public
 */
export interface GetLookupResponse {
  /**
   * The name of the lookup table.
   * @public
   */
  name: string | undefined;

  /**
   * The ARN of the lookup table.
   * @public
   */
  arn: string | undefined;

  /**
   * The description of the lookup table.
   * @public
   */
  description?: string | undefined;

  /**
   * The column names, in header order.
   * @public
   */
  columns: string[] | undefined;

  /**
   * The number of data rows, excluding the CSV header record.
   * @public
   */
  rowCount: number | undefined;

  /**
   * The size in bytes of the CSV content the table was last written from.
   * @public
   */
  sizeBytes: number | undefined;

  /**
   * The ARN of the customer managed KMS key the lookup table's content is
   * encrypted with, if one was supplied when the table was created.
   * @public
   */
  kmsKeyArn?: string | undefined;

  /**
   * The timestamp when the lookup table was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the lookup table's content was last written.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface GetLookupDataRequest {
  /**
   * The id of the lookup table whose content to return.
   * @public
   */
  identifier: string | undefined;
}

/**
 * @public
 */
export interface GetLookupDataResponse {
  /**
   * The content of the lookup table in CSV: a header record of the column
   * names, then one record per row.
   * @public
   */
  rows: string | undefined;
}

/**
 * @public
 */
export interface GetOmniDashboardInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The unique ID of the dashboard.
   * @public
   */
  dashboardId: string | undefined;
}

/**
 * @public
 */
export interface GetOmniDashboardOutput {
  /**
   * The dashboard.
   * @public
   */
  omniDashboard: OmniDashboard | undefined;
}

/**
 * @public
 */
export interface GetOmniSloInput {
  /**
   * The unique ID of the space that owns the SLO.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The identifier of the SLO to retrieve.
   * @public
   */
  sloId: string | undefined;
}

/**
 * @public
 */
export interface GetOmniSloOutput {
  /**
   * The full SLO entity, including its current state.
   * @public
   */
  slo: OmniSlo | undefined;
}

/**
 * @public
 */
export interface GetSpaceInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;
}

/**
 * @public
 */
export interface GetSpaceOutput {
  /**
   * The details of the space.
   * @public
   */
  space: Space | undefined;
}

/**
 * Identifies what the credentials are for: either an existing space, or a target
 * account in a domain. Specify spaceId, or both domainId and targetAccountId.
 * @public
 */
export interface SpaceCredentialRequestContext {
  /**
   * The ID of an existing space to return credentials for.
   * @public
   */
  spaceId?: string | undefined;

  /**
   * The ID of the domain, when returning credentials for a target account that
   * does not yet have a space.
   * @public
   */
  domainId?: string | undefined;

  /**
   * The ID of the target member account. Required when domainId is set.
   * @public
   */
  targetAccountId?: string | undefined;
}

/**
 * @public
 */
export interface GetSpaceCredentialsForOrganizationInput {
  /**
   * Context for credential resolution.
   * @public
   */
  context: SpaceCredentialRequestContext | undefined;

  /**
   * Selects which member-account credential to return.
   * @public
   */
  credentialType: OrganizationCredentialType | undefined;
}

/**
 * @public
 */
export interface GetSpaceCredentialsForOrganizationOutput {
  /**
   * The temporary AWS credentials for the space.
   * @public
   */
  credentials: AwsCredentials | undefined;
}

/**
 * One requested scope: an explicit list of actions for one service. All actions in an
 * entry share one service prefix. The same service may appear in more than one entry.
 * @public
 */
export interface DataAccessTarget {
  /**
   * The actions of one service, each with its service prefix, for example "logs:StartQuery".
   * @public
   */
  actions: string[] | undefined;
}

/**
 * @public
 */
export interface GetSpaceDataAccessInput {
  /**
   * The unique ID of the space to return credentials for.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The actions to include in the credentials, grouped by service.
   * @public
   */
  targetScopes: DataAccessTarget[] | undefined;

  /**
   * The lifetime of the credentials, in seconds. Defaults to 3600.
   * @public
   */
  durationSeconds?: number | undefined;

  /**
   * Caller-supplied key-value pairs that are recorded for auditing. They do not
   * affect authorization or the permissions of the credentials.
   * @public
   */
  auditContext?: Record<string, string> | undefined;
}

/**
 * @public
 */
export interface GetSpaceDataAccessOutput {
  /**
   * The temporary AWS credentials for the space.
   * @public
   */
  credentials: AwsCredentials | undefined;
}

/**
 * @public
 */
export interface GetTelemetryQueryResultsRequest {
  /**
   * The unique ID of the query.
   * @public
   */
  queryId: string | undefined;

  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of result rows to return per page.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Indicates whether a query returned partial results.
 * @public
 */
export interface PartialResults {
  /**
   * True when the query returned partial results (some data could not be read).
   * @public
   */
  partialResultsDetected?: boolean | undefined;
}

/**
 * Statistics about a telemetry query execution.
 * @public
 */
export interface QueryStatistics {
  /**
   * The number of bytes scanned by the query.
   * @public
   */
  bytesScanned?: number | undefined;

  /**
   * The percentage of the query that has completed.
   * @public
   */
  percentComplete?: number | undefined;

  /**
   * The total number of records scanned.
   * @public
   */
  recordsScanned?: number | undefined;

  /**
   * The number of records that matched the query criteria.
   * @public
   */
  recordsMatched?: number | undefined;

  /**
   * Information about whether the query returned partial results.
   * @public
   */
  partialResults?: PartialResults | undefined;
}

/**
 * @public
 */
export interface GetTelemetryQueryResultsResponse {
  /**
   * The current execution status of the query.
   * @public
   */
  status: QueryStatus | undefined;

  /**
   * The result rows returned by the query.
   * @public
   */
  rows?: Record<string, string>[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Statistics about the query execution.
   * @public
   */
  statistics?: QueryStatistics | undefined;
}

/**
 * @public
 */
export interface GetViewRequest {
  /**
   * The name of the view.
   * @public
   */
  name: string | undefined;
}

/**
 * @public
 */
export interface GetViewResponse {
  /**
   * The name of the view.
   * @public
   */
  name: string | undefined;

  /**
   * The ownership category of the view.
   * @public
   */
  type: ViewType | undefined;

  /**
   * The description of the view.
   * @public
   */
  description?: string | undefined;

  /**
   * The SQL query that defines the view.
   * @public
   */
  definition: string | undefined;

  /**
   * The timestamp when the view was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the view was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The ARN of the view.
   * @public
   */
  arn: string | undefined;
}

/**
 * @public
 */
export interface ListAccessGrantsInput {
  /**
   * Filter by domain ID.
   * @public
   */
  domainId?: string | undefined;

  /**
   * Filter by space ID.
   * @public
   */
  spaceId?: string | undefined;

  /**
   * Filter by principal ID.
   * @public
   */
  principalId?: string | undefined;

  /**
   * Filter by principal type.
   * @public
   */
  principalType?: AccessGrantPrincipalType | undefined;

  /**
   * Filter by permission level.
   * @public
   */
  permission?: AccessGrantPermission | undefined;

  /**
   * A token to retrieve the next page of results. Supply the same filters used
   * on the request that returned it. Tokens expire after 24 hours.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of access grants to return per page. Defaults to 100.
   * A page can contain fewer results than this value even when more results
   * remain; continue while nextToken is present.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAccessGrantsOutput {
  /**
   * The list of access grant summaries.
   * @public
   */
  items: AccessGrantSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAccessProfilesInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of access profiles to return per page. Defaults to 100.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAccessProfilesOutput {
  /**
   * The list of access profile summaries.
   * @public
   */
  items: AccessProfileSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListAlertsInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * Filter criteria narrowing which alerts are returned. All members are
   * optional; the three name/id filters are mutually exclusive.
   * @public
   */
  filterCriteria?: AlertFilterCriteria | undefined;

  /**
   * The field to sort results by.
   * @public
   */
  sortBy?: AlertSortField | undefined;

  /**
   * The order in which to sort results.
   * @public
   */
  sortOrder?: AlertSortOrder | undefined;

  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of alerts to return per page.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListAlertsOutput {
  /**
   * The list of alert summaries.
   * @public
   */
  items: AlertSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * Time range used to scope anomaly and observation queries.
 * The server validates that end is not before start; a ValidationException is
 * returned if both are provided and end &lt; start.
 * @public
 */
export interface IntelligenceTimeRange {
  /**
   * The inclusive start of the range.
   * @public
   */
  start?: Date | undefined;

  /**
   * The inclusive end of the range.
   * @public
   */
  end?: Date | undefined;
}

/**
 * Input filters for the ListAnomalies operation.
 * @public
 */
export interface ListAnomaliesInput {
  /**
   * Time window to scope the anomaly search.
   * @public
   */
  timeRange?: IntelligenceTimeRange | undefined;

  /**
   * Filter by service names.
   * @public
   */
  services?: string[] | undefined;

  /**
   * Filter by signal types (e.g. logs, metrics, traces).
   * @public
   */
  signalTypes?: AnomalySignalType[] | undefined;

  /**
   * Maximum number of anomalies to return per page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Pagination token from a previous response.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Filter by severity level. Anomaly severities are lowercase, so send "high", not
   * "HIGH". One level only; there is no severity list and no minimum-severity filter.
   * @public
   */
  severity?: Severity | undefined;

  /**
   * Filter by the accounts that produced the signal.
   * @public
   */
  sourceAccountId?: string[] | undefined;

  /**
   * Optional batch-get filter. When set, anomalies are fetched by ID
   * under the caller's account. Pagination still applies: maxResults bounds
   * the returned anomalies per page; nextToken cursors through the input
   * ID list. An ID that does not exist, or that the caller is not permitted
   * to read, is omitted from items; compare the IDs you requested against
   * the IDs returned across all pages to find them.
   *
   * anomalyIds is mutually exclusive with the other filters
   * (timeRange, services, signalTypes, severity, sourceAccountId) — passing
   * any of them alongside anomalyIds returns a ValidationException. Use a
   * follow-up ListAnomalies call without anomalyIds for filtered queries.
   * @public
   */
  anomalyIds?: string[] | undefined;
}

/**
 * Output of the ListAnomalies operation.
 * @public
 */
export interface ListAnomaliesOutput {
  /**
   * The anomalies matching the request, up to maxResults.
   * @public
   */
  items: Anomaly[] | undefined;

  /**
   * Opaque cursor for fetching the next page of results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainAccessGrantsForOrganizationInput {
  /**
   * Filter by domain ID.
   * @public
   */
  domainId?: string | undefined;

  /**
   * Filter by principal ID.
   * @public
   */
  principalId?: string | undefined;

  /**
   * Filter by principal type.
   * @public
   */
  principalType?: OrganizationGrantPrincipalType | undefined;

  /**
   * Filter by permission level.
   * @public
   */
  permission?: OrganizationGrantPermission | undefined;

  /**
   * A token to retrieve the next page of results. Supply the same filters used
   * on the request that returned it. Tokens expire after 24 hours.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of access grants to return per page. Defaults to 100.
   * A page can contain fewer results than this value even when more results
   * remain; continue while nextToken is present.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary of an organization access grant. Call
 * GetDomainAccessGrantForOrganization for the full grant.
 * @public
 */
export interface OrganizationAccessGrantSummary {
  /**
   * The unique ID of the access grant.
   * @public
   */
  grantId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the access grant.
   * @public
   */
  grantArn: string | undefined;

  /**
   * A name that identifies the access grant.
   * @public
   */
  name?: string | undefined;

  /**
   * The ID of the organization domain the grant belongs to.
   * @public
   */
  domainId: string | undefined;

  /**
   * The principal receiving the grant.
   * @public
   */
  principal: OrganizationAccessGrantPrincipal | undefined;

  /**
   * The permission granted.
   * @public
   */
  permission: OrganizationGrantPermission | undefined;

  /**
   * Who manages the grant.
   * @public
   */
  grantType: AccessGrantType | undefined;

  /**
   * The timestamp when the access grant was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the access grant was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListDomainAccessGrantsForOrganizationOutput {
  /**
   * The list of organization access grant summaries.
   * @public
   */
  items: OrganizationAccessGrantSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListDomainsInput {
  /**
   * A token to retrieve the next page of results. Tokens expire after 24 hours.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of domains to return per page. Defaults to 100.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary of a domain. Call GetDomain for the full domain.
 * @public
 */
export interface DomainSummary {
  /**
   * The unique ID of the domain.
   * @public
   */
  domainId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the domain.
   * @public
   */
  domainArn?: string | undefined;

  /**
   * A name that identifies the domain.
   * @public
   */
  name?: string | undefined;

  /**
   * Identity Center instance ARN configured for the domain.
   * Absent for IAM-only domains.
   * @public
   */
  identityCenterInstanceArn?: string | undefined;

  /**
   * The Region where this domain was created.
   * @public
   */
  region?: string | undefined;

  /**
   * The timestamp when the domain was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the domain was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * Current status of the domain.
   * @public
   */
  status: DomainStatus | undefined;
}

/**
 * @public
 */
export interface ListDomainsOutput {
  /**
   * The list of domain summaries.
   * @public
   */
  items: DomainSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * The request for listing the integrations in an account.
 * @public
 */
export interface ListIntegrationsInput {
  /**
   * Returns only integrations of this provider type.
   * @public
   */
  integrationType?: IntegrationType | undefined;

  /**
   * Returns only integrations in this status.
   * @public
   */
  status?: IntegrationStatus | undefined;

  /**
   * Returns only the integration with this exact name.
   * @public
   */
  name?: string | undefined;

  /**
   * Pagination token from a previous response; omit for the first page.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Maximum number of integrations to return in one page.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * The response containing a page of integrations.
 * @public
 */
export interface ListIntegrationsOutput {
  /**
   * The page of integrations.
   * @public
   */
  items: Integration[] | undefined;

  /**
   * Pagination token for the next page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListLookupsRequest {
  /**
   * The maximum number of lookup tables to return per page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Summary information about a lookup table. Does not include the table's
 * content.
 * @public
 */
export interface LookupSummary {
  /**
   * The name of the lookup table.
   * @public
   */
  name: string | undefined;

  /**
   * The ARN of the lookup table.
   * @public
   */
  arn: string | undefined;

  /**
   * The description of the lookup table.
   * @public
   */
  description?: string | undefined;

  /**
   * The column names, in header order.
   * @public
   */
  columns: string[] | undefined;

  /**
   * The number of data rows, excluding the CSV header record.
   * @public
   */
  rowCount: number | undefined;

  /**
   * The size in bytes of the CSV content the table was last written from.
   * @public
   */
  sizeBytes: number | undefined;

  /**
   * The timestamp when the lookup table was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the lookup table's content was last written.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListLookupsResponse {
  /**
   * The list of lookup table summaries.
   * @public
   */
  items: LookupSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * Filters for listing observations.
 * @public
 */
export interface ObservationFilters {
  /**
   * Match observations in any of these statuses.
   * @public
   */
  status?: ObservationStatus[] | undefined;

  /**
   * Match observations at any of these severities.
   * @public
   */
  severity?: ObservationSeverity[] | undefined;

  /**
   * Match observations affecting any of these services.
   * @public
   */
  services?: string[] | undefined;

  /**
   * Match observations whose lifetime overlaps this range — those created at or
   * before end and last updated at or after start.
   * @public
   */
  timeRange?: IntelligenceTimeRange | undefined;
}

/**
 * The request for listing observations.
 * @public
 */
export interface ListObservationsInput {
  /**
   * Criteria restricting which observations are returned.
   * @public
   */
  filters?: ObservationFilters | undefined;

  /**
   * The maximum number of observations to return in a single page. Valid range is 1 to
   * 100. When omitted, the service defaults to 50.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Pagination token from a previous response, to retrieve the next page.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Optional batch-get filter. When set, observations are fetched by ID
   * under the caller's account. Pagination still applies: maxResults bounds
   * the returned observations per page; nextToken cursors through the input
   * ID list. An ID that does not exist, or that the caller is not permitted
   * to read, is omitted from items; compare the IDs you requested against
   * the IDs returned across all pages to find them.
   *
   * observationIds is mutually exclusive with filters: passing filters alongside
   * observationIds returns a ValidationException. Use a follow-up ListObservations
   * call without observationIds for filtered queries.
   * @public
   */
  observationIds?: string[] | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * A node affected by an observation.
 * @public
 */
export interface ObservationNode {
  /**
   * The display name of the affected node.
   * @public
   */
  name: string | undefined;

  /**
   * Whether the affected node is a service, a resource, or a remote service.
   * @public
   */
  nodeType: NodeType | undefined;

  /**
   * The account that owns the affected node.
   * @public
   */
  accountId: string | undefined;

  /**
   * Account where the signal was detected (may differ for centralized monitoring).
   * @public
   */
  sourceAccountId?: string | undefined;

  /**
   * The region the affected node is in.
   * @public
   */
  region: string | undefined;

  /**
   * The cloud provider hosting the affected node.
   * @public
   */
  cloudProvider: string | undefined;

  /**
   * The context graph identifier of the affected node, when the observation resolved
   * to a node already in the graph.
   * @public
   */
  nodeId?: string | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * A change that an observation cites as related.
 * @public
 */
export interface RelatedChange {
  /**
   * The identifier of the change.
   * @public
   */
  changeId: string | undefined;

  /**
   * When the change happened at its source.
   * @public
   */
  changedAt: Date | undefined;

  /**
   * The kind of change.
   * @public
   */
  type: RelatedChangeType | undefined;

  /**
   * The system that reported the change.
   * @public
   */
  source: string | undefined;

  /**
   * One line on what the change did.
   * @public
   */
  summary: string | undefined;

  /**
   * The node where the change happened, in the same shape as an affected node.
   * @public
   */
  node: ObservationNode | undefined;
}

/**
 * This data type is part of Observations, which is in preview release for Amazon
 * CloudWatch Omni and is subject to change.
 *
 * An issue that Observations raises from correlated anomalies.
 * @public
 */
export interface Observation {
  /**
   * The unique identifier of the observation.
   * @public
   */
  observationId: string | undefined;

  /**
   * The account the observation belongs to.
   * @public
   */
  accountId: string | undefined;

  /**
   * A short human-readable headline for the observation.
   * @public
   */
  title: string | undefined;

  /**
   * A human-readable summary of what was found.
   * @public
   */
  summary: string | undefined;

  /**
   * The severity assigned to the observation.
   * @public
   */
  severity: ObservationSeverity | undefined;

  /**
   * The current status of the observation.
   * @public
   */
  status: ObservationStatus | undefined;

  /**
   * The explanation of how the correlated anomalies led to this observation. It is either
   * plain text, or a JSON array written as a string, where each element is an object with
   * a statement and the anomalyIds that statement is based on, in the order of the
   * explanation. It is the array form only if it parses as a JSON array of objects, each
   * with a statement; any other value is plain text. The value can be empty.
   * @public
   */
  reasoning: string | undefined;

  /**
   * The identifiers of the anomalies this observation correlates. At most 100 are
   * listed: when it correlates more, the 100 most recent.
   * @public
   */
  anomalies: string[] | undefined;

  /**
   * The nodes this observation affects.
   * @public
   */
  affectedNodes?: ObservationNode[] | undefined;

  /**
   * The changes that the observation cites as related, oldest first. A change tied to more than
   * one node appears once for each node, with the same changeId. At most 50 are listed: when the
   * observation cites more, the 50 oldest. Absent when it cites none.
   * @public
   */
  relatedChanges?: RelatedChange[] | undefined;

  /**
   * When the observation was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * When the observation was last modified.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * The response containing the matching observations.
 * @public
 */
export interface ListObservationsOutput {
  /**
   * The observations matching the request, most recently updated first.
   * @public
   */
  items: Observation[] | undefined;

  /**
   * Pagination token for the next page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListOmniDashboardsInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * Filter to dashboards whose name starts with this prefix.
   * @public
   */
  namePrefix?: string | undefined;

  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of dashboards to return per page. Defaults to 100.
   * A page can contain fewer results than this value even when more results
   * remain; continue while nextToken is present.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary of a dashboard. Call GetOmniDashboard for the full dashboard.
 * @public
 */
export interface OmniDashboardSummary {
  /**
   * The unique ID of the dashboard.
   * @public
   */
  dashboardId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the dashboard.
   * @public
   */
  arn: string | undefined;

  /**
   * A name that identifies the dashboard.
   * @public
   */
  name: string | undefined;

  /**
   * The principal that created the dashboard.
   * @public
   */
  createdBy: string | undefined;

  /**
   * An optional description of the dashboard.
   * @public
   */
  description?: string | undefined;

  /**
   * The tags associated with the dashboard.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * The timestamp when the dashboard was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the dashboard was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListOmniDashboardsOutput {
  /**
   * The list of dashboard summaries.
   * @public
   */
  items: OmniDashboardSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Filters for ListOmniSlos. All members are optional, and each omitted member
 * is unconstrained. At most one of names, namePrefix and ids may be provided.
 * The remaining members combine with AND.
 * @public
 */
export interface SloFilterCriteria {
  /**
   * SLOs whose name starts with this prefix. Mutually exclusive with names
   * and ids.
   * @public
   */
  namePrefix?: string | undefined;

  /**
   * SLOs whose name exactly matches any entry. Mutually exclusive with
   * namePrefix and ids.
   * @public
   */
  names?: string[] | undefined;

  /**
   * SLOs whose sloId exactly matches any entry. Mutually exclusive with names
   * and namePrefix.
   * @public
   */
  ids?: string[] | undefined;

  /**
   * SLOs currently in any of these states.
   * @public
   */
  stateValue?: SloState[] | undefined;
}

/**
 * @public
 */
export interface ListOmniSlosInput {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * Filters that narrow which SLOs are returned. All members are optional;
   * the names, namePrefix and ids filters are mutually exclusive.
   * @public
   */
  filterCriteria?: SloFilterCriteria | undefined;

  /**
   * The field to sort results by. Defaults to NAME.
   * @public
   */
  sortBy?: SloSortField | undefined;

  /**
   * The order in which to sort results.
   * @public
   */
  sortOrder?: SloSortOrder | undefined;

  /**
   * A token to retrieve the next page of results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of SLOs to return per page. Defaults to 50.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * A summary of an SLO, returned by ListOmniSlos. It omits the definition; use
 * GetOmniSlo for it.
 * @public
 */
export interface OmniSloSummary {
  /**
   * The display name of the SLO.
   * @public
   */
  name: string | undefined;

  /**
   * The stable identifier of the SLO.
   * @public
   */
  sloId: string | undefined;

  /**
   * The ID of the space that owns the SLO.
   * @public
   */
  spaceId: string | undefined;

  /**
   * The service the SLO is about. Absent when the SLO has none.
   * @public
   */
  serviceAttributes?: SloServiceAttributes | undefined;

  /**
   * The target, warning ratio and time window of the SLO, so a list page can
   * show them without a GetOmniSlo per item.
   * @public
   */
  objective?: SloObjective | undefined;

  /**
   * The current state of the SLO. Absent when the SLO has not been evaluated yet.
   * @public
   */
  state?: SloStateInfo | undefined;

  /**
   * The timestamp when the SLO was last updated.
   * @public
   */
  updatedAt: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the SLO.
   * @public
   */
  sloArn: string | undefined;
}

/**
 * @public
 */
export interface ListOmniSlosOutput {
  /**
   * The SLO summaries on this page.
   * @public
   */
  items: OmniSloSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or absent if there are no
   * more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSpacesInput {
  /**
   * Filter by domain ID.
   * @public
   */
  domainId?: string | undefined;

  /**
   * A token to retrieve the next page of results. Supply the same filters used
   * on the request that returned it. Tokens expire after 24 hours.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of spaces to return per page. Defaults to 100.
   * A page can contain fewer results than this value even when more results
   * remain; continue while nextToken is present.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * Summary of a space. Call GetSpace for the full space.
 * @public
 */
export interface SpaceSummary {
  /**
   * The unique ID of the space.
   * @public
   */
  spaceId: string | undefined;

  /**
   * A name that identifies the space.
   * @public
   */
  name: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the space.
   * @public
   */
  spaceArn: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the domain the space belongs to. Absent when
   * the space is not associated with a domain, so callers must tolerate its absence.
   * @public
   */
  domainArn?: string | undefined;

  /**
   * The region where this space was created.
   * @public
   */
  region: string | undefined;

  /**
   * AWS account ID that owns this space.
   * @public
   */
  ownerAccountId: string | undefined;

  /**
   * The status of the space.
   * @public
   */
  status: SpaceStatus | undefined;

  /**
   * Reason for the current space status.
   * @public
   */
  statusReason?: string | undefined;

  /**
   * The timestamp when the space was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The timestamp when the space was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * @public
 */
export interface ListSpacesOutput {
  /**
   * The list of space summaries.
   * @public
   */
  items: SpaceSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * @public
 */
export interface ListSpacesForOrganizationInput {
  /**
   * A token to retrieve the next page of results. Tokens expire after 24 hours.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * The maximum number of spaces to return per page. Defaults to 100.
   * @public
   */
  maxResults?: number | undefined;
}

/**
 * @public
 */
export interface ListSpacesForOrganizationOutput {
  /**
   * The list of space summaries.
   * @public
   */
  items: SpaceSummary[] | undefined;

  /**
   * A token to retrieve the next page of results, or null if there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}
