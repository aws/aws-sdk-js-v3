// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const TagComparisonType = {
  EQUALS: "EQUALS",
  NOT_EQUALS: "NOT_EQUALS",
} as const;
/**
 * @public
 */
export type TagComparisonType = (typeof TagComparisonType)[keyof typeof TagComparisonType];

/**
 * @public
 * @enum
 */
export const AutomatedInteractionSummaryFailureCode = {
  CRIS_ONLY_FEATURE: "CRIS_ONLY_FEATURE",
  FAILED_SAFETY_GUIDELINES: "FAILED_SAFETY_GUIDELINES",
  INSUFFICIENT_CONVERSATION_CONTENT: "INSUFFICIENT_CONVERSATION_CONTENT",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  INVALID_ANALYSIS_CONFIGURATION: "INVALID_ANALYSIS_CONFIGURATION",
  QUOTA_EXCEEDED: "QUOTA_EXCEEDED",
} as const;
/**
 * @public
 */
export type AutomatedInteractionSummaryFailureCode =
  (typeof AutomatedInteractionSummaryFailureCode)[keyof typeof AutomatedInteractionSummaryFailureCode];

/**
 * @public
 * @enum
 */
export const AutomatedInteractionSummaryStatus = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
} as const;
/**
 * @public
 */
export type AutomatedInteractionSummaryStatus =
  (typeof AutomatedInteractionSummaryStatus)[keyof typeof AutomatedInteractionSummaryStatus];

/**
 * @public
 * @enum
 */
export const InteractionStage = {
  AFTER_CONTACT_WORK: "AFTER_CONTACT_WORK",
  AGENT_INTERACTION: "AGENT_INTERACTION",
  AUTOMATED_INTERACTION: "AUTOMATED_INTERACTION",
} as const;
/**
 * @public
 */
export type InteractionStage = (typeof InteractionStage)[keyof typeof InteractionStage];

/**
 * @public
 * @enum
 */
export const ExtractedInformationFailureCode = {
  FAILED_SAFETY_GUIDELINES: "FAILED_SAFETY_GUIDELINES",
  INSUFFICIENT_CONVERSATION_CONTENT: "INSUFFICIENT_CONVERSATION_CONTENT",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  MAX_PACKAGE_FEATURE_ONLY: "MAX_PACKAGE_FEATURE_ONLY",
  QUOTA_EXCEEDED: "QUOTA_EXCEEDED",
} as const;
/**
 * @public
 */
export type ExtractedInformationFailureCode =
  (typeof ExtractedInformationFailureCode)[keyof typeof ExtractedInformationFailureCode];

/**
 * @public
 * @enum
 */
export const PostContactSummaryFailureCode = {
  CRIS_ONLY_FEATURE: "CRIS_ONLY_FEATURE",
  FAILED_SAFETY_GUIDELINES: "FAILED_SAFETY_GUIDELINES",
  INSUFFICIENT_CONVERSATION_CONTENT: "INSUFFICIENT_CONVERSATION_CONTENT",
  INTERNAL_ERROR: "INTERNAL_ERROR",
  INVALID_ANALYSIS_CONFIGURATION: "INVALID_ANALYSIS_CONFIGURATION",
  QUOTA_EXCEEDED: "QUOTA_EXCEEDED",
} as const;
/**
 * @public
 */
export type PostContactSummaryFailureCode =
  (typeof PostContactSummaryFailureCode)[keyof typeof PostContactSummaryFailureCode];

/**
 * @public
 * @enum
 */
export const PostContactSummaryStatus = {
  COMPLETED: "COMPLETED",
  FAILED: "FAILED",
} as const;
/**
 * @public
 */
export type PostContactSummaryStatus = (typeof PostContactSummaryStatus)[keyof typeof PostContactSummaryStatus];

/**
 * @public
 * @enum
 */
export const InputType = {
  DTMF: "DTMF",
  VOICE: "VOICE",
} as const;
/**
 * @public
 */
export type InputType = (typeof InputType)[keyof typeof InputType];

/**
 * @public
 * @enum
 */
export const SentimentValue = {
  NEGATIVE: "NEGATIVE",
  NEUTRAL: "NEUTRAL",
  POSITIVE: "POSITIVE",
} as const;
/**
 * @public
 */
export type SentimentValue = (typeof SentimentValue)[keyof typeof SentimentValue];
