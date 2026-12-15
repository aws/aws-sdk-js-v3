import {
  AccessDeniedException,
  AccessDeniedException$,
  CurrencyUnit,
  GetSpendSummary$,
  GetSpendSummaryCommand,
  GetSpendSummaryOutput$,
  InternalServerException,
  InternalServerException$,
  SpendSummaryCost$,
  SpendSummaryCostBreakdownEntry$,
  SpendSummaryCostResult$,
  SpendSummaryCredits$,
  SpendSummaryCreditsResult$,
  SpendSummaryError$,
  SpendSummaryErrorCode,
  SpendSummaryForecast$,
  SpendSummaryForecastResult$,
  Startups,
  StartupsClient,
  StartupsServiceException,
  ThrottlingException,
  ThrottlingException$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof StartupsClient === "function");
assert(typeof Startups === "function");
// commands
assert(typeof GetSpendSummaryCommand === "function");
assert(typeof GetSpendSummary$ === "object");
// structural schemas
assert(typeof GetSpendSummaryOutput$ === "object");
assert(typeof SpendSummaryCost$ === "object");
assert(typeof SpendSummaryCostBreakdownEntry$ === "object");
assert(typeof SpendSummaryCostResult$ === "object");
assert(typeof SpendSummaryCredits$ === "object");
assert(typeof SpendSummaryCreditsResult$ === "object");
assert(typeof SpendSummaryError$ === "object");
assert(typeof SpendSummaryForecast$ === "object");
assert(typeof SpendSummaryForecastResult$ === "object");
// enums
assert(typeof CurrencyUnit === "object");
assert(typeof SpendSummaryErrorCode === "object");
// errors
assert(AccessDeniedException.prototype instanceof StartupsServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(InternalServerException.prototype instanceof StartupsServiceException);
assert(typeof InternalServerException$ === "object");
assert(ThrottlingException.prototype instanceof StartupsServiceException);
assert(typeof ThrottlingException$ === "object");
assert(StartupsServiceException.prototype instanceof Error);
console.log(`Startups index test passed.`);
