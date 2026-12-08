// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const CurrencyUnit = {
  /**
   * United States dollar
   */
  USD: "USD",
} as const;
/**
 * @public
 */
export type CurrencyUnit = (typeof CurrencyUnit)[keyof typeof CurrencyUnit];

/**
 * @public
 * @enum
 */
export const SpendSummaryErrorCode = {
  /**
   * The caller does not have sufficient permission
   */
  ACCESS_DENIED: "ACCESS_DENIED",
  /**
   * The account's data is not available at this time, opt-in may be required
   */
  DATA_UNAVAILABLE: "DATA_UNAVAILABLE",
  /**
   * An unexpected issue occurred
   */
  INTERNAL_ERROR: "INTERNAL_ERROR",
  /**
   * The call was throttled by another service
   */
  THROTTLED: "THROTTLED",
} as const;
/**
 * @public
 */
export type SpendSummaryErrorCode = (typeof SpendSummaryErrorCode)[keyof typeof SpendSummaryErrorCode];
