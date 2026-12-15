// smithy-typescript generated code
import type { CurrencyUnit, SpendSummaryErrorCode } from "./enums";

/**
 * The error that occurred when attempting to generate a summary section
 * @public
 */
export interface SpendSummaryError {
  /**
   * A logical representation of the type of issue that occurred when attempting to access the underlying data
   * @public
   */
  code: SpendSummaryErrorCode | undefined;

  /**
   * The human-readable explanation of the issue encountered and any diagnostic information needed to address it
   * @public
   */
  message: string | undefined;
}

/**
 * Which services contributed costs over a range of dates
 * @public
 */
export interface SpendSummaryCostBreakdownEntry {
  /**
   * The first day this entry represents, inclusive
   * @public
   */
  start: string | undefined;

  /**
   * The last day this entry represents, inclusive
   * @public
   */
  end: string | undefined;

  /**
   * The per-service contribution
   * @public
   */
  services: Record<string, string> | undefined;
}

/**
 * The successfully generated summary of costs incurred for your account
 * @public
 */
export interface SpendSummaryCostResult {
  /**
   * The total amount spent last month
   * @public
   */
  lastMonth: string | undefined;

  /**
   * Average daily amount for the last 30 days
   * @public
   */
  lastThirtyDayAverage: string | undefined;

  /**
   * Breakdown of the last 30 days of cost by service
   * @public
   */
  lastThirtyDayServiceBreakdown: Record<string, string> | undefined;

  /**
   * The total amount spent so far this month
   * @public
   */
  monthToDate: string | undefined;

  /**
   * Breakdown of the last 4 weeks of cost
   * @public
   */
  weeklyBreakdown: SpendSummaryCostBreakdownEntry[] | undefined;
}

/**
 * Either the summary of costs incurred for your account or the error that prevented its generation
 * @public
 */
export type SpendSummaryCost =
  | SpendSummaryCost.ErrorMember
  | SpendSummaryCost.ResultMember
  | SpendSummaryCost.$UnknownMember;

/**
 * @public
 */
export namespace SpendSummaryCost {
  /**
   * The successfully generated summary of costs incurred for your account
   * @public
   */
  export interface ResultMember {
    result: SpendSummaryCostResult;
    error?: never;
    $unknown?: never;
  }

  /**
   * The error that occurred when attempting to generate a summary section
   * @public
   */
  export interface ErrorMember {
    result?: never;
    error: SpendSummaryError;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    result?: never;
    error?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    result: (value: SpendSummaryCostResult) => T;
    error: (value: SpendSummaryError) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The successfully generated summary of credits for your account
 * @public
 */
export interface SpendSummaryCreditsResult {
  /**
   * Total credit balance
   * @public
   */
  balance: string | undefined;

  /**
   * Projected exhaustion date based on current balance and forecasted costs
   * @public
   */
  estimatedExhaustionDate?: string | undefined;
}

/**
 * Either the summary of credits for your account or the error that prevented its generation
 * @public
 */
export type SpendSummaryCredits =
  | SpendSummaryCredits.ErrorMember
  | SpendSummaryCredits.ResultMember
  | SpendSummaryCredits.$UnknownMember;

/**
 * @public
 */
export namespace SpendSummaryCredits {
  /**
   * The successfully generated summary of credits for your account
   * @public
   */
  export interface ResultMember {
    result: SpendSummaryCreditsResult;
    error?: never;
    $unknown?: never;
  }

  /**
   * The error that occurred when attempting to generate a summary section
   * @public
   */
  export interface ErrorMember {
    result?: never;
    error: SpendSummaryError;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    result?: never;
    error?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    result: (value: SpendSummaryCreditsResult) => T;
    error: (value: SpendSummaryError) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * The successfully generated summary of forecasted costs for your account
 * @public
 */
export interface SpendSummaryForecastResult {
  /**
   * The total amount expected to be spent through the end of the current month
   * @public
   */
  currentMonth: string | undefined;

  /**
   * The total amount expected to be spent next month
   * @public
   */
  nextMonth: string | undefined;
}

/**
 * Either the summary of forecasted costs for your account or the error that prevented its generation
 * @public
 */
export type SpendSummaryForecast =
  | SpendSummaryForecast.ErrorMember
  | SpendSummaryForecast.ResultMember
  | SpendSummaryForecast.$UnknownMember;

/**
 * @public
 */
export namespace SpendSummaryForecast {
  /**
   * The successfully generated summary of forecasted costs for your account
   * @public
   */
  export interface ResultMember {
    result: SpendSummaryForecastResult;
    error?: never;
    $unknown?: never;
  }

  /**
   * The error that occurred when attempting to generate a summary section
   * @public
   */
  export interface ErrorMember {
    result?: never;
    error: SpendSummaryError;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    result?: never;
    error?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    result: (value: SpendSummaryForecastResult) => T;
    error: (value: SpendSummaryError) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * @public
 */
export interface GetSpendSummaryOutput {
  /**
   * The unit that all currency values are expressed in
   * @public
   */
  currencyUnit: CurrencyUnit | undefined;

  /**
   * The UTC date all relative periods in this summary are calculated from.
   *
   * Month-relative values refer to the calendar month containing this date, while day-relative values cover the
   * days before this date.
   * @public
   */
  asOfDate: string | undefined;

  /**
   * Summary of credits for your account
   * @public
   */
  credits: SpendSummaryCredits | undefined;

  /**
   * Summary of costs incurred for your account
   * @public
   */
  cost: SpendSummaryCost | undefined;

  /**
   * Summary of forecasted costs for your account
   * @public
   */
  forecast: SpendSummaryForecast | undefined;
}
