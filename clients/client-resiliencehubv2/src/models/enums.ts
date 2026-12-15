// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AccountTargeting = {
  /**
   * Test run targets resources across multiple accounts.
   */
  MULTI_ACCOUNT: "MULTI_ACCOUNT",
  /**
   * Test run targets resources in the same account only.
   */
  SINGLE_ACCOUNT: "SINGLE_ACCOUNT",
} as const;
/**
 * @public
 */
export type AccountTargeting = (typeof AccountTargeting)[keyof typeof AccountTargeting];

/**
 * @public
 * @enum
 */
export const AchievabilityStatus = {
  ACHIEVABLE: "ACHIEVABLE",
  NOT_ACHIEVABLE: "NOT_ACHIEVABLE",
} as const;
/**
 * @public
 */
export type AchievabilityStatus = (typeof AchievabilityStatus)[keyof typeof AchievabilityStatus];

/**
 * @public
 * @enum
 */
export const ActorType = {
  SYSTEM: "SYSTEM",
  USER: "USER",
} as const;
/**
 * @public
 */
export type ActorType = (typeof ActorType)[keyof typeof ActorType];

/**
 * @public
 * @enum
 */
export const AlarmState = {
  ALARM: "ALARM",
  INSUFFICIENT_DATA: "INSUFFICIENT_DATA",
  OK: "OK",
} as const;
/**
 * @public
 */
export type AlarmState = (typeof AlarmState)[keyof typeof AlarmState];

/**
 * @public
 * @enum
 */
export const AssertionSource = {
  AI_GENERATED: "AI_GENERATED",
  USER: "USER",
} as const;
/**
 * @public
 */
export type AssertionSource = (typeof AssertionSource)[keyof typeof AssertionSource];

/**
 * @public
 * @enum
 */
export const CostCurrency = {
  USD: "USD",
} as const;
/**
 * @public
 */
export type CostCurrency = (typeof CostCurrency)[keyof typeof CostCurrency];

/**
 * @public
 * @enum
 */
export const AssessmentErrorCode = {
  AGENT_ERROR: "AGENT_ERROR",
  CMK_ACCESS_DENIED: "CMK_ACCESS_DENIED",
  DESIGN_FILE_ACCESS_DENIED: "DESIGN_FILE_ACCESS_DENIED",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  INVALID_PERMISSIONS: "INVALID_PERMISSIONS",
} as const;
/**
 * @public
 */
export type AssessmentErrorCode = (typeof AssessmentErrorCode)[keyof typeof AssessmentErrorCode];

/**
 * @public
 * @enum
 */
export const AssessmentSortField = {
  STARTED_AT: "STARTED_AT",
} as const;
/**
 * @public
 */
export type AssessmentSortField = (typeof AssessmentSortField)[keyof typeof AssessmentSortField];

/**
 * @public
 * @enum
 */
export const AssessmentStatus = {
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  NOT_STARTED: "NOT_STARTED",
  PENDING: "PENDING",
  SUCCESS: "SUCCESS",
} as const;
/**
 * @public
 */
export type AssessmentStatus = (typeof AssessmentStatus)[keyof typeof AssessmentStatus];

/**
 * @public
 * @enum
 */
export const AssessmentStep = {
  DESIGN_ANALYSIS: "DESIGN_ANALYSIS",
  FAILURE_MODE_FINDINGS_CONSOLIDATION: "FAILURE_MODE_FINDINGS_CONSOLIDATION",
  FAILURE_MODE_FINDINGS_ENRICHMENT: "FAILURE_MODE_FINDINGS_ENRICHMENT",
  INPUT_VALIDATION: "INPUT_VALIDATION",
  POLICY_VALIDATION: "POLICY_VALIDATION",
  RESILIENCE_ASSESSMENT: "RESILIENCE_ASSESSMENT",
  SERVICE_FUNCTION_GENERATION: "SERVICE_FUNCTION_GENERATION",
  TOPOLOGY_ENHANCEMENT: "TOPOLOGY_ENHANCEMENT",
  TOPOLOGY_GENERATION: "TOPOLOGY_GENERATION",
} as const;
/**
 * @public
 */
export type AssessmentStep = (typeof AssessmentStep)[keyof typeof AssessmentStep];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  DUPLICATE_VALUE: "DUPLICATE_VALUE",
  INVALID_FIELD_VALUE: "INVALID_FIELD_VALUE",
  MISSING_REQUIRED_FIELD: "MISSING_REQUIRED_FIELD",
  OTHER: "OTHER",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const EksLabelSelectorOperator = {
  DOES_NOT_EXIST: "DOES_NOT_EXIST",
  EXISTS: "EXISTS",
  IN: "IN",
  NOT_IN: "NOT_IN",
} as const;
/**
 * @public
 */
export type EksLabelSelectorOperator = (typeof EksLabelSelectorOperator)[keyof typeof EksLabelSelectorOperator];

/**
 * @public
 * @enum
 */
export const MultiAzDisasterRecoveryApproach = {
  ACTIVE_ACTIVE: "ACTIVE_ACTIVE",
  BACKUP_AND_RESTORE: "BACKUP_AND_RESTORE",
  HOT_STANDBY: "HOT_STANDBY",
  PILOT_LIGHT: "PILOT_LIGHT",
  WARM_STANDBY: "WARM_STANDBY",
} as const;
/**
 * @public
 */
export type MultiAzDisasterRecoveryApproach =
  (typeof MultiAzDisasterRecoveryApproach)[keyof typeof MultiAzDisasterRecoveryApproach];

/**
 * @public
 * @enum
 */
export const MultiRegionDisasterRecoveryApproach = {
  ACTIVE_ACTIVE: "ACTIVE_ACTIVE",
  BACKUP_AND_RESTORE: "BACKUP_AND_RESTORE",
  HOT_STANDBY: "HOT_STANDBY",
  PILOT_LIGHT: "PILOT_LIGHT",
  WARM_STANDBY: "WARM_STANDBY",
} as const;
/**
 * @public
 */
export type MultiRegionDisasterRecoveryApproach =
  (typeof MultiRegionDisasterRecoveryApproach)[keyof typeof MultiRegionDisasterRecoveryApproach];

/**
 * @public
 * @enum
 */
export const ReportType = {
  FAILURE_MODE: "FAILURE_MODE",
  TESTING: "TESTING",
} as const;
/**
 * @public
 */
export type ReportType = (typeof ReportType)[keyof typeof ReportType];

/**
 * @public
 * @enum
 */
export const ReportGenerationErrorCode = {
  CONFIGURATION_ERROR: "CONFIGURATION_ERROR",
  INSUFFICIENT_PERMISSIONS: "INSUFFICIENT_PERMISSIONS",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;
/**
 * @public
 */
export type ReportGenerationErrorCode = (typeof ReportGenerationErrorCode)[keyof typeof ReportGenerationErrorCode];

/**
 * @public
 * @enum
 */
export const ReportGenerationStatus = {
  FAILED: "FAILED",
  PENDING: "PENDING",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type ReportGenerationStatus = (typeof ReportGenerationStatus)[keyof typeof ReportGenerationStatus];

/**
 * @public
 * @enum
 */
export const DependencyDiscoveryInput = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type DependencyDiscoveryInput = (typeof DependencyDiscoveryInput)[keyof typeof DependencyDiscoveryInput];

/**
 * @public
 * @enum
 */
export const DependencyDiscoveryStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
  INITIALIZING: "INITIALIZING",
} as const;
/**
 * @public
 */
export type DependencyDiscoveryStatus = (typeof DependencyDiscoveryStatus)[keyof typeof DependencyDiscoveryStatus];

/**
 * @public
 * @enum
 */
export const DevOpsAgentConnectionStatus = {
  CONNECTED: "CONNECTED",
  CONNECTING: "CONNECTING",
  DISCONNECTED: "DISCONNECTED",
  FAILED: "FAILED",
} as const;
/**
 * @public
 */
export type DevOpsAgentConnectionStatus =
  (typeof DevOpsAgentConnectionStatus)[keyof typeof DevOpsAgentConnectionStatus];

/**
 * @public
 * @enum
 */
export const PolicyValueSource = {
  CROSS_ACCOUNT: "CROSS_ACCOUNT",
  SELF: "SELF",
} as const;
/**
 * @public
 */
export type PolicyValueSource = (typeof PolicyValueSource)[keyof typeof PolicyValueSource];

/**
 * @public
 * @enum
 */
export const ScoreBand = {
  FAIR: "FAIR",
  GOOD: "GOOD",
  NEEDS_ATTENTION: "NEEDS_ATTENTION",
} as const;
/**
 * @public
 */
export type ScoreBand = (typeof ScoreBand)[keyof typeof ScoreBand];

/**
 * @public
 * @enum
 */
export const ScoreSignalName = {
  FAILURE_MODE_ASSESSMENT_RECENCY: "FAILURE_MODE_ASSESSMENT_RECENCY",
  FAILURE_MODE_FINDING_RESOLUTION_RATE: "FAILURE_MODE_FINDING_RESOLUTION_RATE",
  FAILURE_MODE_FINDING_SEVERITY: "FAILURE_MODE_FINDING_SEVERITY",
  POLICY_ACHIEVABILITY: "POLICY_ACHIEVABILITY",
  TEST_RUN_SUCCESS_RATE: "TEST_RUN_SUCCESS_RATE",
} as const;
/**
 * @public
 */
export type ScoreSignalName = (typeof ScoreSignalName)[keyof typeof ScoreSignalName];

/**
 * @public
 * @enum
 */
export const ScoreSignalStatus = {
  INSUFFICIENT_DATA: "INSUFFICIENT_DATA",
  SCORED: "SCORED",
} as const;
/**
 * @public
 */
export type ScoreSignalStatus = (typeof ScoreSignalStatus)[keyof typeof ScoreSignalStatus];

/**
 * @public
 * @enum
 */
export const ResourceDiscoveryErrorCode = {
  ACCESS_DENIED: "ACCESS_DENIED",
  CLUSTER_NOT_FOUND: "CLUSTER_NOT_FOUND",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  INVALID_PERMISSIONS: "INVALID_PERMISSIONS",
  STACK_NOT_FOUND: "STACK_NOT_FOUND",
  STATE_FILE_NOT_FOUND: "STATE_FILE_NOT_FOUND",
  UNSUPPORTED_CLUSTER: "UNSUPPORTED_CLUSTER",
} as const;
/**
 * @public
 */
export type ResourceDiscoveryErrorCode = (typeof ResourceDiscoveryErrorCode)[keyof typeof ResourceDiscoveryErrorCode];

/**
 * @public
 * @enum
 */
export const ResourceDiscoveryRunStatus = {
  COMPLETED_WITH_FAILURES: "COMPLETED_WITH_FAILURES",
  FAILED: "FAILED",
  NOT_STARTED: "NOT_STARTED",
  RUNNING: "RUNNING",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type ResourceDiscoveryRunStatus = (typeof ResourceDiscoveryRunStatus)[keyof typeof ResourceDiscoveryRunStatus];

/**
 * @public
 * @enum
 */
export const ServiceFunctionCriticality = {
  PRIMARY: "PRIMARY",
  SUPPLEMENTAL: "SUPPLEMENTAL",
} as const;
/**
 * @public
 */
export type ServiceFunctionCriticality = (typeof ServiceFunctionCriticality)[keyof typeof ServiceFunctionCriticality];

/**
 * @public
 * @enum
 */
export const ServiceFunctionSource = {
  AI_GENERATED: "AI_GENERATED",
  USER: "USER",
} as const;
/**
 * @public
 */
export type ServiceFunctionSource = (typeof ServiceFunctionSource)[keyof typeof ServiceFunctionSource];

/**
 * @public
 * @enum
 */
export const StopConditionSource = {
  AWS_CLOUDWATCH_ALARM: "aws:cloudwatch:alarm",
  NONE: "none",
} as const;
/**
 * @public
 */
export type StopConditionSource = (typeof StopConditionSource)[keyof typeof StopConditionSource];

/**
 * @public
 * @enum
 */
export const TestEvaluationCriteria = {
  RTO: "RTO",
  SUSTAINED_HEALTH: "SUSTAINED_HEALTH",
} as const;
/**
 * @public
 */
export type TestEvaluationCriteria = (typeof TestEvaluationCriteria)[keyof typeof TestEvaluationCriteria];

/**
 * @public
 * @enum
 */
export const TestBoundary = {
  AVAILABILITY_ZONE: "AVAILABILITY_ZONE",
  MULTI_REGION: "MULTI_REGION",
  REGION: "REGION",
} as const;
/**
 * @public
 */
export type TestBoundary = (typeof TestBoundary)[keyof typeof TestBoundary];

/**
 * @public
 * @enum
 */
export const TestTemplateEvaluationCriteria = {
  RTO: "RTO",
  SUSTAINED_HEALTH: "SUSTAINED_HEALTH",
} as const;
/**
 * @public
 */
export type TestTemplateEvaluationCriteria =
  (typeof TestTemplateEvaluationCriteria)[keyof typeof TestTemplateEvaluationCriteria];

/**
 * @public
 * @enum
 */
export const TestTemplateTestBoundary = {
  AVAILABILITY_ZONE: "AVAILABILITY_ZONE",
  MULTI_REGION: "MULTI_REGION",
  REGION: "REGION",
} as const;
/**
 * @public
 */
export type TestTemplateTestBoundary = (typeof TestTemplateTestBoundary)[keyof typeof TestTemplateTestBoundary];

/**
 * @public
 * @enum
 */
export const ParameterType = {
  INTEGER: "INTEGER",
  STRING: "STRING",
  STRING_LIST: "STRING_LIST",
} as const;
/**
 * @public
 */
export type ParameterType = (typeof ParameterType)[keyof typeof ParameterType];

/**
 * @public
 * @enum
 */
export const DependencyCriticality = {
  HARD: "HARD",
  SOFT: "SOFT",
  UNKNOWN: "UNKNOWN",
} as const;
/**
 * @public
 */
export type DependencyCriticality = (typeof DependencyCriticality)[keyof typeof DependencyCriticality];

/**
 * @public
 * @enum
 */
export const InsightsCategory = {
  AWS_SERVICE: "AWS_SERVICE",
  CROSS_REGION: "CROSS_REGION",
  NEW_DEPENDENCY: "NEW_DEPENDENCY",
  THIRD_PARTY: "THIRD_PARTY",
  UNEVEN_USAGE: "UNEVEN_USAGE",
} as const;
/**
 * @public
 */
export type InsightsCategory = (typeof InsightsCategory)[keyof typeof InsightsCategory];

/**
 * @public
 * @enum
 */
export const DependencyInsightsErrorCode = {
  INSUFFICIENT_DATA: "INSUFFICIENT_DATA",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  LLM_GENERATION_FAILED: "LLM_GENERATION_FAILED",
} as const;
/**
 * @public
 */
export type DependencyInsightsErrorCode =
  (typeof DependencyInsightsErrorCode)[keyof typeof DependencyInsightsErrorCode];

/**
 * @public
 * @enum
 */
export const DependencyInsightsStatus = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
} as const;
/**
 * @public
 */
export type DependencyInsightsStatus = (typeof DependencyInsightsStatus)[keyof typeof DependencyInsightsStatus];

/**
 * @public
 * @enum
 */
export const QueryGranularity = {
  DAILY: "DAILY",
  HOURLY: "HOURLY",
} as const;
/**
 * @public
 */
export type QueryGranularity = (typeof QueryGranularity)[keyof typeof QueryGranularity];

/**
 * @public
 * @enum
 */
export const DevOpsAgentConfidence = {
  HIGH: "HIGH",
  LOW: "LOW",
  MEDIUM: "MEDIUM",
} as const;
/**
 * @public
 */
export type DevOpsAgentConfidence = (typeof DevOpsAgentConfidence)[keyof typeof DevOpsAgentConfidence];

/**
 * @public
 * @enum
 */
export const DevOpsAgentInvestigationStatus = {
  CANCELED: "CANCELED",
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  PENDING: "PENDING",
  TIMED_OUT: "TIMED_OUT",
} as const;
/**
 * @public
 */
export type DevOpsAgentInvestigationStatus =
  (typeof DevOpsAgentInvestigationStatus)[keyof typeof DevOpsAgentInvestigationStatus];

/**
 * @public
 * @enum
 */
export const DevOpsAgentVerdict = {
  FAIL: "FAIL",
  PASS: "PASS",
} as const;
/**
 * @public
 */
export type DevOpsAgentVerdict = (typeof DevOpsAgentVerdict)[keyof typeof DevOpsAgentVerdict];

/**
 * @public
 * @enum
 */
export const TopologyType = {
  CONTAINMENT: "CONTAINMENT",
  DATA_FLOW: "DATA_FLOW",
  OBSERVABILITY: "OBSERVABILITY",
  PERMISSIONS: "PERMISSIONS",
} as const;
/**
 * @public
 */
export type TopologyType = (typeof TopologyType)[keyof typeof TopologyType];

/**
 * @public
 * @enum
 */
export const EnablementStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type EnablementStatus = (typeof EnablementStatus)[keyof typeof EnablementStatus];

/**
 * @public
 * @enum
 */
export const FailureCategory = {
  EXCESSIVE_LATENCY: "EXCESSIVE_LATENCY",
  EXCESSIVE_LOAD: "EXCESSIVE_LOAD",
  MISCONFIGURATION_AND_BUGS: "MISCONFIGURATION_AND_BUGS",
  SHARED_FATE: "SHARED_FATE",
  SINGLE_POINT_OF_FAILURE: "SINGLE_POINT_OF_FAILURE",
} as const;
/**
 * @public
 */
export type FailureCategory = (typeof FailureCategory)[keyof typeof FailureCategory];

/**
 * @public
 * @enum
 */
export const PolicyComponent = {
  AVAILABILITY_SLO: "AVAILABILITY_SLO",
  DATA_RECOVERY: "DATA_RECOVERY",
  MULTI_AZ_DISASTER_RECOVERY: "MULTI_AZ_DISASTER_RECOVERY",
  MULTI_REGION_DISASTER_RECOVERY: "MULTI_REGION_DISASTER_RECOVERY",
} as const;
/**
 * @public
 */
export type PolicyComponent = (typeof PolicyComponent)[keyof typeof PolicyComponent];

/**
 * @public
 * @enum
 */
export const FindingSeverity = {
  HIGH: "HIGH",
  LOW: "LOW",
  MEDIUM: "MEDIUM",
} as const;
/**
 * @public
 */
export type FindingSeverity = (typeof FindingSeverity)[keyof typeof FindingSeverity];

/**
 * @public
 * @enum
 */
export const FindingStatus = {
  IRRELEVANT: "IRRELEVANT",
  OPEN: "OPEN",
  RESOLVED: "RESOLVED",
} as const;
/**
 * @public
 */
export type FindingStatus = (typeof FindingStatus)[keyof typeof FindingStatus];

/**
 * @public
 * @enum
 */
export const ScoringConfigurationScope = {
  ACCOUNT: "ACCOUNT",
  ORG_STANDARD: "ORG_STANDARD",
} as const;
/**
 * @public
 */
export type ScoringConfigurationScope = (typeof ScoringConfigurationScope)[keyof typeof ScoringConfigurationScope];

/**
 * @public
 * @enum
 */
export const ScoringConfigurationSource = {
  ORG: "ORG",
  SELF: "SELF",
} as const;
/**
 * @public
 */
export type ScoringConfigurationSource = (typeof ScoringConfigurationSource)[keyof typeof ScoringConfigurationSource];

/**
 * @public
 * @enum
 */
export const TestRunReasonCode = {
  INTERNAL_ERROR: "INTERNAL_ERROR",
  INVALID_CONFIGURATION: "INVALID_CONFIGURATION",
  PERMISSION_DENIED: "PERMISSION_DENIED",
  POLICY_NOT_CONFIGURED: "POLICY_NOT_CONFIGURED",
  POLICY_RTO_MISMATCH: "POLICY_RTO_MISMATCH",
  QUOTA_EXCEEDED: "QUOTA_EXCEEDED",
  STOP_CONDITION_NOT_OK: "STOP_CONDITION_NOT_OK",
  SUCCESS_CRITERIA_NOT_MET: "SUCCESS_CRITERIA_NOT_MET",
  TARGET_NOT_FOUND: "TARGET_NOT_FOUND",
  TIMEOUT: "TIMEOUT",
} as const;
/**
 * @public
 */
export type TestRunReasonCode = (typeof TestRunReasonCode)[keyof typeof TestRunReasonCode];

/**
 * @public
 * @enum
 */
export const TestRunStatus = {
  ERROR: "ERROR",
  FAILED: "FAILED",
  FAILED_TO_COMPLETE: "FAILED_TO_COMPLETE",
  INITIALIZING: "INITIALIZING",
  PASSED: "PASSED",
  RUNNING: "RUNNING",
  STOPPED: "STOPPED",
  STOPPING: "STOPPING",
} as const;
/**
 * @public
 */
export type TestRunStatus = (typeof TestRunStatus)[keyof typeof TestRunStatus];

/**
 * @public
 * @enum
 */
export const InputSourceType = {
  CFN_STACK: "CFN_STACK",
  DESIGN_FILE: "DESIGN_FILE",
  EKS: "EKS",
  MONITORING: "MONITORING",
  TAGS: "TAGS",
  TERRAFORM: "TERRAFORM",
} as const;
/**
 * @public
 */
export type InputSourceType = (typeof InputSourceType)[keyof typeof InputSourceType];

/**
 * @public
 * @enum
 */
export const SortOrder = {
  ASC: "ASC",
  DESC: "DESC",
} as const;
/**
 * @public
 */
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];

/**
 * @public
 * @enum
 */
export const PolicyEventType = {
  POLICY_ATTACHED_TO_SERVICE: "POLICY_ATTACHED_TO_SERVICE",
  POLICY_DELETED: "POLICY_DELETED",
  POLICY_DETACHED_FROM_SERVICE: "POLICY_DETACHED_FROM_SERVICE",
  POLICY_SHARING_REVOKED: "POLICY_SHARING_REVOKED",
} as const;
/**
 * @public
 */
export type PolicyEventType = (typeof PolicyEventType)[keyof typeof PolicyEventType];

/**
 * @public
 * @enum
 */
export const ServiceEventType = {
  ASSERTION_CREATED: "ASSERTION_CREATED",
  ASSERTION_DELETED: "ASSERTION_DELETED",
  ASSERTION_UPDATED: "ASSERTION_UPDATED",
  SERVICE_ACHIEVABILITY_UPDATED: "SERVICE_ACHIEVABILITY_UPDATED",
  SERVICE_CREATED: "SERVICE_CREATED",
  SERVICE_DELETED: "SERVICE_DELETED",
  SERVICE_FUNCTION_CREATED: "SERVICE_FUNCTION_CREATED",
  SERVICE_FUNCTION_DELETED: "SERVICE_FUNCTION_DELETED",
  SERVICE_FUNCTION_RESOURCES_ADDED: "SERVICE_FUNCTION_RESOURCES_ADDED",
  SERVICE_FUNCTION_RESOURCES_REMOVED: "SERVICE_FUNCTION_RESOURCES_REMOVED",
  SERVICE_FUNCTION_UPDATED: "SERVICE_FUNCTION_UPDATED",
  SERVICE_INPUT_SOURCES_UPDATED: "SERVICE_INPUT_SOURCES_UPDATED",
  SERVICE_POLICY_ASSOCIATED: "SERVICE_POLICY_ASSOCIATED",
  SERVICE_POLICY_DISASSOCIATED: "SERVICE_POLICY_DISASSOCIATED",
  SERVICE_RESOURCES_ASSOCIATED: "SERVICE_RESOURCES_ASSOCIATED",
  SERVICE_RESOURCES_DISASSOCIATED: "SERVICE_RESOURCES_DISASSOCIATED",
  SERVICE_SYSTEM_ASSOCIATED: "SERVICE_SYSTEM_ASSOCIATED",
  SERVICE_SYSTEM_DISASSOCIATED: "SERVICE_SYSTEM_DISASSOCIATED",
  SERVICE_WORKFLOW_UPDATED: "SERVICE_WORKFLOW_UPDATED",
} as const;
/**
 * @public
 */
export type ServiceEventType = (typeof ServiceEventType)[keyof typeof ServiceEventType];

/**
 * @public
 * @enum
 */
export const PolicyDisassociationReason = {
  POLICY_DELETED: "POLICY_DELETED",
  REPLACED_BY_UPDATE: "REPLACED_BY_UPDATE",
  SHARING_REVOKED: "SHARING_REVOKED",
} as const;
/**
 * @public
 */
export type PolicyDisassociationReason = (typeof PolicyDisassociationReason)[keyof typeof PolicyDisassociationReason];

/**
 * @public
 * @enum
 */
export const ServiceScoreEventType = {
  FAILURE_MODE_ASSESSMENT_COMPLETED: "FAILURE_MODE_ASSESSMENT_COMPLETED",
  FAILURE_MODE_ASSESSMENT_RECENCY_THRESHOLD_CROSSED: "FAILURE_MODE_ASSESSMENT_RECENCY_THRESHOLD_CROSSED",
  FAILURE_MODE_FINDING_CHANGED: "FAILURE_MODE_FINDING_CHANGED",
  SCORING_CONFIGURATION_CHANGED: "SCORING_CONFIGURATION_CHANGED",
  TEST_RUN_COMPLETED: "TEST_RUN_COMPLETED",
} as const;
/**
 * @public
 */
export type ServiceScoreEventType = (typeof ServiceScoreEventType)[keyof typeof ServiceScoreEventType];

/**
 * @public
 * @enum
 */
export const SystemEventType = {
  SYSTEM_CREATED: "SYSTEM_CREATED",
  SYSTEM_DELETED: "SYSTEM_DELETED",
  SYSTEM_POLICY_ASSOCIATED: "SYSTEM_POLICY_ASSOCIATED",
  SYSTEM_POLICY_DISASSOCIATED: "SYSTEM_POLICY_DISASSOCIATED",
  SYSTEM_SERVICE_ASSOCIATED: "SYSTEM_SERVICE_ASSOCIATED",
  SYSTEM_SERVICE_DISASSOCIATED: "SYSTEM_SERVICE_DISASSOCIATED",
  SYSTEM_USER_JOURNEY_CREATED: "SYSTEM_USER_JOURNEY_CREATED",
  SYSTEM_USER_JOURNEY_DELETED: "SYSTEM_USER_JOURNEY_DELETED",
  SYSTEM_USER_JOURNEY_UPDATED: "SYSTEM_USER_JOURNEY_UPDATED",
} as const;
/**
 * @public
 */
export type SystemEventType = (typeof SystemEventType)[keyof typeof SystemEventType];

/**
 * @public
 * @enum
 */
export const TestRunDependencySource = {
  DISCOVERED: "DISCOVERED",
  MANUAL: "MANUAL",
} as const;
/**
 * @public
 */
export type TestRunDependencySource = (typeof TestRunDependencySource)[keyof typeof TestRunDependencySource];

/**
 * @public
 * @enum
 */
export const TestRunSourceEventErrorCode = {
  ACCESS_DENIED: "ACCESS_DENIED",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;
/**
 * @public
 */
export type TestRunSourceEventErrorCode =
  (typeof TestRunSourceEventErrorCode)[keyof typeof TestRunSourceEventErrorCode];

/**
 * @public
 * @enum
 */
export const TestRunSourceEventType = {
  ALARM: "ALARM",
} as const;
/**
 * @public
 */
export type TestRunSourceEventType = (typeof TestRunSourceEventType)[keyof typeof TestRunSourceEventType];

/**
 * @public
 * @enum
 */
export const TestRunSourceType = {
  OBSERVABILITY: "OBSERVABILITY",
  SUCCESS_CRITERIA: "SUCCESS_CRITERIA",
} as const;
/**
 * @public
 */
export type TestRunSourceType = (typeof TestRunSourceType)[keyof typeof TestRunSourceType];

/**
 * @public
 * @enum
 */
export const TestSourceOutcome = {
  ERROR: "ERROR",
  FAILED: "FAILED",
  PASSED: "PASSED",
} as const;
/**
 * @public
 */
export type TestSourceOutcome = (typeof TestSourceOutcome)[keyof typeof TestSourceOutcome];

/**
 * @public
 * @enum
 */
export const TestSourceType = {
  OBSERVABILITY: "OBSERVABILITY",
  SUCCESS_CRITERIA: "SUCCESS_CRITERIA",
} as const;
/**
 * @public
 */
export type TestSourceType = (typeof TestSourceType)[keyof typeof TestSourceType];

/**
 * @public
 * @enum
 */
export const TestTemplateSource = {
  AWS: "AWS",
  CROSS_ACCOUNT: "CROSS_ACCOUNT",
  SELF: "SELF",
} as const;
/**
 * @public
 */
export type TestTemplateSource = (typeof TestTemplateSource)[keyof typeof TestTemplateSource];
