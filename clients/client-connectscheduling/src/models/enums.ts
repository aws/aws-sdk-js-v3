// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const RuleFailureAction = {
  /**
   * The failed rule is recorded as a `WARNING` instead and the request ends `APPROVED`. Overlap with another time off request for the user
   * that is `APPROVED` or being approved (`CONFLICTING_TIME_OFF_REQUEST`) is always an `ERROR` and is never waived.
   */
  OVERRIDE: "OVERRIDE",
  /**
   * The failed rule is recorded as an `ERROR` and the request ends `REJECTED`.
   */
  REJECT: "REJECT",
} as const;
/**
 * @public
 */
export type RuleFailureAction = (typeof RuleFailureAction)[keyof typeof RuleFailureAction];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  /**
   * The request body could not be parsed.
   */
  CANNOT_PARSE: "CANNOT_PARSE",
  /**
   * One or more input fields failed validation. See `FieldList`.
   */
  FIELD_VALIDATION_FAILED: "FIELD_VALIDATION_FAILED",
  /**
   * The input is invalid for a reason not covered by the other values.
   */
  OTHER: "OTHER",
  /**
   * The request referenced an operation that does not exist.
   */
  UNKNOWN_OPERATION: "UNKNOWN_OPERATION",
} as const;
/**
 * @public
 */
export type ValidationExceptionReason = (typeof ValidationExceptionReason)[keyof typeof ValidationExceptionReason];

/**
 * @public
 * @enum
 */
export const ApprovalType = {
  /**
   * Connect Customer decides the request itself, with no second decision call needed. The request may be `PENDING` while that decision is
   * processed, then ends `APPROVED` or `REJECTED`. Does not bypass rule evaluation.
   */
  AUTOMATIC: "AUTOMATIC",
  /**
   * The request is created in `AWAITING_APPROVAL` and rests there until an explicit `ApproveTimeOff` or `RejectTimeOff` call decides it.
   */
  AWAIT_APPROVAL: "AWAIT_APPROVAL",
} as const;
/**
 * @public
 */
export type ApprovalType = (typeof ApprovalType)[keyof typeof ApprovalType];

/**
 * @public
 * @enum
 */
export const TimeOffStatus = {
  /**
   * The request passed rule evaluation, or a failed rule was overridden with `RuleFailureAction` `OVERRIDE`, and the time off is applied to
   * the user's schedule.
   */
  APPROVED: "APPROVED",
  /**
   * The request is waiting for an `ApproveTimeOff` or `RejectTimeOff` decision.
   */
  AWAITING_APPROVAL: "AWAITING_APPROVAL",
  /**
   * The request is cancelled.
   */
  CANCELLED: "CANCELLED",
  /**
   * Connect Customer is processing a change to the request, such as a create, approval, rejection, or cancellation, or an edit in the
   * Connect Customer admin website. The request changes to another status when processing completes.
   */
  PENDING: "PENDING",
  /**
   * The request was rejected, either explicitly or by a failed rule during rule evaluation.
   */
  REJECTED: "REJECTED",
} as const;
/**
 * @public
 */
export type TimeOffStatus = (typeof TimeOffStatus)[keyof typeof TimeOffStatus];

/**
 * @public
 * @enum
 */
export const TimeOffValidationCode = {
  /**
   * The requested period overlaps another time off request for the user that is `APPROVED` or being approved. On `CreateTimeOff` with
   * `AUTOMATIC`, overlapping overtime and voluntary time off activities count too. `ApproveTimeOff` cancels them instead.
   */
  CONFLICTING_TIME_OFF_REQUEST: "CONFLICTING_TIME_OFF_REQUEST",
  /**
   * The time off allowance shared by the user's forecast or demand group for the requested activity is too low to cover this request.
   */
  INSUFFICIENT_GROUP_TIME_OFF_ALLOWANCE: "INSUFFICIENT_GROUP_TIME_OFF_ALLOWANCE",
  /**
   * The daily time off allowance shared by the user's staffing group for the requested activity is too low to cover this request.
   */
  INSUFFICIENT_STAFFING_GROUP_TIME_OFF_ALLOWANCE: "INSUFFICIENT_STAFFING_GROUP_TIME_OFF_ALLOWANCE",
  /**
   * The user's own time off balance for the requested activity is less than the time this request deducts. Connect Customer deducts only
   * working time in the request window, not the full window.
   */
  INSUFFICIENT_USER_TIME_OFF_BALANCE: "INSUFFICIENT_USER_TIME_OFF_BALANCE",
} as const;
/**
 * @public
 */
export type TimeOffValidationCode = (typeof TimeOffValidationCode)[keyof typeof TimeOffValidationCode];

/**
 * @public
 * @enum
 */
export const TimeOffValidationSeverity = {
  /**
   * This validation result is a reason the request was rejected.
   */
  ERROR: "ERROR",
  /**
   * This validation result is a breach of the configured rules that is not sufficient to reject the request, either due to rules
   * configuration or because the caller sent `RuleFailureAction` `OVERRIDE`.
   */
  WARNING: "WARNING",
} as const;
/**
 * @public
 */
export type TimeOffValidationSeverity = (typeof TimeOffValidationSeverity)[keyof typeof TimeOffValidationSeverity];

/**
 * @public
 * @enum
 */
export const DurationUnit = {
  DAYS: "DAYS",
  HOURS: "HOURS",
  MINUTES: "MINUTES",
} as const;
/**
 * @public
 */
export type DurationUnit = (typeof DurationUnit)[keyof typeof DurationUnit];
