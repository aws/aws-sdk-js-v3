// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AccessType = {
  ALLOW: "ALLOW",
} as const;
/**
 * @public
 */
export type AccessType = (typeof AccessType)[keyof typeof AccessType];

/**
 * @public
 * @enum
 */
export const ActionType = {
  ASSIGN_CONTACT_CATEGORY: "ASSIGN_CONTACT_CATEGORY",
  ASSIGN_SLA: "ASSIGN_SLA",
  CREATE_CASE: "CREATE_CASE",
  CREATE_TASK: "CREATE_TASK",
  END_ASSOCIATED_EMAILS: "END_ASSOCIATED_EMAILS",
  END_ASSOCIATED_TASKS: "END_ASSOCIATED_TASKS",
  EXTRACT_INFORMATION: "EXTRACT_INFORMATION",
  GENERATE_EVENTBRIDGE_EVENT: "GENERATE_EVENTBRIDGE_EVENT",
  SEND_IN_APP_NOTIFICATION: "SEND_IN_APP_NOTIFICATION",
  SEND_NOTIFICATION: "SEND_NOTIFICATION",
  SUBMIT_AUTO_EVALUATION: "SUBMIT_AUTO_EVALUATION",
  UPDATE_CASE: "UPDATE_CASE",
} as const;
/**
 * @public
 */
export type ActionType = (typeof ActionType)[keyof typeof ActionType];

/**
 * @public
 * @enum
 */
export const AfterContactWorkMode = {
  OFF: "OFF",
  ON: "ON",
  ON_DEMAND: "ON_DEMAND",
} as const;
/**
 * @public
 */
export type AfterContactWorkMode = (typeof AfterContactWorkMode)[keyof typeof AfterContactWorkMode];

/**
 * @public
 * @enum
 */
export const Channel = {
  CHAT: "CHAT",
  EMAIL: "EMAIL",
  TASK: "TASK",
  VOICE: "VOICE",
} as const;
/**
 * @public
 */
export type Channel = (typeof Channel)[keyof typeof Channel];

/**
 * @public
 * @enum
 */
export const AfterContactWorkHandling = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type AfterContactWorkHandling = (typeof AfterContactWorkHandling)[keyof typeof AfterContactWorkHandling];

/**
 * @public
 * @enum
 */
export const AgentAvailabilityTimer = {
  TIME_SINCE_LAST_ACTIVITY: "TIME_SINCE_LAST_ACTIVITY",
  TIME_SINCE_LAST_INBOUND: "TIME_SINCE_LAST_INBOUND",
} as const;
/**
 * @public
 */
export type AgentAvailabilityTimer = (typeof AgentAvailabilityTimer)[keyof typeof AgentAvailabilityTimer];

/**
 * @public
 * @enum
 */
export const ContactState = {
  CONNECTED: "CONNECTED",
  CONNECTED_ONHOLD: "CONNECTED_ONHOLD",
  CONNECTING: "CONNECTING",
  ENDED: "ENDED",
  ERROR: "ERROR",
  INCOMING: "INCOMING",
  MISSED: "MISSED",
  PENDING: "PENDING",
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type ContactState = (typeof ContactState)[keyof typeof ContactState];

/**
 * @public
 * @enum
 */
export const ContactInitiationMethod = {
  AGENT_REPLY: "AGENT_REPLY",
  API: "API",
  CALLBACK: "CALLBACK",
  DISCONNECT: "DISCONNECT",
  EXTERNAL_OUTBOUND: "EXTERNAL_OUTBOUND",
  FLOW: "FLOW",
  INBOUND: "INBOUND",
  MONITOR: "MONITOR",
  OUTBOUND: "OUTBOUND",
  QUEUE_TRANSFER: "QUEUE_TRANSFER",
  TRANSFER: "TRANSFER",
  WEBRTC_API: "WEBRTC_API",
} as const;
/**
 * @public
 */
export type ContactInitiationMethod = (typeof ContactInitiationMethod)[keyof typeof ContactInitiationMethod];

/**
 * @public
 * @enum
 */
export const AllowedUserAction = {
  CALL: "CALL",
  DISCARD: "DISCARD",
} as const;
/**
 * @public
 */
export type AllowedUserAction = (typeof AllowedUserAction)[keyof typeof AllowedUserAction];

/**
 * @public
 * @enum
 */
export const ScreenShareCapability = {
  SEND: "SEND",
} as const;
/**
 * @public
 */
export type ScreenShareCapability = (typeof ScreenShareCapability)[keyof typeof ScreenShareCapability];

/**
 * @public
 * @enum
 */
export const VideoCapability = {
  SEND: "SEND",
} as const;
/**
 * @public
 */
export type VideoCapability = (typeof VideoCapability)[keyof typeof VideoCapability];

/**
 * @public
 * @enum
 */
export const ParticipantState = {
  CONNECTED: "CONNECTED",
  DISCONNECTED: "DISCONNECTED",
  INITIAL: "INITIAL",
  MISSED: "MISSED",
} as const;
/**
 * @public
 */
export type ParticipantState = (typeof ParticipantState)[keyof typeof ParticipantState];

/**
 * @public
 * @enum
 */
export const VoiceEnhancementMode = {
  NOISE_SUPPRESSION: "NOISE_SUPPRESSION",
  NONE: "NONE",
  VOICE_ISOLATION: "VOICE_ISOLATION",
} as const;
/**
 * @public
 */
export type VoiceEnhancementMode = (typeof VoiceEnhancementMode)[keyof typeof VoiceEnhancementMode];

/**
 * @public
 * @enum
 */
export const AgentStatusState = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type AgentStatusState = (typeof AgentStatusState)[keyof typeof AgentStatusState];

/**
 * @public
 * @enum
 */
export const AgentStatusType = {
  CUSTOM: "CUSTOM",
  OFFLINE: "OFFLINE",
  ROUTABLE: "ROUTABLE",
} as const;
/**
 * @public
 */
export type AgentStatusType = (typeof AgentStatusType)[keyof typeof AgentStatusType];

/**
 * @public
 * @enum
 */
export const StringComparisonType = {
  CONTAINS: "CONTAINS",
  EXACT: "EXACT",
  RELEVANCE: "RELEVANCE",
  STARTS_WITH: "STARTS_WITH",
} as const;
/**
 * @public
 */
export type StringComparisonType = (typeof StringComparisonType)[keyof typeof StringComparisonType];

/**
 * @public
 * @enum
 */
export const AIAgentType = {
  THIRD_PARTY: "THIRD_PARTY",
} as const;
/**
 * @public
 */
export type AIAgentType = (typeof AIAgentType)[keyof typeof AIAgentType];

/**
 * @public
 * @enum
 */
export const AiUseCase = {
  AgentAssistance: "AgentAssistance",
  SelfService: "SelfService",
} as const;
/**
 * @public
 */
export type AiUseCase = (typeof AiUseCase)[keyof typeof AiUseCase];

/**
 * @public
 * @enum
 */
export const FlowModuleType = {
  MCP: "MCP",
} as const;
/**
 * @public
 */
export type FlowModuleType = (typeof FlowModuleType)[keyof typeof FlowModuleType];

/**
 * @public
 * @enum
 */
export const MonitorCapability = {
  BARGE: "BARGE",
  SILENT_MONITOR: "SILENT_MONITOR",
} as const;
/**
 * @public
 */
export type MonitorCapability = (typeof MonitorCapability)[keyof typeof MonitorCapability];

/**
 * @public
 * @enum
 */
export const AttachedFileInvalidRequestExceptionReason = {
  INVALID_FILE_NAME: "INVALID_FILE_NAME",
  INVALID_FILE_SIZE: "INVALID_FILE_SIZE",
  INVALID_FILE_TYPE: "INVALID_FILE_TYPE",
} as const;
/**
 * @public
 */
export type AttachedFileInvalidRequestExceptionReason =
  (typeof AttachedFileInvalidRequestExceptionReason)[keyof typeof AttachedFileInvalidRequestExceptionReason];

/**
 * @public
 * @enum
 */
export const AttachedFileServiceQuotaExceededExceptionReason = {
  TOTAL_FILE_COUNT_EXCEEDED: "TOTAL_FILE_COUNT_EXCEEDED",
  TOTAL_FILE_SIZE_EXCEEDED: "TOTAL_FILE_SIZE_EXCEEDED",
} as const;
/**
 * @public
 */
export type AttachedFileServiceQuotaExceededExceptionReason =
  (typeof AttachedFileServiceQuotaExceededExceptionReason)[keyof typeof AttachedFileServiceQuotaExceededExceptionReason];

/**
 * @public
 * @enum
 */
export const VocabularyLanguageCode = {
  AR_AE: "ar-AE",
  CA_ES: "ca-ES",
  DA_DK: "da-DK",
  DE_CH: "de-CH",
  DE_DE: "de-DE",
  EN_AB: "en-AB",
  EN_AU: "en-AU",
  EN_GB: "en-GB",
  EN_IE: "en-IE",
  EN_IN: "en-IN",
  EN_NZ: "en-NZ",
  EN_US: "en-US",
  EN_WL: "en-WL",
  EN_ZA: "en-ZA",
  ES_ES: "es-ES",
  ES_US: "es-US",
  FI_FI: "fi-FI",
  FR_CA: "fr-CA",
  FR_FR: "fr-FR",
  HI_IN: "hi-IN",
  ID_ID: "id-ID",
  IT_IT: "it-IT",
  JA_JP: "ja-JP",
  KO_KR: "ko-KR",
  MS_MY: "ms-MY",
  NL_NL: "nl-NL",
  NO_NO: "no-NO",
  PL_PL: "pl-PL",
  PT_BR: "pt-BR",
  PT_PT: "pt-PT",
  SV_SE: "sv-SE",
  TL_PH: "tl-PH",
  ZH_CN: "zh-CN",
} as const;
/**
 * @public
 */
export type VocabularyLanguageCode = (typeof VocabularyLanguageCode)[keyof typeof VocabularyLanguageCode];

/**
 * @public
 * @enum
 */
export const FlowAssociationResourceType = {
  ANALYTICS_CONNECTOR: "ANALYTICS_CONNECTOR",
  INBOUND_EMAIL: "INBOUND_EMAIL",
  OUTBOUND_EMAIL: "OUTBOUND_EMAIL",
  SMS_PHONE_NUMBER: "SMS_PHONE_NUMBER",
  WHATSAPP_MESSAGING_PHONE_NUMBER: "WHATSAPP_MESSAGING_PHONE_NUMBER",
} as const;
/**
 * @public
 */
export type FlowAssociationResourceType =
  (typeof FlowAssociationResourceType)[keyof typeof FlowAssociationResourceType];

/**
 * @public
 * @enum
 */
export const InstanceStorageResourceType = {
  AGENT_EVENTS: "AGENT_EVENTS",
  ATTACHMENTS: "ATTACHMENTS",
  CALL_RECORDINGS: "CALL_RECORDINGS",
  CHAT_TRANSCRIPTS: "CHAT_TRANSCRIPTS",
  CONTACT_EVALUATIONS: "CONTACT_EVALUATIONS",
  CONTACT_TRACE_RECORDS: "CONTACT_TRACE_RECORDS",
  EMAIL_MESSAGES: "EMAIL_MESSAGES",
  MEDIA_STREAMS: "MEDIA_STREAMS",
  REAL_TIME_CONTACT_ANALYSIS_CHAT_SEGMENTS: "REAL_TIME_CONTACT_ANALYSIS_CHAT_SEGMENTS",
  REAL_TIME_CONTACT_ANALYSIS_SEGMENTS: "REAL_TIME_CONTACT_ANALYSIS_SEGMENTS",
  REAL_TIME_CONTACT_ANALYSIS_VOICE_SEGMENTS: "REAL_TIME_CONTACT_ANALYSIS_VOICE_SEGMENTS",
  SCHEDULED_REPORTS: "SCHEDULED_REPORTS",
  SCREEN_RECORDINGS: "SCREEN_RECORDINGS",
} as const;
/**
 * @public
 */
export type InstanceStorageResourceType =
  (typeof InstanceStorageResourceType)[keyof typeof InstanceStorageResourceType];

/**
 * @public
 * @enum
 */
export const EncryptionType = {
  KMS: "KMS",
} as const;
/**
 * @public
 */
export type EncryptionType = (typeof EncryptionType)[keyof typeof EncryptionType];

/**
 * @public
 * @enum
 */
export const StorageType = {
  KINESIS_FIREHOSE: "KINESIS_FIREHOSE",
  KINESIS_STREAM: "KINESIS_STREAM",
  KINESIS_VIDEO_STREAM: "KINESIS_VIDEO_STREAM",
  S3: "S3",
} as const;
/**
 * @public
 */
export type StorageType = (typeof StorageType)[keyof typeof StorageType];

/**
 * @public
 * @enum
 */
export const EntityType = {
  AI_AGENT: "AI_AGENT",
  USER: "USER",
} as const;
/**
 * @public
 */
export type EntityType = (typeof EntityType)[keyof typeof EntityType];

/**
 * @public
 * @enum
 */
export const FileStatusType = {
  APPROVED: "APPROVED",
  DRAFTING: "DRAFTING",
  FAILED: "FAILED",
  PROCESSING: "PROCESSING",
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type FileStatusType = (typeof FileStatusType)[keyof typeof FileStatusType];

/**
 * @public
 * @enum
 */
export const FileUseCaseType = {
  ATTACHMENT: "ATTACHMENT",
  CONTACT_ANALYSIS: "CONTACT_ANALYSIS",
  EMAIL_MESSAGE: "EMAIL_MESSAGE",
  EMAIL_MESSAGE_PLAIN_TEXT: "EMAIL_MESSAGE_PLAIN_TEXT",
  EMAIL_MESSAGE_PLAIN_TEXT_REDACTED: "EMAIL_MESSAGE_PLAIN_TEXT_REDACTED",
  EMAIL_MESSAGE_REDACTED: "EMAIL_MESSAGE_REDACTED",
  VOICEMAIL_ANALYSIS: "VOICEMAIL_ANALYSIS",
  VOICEMAIL_ANALYSIS_REDACTED: "VOICEMAIL_ANALYSIS_REDACTED",
  VOICEMAIL_RECORDING: "VOICEMAIL_RECORDING",
  VOICEMAIL_RECORDING_REDACTED: "VOICEMAIL_RECORDING_REDACTED",
  VOICE_RECORDING: "VOICE_RECORDING",
} as const;
/**
 * @public
 */
export type FileUseCaseType = (typeof FileUseCaseType)[keyof typeof FileUseCaseType];

/**
 * @public
 * @enum
 */
export const ListFlowAssociationResourceType = {
  ANALYTICS_CONNECTOR: "ANALYTICS_CONNECTOR",
  INBOUND_EMAIL: "INBOUND_EMAIL",
  OUTBOUND_EMAIL: "OUTBOUND_EMAIL",
  VOICE_PHONE_NUMBER: "VOICE_PHONE_NUMBER",
  WHATSAPP_MESSAGING_PHONE_NUMBER: "WHATSAPP_MESSAGING_PHONE_NUMBER",
} as const;
/**
 * @public
 */
export type ListFlowAssociationResourceType =
  (typeof ListFlowAssociationResourceType)[keyof typeof ListFlowAssociationResourceType];

/**
 * @public
 * @enum
 */
export const EndpointType = {
  CONNECT_PHONENUMBER_ARN: "CONNECT_PHONENUMBER_ARN",
  CONTACT_FLOW: "CONTACT_FLOW",
  EMAIL_ADDRESS: "EMAIL_ADDRESS",
  TELEPHONE_NUMBER: "TELEPHONE_NUMBER",
  VOIP: "VOIP",
} as const;
/**
 * @public
 */
export type EndpointType = (typeof EndpointType)[keyof typeof EndpointType];

/**
 * @public
 * @enum
 */
export const OutboundStrategyType = {
  AGENT_FIRST: "AGENT_FIRST",
} as const;
/**
 * @public
 */
export type OutboundStrategyType = (typeof OutboundStrategyType)[keyof typeof OutboundStrategyType];

/**
 * @public
 * @enum
 */
export const FailureReasonCode = {
  IDEMPOTENCY_EXCEPTION: "IDEMPOTENCY_EXCEPTION",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  INVALID_ATTRIBUTE_KEY: "INVALID_ATTRIBUTE_KEY",
  INVALID_CUSTOMER_ENDPOINT: "INVALID_CUSTOMER_ENDPOINT",
  INVALID_OUTBOUND_STRATEGY: "INVALID_OUTBOUND_STRATEGY",
  INVALID_QUEUE: "INVALID_QUEUE",
  INVALID_SYSTEM_ENDPOINT: "INVALID_SYSTEM_ENDPOINT",
  MISSING_CAMPAIGN: "MISSING_CAMPAIGN",
  MISSING_CUSTOMER_ENDPOINT: "MISSING_CUSTOMER_ENDPOINT",
  MISSING_QUEUE_ID_AND_SYSTEM_ENDPOINT: "MISSING_QUEUE_ID_AND_SYSTEM_ENDPOINT",
  REQUEST_THROTTLED: "REQUEST_THROTTLED",
} as const;
/**
 * @public
 */
export type FailureReasonCode = (typeof FailureReasonCode)[keyof typeof FailureReasonCode];

/**
 * @public
 * @enum
 */
export const AnalyticsBooleanConditionComparison = {
  IS_FALSE: "IS_FALSE",
  IS_TRUE: "IS_TRUE",
} as const;
/**
 * @public
 */
export type AnalyticsBooleanConditionComparison =
  (typeof AnalyticsBooleanConditionComparison)[keyof typeof AnalyticsBooleanConditionComparison];

/**
 * @public
 * @enum
 */
export const AnalyticsMetricConditionComparison = {
  EQUAL: "EQUAL",
  GREATER: "GREATER",
  GREATER_OR_EQUAL: "GREATER_OR_EQUAL",
  LESSER: "LESSER",
  LESSER_OR_EQUAL: "LESSER_OR_EQUAL",
  NOT_APPLICABLE: "NOT_APPLICABLE",
} as const;
/**
 * @public
 */
export type AnalyticsMetricConditionComparison =
  (typeof AnalyticsMetricConditionComparison)[keyof typeof AnalyticsMetricConditionComparison];

/**
 * @public
 * @enum
 */
export const AnalyticsNumberConditionComparison = {
  BETWEEN: "BETWEEN",
  EQUAL: "EQUAL",
  GREATER: "GREATER",
  GREATER_OR_EQUAL: "GREATER_OR_EQUAL",
  LESSER: "LESSER",
  LESSER_OR_EQUAL: "LESSER_OR_EQUAL",
} as const;
/**
 * @public
 */
export type AnalyticsNumberConditionComparison =
  (typeof AnalyticsNumberConditionComparison)[keyof typeof AnalyticsNumberConditionComparison];

/**
 * @public
 * @enum
 */
export const AnalyticsWidgetUnit = {
  DAYS: "DAYS",
  HOURS: "HOURS",
  MINUTES: "MINUTES",
  SECONDS: "SECONDS",
} as const;
/**
 * @public
 */
export type AnalyticsWidgetUnit = (typeof AnalyticsWidgetUnit)[keyof typeof AnalyticsWidgetUnit];

/**
 * @public
 * @enum
 */
export const AnalyticsStringConditionComparison = {
  MATCHES_ANY: "MATCHES_ANY",
  NOT_EXISTS: "NOT_EXISTS",
} as const;
/**
 * @public
 */
export type AnalyticsStringConditionComparison =
  (typeof AnalyticsStringConditionComparison)[keyof typeof AnalyticsStringConditionComparison];

/**
 * @public
 * @enum
 */
export const AnalyticsDashboardStatus = {
  PUBLISHED: "PUBLISHED",
  SAVED: "SAVED",
} as const;
/**
 * @public
 */
export type AnalyticsDashboardStatus = (typeof AnalyticsDashboardStatus)[keyof typeof AnalyticsDashboardStatus];

/**
 * @public
 * @enum
 */
export const MetricThresholdComparison = {
  GREATER: "GREATER",
  LESSER: "LESSER",
  LESSER_OR_EQUAL: "LESSER_OR_EQUAL",
} as const;
/**
 * @public
 */
export type MetricThresholdComparison = (typeof MetricThresholdComparison)[keyof typeof MetricThresholdComparison];

/**
 * @public
 * @enum
 */
export const AnalyticsWidgetSortDirection = {
  ASC: "ASC",
  DESC: "DESC",
} as const;
/**
 * @public
 */
export type AnalyticsWidgetSortDirection =
  (typeof AnalyticsWidgetSortDirection)[keyof typeof AnalyticsWidgetSortDirection];

/**
 * @public
 * @enum
 */
export const AnalyticsWidgetStatus = {
  PUBLISHED: "PUBLISHED",
  SAVED: "SAVED",
} as const;
/**
 * @public
 */
export type AnalyticsWidgetStatus = (typeof AnalyticsWidgetStatus)[keyof typeof AnalyticsWidgetStatus];

/**
 * @public
 * @enum
 */
export const AuthCodeEntityType = {
  CUSTOMER_PROFILE: "CUSTOMER_PROFILE",
} as const;
/**
 * @public
 */
export type AuthCodeEntityType = (typeof AuthCodeEntityType)[keyof typeof AuthCodeEntityType];

/**
 * @public
 * @enum
 */
export const InitiateAs = {
  COMPLETED: "COMPLETED",
  CONNECTED_TO_USER: "CONNECTED_TO_USER",
} as const;
/**
 * @public
 */
export type InitiateAs = (typeof InitiateAs)[keyof typeof InitiateAs];

/**
 * @public
 * @enum
 */
export const ReferenceStatus = {
  APPROVED: "APPROVED",
  AVAILABLE: "AVAILABLE",
  DELETED: "DELETED",
  DRAFTING: "DRAFTING",
  FAILED: "FAILED",
  PROCESSING: "PROCESSING",
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type ReferenceStatus = (typeof ReferenceStatus)[keyof typeof ReferenceStatus];

/**
 * @public
 * @enum
 */
export const ReferenceType = {
  ATTACHMENT: "ATTACHMENT",
  CONTACT_ANALYSIS: "CONTACT_ANALYSIS",
  DATE: "DATE",
  EMAIL: "EMAIL",
  EMAIL_MESSAGE: "EMAIL_MESSAGE",
  EMAIL_MESSAGE_PLAIN_TEXT: "EMAIL_MESSAGE_PLAIN_TEXT",
  EMAIL_MESSAGE_PLAIN_TEXT_REDACTED: "EMAIL_MESSAGE_PLAIN_TEXT_REDACTED",
  EMAIL_MESSAGE_REDACTED: "EMAIL_MESSAGE_REDACTED",
  NUMBER: "NUMBER",
  STRING: "STRING",
  URL: "URL",
  VOICEMAIL_ANALYSIS: "VOICEMAIL_ANALYSIS",
  VOICEMAIL_ANALYSIS_REDACTED: "VOICEMAIL_ANALYSIS_REDACTED",
  VOICEMAIL_RECORDING: "VOICEMAIL_RECORDING",
  VOICEMAIL_RECORDING_REDACTED: "VOICEMAIL_RECORDING_REDACTED",
} as const;
/**
 * @public
 */
export type ReferenceType = (typeof ReferenceType)[keyof typeof ReferenceType];

/**
 * @public
 * @enum
 */
export const ContactFlowStatus = {
  PUBLISHED: "PUBLISHED",
  SAVED: "SAVED",
} as const;
/**
 * @public
 */
export type ContactFlowStatus = (typeof ContactFlowStatus)[keyof typeof ContactFlowStatus];

/**
 * @public
 * @enum
 */
export const ContactFlowType = {
  AGENT_HOLD: "AGENT_HOLD",
  AGENT_TRANSFER: "AGENT_TRANSFER",
  AGENT_WHISPER: "AGENT_WHISPER",
  CAMPAIGN: "CAMPAIGN",
  CONTACT_FLOW: "CONTACT_FLOW",
  CUSTOMER_HOLD: "CUSTOMER_HOLD",
  CUSTOMER_QUEUE: "CUSTOMER_QUEUE",
  CUSTOMER_WHISPER: "CUSTOMER_WHISPER",
  OUTBOUND_WHISPER: "OUTBOUND_WHISPER",
  QUEUE_TRANSFER: "QUEUE_TRANSFER",
} as const;
/**
 * @public
 */
export type ContactFlowType = (typeof ContactFlowType)[keyof typeof ContactFlowType];

/**
 * @public
 * @enum
 */
export const DataTableStatus = {
  PUBLISHED: "PUBLISHED",
} as const;
/**
 * @public
 */
export type DataTableStatus = (typeof DataTableStatus)[keyof typeof DataTableStatus];

/**
 * @public
 * @enum
 */
export const DataTableLockLevel = {
  ATTRIBUTE: "ATTRIBUTE",
  DATA_TABLE: "DATA_TABLE",
  NONE: "NONE",
  PRIMARY_VALUE: "PRIMARY_VALUE",
  VALUE: "VALUE",
} as const;
/**
 * @public
 */
export type DataTableLockLevel = (typeof DataTableLockLevel)[keyof typeof DataTableLockLevel];

/**
 * @public
 * @enum
 */
export const DataTableAttributeValueType = {
  BOOLEAN: "BOOLEAN",
  NUMBER: "NUMBER",
  NUMBER_LIST: "NUMBER_LIST",
  TEXT: "TEXT",
  TEXT_LIST: "TEXT_LIST",
} as const;
/**
 * @public
 */
export type DataTableAttributeValueType =
  (typeof DataTableAttributeValueType)[keyof typeof DataTableAttributeValueType];

/**
 * @public
 * @enum
 */
export const EvaluationFormItemEnablementAction = {
  DISABLE: "DISABLE",
  ENABLE: "ENABLE",
} as const;
/**
 * @public
 */
export type EvaluationFormItemEnablementAction =
  (typeof EvaluationFormItemEnablementAction)[keyof typeof EvaluationFormItemEnablementAction];

/**
 * @public
 * @enum
 */
export const EvaluationFormItemSourceValuesComparator = {
  ALL_IN: "ALL_IN",
  EQUAL_TO: "EQUAL_TO",
  EXACT: "EXACT",
  GREATER_THAN: "GREATER_THAN",
  GREATER_THAN_OR_EQUAL_TO: "GREATER_THAN_OR_EQUAL_TO",
  IN: "IN",
  LESS_THAN: "LESS_THAN",
  LESS_THAN_OR_EQUAL_TO: "LESS_THAN_OR_EQUAL_TO",
  NOT_EQUAL_TO: "NOT_EQUAL_TO",
  NOT_IN: "NOT_IN",
} as const;
/**
 * @public
 */
export type EvaluationFormItemSourceValuesComparator =
  (typeof EvaluationFormItemSourceValuesComparator)[keyof typeof EvaluationFormItemSourceValuesComparator];

/**
 * @public
 * @enum
 */
export const EvaluationFormAiMetricsField = {
  AI_AGENT_GOAL_SUCCESS: "AI_AGENT_GOAL_SUCCESS",
  AI_AGENT_INVOCATION_SUCCESS: "AI_AGENT_INVOCATION_SUCCESS",
  AI_AGENT_MAX_PROMPT_LATENCY: "AI_AGENT_MAX_PROMPT_LATENCY",
  AI_SESSION_COMPLETENESS_SCORE: "AI_SESSION_COMPLETENESS_SCORE",
  AI_SESSION_FAITHFULNESS_SCORE: "AI_SESSION_FAITHFULNESS_SCORE",
  AI_SESSION_GOAL_SUCCESS_RATE: "AI_SESSION_GOAL_SUCCESS_RATE",
  AI_SESSION_IS_HANDED_OFF: "AI_SESSION_IS_HANDED_OFF",
  AI_SESSION_SELF_SERVICE_DURATION: "AI_SESSION_SELF_SERVICE_DURATION",
  AI_TOOL_MAX_LATENCY: "AI_TOOL_MAX_LATENCY",
  AI_TOOL_PARAMETER_ACCURACY: "AI_TOOL_PARAMETER_ACCURACY",
  AI_TOOL_SELECTION_ACCURACY: "AI_TOOL_SELECTION_ACCURACY",
  AI_TOOL_UTILIZATION_ACCURACY: "AI_TOOL_UTILIZATION_ACCURACY",
} as const;
/**
 * @public
 */
export type EvaluationFormAiMetricsField =
  (typeof EvaluationFormAiMetricsField)[keyof typeof EvaluationFormAiMetricsField];

/**
 * @public
 * @enum
 */
export const EvaluationFormContactField = {
  AGENT_ARN: "AGENT_ARN",
  AGENT_INTERACTION_AND_HOLD_DURATION: "AGENT_INTERACTION_AND_HOLD_DURATION",
  AGENT_INTERACTION_DURATION: "AGENT_INTERACTION_DURATION",
  CATEGORIES: "CATEGORIES",
  CHANNEL: "CHANNEL",
  CONTACT_DURATION: "CONTACT_DURATION",
  CUSTOMER_HOLD_TIME: "CUSTOMER_HOLD_TIME",
  CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT: "CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT",
  CUSTOMER_SENTIMENT_SCORE_WITH_AGENT: "CUSTOMER_SENTIMENT_SCORE_WITH_AGENT",
  INITIATION_METHOD: "INITIATION_METHOD",
  IS_QUEUED: "IS_QUEUED",
  LONGEST_HOLD_DURATION: "LONGEST_HOLD_DURATION",
  NON_TALK_TIME: "NON_TALK_TIME",
  NON_TALK_TIME_PERCENTAGE: "NON_TALK_TIME_PERCENTAGE",
  NUMBER_OF_HOLDS: "NUMBER_OF_HOLDS",
  NUMBER_OF_INTERRUPTIONS: "NUMBER_OF_INTERRUPTIONS",
  OVERALL_AGENT_SENTIMENT_SCORE: "OVERALL_AGENT_SENTIMENT_SCORE",
  OVERALL_CUSTOMER_SENTIMENT_SCORE: "OVERALL_CUSTOMER_SENTIMENT_SCORE",
  QUEUE_ARN: "QUEUE_ARN",
  RECORDING_MEDIA_STREAM_TYPES: "RECORDING_MEDIA_STREAM_TYPES",
  ROUTING_PROFILE_ARN: "ROUTING_PROFILE_ARN",
} as const;
/**
 * @public
 */
export type EvaluationFormContactField = (typeof EvaluationFormContactField)[keyof typeof EvaluationFormContactField];

/**
 * @public
 * @enum
 */
export const EvaluationFormEvaluationMetadataField = {
  EVALUATION_TYPE: "EVALUATION_TYPE",
} as const;
/**
 * @public
 */
export type EvaluationFormEvaluationMetadataField =
  (typeof EvaluationFormEvaluationMetadataField)[keyof typeof EvaluationFormEvaluationMetadataField];

/**
 * @public
 * @enum
 */
export const EvaluationFormItemEnablementSourceType = {
  AI_METRICS: "AI_METRICS",
  CONTACT: "CONTACT",
  EVALUATION_METADATA: "EVALUATION_METADATA",
  FORM_METADATA: "FORM_METADATA",
  QUESTION_REF_ID: "QUESTION_REF_ID",
} as const;
/**
 * @public
 */
export type EvaluationFormItemEnablementSourceType =
  (typeof EvaluationFormItemEnablementSourceType)[keyof typeof EvaluationFormItemEnablementSourceType];

/**
 * @public
 * @enum
 */
export const EvaluationFormItemEnablementSourceValueType = {
  BOOLEAN_VALUE: "BOOLEAN_VALUE",
  DATETIME_VALUE: "DATETIME_VALUE",
  NUMERIC_VALUE: "NUMERIC_VALUE",
  OPTION_REF_ID: "OPTION_REF_ID",
  STRING_VALUE: "STRING_VALUE",
} as const;
/**
 * @public
 */
export type EvaluationFormItemEnablementSourceValueType =
  (typeof EvaluationFormItemEnablementSourceValueType)[keyof typeof EvaluationFormItemEnablementSourceValueType];

/**
 * @public
 * @enum
 */
export const EvaluationFormItemEnablementOperator = {
  AND: "AND",
  OR: "OR",
} as const;
/**
 * @public
 */
export type EvaluationFormItemEnablementOperator =
  (typeof EvaluationFormItemEnablementOperator)[keyof typeof EvaluationFormItemEnablementOperator];

/**
 * @public
 * @enum
 */
export const EvaluationFormMetricType = {
  BUSINESS_OUTCOME: "BUSINESS_OUTCOME",
} as const;
/**
 * @public
 */
export type EvaluationFormMetricType = (typeof EvaluationFormMetricType)[keyof typeof EvaluationFormMetricType];

/**
 * @public
 * @enum
 */
export const EvaluationFormQuestionType = {
  DATETIME: "DATETIME",
  MULTISELECT: "MULTISELECT",
  NUMERIC: "NUMERIC",
  SINGLESELECT: "SINGLESELECT",
  TEXT: "TEXT",
} as const;
/**
 * @public
 */
export type EvaluationFormQuestionType = (typeof EvaluationFormQuestionType)[keyof typeof EvaluationFormQuestionType];

/**
 * @public
 * @enum
 */
export const EvaluationFormQuestionAutomationAnswerSourceType = {
  CONDITION: "CONDITION",
  CONTACT_LENS_DATA: "CONTACT_LENS_DATA",
  GEN_AI: "GEN_AI",
} as const;
/**
 * @public
 */
export type EvaluationFormQuestionAutomationAnswerSourceType =
  (typeof EvaluationFormQuestionAutomationAnswerSourceType)[keyof typeof EvaluationFormQuestionAutomationAnswerSourceType];

/**
 * @public
 * @enum
 */
export const MultiSelectQuestionRuleCategoryAutomationCondition = {
  NOT_PRESENT: "NOT_PRESENT",
  PRESENT: "PRESENT",
} as const;
/**
 * @public
 */
export type MultiSelectQuestionRuleCategoryAutomationCondition =
  (typeof MultiSelectQuestionRuleCategoryAutomationCondition)[keyof typeof MultiSelectQuestionRuleCategoryAutomationCondition];

/**
 * @public
 * @enum
 */
export const EvaluationFormMultiSelectQuestionDisplayMode = {
  CHECKBOX: "CHECKBOX",
  DROPDOWN: "DROPDOWN",
} as const;
/**
 * @public
 */
export type EvaluationFormMultiSelectQuestionDisplayMode =
  (typeof EvaluationFormMultiSelectQuestionDisplayMode)[keyof typeof EvaluationFormMultiSelectQuestionDisplayMode];

/**
 * @public
 * @enum
 */
export const NumericQuestionPropertyAutomationLabel = {
  AGENT_INTERACTION_AND_HOLD_DURATION: "AGENT_INTERACTION_AND_HOLD_DURATION",
  AGENT_INTERACTION_DURATION: "AGENT_INTERACTION_DURATION",
  AI_AGENT_CONTEXT_FIDELITY_SCORE: "AI_AGENT_CONTEXT_FIDELITY_SCORE",
  AI_AGENT_CONVERSATION_TURNS: "AI_AGENT_CONVERSATION_TURNS",
  AI_AGENT_MAX_PROMPT_LATENCY: "AI_AGENT_MAX_PROMPT_LATENCY",
  AI_SESSION_COMPLETENESS_SCORE: "AI_SESSION_COMPLETENESS_SCORE",
  AI_SESSION_FAITHFULNESS_SCORE: "AI_SESSION_FAITHFULNESS_SCORE",
  AI_SESSION_GOAL_SUCCESS_RATE: "AI_SESSION_GOAL_SUCCESS_RATE",
  AI_SESSION_SELF_SERVICE_DURATION: "AI_SESSION_SELF_SERVICE_DURATION",
  AI_TOOL_MAX_LATENCY: "AI_TOOL_MAX_LATENCY",
  AI_TOOL_PARAMETER_ACCURACY: "AI_TOOL_PARAMETER_ACCURACY",
  AI_TOOL_SELECTION_ACCURACY: "AI_TOOL_SELECTION_ACCURACY",
  AI_TOOL_UTILIZATION_ACCURACY: "AI_TOOL_UTILIZATION_ACCURACY",
  CONTACT_DURATION: "CONTACT_DURATION",
  CUSTOMER_HOLD_TIME: "CUSTOMER_HOLD_TIME",
  CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT: "CUSTOMER_SENTIMENT_SCORE_WITHOUT_AGENT",
  CUSTOMER_SENTIMENT_SCORE_WITH_AGENT: "CUSTOMER_SENTIMENT_SCORE_WITH_AGENT",
  LEX_BOT_INTENTS_SUCCESS_RATE: "LEX_BOT_INTENTS_SUCCESS_RATE",
  LONGEST_HOLD_DURATION: "LONGEST_HOLD_DURATION",
  NON_TALK_TIME: "NON_TALK_TIME",
  NON_TALK_TIME_PERCENTAGE: "NON_TALK_TIME_PERCENTAGE",
  NUMBER_OF_HOLDS: "NUMBER_OF_HOLDS",
  NUMBER_OF_INTERRUPTIONS: "NUMBER_OF_INTERRUPTIONS",
  OVERALL_AGENT_SENTIMENT_SCORE: "OVERALL_AGENT_SENTIMENT_SCORE",
  OVERALL_CUSTOMER_SENTIMENT_SCORE: "OVERALL_CUSTOMER_SENTIMENT_SCORE",
} as const;
/**
 * @public
 */
export type NumericQuestionPropertyAutomationLabel =
  (typeof NumericQuestionPropertyAutomationLabel)[keyof typeof NumericQuestionPropertyAutomationLabel];

/**
 * @public
 * @enum
 */
export const SingleSelectQuestionRuleCategoryAutomationCondition = {
  NOT_PRESENT: "NOT_PRESENT",
  PRESENT: "PRESENT",
} as const;
/**
 * @public
 */
export type SingleSelectQuestionRuleCategoryAutomationCondition =
  (typeof SingleSelectQuestionRuleCategoryAutomationCondition)[keyof typeof SingleSelectQuestionRuleCategoryAutomationCondition];

/**
 * @public
 * @enum
 */
export const EvaluationFormSingleSelectQuestionDisplayMode = {
  DROPDOWN: "DROPDOWN",
  RADIO: "RADIO",
} as const;
/**
 * @public
 */
export type EvaluationFormSingleSelectQuestionDisplayMode =
  (typeof EvaluationFormSingleSelectQuestionDisplayMode)[keyof typeof EvaluationFormSingleSelectQuestionDisplayMode];

/**
 * @public
 * @enum
 */
export const PerformanceCategoryName = {
  EXCEEDS_EXPECTATIONS: "EXCEEDS_EXPECTATIONS",
  NEEDS_IMPROVEMENT: "NEEDS_IMPROVEMENT",
} as const;
/**
 * @public
 */
export type PerformanceCategoryName = (typeof PerformanceCategoryName)[keyof typeof PerformanceCategoryName];

/**
 * @public
 * @enum
 */
export const EvaluationFormLanguageCode = {
  AF_ZA: "af-ZA",
  AM_ET: "am-ET",
  AR_AE: "ar-AE",
  AR_SA: "ar-SA",
  BE_BY: "be-BY",
  BG_BG: "bg-BG",
  BN_BD: "bn-BD",
  BS_BA: "bs-BA",
  CA_ES: "ca-ES",
  CKB_IQ: "ckb-IQ",
  CKB_IR: "ckb-IR",
  CS_CZ: "cs-CZ",
  CY_GB: "cy-GB",
  DA_DK: "da-DK",
  DE_AT: "de-AT",
  DE_CH: "de-CH",
  DE_DE: "de-DE",
  EL_GR: "el-GR",
  EN_AB: "en-AB",
  EN_AU: "en-AU",
  EN_GB: "en-GB",
  EN_IE: "en-IE",
  EN_IN: "en-IN",
  EN_NZ: "en-NZ",
  EN_SG: "en-SG",
  EN_US: "en-US",
  EN_WL: "en-WL",
  EN_ZA: "en-ZA",
  ES_ES: "es-ES",
  ES_MX: "es-MX",
  ES_US: "es-US",
  ET_EE: "et-EE",
  EU_ES: "eu-ES",
  FA_AF: "fa-AF",
  FA_IR: "fa-IR",
  FI_FI: "fi-FI",
  FR_BE: "fr-BE",
  FR_CA: "fr-CA",
  FR_FR: "fr-FR",
  GA_IE: "ga-IE",
  GL_ES: "gl-ES",
  GU_IN: "gu-IN",
  HE_IL: "he-IL",
  HI_IN: "hi-IN",
  HMN: "hmn",
  HR_HR: "hr-HR",
  HT_HT: "ht-HT",
  HU_HU: "hu-HU",
  HY_AM: "hy-AM",
  ID_ID: "id-ID",
  IS_IS: "is-IS",
  IT_IT: "it-IT",
  JA_JP: "ja-JP",
  JV_ID: "jv-ID",
  KA_GE: "ka-GE",
  KK_KZ: "kk-KZ",
  KM_KH: "km-KH",
  KN_IN: "kn-IN",
  KO_KR: "ko-KR",
  LG_UG: "lg-UG",
  LO_LA: "lo-LA",
  LT_LT: "lt-LT",
  LV_LV: "lv-LV",
  MK_MK: "mk-MK",
  ML_IN: "ml-IN",
  MR_IN: "mr-IN",
  MS_MY: "ms-MY",
  MY_MM: "my-MM",
  NE_NP: "ne-NP",
  NL_BE: "nl-BE",
  NL_NL: "nl-NL",
  NO_NO: "no-NO",
  OR_IN: "or-IN",
  PA_IN: "pa-IN",
  PL_PL: "pl-PL",
  PS_AF: "ps-AF",
  PT_BR: "pt-BR",
  PT_PT: "pt-PT",
  RO_RO: "ro-RO",
  RU_RU: "ru-RU",
  SI_LK: "si-LK",
  SK_SK: "sk-SK",
  SL_SI: "sl-SI",
  SO_SO: "so-SO",
  SQ_AL: "sq-AL",
  SR_RS: "sr-RS",
  SU_ID: "su-ID",
  SV_SE: "sv-SE",
  SW_BI: "sw-BI",
  SW_KE: "sw-KE",
  SW_RW: "sw-RW",
  SW_TZ: "sw-TZ",
  SW_UG: "sw-UG",
  TA_IN: "ta-IN",
  TE_IN: "te-IN",
  TH_TH: "th-TH",
  TL_PH: "tl-PH",
  TR_TR: "tr-TR",
  UK_UA: "uk-UA",
  UZ_UZ: "uz-UZ",
  VI_VN: "vi-VN",
  XH_ZA: "xh-ZA",
  YUE_HK: "yue-HK",
  ZH_CN: "zh-CN",
  ZH_TW: "zh-TW",
  ZU_ZA: "zu-ZA",
} as const;
/**
 * @public
 */
export type EvaluationFormLanguageCode = (typeof EvaluationFormLanguageCode)[keyof typeof EvaluationFormLanguageCode];

/**
 * @public
 * @enum
 */
export const EvaluationReviewNotificationRecipientType = {
  USER_ID: "USER_ID",
} as const;
/**
 * @public
 */
export type EvaluationReviewNotificationRecipientType =
  (typeof EvaluationReviewNotificationRecipientType)[keyof typeof EvaluationReviewNotificationRecipientType];

/**
 * @public
 * @enum
 */
export const EvaluationFormScoringMode = {
  POINTS_BASED: "POINTS_BASED",
  QUESTION_ONLY: "QUESTION_ONLY",
  SECTION_ONLY: "SECTION_ONLY",
} as const;
/**
 * @public
 */
export type EvaluationFormScoringMode = (typeof EvaluationFormScoringMode)[keyof typeof EvaluationFormScoringMode];

/**
 * @public
 * @enum
 */
export const EvaluationFormScoringStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type EvaluationFormScoringStatus =
  (typeof EvaluationFormScoringStatus)[keyof typeof EvaluationFormScoringStatus];

/**
 * @public
 * @enum
 */
export const EvaluationFormAutomatedParticipantRole = {
  AI_AGENT: "AI_AGENT",
  LEX_BOT: "LEX_BOT",
  SYSTEM: "SYSTEM",
} as const;
/**
 * @public
 */
export type EvaluationFormAutomatedParticipantRole =
  (typeof EvaluationFormAutomatedParticipantRole)[keyof typeof EvaluationFormAutomatedParticipantRole];

/**
 * @public
 * @enum
 */
export const ContactInteractionType = {
  AGENT: "AGENT",
  AUTOMATED: "AUTOMATED",
  CUSTOMER: "CUSTOMER",
} as const;
/**
 * @public
 */
export type ContactInteractionType = (typeof ContactInteractionType)[keyof typeof ContactInteractionType];

/**
 * @public
 * @enum
 */
export const NotFoundBehaviorType = {
  OMIT: "OMIT",
  USE_DEFAULT_VALUE: "USE_DEFAULT_VALUE",
} as const;
/**
 * @public
 */
export type NotFoundBehaviorType = (typeof NotFoundBehaviorType)[keyof typeof NotFoundBehaviorType];

/**
 * @public
 * @enum
 */
export const HoursOfOperationDays = {
  FRIDAY: "FRIDAY",
  MONDAY: "MONDAY",
  SATURDAY: "SATURDAY",
  SUNDAY: "SUNDAY",
  THURSDAY: "THURSDAY",
  TUESDAY: "TUESDAY",
  WEDNESDAY: "WEDNESDAY",
} as const;
/**
 * @public
 */
export type HoursOfOperationDays = (typeof HoursOfOperationDays)[keyof typeof HoursOfOperationDays];

/**
 * @public
 * @enum
 */
export const OverrideDays = {
  FRIDAY: "FRIDAY",
  MONDAY: "MONDAY",
  SATURDAY: "SATURDAY",
  SUNDAY: "SUNDAY",
  THURSDAY: "THURSDAY",
  TUESDAY: "TUESDAY",
  WEDNESDAY: "WEDNESDAY",
} as const;
/**
 * @public
 */
export type OverrideDays = (typeof OverrideDays)[keyof typeof OverrideDays];

/**
 * @public
 * @enum
 */
export const OverrideType = {
  CLOSED: "CLOSED",
  OPEN: "OPEN",
  STANDARD: "STANDARD",
} as const;
/**
 * @public
 */
export type OverrideType = (typeof OverrideType)[keyof typeof OverrideType];

/**
 * @public
 * @enum
 */
export const RecurrenceFrequency = {
  MONTHLY: "MONTHLY",
  WEEKLY: "WEEKLY",
  YEARLY: "YEARLY",
} as const;
/**
 * @public
 */
export type RecurrenceFrequency = (typeof RecurrenceFrequency)[keyof typeof RecurrenceFrequency];

/**
 * @public
 * @enum
 */
export const DirectoryType = {
  CONNECT_MANAGED: "CONNECT_MANAGED",
  EXISTING_DIRECTORY: "EXISTING_DIRECTORY",
  SAML: "SAML",
} as const;
/**
 * @public
 */
export type DirectoryType = (typeof DirectoryType)[keyof typeof DirectoryType];

/**
 * @public
 * @enum
 */
export const IntegrationType = {
  ANALYTICS_CONNECTOR: "ANALYTICS_CONNECTOR",
  APPLICATION: "APPLICATION",
  CALL_TRANSFER_CONNECTOR: "CALL_TRANSFER_CONNECTOR",
  CASES_DOMAIN: "CASES_DOMAIN",
  COGNITO_USER_POOL: "COGNITO_USER_POOL",
  EVENT: "EVENT",
  FILE_SCANNER: "FILE_SCANNER",
  MESSAGE_PROCESSOR: "MESSAGE_PROCESSOR",
  PINPOINT_APP: "PINPOINT_APP",
  Q_MESSAGE_TEMPLATES: "Q_MESSAGE_TEMPLATES",
  SES_IDENTITY: "SES_IDENTITY",
  VOICE_ID: "VOICE_ID",
  WISDOM_ASSISTANT: "WISDOM_ASSISTANT",
  WISDOM_KNOWLEDGE_BASE: "WISDOM_KNOWLEDGE_BASE",
  WISDOM_QUICK_RESPONSES: "WISDOM_QUICK_RESPONSES",
} as const;
/**
 * @public
 */
export type IntegrationType = (typeof IntegrationType)[keyof typeof IntegrationType];

/**
 * @public
 * @enum
 */
export const SourceType = {
  CASES: "CASES",
  SALESFORCE: "SALESFORCE",
  ZENDESK: "ZENDESK",
} as const;
/**
 * @public
 */
export type SourceType = (typeof SourceType)[keyof typeof SourceType];

/**
 * @public
 * @enum
 */
export const MetricFilterBooleanConditionComparison = {
  IS_FALSE: "IS_FALSE",
  IS_TRUE: "IS_TRUE",
} as const;
/**
 * @public
 */
export type MetricFilterBooleanConditionComparison =
  (typeof MetricFilterBooleanConditionComparison)[keyof typeof MetricFilterBooleanConditionComparison];

/**
 * @public
 * @enum
 */
export const MetricFilterNumberConditionComparison = {
  GREATER: "GREATER",
  GREATER_OR_EQUAL: "GREATER_OR_EQUAL",
  LESSER: "LESSER",
  LESSER_OR_EQUAL: "LESSER_OR_EQUAL",
} as const;
/**
 * @public
 */
export type MetricFilterNumberConditionComparison =
  (typeof MetricFilterNumberConditionComparison)[keyof typeof MetricFilterNumberConditionComparison];

/**
 * @public
 * @enum
 */
export const MetricFilterStringConditionComparison = {
  MATCHES_ANY: "MATCHES_ANY",
  MATCHES_NONE: "MATCHES_NONE",
} as const;
/**
 * @public
 */
export type MetricFilterStringConditionComparison =
  (typeof MetricFilterStringConditionComparison)[keyof typeof MetricFilterStringConditionComparison];

/**
 * @public
 * @enum
 */
export const TrendIndicator = {
  NEGATIVE: "NEGATIVE",
  NEUTRAL: "NEUTRAL",
  POSITIVE: "POSITIVE",
} as const;
/**
 * @public
 */
export type TrendIndicator = (typeof TrendIndicator)[keyof typeof TrendIndicator];

/**
 * @public
 * @enum
 */
export const RelationshipCardinality = {
  TO_MANY: "TO_MANY",
  TO_ONE: "TO_ONE",
} as const;
/**
 * @public
 */
export type RelationshipCardinality = (typeof RelationshipCardinality)[keyof typeof RelationshipCardinality];

/**
 * @public
 * @enum
 */
export const EventPosition = {
  FIRST: "FIRST",
  LAST: "LAST",
} as const;
/**
 * @public
 */
export type EventPosition = (typeof EventPosition)[keyof typeof EventPosition];

/**
 * @public
 * @enum
 */
export const MetricStatus = {
  PUBLISHED: "PUBLISHED",
  SAVED: "SAVED",
} as const;
/**
 * @public
 */
export type MetricStatus = (typeof MetricStatus)[keyof typeof MetricStatus];

/**
 * @public
 * @enum
 */
export const MetricUnit = {
  DOUBLE: "DOUBLE",
  INTEGER: "INTEGER",
  PERCENT: "PERCENT",
  SECONDS: "SECONDS",
} as const;
/**
 * @public
 */
export type MetricUnit = (typeof MetricUnit)[keyof typeof MetricUnit];

/**
 * @public
 * @enum
 */
export const LocaleCode = {
  DeDE: "de_DE",
  EnUS: "en_US",
  EsES: "es_ES",
  FrFR: "fr_FR",
  IdID: "id_ID",
  ItIT: "it_IT",
  JaJP: "ja_JP",
  KoKR: "ko_KR",
  PtBR: "pt_BR",
  ZhCN: "zh_CN",
  ZhTW: "zh_TW",
} as const;
/**
 * @public
 */
export type LocaleCode = (typeof LocaleCode)[keyof typeof LocaleCode];

/**
 * @public
 * @enum
 */
export const ConfigurableNotificationPriority = {
  High: "HIGH",
  Low: "LOW",
} as const;
/**
 * @public
 */
export type ConfigurableNotificationPriority =
  (typeof ConfigurableNotificationPriority)[keyof typeof ConfigurableNotificationPriority];

/**
 * @public
 * @enum
 */
export const ParticipantRole = {
  AGENT: "AGENT",
  CUSTOMER: "CUSTOMER",
  CUSTOM_BOT: "CUSTOM_BOT",
  SUPERVISOR: "SUPERVISOR",
  SYSTEM: "SYSTEM",
} as const;
/**
 * @public
 */
export type ParticipantRole = (typeof ParticipantRole)[keyof typeof ParticipantRole];

/**
 * @public
 * @enum
 */
export const RehydrationType = {
  ENTIRE_PAST_SESSION: "ENTIRE_PAST_SESSION",
  FROM_SEGMENT: "FROM_SEGMENT",
} as const;
/**
 * @public
 */
export type RehydrationType = (typeof RehydrationType)[keyof typeof RehydrationType];

/**
 * @public
 * @enum
 */
export const DeviceType = {
  APNS: "APNS",
  APNS_SANDBOX: "APNS_SANDBOX",
  GCM: "GCM",
} as const;
/**
 * @public
 */
export type DeviceType = (typeof DeviceType)[keyof typeof DeviceType];

/**
 * @public
 * @enum
 */
export const QuickConnectType = {
  FLOW: "FLOW",
  PHONE_NUMBER: "PHONE_NUMBER",
  QUEUE: "QUEUE",
  USER: "USER",
} as const;
/**
 * @public
 */
export type QuickConnectType = (typeof QuickConnectType)[keyof typeof QuickConnectType];

/**
 * @public
 * @enum
 */
export const BehaviorType = {
  ROUTE_ANY_CHANNEL: "ROUTE_ANY_CHANNEL",
  ROUTE_CURRENT_CHANNEL_ONLY: "ROUTE_CURRENT_CHANNEL_ONLY",
} as const;
/**
 * @public
 */
export type BehaviorType = (typeof BehaviorType)[keyof typeof BehaviorType];

/**
 * @public
 * @enum
 */
export const ChannelWorkloadBehaviorType = {
  ROUTE_ANY_CHANNEL_ANY_WORKLOAD_TYPE: "ROUTE_ANY_CHANNEL_ANY_WORKLOAD_TYPE",
  ROUTE_CURRENT_CHANNEL_ANY_WORKLOADTYPE_ONLY: "ROUTE_CURRENT_CHANNEL_ANY_WORKLOADTYPE_ONLY",
  ROUTE_CURRENT_CHANNEL_CURRENT_WORKLOADTYPE_ONLY: "ROUTE_CURRENT_CHANNEL_CURRENT_WORKLOADTYPE_ONLY",
} as const;
/**
 * @public
 */
export type ChannelWorkloadBehaviorType =
  (typeof ChannelWorkloadBehaviorType)[keyof typeof ChannelWorkloadBehaviorType];

/**
 * @public
 * @enum
 */
export const SlaType = {
  CASE_FIELD: "CaseField",
} as const;
/**
 * @public
 */
export type SlaType = (typeof SlaType)[keyof typeof SlaType];

/**
 * @public
 * @enum
 */
export const SlaAssignmentType = {
  CASES: "CASES",
} as const;
/**
 * @public
 */
export type SlaAssignmentType = (typeof SlaAssignmentType)[keyof typeof SlaAssignmentType];

/**
 * @public
 * @enum
 */
export const NotificationContentType = {
  PLAIN_TEXT: "PLAIN_TEXT",
} as const;
/**
 * @public
 */
export type NotificationContentType = (typeof NotificationContentType)[keyof typeof NotificationContentType];

/**
 * @public
 * @enum
 */
export const NotificationDeliveryType = {
  EMAIL: "EMAIL",
} as const;
/**
 * @public
 */
export type NotificationDeliveryType = (typeof NotificationDeliveryType)[keyof typeof NotificationDeliveryType];

/**
 * @public
 * @enum
 */
export const AutoEvaluationParticipantType = {
  AI_AGENT: "AI_AGENT",
  LEX_BOT: "LEX_BOT",
} as const;
/**
 * @public
 */
export type AutoEvaluationParticipantType =
  (typeof AutoEvaluationParticipantType)[keyof typeof AutoEvaluationParticipantType];

/**
 * @public
 * @enum
 */
export const AutoEvaluationParticipantSelectionMode = {
  ALL: "ALL",
  SPECIFIC: "SPECIFIC",
} as const;
/**
 * @public
 */
export type AutoEvaluationParticipantSelectionMode =
  (typeof AutoEvaluationParticipantSelectionMode)[keyof typeof AutoEvaluationParticipantSelectionMode];

/**
 * @public
 * @enum
 */
export const PreEvaluationFilterType = {
  TAG: "TAG",
} as const;
/**
 * @public
 */
export type PreEvaluationFilterType = (typeof PreEvaluationFilterType)[keyof typeof PreEvaluationFilterType];

/**
 * @public
 * @enum
 */
export const PreEvaluationFilterOperator = {
  EQUALS: "EQUALS",
} as const;
/**
 * @public
 */
export type PreEvaluationFilterOperator =
  (typeof PreEvaluationFilterOperator)[keyof typeof PreEvaluationFilterOperator];

/**
 * @public
 * @enum
 */
export const PreEvaluationFilterResourceType = {
  CONTACT: "CONTACT",
  CONTACT_EVALUATION: "CONTACT_EVALUATION",
} as const;
/**
 * @public
 */
export type PreEvaluationFilterResourceType =
  (typeof PreEvaluationFilterResourceType)[keyof typeof PreEvaluationFilterResourceType];

/**
 * @public
 * @enum
 */
export const RulePublishStatus = {
  DRAFT: "DRAFT",
  PUBLISHED: "PUBLISHED",
} as const;
/**
 * @public
 */
export type RulePublishStatus = (typeof RulePublishStatus)[keyof typeof RulePublishStatus];

/**
 * @public
 * @enum
 */
export const EventSourceName = {
  OnAIAgentLogAvailable: "OnAIAgentLogAvailable",
  OnAfterCallWorkAvailable: "OnAfterCallWorkAvailable",
  OnAfterChatWorkAvailable: "OnAfterChatWorkAvailable",
  OnAlertUpdate: "OnAlertUpdate",
  OnCaseCreate: "OnCaseCreate",
  OnCaseUpdate: "OnCaseUpdate",
  OnContactEvaluationSubmit: "OnContactEvaluationSubmit",
  OnEmailAnalysisAvailable: "OnEmailAnalysisAvailable",
  OnMetricDataUpdate: "OnMetricDataUpdate",
  OnPostCallAnalysisAvailable: "OnPostCallAnalysisAvailable",
  OnPostChatAnalysisAvailable: "OnPostChatAnalysisAvailable",
  OnRealTimeCallAnalysisAvailable: "OnRealTimeCallAnalysisAvailable",
  OnRealTimeChatAnalysisAvailable: "OnRealTimeChatAnalysisAvailable",
  OnSalesforceCaseCreate: "OnSalesforceCaseCreate",
  OnSchedulePublish: "OnSchedulePublish",
  OnScheduleTimeOffRequestActivity: "OnScheduleTimeOffRequestActivity",
  OnScheduleUpdate: "OnScheduleUpdate",
  OnSlaBreach: "OnSlaBreach",
  OnZendeskTicketCreate: "OnZendeskTicketCreate",
  OnZendeskTicketStatusUpdate: "OnZendeskTicketStatusUpdate",
} as const;
/**
 * @public
 */
export type EventSourceName = (typeof EventSourceName)[keyof typeof EventSourceName];

/**
 * @public
 * @enum
 */
export const ApplicationType = {
  MCP: "MCP",
  THIRD_PARTY_APPLICATION: "THIRD_PARTY_APPLICATION",
} as const;
/**
 * @public
 */
export type ApplicationType = (typeof ApplicationType)[keyof typeof ApplicationType];

/**
 * @public
 * @enum
 */
export const TaskTemplateFieldType = {
  BOOLEAN: "BOOLEAN",
  DATE_TIME: "DATE_TIME",
  DESCRIPTION: "DESCRIPTION",
  EMAIL: "EMAIL",
  EXPIRY_DURATION: "EXPIRY_DURATION",
  NAME: "NAME",
  NUMBER: "NUMBER",
  QUICK_CONNECT: "QUICK_CONNECT",
  SCHEDULED_TIME: "SCHEDULED_TIME",
  SELF_ASSIGN: "SELF_ASSIGN",
  SINGLE_SELECT: "SINGLE_SELECT",
  TEXT: "TEXT",
  TEXT_AREA: "TEXT_AREA",
  URL: "URL",
} as const;
/**
 * @public
 */
export type TaskTemplateFieldType = (typeof TaskTemplateFieldType)[keyof typeof TaskTemplateFieldType];

/**
 * @public
 * @enum
 */
export const TaskTemplateStatus = {
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;
/**
 * @public
 */
export type TaskTemplateStatus = (typeof TaskTemplateStatus)[keyof typeof TaskTemplateStatus];

/**
 * @public
 * @enum
 */
export const PropertyValidationExceptionReason = {
  INVALID_FORMAT: "INVALID_FORMAT",
  NOT_SUPPORTED: "NOT_SUPPORTED",
  REFERENCED_RESOURCE_NOT_FOUND: "REFERENCED_RESOURCE_NOT_FOUND",
  REQUIRED_PROPERTY_MISSING: "REQUIRED_PROPERTY_MISSING",
  RESOURCE_NAME_ALREADY_EXISTS: "RESOURCE_NAME_ALREADY_EXISTS",
  TYPE_MISMATCH: "TYPE_MISMATCH",
  UNIQUE_CONSTRAINT_VIOLATED: "UNIQUE_CONSTRAINT_VIOLATED",
} as const;
/**
 * @public
 */
export type PropertyValidationExceptionReason =
  (typeof PropertyValidationExceptionReason)[keyof typeof PropertyValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const TestCaseEntryPointType = {
  CHAT: "CHAT",
  VOICE_CALL: "VOICE_CALL",
} as const;
/**
 * @public
 */
export type TestCaseEntryPointType = (typeof TestCaseEntryPointType)[keyof typeof TestCaseEntryPointType];

/**
 * @public
 * @enum
 */
export const TestCaseStatus = {
  PUBLISHED: "PUBLISHED",
  SAVED: "SAVED",
} as const;
/**
 * @public
 */
export type TestCaseStatus = (typeof TestCaseStatus)[keyof typeof TestCaseStatus];

/**
 * @public
 * @enum
 */
export const PersonaCommunicationStyle = {
  CONCISE: "CONCISE",
  STANDARD: "STANDARD",
  TERSE: "TERSE",
  VERBOSE: "VERBOSE",
} as const;
/**
 * @public
 */
export type PersonaCommunicationStyle = (typeof PersonaCommunicationStyle)[keyof typeof PersonaCommunicationStyle];

/**
 * @public
 * @enum
 */
export const PersonaCooperativeness = {
  COOPERATIVE: "COOPERATIVE",
  NEUTRAL: "NEUTRAL",
  UNCOOPERATIVE: "UNCOOPERATIVE",
} as const;
/**
 * @public
 */
export type PersonaCooperativeness = (typeof PersonaCooperativeness)[keyof typeof PersonaCooperativeness];

/**
 * @public
 * @enum
 */
export const PersonaEmotionalState = {
  ANGRY: "ANGRY",
  ANXIOUS: "ANXIOUS",
  CONFUSED: "CONFUSED",
  FRUSTRATED: "FRUSTRATED",
  HAPPY: "HAPPY",
  NEUTRAL: "NEUTRAL",
} as const;
/**
 * @public
 */
export type PersonaEmotionalState = (typeof PersonaEmotionalState)[keyof typeof PersonaEmotionalState];

/**
 * @public
 * @enum
 */
export const PersonaVoiceEngine = {
  GENERATIVE: "GENERATIVE",
  NEURAL: "NEURAL",
  STANDARD: "STANDARD",
} as const;
/**
 * @public
 */
export type PersonaVoiceEngine = (typeof PersonaVoiceEngine)[keyof typeof PersonaVoiceEngine];

/**
 * @public
 * @enum
 */
export const UseCaseType = {
  CONNECT_CAMPAIGNS: "CONNECT_CAMPAIGNS",
  RULES_EVALUATION: "RULES_EVALUATION",
} as const;
/**
 * @public
 */
export type UseCaseType = (typeof UseCaseType)[keyof typeof UseCaseType];

/**
 * @public
 * @enum
 */
export const PhoneType = {
  DESK_PHONE: "DESK_PHONE",
  SOFT_PHONE: "SOFT_PHONE",
} as const;
/**
 * @public
 */
export type PhoneType = (typeof PhoneType)[keyof typeof PhoneType];

/**
 * @public
 * @enum
 */
export const ViewStatus = {
  PUBLISHED: "PUBLISHED",
  SAVED: "SAVED",
} as const;
/**
 * @public
 */
export type ViewStatus = (typeof ViewStatus)[keyof typeof ViewStatus];

/**
 * @public
 * @enum
 */
export const ViewType = {
  AWS_MANAGED: "AWS_MANAGED",
  CUSTOMER_MANAGED: "CUSTOMER_MANAGED",
} as const;
/**
 * @public
 */
export type ViewType = (typeof ViewType)[keyof typeof ViewType];

/**
 * @public
 * @enum
 */
export const ResourceType = {
  CONTACT: "CONTACT",
  CONTACT_FLOW: "CONTACT_FLOW",
  HIERARCHY_GROUP: "HIERARCHY_GROUP",
  HIERARCHY_LEVEL: "HIERARCHY_LEVEL",
  INSTANCE: "INSTANCE",
  PARTICIPANT: "PARTICIPANT",
  PHONE_NUMBER: "PHONE_NUMBER",
  USER: "USER",
} as const;
/**
 * @public
 */
export type ResourceType = (typeof ResourceType)[keyof typeof ResourceType];

/**
 * @public
 * @enum
 */
export const VocabularyState = {
  ACTIVE: "ACTIVE",
  CREATION_FAILED: "CREATION_FAILED",
  CREATION_IN_PROGRESS: "CREATION_IN_PROGRESS",
  DELETE_IN_PROGRESS: "DELETE_IN_PROGRESS",
} as const;
/**
 * @public
 */
export type VocabularyState = (typeof VocabularyState)[keyof typeof VocabularyState];

/**
 * @public
 * @enum
 */
export const WorkspaceFontFamily = {
  ARIAL: "Arial",
  COURIER_NEW: "Courier New",
  GEORGIA: "Georgia",
  TIMES_NEW_ROMAN: "Times New Roman",
  TREBUCHET: "Trebuchet",
  VERDANA: "Verdana",
} as const;
/**
 * @public
 */
export type WorkspaceFontFamily = (typeof WorkspaceFontFamily)[keyof typeof WorkspaceFontFamily];

/**
 * @public
 * @enum
 */
export const SessionEntityType = {
  USER: "USER",
} as const;
/**
 * @public
 */
export type SessionEntityType = (typeof SessionEntityType)[keyof typeof SessionEntityType];

/**
 * @public
 * @enum
 */
export const ContactField = {
  ADDITIONAL_EMAIL_RECIPIENTS: "ADDITIONAL_EMAIL_RECIPIENTS",
  CUSTOMER_ENDPOINT: "CUSTOMER_ENDPOINT",
  EMAIL_SUBJECT: "EMAIL_SUBJECT",
} as const;
/**
 * @public
 */
export type ContactField = (typeof ContactField)[keyof typeof ContactField];

/**
 * @public
 * @enum
 */
export const MediaType = {
  IMAGE_LOGO_DARK_FAVICON: "IMAGE_LOGO_DARK_FAVICON",
  IMAGE_LOGO_DARK_HORIZONTAL: "IMAGE_LOGO_DARK_HORIZONTAL",
  IMAGE_LOGO_LIGHT_FAVICON: "IMAGE_LOGO_LIGHT_FAVICON",
  IMAGE_LOGO_LIGHT_HORIZONTAL: "IMAGE_LOGO_LIGHT_HORIZONTAL",
} as const;
/**
 * @public
 */
export type MediaType = (typeof MediaType)[keyof typeof MediaType];

/**
 * @public
 * @enum
 */
export const AnalyticsDashboardType = {
  AWS_MANAGED: "AWS_MANAGED",
  CUSTOMER_MANAGED: "CUSTOMER_MANAGED",
} as const;
/**
 * @public
 */
export type AnalyticsDashboardType = (typeof AnalyticsDashboardType)[keyof typeof AnalyticsDashboardType];

/**
 * @public
 * @enum
 */
export const AnalyticsWidgetType = {
  AWS_MANAGED: "AWS_MANAGED",
  CUSTOMER_MANAGED: "CUSTOMER_MANAGED",
} as const;
/**
 * @public
 */
export type AnalyticsWidgetType = (typeof AnalyticsWidgetType)[keyof typeof AnalyticsWidgetType];

/**
 * @public
 * @enum
 */
export const AttachmentScope = {
  CASE: "CASE",
  CHAT: "CHAT",
  EMAIL: "EMAIL",
  TASK: "TASK",
} as const;
/**
 * @public
 */
export type AttachmentScope = (typeof AttachmentScope)[keyof typeof AttachmentScope];

/**
 * @public
 * @enum
 */
export const AnsweringMachineDetectionStatus = {
  AMD_ERROR: "AMD_ERROR",
  AMD_NOT_APPLICABLE: "AMD_NOT_APPLICABLE",
  AMD_UNANSWERED: "AMD_UNANSWERED",
  AMD_UNRESOLVED: "AMD_UNRESOLVED",
  ANSWERED: "ANSWERED",
  ERROR: "ERROR",
  FAX_MACHINE_DETECTED: "FAX_MACHINE_DETECTED",
  HUMAN_ANSWERED: "HUMAN_ANSWERED",
  SIT_TONE_BUSY: "SIT_TONE_BUSY",
  SIT_TONE_DETECTED: "SIT_TONE_DETECTED",
  SIT_TONE_INVALID_NUMBER: "SIT_TONE_INVALID_NUMBER",
  UNDETECTED: "UNDETECTED",
  VOICEMAIL_BEEP: "VOICEMAIL_BEEP",
  VOICEMAIL_NO_BEEP: "VOICEMAIL_NO_BEEP",
} as const;
/**
 * @public
 */
export type AnsweringMachineDetectionStatus =
  (typeof AnsweringMachineDetectionStatus)[keyof typeof AnsweringMachineDetectionStatus];

/**
 * @public
 * @enum
 */
export const ParticipantType = {
  AGENT: "AGENT",
  ALL: "ALL",
  CUSTOMER: "CUSTOMER",
  MANAGER: "MANAGER",
  THIRDPARTY: "THIRDPARTY",
} as const;
/**
 * @public
 */
export type ParticipantType = (typeof ParticipantType)[keyof typeof ParticipantType];

/**
 * @public
 * @enum
 */
export const Status = {
  COMPLETE: "COMPLETE",
  DELETED: "DELETED",
  IN_PROGRESS: "IN_PROGRESS",
} as const;
/**
 * @public
 */
export type Status = (typeof Status)[keyof typeof Status];

/**
 * @public
 * @enum
 */
export const NextContactType = {
  QUICK_CONNECT: "QUICK_CONNECT",
} as const;
/**
 * @public
 */
export type NextContactType = (typeof NextContactType)[keyof typeof NextContactType];

/**
 * @public
 * @enum
 */
export const MediaStreamType = {
  AUDIO: "AUDIO",
  VIDEO: "VIDEO",
} as const;
/**
 * @public
 */
export type MediaStreamType = (typeof MediaStreamType)[keyof typeof MediaStreamType];

/**
 * @public
 * @enum
 */
export const RecordingStatus = {
  AVAILABLE: "AVAILABLE",
  DELETED: "DELETED",
} as const;
/**
 * @public
 */
export type RecordingStatus = (typeof RecordingStatus)[keyof typeof RecordingStatus];

/**
 * @public
 * @enum
 */
export const RoutingCriteriaStepStatus = {
  ACTIVE: "ACTIVE",
  EXPIRED: "EXPIRED",
  INACTIVE: "INACTIVE",
  JOINED: "JOINED",
} as const;
/**
 * @public
 */
export type RoutingCriteriaStepStatus = (typeof RoutingCriteriaStepStatus)[keyof typeof RoutingCriteriaStepStatus];

/**
 * @public
 * @enum
 */
export const QuestionRuleCategoryAutomationCondition = {
  NOT_PRESENT: "NOT_PRESENT",
  PRESENT: "PRESENT",
} as const;
/**
 * @public
 */
export type QuestionRuleCategoryAutomationCondition =
  (typeof QuestionRuleCategoryAutomationCondition)[keyof typeof QuestionRuleCategoryAutomationCondition];

/**
 * @public
 * @enum
 */
export const EvaluationQuestionAnswerAnalysisType = {
  CONDITION: "CONDITION",
  CONTACT_LENS_DATA: "CONTACT_LENS_DATA",
  GEN_AI: "GEN_AI",
} as const;
/**
 * @public
 */
export type EvaluationQuestionAnswerAnalysisType =
  (typeof EvaluationQuestionAnswerAnalysisType)[keyof typeof EvaluationQuestionAnswerAnalysisType];

/**
 * @public
 * @enum
 */
export const EvaluationTranscriptType = {
  RAW: "RAW",
  REDACTED: "REDACTED",
} as const;
/**
 * @public
 */
export type EvaluationTranscriptType = (typeof EvaluationTranscriptType)[keyof typeof EvaluationTranscriptType];

/**
 * @public
 * @enum
 */
export const EvaluationSuggestedAnswerStatus = {
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type EvaluationSuggestedAnswerStatus =
  (typeof EvaluationSuggestedAnswerStatus)[keyof typeof EvaluationSuggestedAnswerStatus];

/**
 * @public
 * @enum
 */
export const EvaluationType = {
  CALIBRATION: "CALIBRATION",
  STANDARD: "STANDARD",
} as const;
/**
 * @public
 */
export type EvaluationType = (typeof EvaluationType)[keyof typeof EvaluationType];

/**
 * @public
 * @enum
 */
export const EvaluationEnablementStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type EvaluationEnablementStatus = (typeof EvaluationEnablementStatus)[keyof typeof EvaluationEnablementStatus];

/**
 * @public
 * @enum
 */
export const AutoEvaluationStatus = {
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  SUCCEEDED: "SUCCEEDED",
} as const;
/**
 * @public
 */
export type AutoEvaluationStatus = (typeof AutoEvaluationStatus)[keyof typeof AutoEvaluationStatus];

/**
 * @public
 * @enum
 */
export const ContactParticipantRole = {
  AGENT: "AGENT",
  AI_AGENT: "AI_AGENT",
  CUSTOMER: "CUSTOMER",
  CUSTOM_BOT: "CUSTOM_BOT",
  LEX_BOT: "LEX_BOT",
  SYSTEM: "SYSTEM",
} as const;
/**
 * @public
 */
export type ContactParticipantRole = (typeof ContactParticipantRole)[keyof typeof ContactParticipantRole];

/**
 * @public
 * @enum
 */
export const EvaluationItemResolutionStatus = {
  FAILED: "FAILED",
  PENDING: "PENDING",
  RESOLVED: "RESOLVED",
} as const;
/**
 * @public
 */
export type EvaluationItemResolutionStatus =
  (typeof EvaluationItemResolutionStatus)[keyof typeof EvaluationItemResolutionStatus];

/**
 * @public
 * @enum
 */
export const EvaluationStatus = {
  DRAFT: "DRAFT",
  REVIEW_REQUESTED: "REVIEW_REQUESTED",
  SUBMITTED: "SUBMITTED",
  UNDER_REVIEW: "UNDER_REVIEW",
} as const;
/**
 * @public
 */
export type EvaluationStatus = (typeof EvaluationStatus)[keyof typeof EvaluationStatus];

/**
 * @public
 * @enum
 */
export const ContactFlowState = {
  ACTIVE: "ACTIVE",
  ARCHIVED: "ARCHIVED",
} as const;
/**
 * @public
 */
export type ContactFlowState = (typeof ContactFlowState)[keyof typeof ContactFlowState];

/**
 * @public
 * @enum
 */
export const ContactFlowModuleState = {
  ACTIVE: "ACTIVE",
  ARCHIVED: "ARCHIVED",
} as const;
/**
 * @public
 */
export type ContactFlowModuleState = (typeof ContactFlowModuleState)[keyof typeof ContactFlowModuleState];

/**
 * @public
 * @enum
 */
export const ContactFlowModuleStatus = {
  PUBLISHED: "PUBLISHED",
  SAVED: "SAVED",
} as const;
/**
 * @public
 */
export type ContactFlowModuleStatus = (typeof ContactFlowModuleStatus)[keyof typeof ContactFlowModuleStatus];

/**
 * @public
 * @enum
 */
export const EvaluationFormValidationStatus = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
} as const;
/**
 * @public
 */
export type EvaluationFormValidationStatus =
  (typeof EvaluationFormValidationStatus)[keyof typeof EvaluationFormValidationStatus];

/**
 * @public
 * @enum
 */
export const EvaluationFormVersionStatus = {
  ACTIVE: "ACTIVE",
  DRAFT: "DRAFT",
} as const;
/**
 * @public
 */
export type EvaluationFormVersionStatus =
  (typeof EvaluationFormVersionStatus)[keyof typeof EvaluationFormVersionStatus];

/**
 * @public
 * @enum
 */
export const InstanceStatus = {
  ACTIVE: "ACTIVE",
  CREATION_FAILED: "CREATION_FAILED",
  CREATION_IN_PROGRESS: "CREATION_IN_PROGRESS",
} as const;
/**
 * @public
 */
export type InstanceStatus = (typeof InstanceStatus)[keyof typeof InstanceStatus];

/**
 * @public
 * @enum
 */
export const InstanceReplicationStatus = {
  INSTANCE_REPLICATION_COMPLETE: "INSTANCE_REPLICATION_COMPLETE",
  INSTANCE_REPLICATION_DELETION_FAILED: "INSTANCE_REPLICATION_DELETION_FAILED",
  INSTANCE_REPLICATION_FAILED: "INSTANCE_REPLICATION_FAILED",
  INSTANCE_REPLICATION_IN_PROGRESS: "INSTANCE_REPLICATION_IN_PROGRESS",
  INSTANCE_REPLICA_DELETING: "INSTANCE_REPLICA_DELETING",
  RESOURCE_REPLICATION_NOT_STARTED: "RESOURCE_REPLICATION_NOT_STARTED",
} as const;
/**
 * @public
 */
export type InstanceReplicationStatus = (typeof InstanceReplicationStatus)[keyof typeof InstanceReplicationStatus];

/**
 * @public
 * @enum
 */
export const InstanceAttributeType = {
  AUTO_MUTE_AGENT_ON_HOLD: "AUTO_MUTE_AGENT_ON_HOLD",
  AUTO_RESOLVE_BEST_VOICES: "AUTO_RESOLVE_BEST_VOICES",
  CONTACTFLOW_LOGS: "CONTACTFLOW_LOGS",
  CONTACT_LENS: "CONTACT_LENS",
  EARLY_MEDIA: "EARLY_MEDIA",
  ENHANCED_CHAT_MONITORING: "ENHANCED_CHAT_MONITORING",
  ENHANCED_CONTACT_MONITORING: "ENHANCED_CONTACT_MONITORING",
  HIGH_VOLUME_OUTBOUND: "HIGH_VOLUME_OUTBOUND",
  INBOUND_CALLS: "INBOUND_CALLS",
  LIVE_SCREEN_MONITORING: "LIVE_SCREEN_MONITORING",
  MESSAGE_STREAMING: "MESSAGE_STREAMING",
  MULTI_PARTY_CHAT_CONFERENCE: "MULTI_PARTY_CHAT_CONFERENCE",
  MULTI_PARTY_CONFERENCE: "MULTI_PARTY_CONFERENCE",
  OUTBOUND_CALLS: "OUTBOUND_CALLS",
  USE_CUSTOM_TTS_VOICES: "USE_CUSTOM_TTS_VOICES",
} as const;
/**
 * @public
 */
export type InstanceAttributeType = (typeof InstanceAttributeType)[keyof typeof InstanceAttributeType];

/**
 * @public
 * @enum
 */
export const MetricCreationMethod = {
  METRIC_BUILDER: "METRIC_BUILDER",
  SERVICE_LEVEL_BUILDER: "SERVICE_LEVEL_BUILDER",
} as const;
/**
 * @public
 */
export type MetricCreationMethod = (typeof MetricCreationMethod)[keyof typeof MetricCreationMethod];

/**
 * @public
 * @enum
 */
export const AvailableFilterType = {
  METRIC_LEVEL: "METRIC_LEVEL",
  RESOURCE_LEVEL: "RESOURCE_LEVEL",
} as const;
/**
 * @public
 */
export type AvailableFilterType = (typeof AvailableFilterType)[keyof typeof AvailableFilterType];

/**
 * @public
 * @enum
 */
export const MetricType = {
  AWS_MANAGED: "AWS_MANAGED",
  CUSTOMER_MANAGED: "CUSTOMER_MANAGED",
} as const;
/**
 * @public
 */
export type MetricType = (typeof MetricType)[keyof typeof MetricType];

/**
 * @public
 * @enum
 */
export const NotificationPriority = {
  High: "HIGH",
  Low: "LOW",
  Urgent: "URGENT",
} as const;
/**
 * @public
 */
export type NotificationPriority = (typeof NotificationPriority)[keyof typeof NotificationPriority];

/**
 * @public
 * @enum
 */
export const PhoneNumberCountryCode = {
  AD: "AD",
  AE: "AE",
  AF: "AF",
  AG: "AG",
  AI: "AI",
  AL: "AL",
  AM: "AM",
  AN: "AN",
  AO: "AO",
  AQ: "AQ",
  AR: "AR",
  AS: "AS",
  AT: "AT",
  AU: "AU",
  AW: "AW",
  AZ: "AZ",
  BA: "BA",
  BB: "BB",
  BD: "BD",
  BE: "BE",
  BF: "BF",
  BG: "BG",
  BH: "BH",
  BI: "BI",
  BJ: "BJ",
  BL: "BL",
  BM: "BM",
  BN: "BN",
  BO: "BO",
  BR: "BR",
  BS: "BS",
  BT: "BT",
  BW: "BW",
  BY: "BY",
  BZ: "BZ",
  CA: "CA",
  CC: "CC",
  CD: "CD",
  CF: "CF",
  CG: "CG",
  CH: "CH",
  CI: "CI",
  CK: "CK",
  CL: "CL",
  CM: "CM",
  CN: "CN",
  CO: "CO",
  CR: "CR",
  CU: "CU",
  CV: "CV",
  CW: "CW",
  CX: "CX",
  CY: "CY",
  CZ: "CZ",
  DE: "DE",
  DJ: "DJ",
  DK: "DK",
  DM: "DM",
  DO: "DO",
  DZ: "DZ",
  EC: "EC",
  EE: "EE",
  EG: "EG",
  EH: "EH",
  ER: "ER",
  ES: "ES",
  ET: "ET",
  FI: "FI",
  FJ: "FJ",
  FK: "FK",
  FM: "FM",
  FO: "FO",
  FR: "FR",
  GA: "GA",
  GB: "GB",
  GD: "GD",
  GE: "GE",
  GG: "GG",
  GH: "GH",
  GI: "GI",
  GL: "GL",
  GM: "GM",
  GN: "GN",
  GQ: "GQ",
  GR: "GR",
  GT: "GT",
  GU: "GU",
  GW: "GW",
  GY: "GY",
  HK: "HK",
  HN: "HN",
  HR: "HR",
  HT: "HT",
  HU: "HU",
  ID: "ID",
  IE: "IE",
  IL: "IL",
  IM: "IM",
  IN: "IN",
  IO: "IO",
  IQ: "IQ",
  IR: "IR",
  IS: "IS",
  IT: "IT",
  JE: "JE",
  JM: "JM",
  JO: "JO",
  JP: "JP",
  KE: "KE",
  KG: "KG",
  KH: "KH",
  KI: "KI",
  KM: "KM",
  KN: "KN",
  KP: "KP",
  KR: "KR",
  KW: "KW",
  KY: "KY",
  KZ: "KZ",
  LA: "LA",
  LB: "LB",
  LC: "LC",
  LI: "LI",
  LK: "LK",
  LR: "LR",
  LS: "LS",
  LT: "LT",
  LU: "LU",
  LV: "LV",
  LY: "LY",
  MA: "MA",
  MC: "MC",
  MD: "MD",
  ME: "ME",
  MF: "MF",
  MG: "MG",
  MH: "MH",
  MK: "MK",
  ML: "ML",
  MM: "MM",
  MN: "MN",
  MO: "MO",
  MP: "MP",
  MR: "MR",
  MS: "MS",
  MT: "MT",
  MU: "MU",
  MV: "MV",
  MW: "MW",
  MX: "MX",
  MY: "MY",
  MZ: "MZ",
  NA: "NA",
  NC: "NC",
  NE: "NE",
  NG: "NG",
  NI: "NI",
  NL: "NL",
  NO: "NO",
  NP: "NP",
  NR: "NR",
  NU: "NU",
  NZ: "NZ",
  OM: "OM",
  PA: "PA",
  PE: "PE",
  PF: "PF",
  PG: "PG",
  PH: "PH",
  PK: "PK",
  PL: "PL",
  PM: "PM",
  PN: "PN",
  PR: "PR",
  PT: "PT",
  PW: "PW",
  PY: "PY",
  QA: "QA",
  RE: "RE",
  RO: "RO",
  RS: "RS",
  RU: "RU",
  RW: "RW",
  SA: "SA",
  SB: "SB",
  SC: "SC",
  SD: "SD",
  SE: "SE",
  SG: "SG",
  SH: "SH",
  SI: "SI",
  SJ: "SJ",
  SK: "SK",
  SL: "SL",
  SM: "SM",
  SN: "SN",
  SO: "SO",
  SR: "SR",
  ST: "ST",
  SV: "SV",
  SX: "SX",
  SY: "SY",
  SZ: "SZ",
  TC: "TC",
  TD: "TD",
  TG: "TG",
  TH: "TH",
  TJ: "TJ",
  TK: "TK",
  TL: "TL",
  TM: "TM",
  TN: "TN",
  TO: "TO",
  TR: "TR",
  TT: "TT",
  TV: "TV",
  TW: "TW",
  TZ: "TZ",
  UA: "UA",
  UG: "UG",
  US: "US",
  UY: "UY",
  UZ: "UZ",
  VA: "VA",
  VC: "VC",
  VE: "VE",
  VG: "VG",
  VI: "VI",
  VN: "VN",
  VU: "VU",
  WF: "WF",
  WS: "WS",
  YE: "YE",
  YT: "YT",
  ZA: "ZA",
  ZM: "ZM",
  ZW: "ZW",
} as const;
/**
 * @public
 */
export type PhoneNumberCountryCode = (typeof PhoneNumberCountryCode)[keyof typeof PhoneNumberCountryCode];

/**
 * @public
 * @enum
 */
export const PhoneNumberWorkflowStatus = {
  Claimed: "CLAIMED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
} as const;
/**
 * @public
 */
export type PhoneNumberWorkflowStatus = (typeof PhoneNumberWorkflowStatus)[keyof typeof PhoneNumberWorkflowStatus];

/**
 * @public
 * @enum
 */
export const PhoneNumberType = {
  DID: "DID",
  SHARED: "SHARED",
  SHORT_CODE: "SHORT_CODE",
  THIRD_PARTY_DID: "THIRD_PARTY_DID",
  THIRD_PARTY_TF: "THIRD_PARTY_TF",
  TOLL_FREE: "TOLL_FREE",
  UIFN: "UIFN",
} as const;
/**
 * @public
 */
export type PhoneNumberType = (typeof PhoneNumberType)[keyof typeof PhoneNumberType];

/**
 * @public
 * @enum
 */
export const QueueStatus = {
  DISABLED: "DISABLED",
  ENABLED: "ENABLED",
} as const;
/**
 * @public
 */
export type QueueStatus = (typeof QueueStatus)[keyof typeof QueueStatus];

/**
 * @public
 * @enum
 */
export const RuleCapabilityTier = {
  GenerativeAI: "GenerativeAI",
} as const;
/**
 * @public
 */
export type RuleCapabilityTier = (typeof RuleCapabilityTier)[keyof typeof RuleCapabilityTier];

/**
 * @public
 * @enum
 */
export const SecurityProfileType = {
  AWS_MANAGED: "AWS_MANAGED",
  CUSTOMER_MANAGED: "CUSTOMER_MANAGED",
} as const;
/**
 * @public
 */
export type SecurityProfileType = (typeof SecurityProfileType)[keyof typeof SecurityProfileType];

/**
 * @public
 * @enum
 */
export const TrafficDistributionGroupStatus = {
  ACTIVE: "ACTIVE",
  CREATION_FAILED: "CREATION_FAILED",
  CREATION_IN_PROGRESS: "CREATION_IN_PROGRESS",
  DELETION_FAILED: "DELETION_FAILED",
  PENDING_DELETION: "PENDING_DELETION",
  UPDATE_IN_PROGRESS: "UPDATE_IN_PROGRESS",
} as const;
/**
 * @public
 */
export type TrafficDistributionGroupStatus =
  (typeof TrafficDistributionGroupStatus)[keyof typeof TrafficDistributionGroupStatus];

/**
 * @public
 * @enum
 */
export const Visibility = {
  All: "ALL",
  Assigned: "ASSIGNED",
  None: "NONE",
  Public: "PUBLIC",
} as const;
/**
 * @public
 */
export type Visibility = (typeof Visibility)[keyof typeof Visibility];

/**
 * @public
 * @enum
 */
export const ContentDisposition = {
  ATTACHMENT: "ATTACHMENT",
  INLINE: "INLINE",
} as const;
/**
 * @public
 */
export type ContentDisposition = (typeof ContentDisposition)[keyof typeof ContentDisposition];

/**
 * @public
 * @enum
 */
export const ContactMetricName = {
  ESTIMATED_WAIT_TIME: "ESTIMATED_WAIT_TIME",
  POSITION_IN_QUEUE: "POSITION_IN_QUEUE",
} as const;
/**
 * @public
 */
export type ContactMetricName = (typeof ContactMetricName)[keyof typeof ContactMetricName];

/**
 * @public
 * @enum
 */
export const CurrentMetricName = {
  AGENTS_AFTER_CONTACT_WORK: "AGENTS_AFTER_CONTACT_WORK",
  AGENTS_AVAILABLE: "AGENTS_AVAILABLE",
  AGENTS_ERROR: "AGENTS_ERROR",
  AGENTS_NON_PRODUCTIVE: "AGENTS_NON_PRODUCTIVE",
  AGENTS_ONLINE: "AGENTS_ONLINE",
  AGENTS_ON_CALL: "AGENTS_ON_CALL",
  AGENTS_ON_CONTACT: "AGENTS_ON_CONTACT",
  AGENTS_STAFFED: "AGENTS_STAFFED",
  CONTACTS_IN_QUEUE: "CONTACTS_IN_QUEUE",
  CONTACTS_SCHEDULED: "CONTACTS_SCHEDULED",
  ESTIMATED_WAIT_TIME: "ESTIMATED_WAIT_TIME",
  OLDEST_CONTACT_AGE: "OLDEST_CONTACT_AGE",
  SLOTS_ACTIVE: "SLOTS_ACTIVE",
  SLOTS_AVAILABLE: "SLOTS_AVAILABLE",
} as const;
/**
 * @public
 */
export type CurrentMetricName = (typeof CurrentMetricName)[keyof typeof CurrentMetricName];

/**
 * @public
 * @enum
 */
export const Unit = {
  COUNT: "COUNT",
  PERCENT: "PERCENT",
  SECONDS: "SECONDS",
} as const;
/**
 * @public
 */
export type Unit = (typeof Unit)[keyof typeof Unit];

/**
 * @public
 * @enum
 */
export const Grouping = {
  AGENT_STATUS: "AGENT_STATUS",
  CHANNEL: "CHANNEL",
  QUEUE: "QUEUE",
  ROUTING_PROFILE: "ROUTING_PROFILE",
  ROUTING_STEP_EXPRESSION: "ROUTING_STEP_EXPRESSION",
  SUBTYPE: "SUBTYPE",
  VALIDATION_TEST_TYPE: "VALIDATION_TEST_TYPE",
} as const;
/**
 * @public
 */
export type Grouping = (typeof Grouping)[keyof typeof Grouping];

/**
 * @public
 * @enum
 */
export const SortOrder = {
  ASCENDING: "ASCENDING",
  DESCENDING: "DESCENDING",
} as const;
/**
 * @public
 */
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];

/**
 * @public
 * @enum
 */
export const OperationalStatus = {
  CLOSED: "CLOSED",
  OPEN: "OPEN",
} as const;
/**
 * @public
 */
export type OperationalStatus = (typeof OperationalStatus)[keyof typeof OperationalStatus];

/**
 * @public
 * @enum
 */
export const EvaluationFormValidationFindingSeverity = {
  ERROR: "ERROR",
  WARNING: "WARNING",
} as const;
/**
 * @public
 */
export type EvaluationFormValidationFindingSeverity =
  (typeof EvaluationFormValidationFindingSeverity)[keyof typeof EvaluationFormValidationFindingSeverity];

/**
 * @public
 * @enum
 */
export const HistoricalMetricName = {
  ABANDON_TIME: "ABANDON_TIME",
  AFTER_CONTACT_WORK_TIME: "AFTER_CONTACT_WORK_TIME",
  API_CONTACTS_HANDLED: "API_CONTACTS_HANDLED",
  CALLBACK_CONTACTS_HANDLED: "CALLBACK_CONTACTS_HANDLED",
  CONTACTS_ABANDONED: "CONTACTS_ABANDONED",
  CONTACTS_AGENT_HUNG_UP_FIRST: "CONTACTS_AGENT_HUNG_UP_FIRST",
  CONTACTS_CONSULTED: "CONTACTS_CONSULTED",
  CONTACTS_HANDLED: "CONTACTS_HANDLED",
  CONTACTS_HANDLED_INCOMING: "CONTACTS_HANDLED_INCOMING",
  CONTACTS_HANDLED_OUTBOUND: "CONTACTS_HANDLED_OUTBOUND",
  CONTACTS_HOLD_ABANDONS: "CONTACTS_HOLD_ABANDONS",
  CONTACTS_MISSED: "CONTACTS_MISSED",
  CONTACTS_QUEUED: "CONTACTS_QUEUED",
  CONTACTS_TRANSFERRED_IN: "CONTACTS_TRANSFERRED_IN",
  CONTACTS_TRANSFERRED_IN_FROM_QUEUE: "CONTACTS_TRANSFERRED_IN_FROM_QUEUE",
  CONTACTS_TRANSFERRED_OUT: "CONTACTS_TRANSFERRED_OUT",
  CONTACTS_TRANSFERRED_OUT_FROM_QUEUE: "CONTACTS_TRANSFERRED_OUT_FROM_QUEUE",
  HANDLE_TIME: "HANDLE_TIME",
  HOLD_TIME: "HOLD_TIME",
  INTERACTION_AND_HOLD_TIME: "INTERACTION_AND_HOLD_TIME",
  INTERACTION_TIME: "INTERACTION_TIME",
  OCCUPANCY: "OCCUPANCY",
  QUEUED_TIME: "QUEUED_TIME",
  QUEUE_ANSWER_TIME: "QUEUE_ANSWER_TIME",
  SERVICE_LEVEL: "SERVICE_LEVEL",
} as const;
/**
 * @public
 */
export type HistoricalMetricName = (typeof HistoricalMetricName)[keyof typeof HistoricalMetricName];

/**
 * @public
 * @enum
 */
export const Statistic = {
  AVG: "AVG",
  MAX: "MAX",
  SUM: "SUM",
} as const;
/**
 * @public
 */
export type Statistic = (typeof Statistic)[keyof typeof Statistic];

/**
 * @public
 * @enum
 */
export const Comparison = {
  LT: "LT",
} as const;
/**
 * @public
 */
export type Comparison = (typeof Comparison)[keyof typeof Comparison];

/**
 * @public
 * @enum
 */
export const FilterV2StringConditionComparisonOperator = {
  NOT_EXISTS: "NOT_EXISTS",
} as const;
/**
 * @public
 */
export type FilterV2StringConditionComparisonOperator =
  (typeof FilterV2StringConditionComparisonOperator)[keyof typeof FilterV2StringConditionComparisonOperator];

/**
 * @public
 * @enum
 */
export const IntervalPeriod = {
  DAY: "DAY",
  FIFTEEN_MIN: "FIFTEEN_MIN",
  HOUR: "HOUR",
  THIRTY_MIN: "THIRTY_MIN",
  TOTAL: "TOTAL",
  WEEK: "WEEK",
} as const;
/**
 * @public
 */
export type IntervalPeriod = (typeof IntervalPeriod)[keyof typeof IntervalPeriod];

/**
 * @public
 * @enum
 */
export const MetricResultType = {
  INTERVAL: "INTERVAL",
  SNAPSHOT: "SNAPSHOT",
} as const;
/**
 * @public
 */
export type MetricResultType = (typeof MetricResultType)[keyof typeof MetricResultType];

/**
 * @public
 * @enum
 */
export const TestCaseExecutionStatus = {
  FAILED: "FAILED",
  INITIATED: "INITIATED",
  IN_PROGRESS: "IN_PROGRESS",
  PASSED: "PASSED",
  STOPPED: "STOPPED",
} as const;
/**
 * @public
 */
export type TestCaseExecutionStatus = (typeof TestCaseExecutionStatus)[keyof typeof TestCaseExecutionStatus];

/**
 * @public
 * @enum
 */
export const LexVersion = {
  V1: "V1",
  V2: "V2",
} as const;
/**
 * @public
 */
export type LexVersion = (typeof LexVersion)[keyof typeof LexVersion];

/**
 * @public
 * @enum
 */
export const AnalyticsMode = {
  AutomatedInteraction: "AutomatedInteraction",
  ContactLens: "ContactLens",
  PostContact: "PostContact",
  RealTime: "RealTime",
} as const;
/**
 * @public
 */
export type AnalyticsMode = (typeof AnalyticsMode)[keyof typeof AnalyticsMode];

/**
 * @public
 * @enum
 */
export const EvaluationFormAIVersionStatus = {
  ACTIVE: "ACTIVE",
  DEPRECATED: "DEPRECATED",
  LATEST: "LATEST",
  PREVIEW: "PREVIEW",
} as const;
/**
 * @public
 */
export type EvaluationFormAIVersionStatus =
  (typeof EvaluationFormAIVersionStatus)[keyof typeof EvaluationFormAIVersionStatus];

/**
 * @public
 * @enum
 */
export const QueueType = {
  AGENT: "AGENT",
  STANDARD: "STANDARD",
} as const;
/**
 * @public
 */
export type QueueType = (typeof QueueType)[keyof typeof QueueType];

/**
 * @public
 * @enum
 */
export const RealTimeContactAnalysisOutputType = {
  Raw: "Raw",
  Redacted: "Redacted",
} as const;
/**
 * @public
 */
export type RealTimeContactAnalysisOutputType =
  (typeof RealTimeContactAnalysisOutputType)[keyof typeof RealTimeContactAnalysisOutputType];

/**
 * @public
 * @enum
 */
export const RealTimeContactAnalysisSegmentType = {
  Attachments: "Attachments",
  Categories: "Categories",
  Event: "Event",
  ExtractedInformation: "ExtractedInformation",
  Issues: "Issues",
  PostContactSummary: "PostContactSummary",
  Transcript: "Transcript",
} as const;
/**
 * @public
 */
export type RealTimeContactAnalysisSegmentType =
  (typeof RealTimeContactAnalysisSegmentType)[keyof typeof RealTimeContactAnalysisSegmentType];

/**
 * @public
 * @enum
 */
export const RealTimeContactAnalysisSupportedChannel = {
  CHAT: "CHAT",
  VOICE: "VOICE",
} as const;
/**
 * @public
 */
export type RealTimeContactAnalysisSupportedChannel =
  (typeof RealTimeContactAnalysisSupportedChannel)[keyof typeof RealTimeContactAnalysisSupportedChannel];

/**
 * @public
 * @enum
 */
export const ArtifactStatus = {
  APPROVED: "APPROVED",
  IN_PROGRESS: "IN_PROGRESS",
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type ArtifactStatus = (typeof ArtifactStatus)[keyof typeof ArtifactStatus];

/**
 * @public
 * @enum
 */
export const RealTimeContactAnalysisExtractedInformationFailureCode = {
  FAILED_SAFETY_GUIDELINES: "FAILED_SAFETY_GUIDELINES",
  INSUFFICIENT_CONVERSATION_CONTENT: "INSUFFICIENT_CONVERSATION_CONTENT",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  MAX_PACKAGE_FEATURE_ONLY: "MAX_PACKAGE_FEATURE_ONLY",
  QUOTA_EXCEEDED: "QUOTA_EXCEEDED",
} as const;
/**
 * @public
 */
export type RealTimeContactAnalysisExtractedInformationFailureCode =
  (typeof RealTimeContactAnalysisExtractedInformationFailureCode)[keyof typeof RealTimeContactAnalysisExtractedInformationFailureCode];

/**
 * @public
 * @enum
 */
export const RealTimeContactAnalysisPostContactSummaryFailureCode = {
  FAILED_SAFETY_GUIDELINES: "FAILED_SAFETY_GUIDELINES",
  INSUFFICIENT_CONVERSATION_CONTENT: "INSUFFICIENT_CONVERSATION_CONTENT",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  INVALID_ANALYSIS_CONFIGURATION: "INVALID_ANALYSIS_CONFIGURATION",
  QUOTA_EXCEEDED: "QUOTA_EXCEEDED",
} as const;
/**
 * @public
 */
export type RealTimeContactAnalysisPostContactSummaryFailureCode =
  (typeof RealTimeContactAnalysisPostContactSummaryFailureCode)[keyof typeof RealTimeContactAnalysisPostContactSummaryFailureCode];

/**
 * @public
 * @enum
 */
export const RealTimeContactAnalysisPostContactSummaryStatus = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
} as const;
/**
 * @public
 */
export type RealTimeContactAnalysisPostContactSummaryStatus =
  (typeof RealTimeContactAnalysisPostContactSummaryStatus)[keyof typeof RealTimeContactAnalysisPostContactSummaryStatus];

/**
 * @public
 * @enum
 */
export const RealTimeContactAnalysisSentimentLabel = {
  NEGATIVE: "NEGATIVE",
  NEUTRAL: "NEUTRAL",
  POSITIVE: "POSITIVE",
} as const;
/**
 * @public
 */
export type RealTimeContactAnalysisSentimentLabel =
  (typeof RealTimeContactAnalysisSentimentLabel)[keyof typeof RealTimeContactAnalysisSentimentLabel];

/**
 * @public
 * @enum
 */
export const RealTimeContactAnalysisStatus = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
} as const;
/**
 * @public
 */
export type RealTimeContactAnalysisStatus =
  (typeof RealTimeContactAnalysisStatus)[keyof typeof RealTimeContactAnalysisStatus];

/**
 * @public
 * @enum
 */
export const RecordType = {
  COMPLETION: "COMPLETION",
  EXECUTION_START: "EXECUTION_START",
  INITIATION: "INITIATION",
  MESSAGE: "MESSAGE",
  OBSERVATION: "OBSERVATION",
} as const;
/**
 * @public
 */
export type RecordType = (typeof RecordType)[keyof typeof RecordType];

/**
 * @public
 * @enum
 */
export const ExecutionRecordStatus = {
  FAILED: "FAILED",
  IN_PROGRESS: "IN_PROGRESS",
  PASSED: "PASSED",
  STOPPED: "STOPPED",
} as const;
/**
 * @public
 */
export type ExecutionRecordStatus = (typeof ExecutionRecordStatus)[keyof typeof ExecutionRecordStatus];

/**
 * @public
 * @enum
 */
export const NotificationStatus = {
  Hidden: "HIDDEN",
  Read: "READ",
  Unread: "UNREAD",
} as const;
/**
 * @public
 */
export type NotificationStatus = (typeof NotificationStatus)[keyof typeof NotificationStatus];

/**
 * @public
 * @enum
 */
export const NotificationSource = {
  Customer: "CUSTOMER",
  Rules: "RULES",
  System: "SYSTEM",
} as const;
/**
 * @public
 */
export type NotificationSource = (typeof NotificationSource)[keyof typeof NotificationSource];

/**
 * @public
 * @enum
 */
export const ContactRecordingType = {
  AGENT: "AGENT",
  IVR: "IVR",
  SCREEN: "SCREEN",
} as const;
/**
 * @public
 */
export type ContactRecordingType = (typeof ContactRecordingType)[keyof typeof ContactRecordingType];

/**
 * @public
 * @enum
 */
export const DateTimeComparisonType = {
  EQUAL_TO: "EQUAL_TO",
  GREATER_THAN: "GREATER_THAN",
  GREATER_THAN_OR_EQUAL_TO: "GREATER_THAN_OR_EQUAL_TO",
  LESS_THAN: "LESS_THAN",
  LESS_THAN_OR_EQUAL_TO: "LESS_THAN_OR_EQUAL_TO",
  RANGE: "RANGE",
} as const;
/**
 * @public
 */
export type DateTimeComparisonType = (typeof DateTimeComparisonType)[keyof typeof DateTimeComparisonType];

/**
 * @public
 * @enum
 */
export const BooleanComparisonType = {
  IS_FALSE: "IS_FALSE",
  IS_TRUE: "IS_TRUE",
} as const;
/**
 * @public
 */
export type BooleanComparisonType = (typeof BooleanComparisonType)[keyof typeof BooleanComparisonType];

/**
 * @public
 * @enum
 */
export const DecimalComparisonType = {
  EQUAL: "EQUAL",
  GREATER: "GREATER",
  GREATER_OR_EQUAL: "GREATER_OR_EQUAL",
  LESSER: "LESSER",
  LESSER_OR_EQUAL: "LESSER_OR_EQUAL",
  NOT_EQUAL: "NOT_EQUAL",
  RANGE: "RANGE",
} as const;
/**
 * @public
 */
export type DecimalComparisonType = (typeof DecimalComparisonType)[keyof typeof DecimalComparisonType];

/**
 * @public
 * @enum
 */
export const NumberComparisonType = {
  EQUAL: "EQUAL",
  GREATER: "GREATER",
  GREATER_OR_EQUAL: "GREATER_OR_EQUAL",
  LESSER: "LESSER",
  LESSER_OR_EQUAL: "LESSER_OR_EQUAL",
  NOT_EQUAL: "NOT_EQUAL",
  RANGE: "RANGE",
} as const;
/**
 * @public
 */
export type NumberComparisonType = (typeof NumberComparisonType)[keyof typeof NumberComparisonType];

/**
 * @public
 * @enum
 */
export const ContactEvaluationAttributeKey = {
  CONTACT_AGENT_ID: "ContactAgentId",
} as const;
/**
 * @public
 */
export type ContactEvaluationAttributeKey =
  (typeof ContactEvaluationAttributeKey)[keyof typeof ContactEvaluationAttributeKey];

/**
 * @public
 * @enum
 */
export const ContactEvaluationAttributeComparisonType = {
  EXACT: "EXACT",
} as const;
/**
 * @public
 */
export type ContactEvaluationAttributeComparisonType =
  (typeof ContactEvaluationAttributeComparisonType)[keyof typeof ContactEvaluationAttributeComparisonType];

/**
 * @public
 * @enum
 */
export const SearchContactsTimeRangeType = {
  CONNECTED_TO_AGENT_TIMESTAMP: "CONNECTED_TO_AGENT_TIMESTAMP",
  DISCONNECT_TIMESTAMP: "DISCONNECT_TIMESTAMP",
  ENQUEUE_TIMESTAMP: "ENQUEUE_TIMESTAMP",
  INITIATION_TIMESTAMP: "INITIATION_TIMESTAMP",
  SCHEDULED_TIMESTAMP: "SCHEDULED_TIMESTAMP",
} as const;
/**
 * @public
 */
export type SearchContactsTimeRangeType =
  (typeof SearchContactsTimeRangeType)[keyof typeof SearchContactsTimeRangeType];

/**
 * @public
 * @enum
 */
export const SearchContactsTimeRangeConditionType = {
  NOT_EXISTS: "NOT_EXISTS",
} as const;
/**
 * @public
 */
export type SearchContactsTimeRangeConditionType =
  (typeof SearchContactsTimeRangeConditionType)[keyof typeof SearchContactsTimeRangeConditionType];

/**
 * @public
 * @enum
 */
export const SearchContactsMatchType = {
  MATCH_ALL: "MATCH_ALL",
  MATCH_ANY: "MATCH_ANY",
  MATCH_EXACT: "MATCH_EXACT",
  MATCH_NONE: "MATCH_NONE",
} as const;
/**
 * @public
 */
export type SearchContactsMatchType = (typeof SearchContactsMatchType)[keyof typeof SearchContactsMatchType];

/**
 * @public
 * @enum
 */
export const SortableFieldName = {
  CHANNEL: "CHANNEL",
  CONNECTED_TO_AGENT_TIMESTAMP: "CONNECTED_TO_AGENT_TIMESTAMP",
  DISCONNECT_TIMESTAMP: "DISCONNECT_TIMESTAMP",
  EXPIRY_TIMESTAMP: "EXPIRY_TIMESTAMP",
  INITIATION_METHOD: "INITIATION_METHOD",
  INITIATION_TIMESTAMP: "INITIATION_TIMESTAMP",
  SCHEDULED_TIMESTAMP: "SCHEDULED_TIMESTAMP",
} as const;
/**
 * @public
 */
export type SortableFieldName = (typeof SortableFieldName)[keyof typeof SortableFieldName];

/**
 * @public
 * @enum
 */
export const DateComparisonType = {
  EQUAL_TO: "EQUAL_TO",
  GREATER_THAN: "GREATER_THAN",
  GREATER_THAN_OR_EQUAL_TO: "GREATER_THAN_OR_EQUAL_TO",
  LESS_THAN: "LESS_THAN",
  LESS_THAN_OR_EQUAL_TO: "LESS_THAN_OR_EQUAL_TO",
} as const;
/**
 * @public
 */
export type DateComparisonType = (typeof DateComparisonType)[keyof typeof DateComparisonType];

/**
 * @public
 * @enum
 */
export const SearchableQueueType = {
  STANDARD: "STANDARD",
} as const;
/**
 * @public
 */
export type SearchableQueueType = (typeof SearchableQueueType)[keyof typeof SearchableQueueType];

/**
 * @public
 * @enum
 */
export const HierarchyGroupMatchType = {
  EXACT: "EXACT",
  WITH_CHILD_GROUPS: "WITH_CHILD_GROUPS",
} as const;
/**
 * @public
 */
export type HierarchyGroupMatchType = (typeof HierarchyGroupMatchType)[keyof typeof HierarchyGroupMatchType];

/**
 * @public
 * @enum
 */
export const TargetListType = {
  PROFICIENCIES: "PROFICIENCIES",
} as const;
/**
 * @public
 */
export type TargetListType = (typeof TargetListType)[keyof typeof TargetListType];

/**
 * @public
 * @enum
 */
export const ChatEventType = {
  DISCONNECT: "DISCONNECT",
  EVENT: "EVENT",
  MESSAGE: "MESSAGE",
} as const;
/**
 * @public
 */
export type ChatEventType = (typeof ChatEventType)[keyof typeof ChatEventType];

/**
 * @public
 * @enum
 */
export const OutboundMessageSourceType = {
  RAW: "RAW",
  TEMPLATE: "TEMPLATE",
} as const;
/**
 * @public
 */
export type OutboundMessageSourceType = (typeof OutboundMessageSourceType)[keyof typeof OutboundMessageSourceType];

/**
 * @public
 * @enum
 */
export const TrafficType = {
  CAMPAIGN: "CAMPAIGN",
  GENERAL: "GENERAL",
} as const;
/**
 * @public
 */
export type TrafficType = (typeof TrafficType)[keyof typeof TrafficType];

/**
 * @public
 * @enum
 */
export const NotificationType = {
  WIDGET_ACTION: "WIDGET_ACTION",
  WIDGET_VIEW: "WIDGET_VIEW",
} as const;
/**
 * @public
 */
export type NotificationType = (typeof NotificationType)[keyof typeof NotificationType];

/**
 * @public
 * @enum
 */
export const ConnectionType = {
  AUTHENTICATION_SESSION: "AUTHENTICATION_SESSION",
  CONNECTION_CREDENTIALS: "CONNECTION_CREDENTIALS",
  WEBRTC_CONNECTION: "WEBRTC_CONNECTION",
  WEBSOCKET: "WEBSOCKET",
} as const;
/**
 * @public
 */
export type ConnectionType = (typeof ConnectionType)[keyof typeof ConnectionType];

/**
 * @public
 * @enum
 */
export const DisconnectOnCustomerExitParticipantType = {
  AGENT: "AGENT",
} as const;
/**
 * @public
 */
export type DisconnectOnCustomerExitParticipantType =
  (typeof DisconnectOnCustomerExitParticipantType)[keyof typeof DisconnectOnCustomerExitParticipantType];

/**
 * @public
 * @enum
 */
export const ResponseMode = {
  COMPLETE: "COMPLETE",
  INCREMENTAL: "INCREMENTAL",
} as const;
/**
 * @public
 */
export type ResponseMode = (typeof ResponseMode)[keyof typeof ResponseMode];

/**
 * @public
 * @enum
 */
export const Behavior = {
  Disable: "Disable",
  Enable: "Enable",
} as const;
/**
 * @public
 */
export type Behavior = (typeof Behavior)[keyof typeof Behavior];

/**
 * @public
 * @enum
 */
export const MaskMode = {
  EntityType: "EntityType",
  PII: "PII",
} as const;
/**
 * @public
 */
export type MaskMode = (typeof MaskMode)[keyof typeof MaskMode];

/**
 * @public
 * @enum
 */
export const Policy = {
  None: "None",
  RedactedAndOriginal: "RedactedAndOriginal",
  RedactedOnly: "RedactedOnly",
} as const;
/**
 * @public
 */
export type Policy = (typeof Policy)[keyof typeof Policy];

/**
 * @public
 * @enum
 */
export const SummaryMode = {
  AutomatedInteraction: "AutomatedInteraction",
  ContactChain: "ContactChain",
  PostContact: "PostContact",
} as const;
/**
 * @public
 */
export type SummaryMode = (typeof SummaryMode)[keyof typeof SummaryMode];

/**
 * @public
 * @enum
 */
export const ContactMediaProcessingFailureMode = {
  DELIVER_UNPROCESSED_MESSAGE: "DELIVER_UNPROCESSED_MESSAGE",
  DO_NOT_DELIVER_UNPROCESSED_MESSAGE: "DO_NOT_DELIVER_UNPROCESSED_MESSAGE",
} as const;
/**
 * @public
 */
export type ContactMediaProcessingFailureMode =
  (typeof ContactMediaProcessingFailureMode)[keyof typeof ContactMediaProcessingFailureMode];

/**
 * @public
 * @enum
 */
export const IvrRecordingTrack = {
  ALL: "ALL",
} as const;
/**
 * @public
 */
export type IvrRecordingTrack = (typeof IvrRecordingTrack)[keyof typeof IvrRecordingTrack];

/**
 * @public
 * @enum
 */
export const VoiceRecordingTrack = {
  ALL: "ALL",
  FROM_AGENT: "FROM_AGENT",
  TO_AGENT: "TO_AGENT",
} as const;
/**
 * @public
 */
export type VoiceRecordingTrack = (typeof VoiceRecordingTrack)[keyof typeof VoiceRecordingTrack];

/**
 * @public
 * @enum
 */
export const InboundMessageSourceType = {
  RAW: "RAW",
} as const;
/**
 * @public
 */
export type InboundMessageSourceType = (typeof InboundMessageSourceType)[keyof typeof InboundMessageSourceType];

/**
 * @public
 * @enum
 */
export const EmailHeaderType = {
  IN_REPLY_TO: "IN_REPLY_TO",
  MESSAGE_ID: "MESSAGE_ID",
  REFERENCES: "REFERENCES",
  X_SES_SPAM_VERDICT: "X_SES_SPAM_VERDICT",
  X_SES_VIRUS_VERDICT: "X_SES_VIRUS_VERDICT",
} as const;
/**
 * @public
 */
export type EmailHeaderType = (typeof EmailHeaderType)[keyof typeof EmailHeaderType];

/**
 * @public
 * @enum
 */
export const MeetingFeatureStatus = {
  AVAILABLE: "AVAILABLE",
  UNAVAILABLE: "UNAVAILABLE",
} as const;
/**
 * @public
 */
export type MeetingFeatureStatus = (typeof MeetingFeatureStatus)[keyof typeof MeetingFeatureStatus];

/**
 * @public
 * @enum
 */
export const UpdateOutboundEmailMessageSourceType = {
  RAW: "RAW",
} as const;
/**
 * @public
 */
export type UpdateOutboundEmailMessageSourceType =
  (typeof UpdateOutboundEmailMessageSourceType)[keyof typeof UpdateOutboundEmailMessageSourceType];

/**
 * @public
 * @enum
 */
export const TimerEligibleParticipantRoles = {
  AGENT: "AGENT",
  CUSTOMER: "CUSTOMER",
} as const;
/**
 * @public
 */
export type TimerEligibleParticipantRoles =
  (typeof TimerEligibleParticipantRoles)[keyof typeof TimerEligibleParticipantRoles];

/**
 * @public
 * @enum
 */
export const ParticipantTimerType = {
  DISCONNECT_NONCUSTOMER: "DISCONNECT_NONCUSTOMER",
  IDLE: "IDLE",
} as const;
/**
 * @public
 */
export type ParticipantTimerType = (typeof ParticipantTimerType)[keyof typeof ParticipantTimerType];

/**
 * @public
 * @enum
 */
export const ParticipantTimerAction = {
  Unset: "Unset",
} as const;
/**
 * @public
 */
export type ParticipantTimerAction = (typeof ParticipantTimerAction)[keyof typeof ParticipantTimerAction];
