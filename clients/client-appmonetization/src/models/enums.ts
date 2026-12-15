// smithy-typescript generated code
/**
 * @public
 * @enum
 */
export const AdditionalAppEligibility = {
  /**
   * The registration can be shared with more apps.
   */
  ELIGIBLE: "ELIGIBLE",
  /**
   * The registration can't be shared with more apps yet. Try again later.
   */
  IDENTITY_PENDING: "IDENTITY_PENDING",
  /**
   * Onboarding has not completed (status PENDING).
   */
  ONBOARDING_INCOMPLETE: "ONBOARDING_INCOMPLETE",
  /**
   * Onboarding failed (status FAILED). No other app can be bound to this registration.
   */
  REGISTRATION_FAILED: "REGISTRATION_FAILED",
} as const;
/**
 * @public
 */
export type AdditionalAppEligibility = (typeof AdditionalAppEligibility)[keyof typeof AdditionalAppEligibility];

/**
 * @public
 * @enum
 */
export const AggregationFunction = {
  /**
   * Count matching events.
   */
  COUNT: "COUNT",
  /**
   * Take the maximum value of functionField across matching events.
   */
  MAX: "MAX",
  /**
   * Sum the values of functionField across matching events.
   */
  SUM: "SUM",
} as const;
/**
 * @public
 */
export type AggregationFunction = (typeof AggregationFunction)[keyof typeof AggregationFunction];

/**
 * @public
 * @enum
 */
export const ComparableMechanism = {
  /**
   * A free tier with paid plans above it, modeled by its free tier and cap.
   */
  FREEMIUM: "FREEMIUM",
  /**
   * A free tier with a monthly usage cap.
   */
  FREE_CAPPED: "FREE_CAPPED",
  /**
   * A one-time purchase, compared as an equivalent monthly price.
   */
  ONE_TIME: "ONE_TIME",
  /**
   * A paid monthly subscription.
   */
  PAID_SUB: "PAID_SUB",
  /**
   * A price per use.
   */
  PER_REQUEST: "PER_REQUEST",
} as const;
/**
 * @public
 */
export type ComparableMechanism = (typeof ComparableMechanism)[keyof typeof ComparableMechanism];

/**
 * @public
 * @enum
 */
export const ComparablesOptIn = {
  /**
   * The developer agreed: comparable apps' public prices may be used.
   */
  OPTED_IN: "OPTED_IN",
  /**
   * The developer declined: `alternatives.comparables` is not used.
   */
  OPTED_OUT: "OPTED_OUT",
} as const;
/**
 * @public
 */
export type ComparablesOptIn = (typeof ComparablesOptIn)[keyof typeof ComparablesOptIn];

/**
 * @public
 * @enum
 */
export const AppStatus = {
  /**
   * The app is active and usable.
   */
  ACTIVE: "ACTIVE",
  /**
   * The app has been deleted.
   */
  DELETED: "DELETED",
} as const;
/**
 * @public
 */
export type AppStatus = (typeof AppStatus)[keyof typeof AppStatus];

/**
 * @public
 * @enum
 */
export const BusinessType = {
  /**
   * An individual seller.
   */
  INDIVIDUAL: "INDIVIDUAL",
  /**
   * A registered business entity.
   */
  REGISTERED_BUSINESS: "REGISTERED_BUSINESS",
} as const;
/**
 * @public
 */
export type BusinessType = (typeof BusinessType)[keyof typeof BusinessType];

/**
 * @public
 * @enum
 */
export const PaymentRegistrationStatus = {
  /**
   * Onboarding completed; the registration can collect payments.
   */
  ACTIVE: "ACTIVE",
  /**
   * Onboarding failed; the registration cannot collect payments.
   */
  FAILED: "FAILED",
  /**
   * Onboarding has not yet completed.
   */
  PENDING: "PENDING",
} as const;
/**
 * @public
 */
export type PaymentRegistrationStatus = (typeof PaymentRegistrationStatus)[keyof typeof PaymentRegistrationStatus];

/**
 * @public
 * @enum
 */
export const AppPaymentRegistrationStatus = {
  /**
   * Onboarding completed; the registration can collect payments.
   */
  ACTIVE: "ACTIVE",
  /**
   * Onboarding failed; the registration cannot collect payments.
   */
  FAILED: "FAILED",
  /**
   * Onboarding has not yet completed.
   */
  PENDING: "PENDING",
} as const;
/**
 * @public
 */
export type AppPaymentRegistrationStatus =
  (typeof AppPaymentRegistrationStatus)[keyof typeof AppPaymentRegistrationStatus];

/**
 * @public
 * @enum
 */
export const TaxRegistrationType = {
  /**
   * Brazil (BR) legal-entity registry number.
   */
  CNPJ: "CNPJ",
  /**
   * Brazil (BR) individual taxpayer registry number.
   */
  CPF: "CPF",
  /**
   * US federal employer identification number. Identifies the entity; collects no tax.
   */
  FEDERAL_EIN: "FEDERAL_EIN",
  /**
   * Goods and services tax.
   */
  GST: "GST",
  /**
   * Indonesia (ID) tax registration type.
   */
  NCID: "NCID",
  /**
   * Tax identification number, used in Poland (PL) and Indonesia (ID).
   */
  NIP: "NIP",
  /**
   * Indonesia (ID) taxpayer identification number.
   */
  NPWP: "NPWP",
  /**
   * US state retail delivery fee (for example Colorado and Minnesota).
   */
  RETAIL_DELIVERY_FEE: "RETAIL_DELIVERY_FEE",
  /**
   * US state sales and use tax.
   */
  SALES_USE: "SALES_USE",
  /**
   * Malaysia (MY) sales and service tax.
   */
  SST: "SST",
  /**
   * Malaysia (MY) taxpayer identification number.
   */
  TIN: "TIN",
  /**
   * Value-added tax. Poland (PL) and Indonesia (ID) use it alongside their other types.
   */
  VAT: "VAT",
  /**
   * EU VAT Import One-Stop Shop.
   */
  VAT_IOSS: "VAT_IOSS",
  /**
   * EU VAT One-Stop Shop.
   */
  VAT_OSS: "VAT_OSS",
} as const;
/**
 * @public
 */
export type TaxRegistrationType = (typeof TaxRegistrationType)[keyof typeof TaxRegistrationType];

/**
 * @public
 * @enum
 */
export const OveragePolicy = {
  /**
   * Usage beyond the included allowance is charged at a fixed per-unit overage price.
   */
  APPLY_FIXED_OVERAGE: "APPLY_FIXED_OVERAGE",
  /**
   * Usage beyond the included allowance is charged according to a tiered overage schedule.
   */
  APPLY_TIERED_OVERAGE: "APPLY_TIERED_OVERAGE",
  /**
   * Usage beyond the included allowance is throttled rather than charged.
   */
  NO_OVERAGE_THROTTLE: "NO_OVERAGE_THROTTLE",
} as const;
/**
 * @public
 */
export type OveragePolicy = (typeof OveragePolicy)[keyof typeof OveragePolicy];

/**
 * @public
 * @enum
 */
export const TierSemantics = {
  /**
   * Each band's units are priced at that band's rate and summed.
   */
  GRADUATED: "GRADUATED",
  /**
   * Every charged unit is priced at the rate of the band the total reached.
   */
  VOLUME: "VOLUME",
} as const;
/**
 * @public
 */
export type TierSemantics = (typeof TierSemantics)[keyof typeof TierSemantics];

/**
 * @public
 * @enum
 */
export const ValidationExceptionReason = {
  /**
   * The request could not be parsed.
   */
  CANNOT_PARSE: "CANNOT_PARSE",
  /**
   * One or more input fields failed validation.
   */
  FIELD_VALIDATION_FAILED: "FIELD_VALIDATION_FAILED",
  /**
   * The request failed validation for a reason not covered by the other values.
   */
  OTHER: "OTHER",
  /**
   * The request named an operation the service does not recognize.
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
export const RequestScope = {
  /**
   * The app's live (production) environment.
   */
  LIVE: "live",
  /**
   * The app's isolated test environment.
   */
  SANDBOX: "sandbox",
} as const;
/**
 * @public
 */
export type RequestScope = (typeof RequestScope)[keyof typeof RequestScope];

/**
 * @public
 * @enum
 */
export const BillingCycle = {
  /**
   * Charged every year.
   */
  ANNUAL: "ANNUAL",
  /**
   * Charged every month.
   */
  MONTHLY: "MONTHLY",
  /**
   * Charged once.
   */
  ONE_TIME: "ONE_TIME",
} as const;
/**
 * @public
 */
export type BillingCycle = (typeof BillingCycle)[keyof typeof BillingCycle];

/**
 * @public
 * @enum
 */
export const FilterOperator = {
  /**
   * Field equals the (single) value.
   */
  EQUALS: "EQUALS",
  /**
   * Field is one of the values.
   */
  IN: "IN",
  /**
   * Field does not equal the (single) value.
   */
  NOT_EQUALS: "NOT_EQUALS",
  /**
   * Field is none of the values.
   */
  NOT_IN: "NOT_IN",
} as const;
/**
 * @public
 */
export type FilterOperator = (typeof FilterOperator)[keyof typeof FilterOperator];

/**
 * @public
 * @enum
 */
export const PeriodType = {
  /**
   * Aggregate per billing period.
   */
  MONTHLY: "MONTHLY",
} as const;
/**
 * @public
 */
export type PeriodType = (typeof PeriodType)[keyof typeof PeriodType];

/**
 * @public
 * @enum
 */
export const PlanStage = {
  /**
   * The latest authored draft. The default when the read's scope is sandbox or absent.
   */
  DRAFT: "DRAFT",
  /**
   * The published offering customers see.
   */
  PUBLISHED: "PUBLISHED",
} as const;
/**
 * @public
 */
export type PlanStage = (typeof PlanStage)[keyof typeof PlanStage];

/**
 * @public
 * @enum
 */
export const CostType = {
  /**
   * Actual billed cost.
   */
  ACTUAL: "ACTUAL",
  /**
   * Modeled cost estimated from usage, before actual billing is available.
   */
  ESTIMATE: "ESTIMATE",
} as const;
/**
 * @public
 */
export type CostType = (typeof CostType)[keyof typeof CostType];

/**
 * @public
 * @enum
 */
export const InfraCostSummaryDimension = {
  /**
   * Group by AWS service.
   */
  SERVICE: "SERVICE",
  /**
   * Group by UTC day.
   */
  TIME: "TIME",
  /**
   * Group by end user.
   */
  USER: "USER",
} as const;
/**
 * @public
 */
export type InfraCostSummaryDimension = (typeof InfraCostSummaryDimension)[keyof typeof InfraCostSummaryDimension];

/**
 * @public
 * @enum
 */
export const Currency = {
  /**
   * United States dollar.
   */
  USD: "USD",
} as const;
/**
 * @public
 */
export type Currency = (typeof Currency)[keyof typeof Currency];

/**
 * @public
 * @enum
 */
export const RevenueSummaryDimension = {
  /**
   * Group by plan.
   */
  PLAN: "PLAN",
} as const;
/**
 * @public
 */
export type RevenueSummaryDimension = (typeof RevenueSummaryDimension)[keyof typeof RevenueSummaryDimension];

/**
 * @public
 * @enum
 */
export const SubscriptionSummaryDimension = {
  /**
   * Group by plan.
   */
  PLAN: "PLAN",
  /**
   * Group by subscription status.
   */
  STATUS: "STATUS",
} as const;
/**
 * @public
 */
export type SubscriptionSummaryDimension =
  (typeof SubscriptionSummaryDimension)[keyof typeof SubscriptionSummaryDimension];

/**
 * @public
 * @enum
 */
export const UsageSummaryDimension = {
  /**
   * Group by metric.
   */
  METRIC: "METRIC",
  /**
   * Group by UTC day.
   */
  TIME: "TIME",
  /**
   * Group by end user.
   */
  USER: "USER",
} as const;
/**
 * @public
 */
export type UsageSummaryDimension = (typeof UsageSummaryDimension)[keyof typeof UsageSummaryDimension];

/**
 * @public
 * @enum
 */
export const EntitlementDecision = {
  /**
   * The user may perform the action.
   */
  ALLOW: "ALLOW",
  /**
   * The user may not perform the action.
   */
  DENY: "DENY",
} as const;
/**
 * @public
 */
export type EntitlementDecision = (typeof EntitlementDecision)[keyof typeof EntitlementDecision];

/**
 * @public
 * @enum
 */
export const EntitlementReasonCategory = {
  /**
   * Decision driven by plan capability gating (whether the action is included in the plan).
   */
  CAPABILITY: "CAPABILITY",
  /**
   * Decision produced by the service itself rather than a plan gate: a fail-open ALLOW on an internal or data-integrity fault (see
   * SERVICE_DEGRADED).
   */
  SYSTEM: "SYSTEM",
  /**
   * Decision driven by usage quota.
   */
  USAGE: "USAGE",
} as const;
/**
 * @public
 */
export type EntitlementReasonCategory = (typeof EntitlementReasonCategory)[keyof typeof EntitlementReasonCategory];

/**
 * @public
 * @enum
 */
export const EntitlementReasonCode = {
  /**
   * Allowed; the action is permitted.
   */
  ALLOWED: "ALLOWED",
  /**
   * Denied; the action is not included in the user's plan.
   */
  CAPABILITY_NOT_INCLUDED: "CAPABILITY_NOT_INCLUDED",
  /**
   * Allowed; the buyer has no subscription and this action is covered by prepaid usage-pack units.
   */
  COVERED_BY_PURCHASED_UNITS: "COVERED_BY_PURCHASED_UNITS",
  /**
   * Allowed; no quota restriction applies to the action.
   */
  NO_QUOTA_RESTRICTION: "NO_QUOTA_RESTRICTION",
  /**
   * Denied; the user has no subscription.
   */
  NO_SUBSCRIPTION: "NO_SUBSCRIPTION",
  /**
   * Denied; the buyer has no subscription and the prepaid usage-pack units for this action's metric are exhausted. This is the
   * buy-more-units signal.
   */
  OUT_OF_UNITS: "OUT_OF_UNITS",
  /**
   * Allowed; usage is past the included quota and the plan charges overage, so each further unit is billed.
   */
  OVERAGE_ACCRUING: "OVERAGE_ACCRUING",
  /**
   * Allowed; the subscription's last payment failed and the buyer is inside the grace period. Access is retained; show the buyer a prompt
   * to update their payment method.
   */
  PAYMENT_PAST_DUE: "PAYMENT_PAST_DUE",
  /**
   * Denied; the applicable usage quota is exhausted.
   */
  QUOTA_EXCEEDED: "QUOTA_EXCEEDED",
  /**
   * Allowed; the service could not fully evaluate the request (for example, the user's plan could not be read) and failed open. The
   * decision is ALLOW; apply your own stricter policy if your action is costly. Category is SYSTEM.
   */
  SERVICE_DEGRADED: "SERVICE_DEGRADED",
  /**
   * Denied; the user's subscription is not active.
   */
  SUBSCRIPTION_INACTIVE: "SUBSCRIPTION_INACTIVE",
  /**
   * Denied; the subscription is suspended for non-payment after the grace period. Cured when the outstanding invoice is paid or the payment
   * method is updated.
   */
  SUBSCRIPTION_SUSPENDED: "SUBSCRIPTION_SUSPENDED",
  /**
   * Allowed; usage is within the applicable quota.
   */
  WITHIN_QUOTA: "WITHIN_QUOTA",
} as const;
/**
 * @public
 */
export type EntitlementReasonCode = (typeof EntitlementReasonCode)[keyof typeof EntitlementReasonCode];

/**
 * @public
 * @enum
 */
export const PlanRecommendationAppType = {
  /**
   * A thin wrapper over another API or model.
   */
  API_WRAPPER: "API_WRAPPER",
  /**
   * A creative or research tool.
   */
  CREATIVE: "CREATIVE",
  /**
   * A tool used most days as part of a routine.
   */
  DAILY_WORKFLOW: "DAILY_WORKFLOW",
  /**
   * Always-on infrastructure or platform.
   */
  INFRASTRUCTURE: "INFRASTRUCTURE",
  /**
   * A tool used for a recurring task, such as weekly or monthly.
   */
  PERIODIC_WORKFLOW: "PERIODIC_WORKFLOW",
  /**
   * A single-purpose utility used when needed.
   */
  POINT_UTILITY: "POINT_UTILITY",
} as const;
/**
 * @public
 */
export type PlanRecommendationAppType = (typeof PlanRecommendationAppType)[keyof typeof PlanRecommendationAppType];

/**
 * @public
 * @enum
 */
export const UsageSource = {
  /**
   * An estimate, for an app that is not deployed or not measured.
   */
  ESTIMATE: "ESTIMATE",
  /**
   * Measured on the deployed app.
   */
  MEASURED: "MEASURED",
} as const;
/**
 * @public
 */
export type UsageSource = (typeof UsageSource)[keyof typeof UsageSource];

/**
 * @public
 * @enum
 */
export const CostSource = {
  /**
   * Billed actuals.
   */
  ACTUALS: "ACTUALS",
  /**
   * An estimate.
   */
  ESTIMATE: "ESTIMATE",
  /**
   * Live measurements.
   */
  LIVE: "LIVE",
  /**
   * No cost data. The price is a placeholder and the verdict is COST_NOT_CHECKED.
   */
  NONE: "NONE",
} as const;
/**
 * @public
 */
export type CostSource = (typeof CostSource)[keyof typeof CostSource];

/**
 * @public
 * @enum
 */
export const UsageSpread = {
  /**
   * A few customers use the app far more than the rest.
   */
  EXTREME: "EXTREME",
  /**
   * Usage differs as much as it does for a typical app.
   */
  NORMAL: "NORMAL",
  /**
   * Customers of this type use the app about as much as each other.
   */
  SIMILAR: "SIMILAR",
  /**
   * The heaviest users use the app many times as much as the lightest.
   */
  VARIED: "VARIED",
} as const;
/**
 * @public
 */
export type UsageSpread = (typeof UsageSpread)[keyof typeof UsageSpread];

/**
 * @public
 * @enum
 */
export const PlanInclusion = {
  /**
   * Exclude it.
   */
  EXCLUDE: "EXCLUDE",
  /**
   * Include it.
   */
  INCLUDE: "INCLUDE",
} as const;
/**
 * @public
 */
export type PlanInclusion = (typeof PlanInclusion)[keyof typeof PlanInclusion];

/**
 * @public
 * @enum
 */
export const PricingModel = {
  /**
   * One paid plan.
   */
  FLAT: "FLAT",
  /**
   * One price per use.
   */
  PER_USE: "PER_USE",
  /**
   * A price per use for each action.
   */
  PER_USE_SPLIT: "PER_USE_SPLIT",
  /**
   * A Free plan and a paid plan.
   */
  TIERED: "TIERED",
} as const;
/**
 * @public
 */
export type PricingModel = (typeof PricingModel)[keyof typeof PricingModel];

/**
 * @public
 * @enum
 */
export const CustomerSegment = {
  /**
   * Individuals paying for themselves, for personal use.
   */
  CONSUMER: "CONSUMER",
  /**
   * A company buying the app for its people.
   */
  ENTERPRISE: "ENTERPRISE",
  /**
   * Individuals paying for their own work: freelancers, creators and indie developers on a
   * self-serve plan.
   */
  PROSUMER: "PROSUMER",
} as const;
/**
 * @public
 */
export type CustomerSegment = (typeof CustomerSegment)[keyof typeof CustomerSegment];

/**
 * @public
 * @enum
 */
export const ValueKind = {
  /**
   * It is enjoyed for its own sake, such as entertainment or a hobby.
   */
  EXPERIENTIAL: "EXPERIENTIAL",
  /**
   * It saves time or money, or each use has a dollar value.
   */
  PRODUCTIVITY: "PRODUCTIVITY",
} as const;
/**
 * @public
 */
export type ValueKind = (typeof ValueKind)[keyof typeof ValueKind];

/**
 * @public
 * @enum
 */
export const PricingModelCaveat = {
  /**
   * The comparison would pick another pricing model if every model lost the same share of
   * buyers at checkout: the checkout drop-off rates, which differ by pricing model (the
   * benchmarks, or `market.checkoutDropOff`), decide it. `frictionAlternative` is the model it
   * would pick. Not checked when the request sends `planOptions.pricingModelPreference` or
   * `planOptions.freeTierInclusion` INCLUDE.
   */
  CHECKOUT_DROP_OFF: "CHECKOUT_DROP_OFF",
  /**
   * Another pricing model the comparison may choose had a modeled profit close to the best
   * one's. The comparison then picked the simplest of them, which need not be the most
   * profitable.
   */
  CLOSE_CALL: "CLOSE_CALL",
} as const;
/**
 * @public
 */
export type PricingModelCaveat = (typeof PricingModelCaveat)[keyof typeof PricingModelCaveat];

/**
 * @public
 * @enum
 */
export const RecommendationConfidence = {
  /**
   * The value estimate, comparable apps' prices and real cost data agree.
   */
  HIGH: "HIGH",
  /**
   * An input the price depends on is missing, estimated or in conflict.
   */
  LOW: "LOW",
  /**
   * Nothing contradicts the price, but part of that evidence is missing, for example no check
   * against comparable apps' prices.
   */
  MEDIUM: "MEDIUM",
} as const;
/**
 * @public
 */
export type RecommendationConfidence = (typeof RecommendationConfidence)[keyof typeof RecommendationConfidence];

/**
 * @public
 * @enum
 */
export const CostCoverStatus = {
  /**
   * No modeled price covers cost to serve. The price shown is the arithmetic break-even and the
   * verdict is NOT_MONETIZABLE.
   */
  ARITHMETIC: "ARITHMETIC",
  /**
   * The modeled price did not cover cost to serve, so it was raised until it did.
   */
  COVERED: "COVERED",
  /**
   * The modeled price covers cost to serve.
   */
  MODELED: "MODELED",
  /**
   * Costs were not checked (`costs.status` NOT_CHECKED, verdict COST_NOT_CHECKED), so nothing is
   * said about covering cost to serve.
   */
  NOT_CHECKED: "NOT_CHECKED",
} as const;
/**
 * @public
 */
export type CostCoverStatus = (typeof CostCoverStatus)[keyof typeof CostCoverStatus];

/**
 * @public
 * @enum
 */
export const PlanRecommendationCostStatus = {
  /**
   * Every cost was given.
   */
  COMPLETE: "COMPLETE",
  /**
   * Some cost is unknown (`costs.unknown` named at least one item); the verdict says "cost
   * incomplete" and the confidence is LOW.
   */
  INCOMPLETE: "INCOMPLETE",
  /**
   * No costs were checked (`costs.source` was NONE, sent or inferred).
   */
  NOT_CHECKED: "NOT_CHECKED",
} as const;
/**
 * @public
 */
export type PlanRecommendationCostStatus =
  (typeof PlanRecommendationCostStatus)[keyof typeof PlanRecommendationCostStatus];

/**
 * @public
 * @enum
 */
export const RecommendationVerdict = {
  /**
   * No cost data: the price is a placeholder.
   */
  COST_NOT_CHECKED: "COST_NOT_CHECKED",
  /**
   * No value estimate: the price is based on cost (or comparables).
   */
  COST_ONLY: "COST_ONLY",
  /**
   * The price covers cost to serve at the expected and the low scale.
   */
  HEALTHY: "HEALTHY",
  /**
   * No price covers cost to serve under the modeled demand.
   */
  NOT_MONETIZABLE: "NOT_MONETIZABLE",
  /**
   * The price covers cost to serve at the expected scale but not at the low scale.
   */
  THIN_MARGIN: "THIN_MARGIN",
} as const;
/**
 * @public
 */
export type RecommendationVerdict = (typeof RecommendationVerdict)[keyof typeof RecommendationVerdict];

/**
 * @public
 * @enum
 */
export const FreeTierStatus = {
  /**
   * A Free plan is in `plans`.
   */
  INCLUDED: "INCLUDED",
  /**
   * No Free plan.
   */
  NOT_INCLUDED: "NOT_INCLUDED",
  /**
   * No Free plan: one would cost too much per payer for the paid plan's price, so a free trial
   * is suggested instead.
   */
  TRIAL_SUGGESTED: "TRIAL_SUGGESTED",
} as const;
/**
 * @public
 */
export type FreeTierStatus = (typeof FreeTierStatus)[keyof typeof FreeTierStatus];

/**
 * @public
 * @enum
 */
export const FreeTierStatusSource = {
  /**
   * The request's `planOptions.freeTierInclusion`.
   */
  REQUESTED: "REQUESTED",
  /**
   * The customer segment's default, because the request had no `planOptions.freeTierInclusion`.
   */
  SEGMENT_DEFAULT: "SEGMENT_DEFAULT",
} as const;
/**
 * @public
 */
export type FreeTierStatusSource = (typeof FreeTierStatusSource)[keyof typeof FreeTierStatusSource];

/**
 * @public
 * @enum
 */
export const MaxTierStatus = {
  /**
   * A Max plan is in `plans`: it improves the recommendation or, on a TIERED recommendation,
   * it is on the default menu and does not clearly lower the modeled profit.
   */
  INCLUDED: "INCLUDED",
  /**
   * A Max plan is in `plans` because the request's `planOptions.maxTierInclusion` was INCLUDE,
   * although it does not improve the recommendation.
   */
  INCLUDED_AS_REQUESTED: "INCLUDED_AS_REQUESTED",
  /**
   * No Max plan: it would not improve the recommendation.
   */
  NOT_INCLUDED: "NOT_INCLUDED",
} as const;
/**
 * @public
 */
export type MaxTierStatus = (typeof MaxTierStatus)[keyof typeof MaxTierStatus];

/**
 * @public
 * @enum
 */
export const PricingPreferenceOutcome = {
  /**
   * `pricingModel` equals the request's `planOptions.pricingModelPreference`.
   */
  HONORED: "HONORED",
  /**
   * `pricingModel` differs from `planOptions.pricingModelPreference`, for example PER_USE_SPLIT
   * when PER_USE was asked for and one per-use rate cannot fit every action.
   */
  NOT_HONORED: "NOT_HONORED",
  /**
   * The request had no `planOptions.pricingModelPreference`.
   */
  NOT_REQUESTED: "NOT_REQUESTED",
} as const;
/**
 * @public
 */
export type PricingPreferenceOutcome = (typeof PricingPreferenceOutcome)[keyof typeof PricingPreferenceOutcome];

/**
 * @public
 * @enum
 */
export const ThirdPartyCostFrequency = {
  /**
   * The cost recurs every month.
   */
  MONTHLY: "MONTHLY",
} as const;
/**
 * @public
 */
export type ThirdPartyCostFrequency = (typeof ThirdPartyCostFrequency)[keyof typeof ThirdPartyCostFrequency];

/**
 * @public
 * @enum
 */
export const ServiceEventStatus = {
  /**
   * The event was accepted for asynchronous processing.
   */
  ACCEPTED: "ACCEPTED",
} as const;
/**
 * @public
 */
export type ServiceEventStatus = (typeof ServiceEventStatus)[keyof typeof ServiceEventStatus];
