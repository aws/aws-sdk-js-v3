// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AcceptanceStatus = {
  ACCEPTED: "ACCEPTED",
  REVOKED: "REVOKED",
  WITHDRAWN: "WITHDRAWN",
} as const;
/**
 * @public
 */
export type AcceptanceStatus = (typeof AcceptanceStatus)[keyof typeof AcceptanceStatus];

/**
 * @public
 * @enum
 */
export const AgreementStatus = {
  ACTIVE: "ACTIVE",
  ARCHIVED: "ARCHIVED",
  INACTIVE: "INACTIVE",
} as const;
/**
 * @public
 */
export type AgreementStatus = (typeof AgreementStatus)[keyof typeof AgreementStatus];

/**
 * @public
 * @enum
 */
export const BrandProfileAttributeType = {
  DOCUMENT: "DOCUMENT",
  IMAGE: "IMAGE",
  TEXT: "TEXT",
} as const;
/**
 * @public
 */
export type BrandProfileAttributeType = (typeof BrandProfileAttributeType)[keyof typeof BrandProfileAttributeType];

/**
 * @public
 * @enum
 */
export const Status = {
  ACTIVE: "ACTIVE",
  BLOCKED: "BLOCKED",
  CANCELLED: "CANCELLED",
  FAILED: "FAILED",
  PAUSED: "PAUSED",
} as const;
/**
 * @public
 */
export type Status = (typeof Status)[keyof typeof Status];

/**
 * @public
 * @enum
 */
export const OnAttributeConflict = {
  /**
   * Keeps the existing attribute value and ignores the registration value.
   */
  PRESERVE: "PRESERVE",
  /**
   * Replaces the existing attribute value with the registration value. This is the default.
   */
  REPLACE: "REPLACE",
} as const;
/**
 * @public
 */
export type OnAttributeConflict = (typeof OnAttributeConflict)[keyof typeof OnAttributeConflict];

/**
 * @public
 * @enum
 */
export const VoiceMessageBodyTextType = {
  SSML: "SSML",
  TEXT: "TEXT",
} as const;
/**
 * @public
 */
export type VoiceMessageBodyTextType = (typeof VoiceMessageBodyTextType)[keyof typeof VoiceMessageBodyTextType];

/**
 * @public
 * @enum
 */
export const CodeType = {
  /**
   * Uppercase letters A to Z.
   */
  ALPHA: "ALPHA",
  /**
   * Uppercase letters A to Z and digits 0 to 9.
   */
  ALPHANUMERIC: "ALPHANUMERIC",
  /**
   * Digits 0 to 9.
   */
  NUMERIC: "NUMERIC",
} as const;
/**
 * @public
 */
export type CodeType = (typeof CodeType)[keyof typeof CodeType];

/**
 * @public
 * @enum
 */
export const JobResourceType = {
  BRAND_PROFILE: "BRAND_PROFILE",
  REGISTRATION: "REGISTRATION",
} as const;
/**
 * @public
 */
export type JobResourceType = (typeof JobResourceType)[keyof typeof JobResourceType];

/**
 * @public
 * @enum
 */
export const JobStatus = {
  FAILED: "FAILED",
  PROCESSING: "PROCESSING",
  SUCCESS: "SUCCESS",
} as const;
/**
 * @public
 */
export type JobStatus = (typeof JobStatus)[keyof typeof JobStatus];

/**
 * @public
 * @enum
 */
export const NotifyChannel = {
  /**
   * Delivers the code in an SMS text message.
   */
  TEXT: "TEXT",
  /**
   * Delivers the code in a voice call.
   */
  VOICE: "VOICE",
  /**
   * Delivers the code in a WhatsApp message that uses an authentication template.
   */
  WHATSAPP: "WHATSAPP",
} as const;
/**
 * @public
 */
export type NotifyChannel = (typeof NotifyChannel)[keyof typeof NotifyChannel];

/**
 * @public
 * @enum
 */
export const VerificationStatus = {
  /**
   * The submitted code doesn't match, has expired, or has used all of its allowed attempts. If the code expired or has no attempts left,
   * request a new verification code.
   */
  INVALID: "INVALID",
  /**
   * The submitted code matches an active verification within its validity period.
   */
  VALID: "VALID",
} as const;
/**
 * @public
 */
export type VerificationStatus = (typeof VerificationStatus)[keyof typeof VerificationStatus];
