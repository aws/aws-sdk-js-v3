// smithy-typescript generated code
import type {
  AdditionalAppEligibility,
  AggregationFunction,
  AppPaymentRegistrationStatus,
  AppStatus,
  BillingCycle,
  BusinessType,
  ComparableMechanism,
  ComparablesOptIn,
  CostCoverStatus,
  CostSource,
  CostType,
  Currency,
  CustomerSegment,
  EntitlementDecision,
  EntitlementReasonCategory,
  EntitlementReasonCode,
  FilterOperator,
  FreeTierStatus,
  FreeTierStatusSource,
  InfraCostSummaryDimension,
  MaxTierStatus,
  OveragePolicy,
  PaymentRegistrationStatus,
  PeriodType,
  PlanInclusion,
  PlanRecommendationAppType,
  PlanRecommendationCostStatus,
  PlanStage,
  PricingModel,
  PricingModelCaveat,
  PricingPreferenceOutcome,
  RecommendationConfidence,
  RecommendationVerdict,
  RequestScope,
  RevenueSummaryDimension,
  ServiceEventStatus,
  SubscriptionSummaryDimension,
  TaxRegistrationType,
  ThirdPartyCostFrequency,
  TierSemantics,
  UsageSource,
  UsageSpread,
  UsageSummaryDimension,
  ValueKind,
} from "./enums";

/**
 * A monetary amount in a single currency.
 * @public
 */
export interface Price {
  /**
   * The ISO 4217 currency code (three uppercase letters, for example, "USD").
   * @public
   */
  currencyCode: string | undefined;

  /**
   * An arbitrary-precision decimal represented as a string (for example, "9.99").
   * @public
   */
  amount: string | undefined;
}

/**
 * A comparable app, read from its public pricing page. Give `quality` or `features`: one of
 * them is required.
 * @public
 */
export interface Comparable {
  /**
   * Short name of the comparable app. Absent: the host of `url`, lowercased, without a leading
   * `www.`; when two comparables get the same name, the later ones get ` (2)`, ` (3)`.
   * @public
   */
  name?: string | undefined;

  /**
   * The public pricing page the price was read from.
   * @public
   */
  url: string | undefined;

  /**
   * How the comparable charges.
   * @public
   */
  mechanism: ComparableMechanism | undefined;

  /**
   * Its price: per month for PAID_SUB, per use for PER_REQUEST, 0 for FREE_CAPPED and FREEMIUM,
   * the one-time price for ONE_TIME. USD only: another currencyCode is rejected.
   * @public
   */
  price: Price | undefined;

  /**
   * Monthly usage cap of the free tier, for FREE_CAPPED and FREEMIUM. A free tier without a cap
   * is not used.
   * @public
   */
  cap?: number | undefined;

  /**
   * For PAID_SUB: units of this app's billable action the plan includes per month. With
   * `overageRate`, a customer pays the plan price plus overage at their own usage; without it,
   * the plan stops at this allowance. Absent: the plan price covers any usage.
   * @public
   */
  includedUnits?: number | undefined;

  /**
   * For PAID_SUB with `includedUnits`: price per unit past the allowance, in USD. Absent: the plan
   * stops at `includedUnits` (no overage).
   * @public
   */
  overageRate?: number | undefined;

  /**
   * How good it is compared with this app, where this app is 1.
   * @public
   */
  quality?: number | undefined;

  /**
   * Its scores on the characteristics in `features`, instead of `quality`. Required when
   * `quality` is absent.
   * @public
   */
  features?: Record<string, number> | undefined;
}

/**
 * Something customers do today without any product, such as doing the task by hand. Give
 * `quality` or `features`: one of them is required.
 * @public
 */
export interface OutsideOption {
  /**
   * Short name, for example `write it by hand`.
   * @public
   */
  name: string | undefined;

  /**
   * What it costs a typical customer per month, in USD, for example the hours they spend on it
   * times what an hour of their time is worth. Give the full cost: when an action's value is
   * above 0, it is weighed at the value share (see `valueShare`), the same as the hours it
   * stands for.
   * @public
   */
  monthlyCost: number | undefined;

  /**
   * How good it is compared with this app, where this app is 1.
   * @public
   */
  quality?: number | undefined;

  /**
   * Its scores on the characteristics in `features`, instead of `quality`.
   * @public
   */
  features?: Record<string, number> | undefined;
}

/**
 * What customers could use instead of the app. Comparables that agree, with `costs.source` LIVE
 * or ACTUALS, are needed for HIGH confidence; MEDIUM needs none.
 * @public
 */
export interface AlternativeInputs {
  /**
   * The developer's explicit answer to whether comparable apps' public prices may be used.
   * Required when `comparables` is sent. Absent otherwise: OPTED_OUT. Never inferred as
   * OPTED_IN.
   * @public
   */
  comparablesOptIn?: ComparablesOptIn | undefined;

  /**
   * Comparable apps, each read from its public pricing page, used only when `comparablesOptIn`
   * is OPTED_IN. Each usable one becomes an alternative customers weigh against the app. At most
   * 5 are used, best quality first; the rest, and any that cannot be used, are
   * returned in `alternatives.comparablesDropped` with the reason. With OPTED_OUT they are
   * still validated, but not used and not listed there. Absent: no comparables.
   * @public
   */
  comparables?: Comparable[] | undefined;

  /**
   * What customers do today without any product, such as doing the task by hand. Each one is an
   * alternative customers weigh against the app, at its `monthlyCost`. These are not products,
   * so they need no `comparablesOptIn`. Absent: none.
   * @public
   */
  outsideOptions?: OutsideOption[] | undefined;
}

/**
 * A comparable app that was not used.
 * @public
 */
export interface DroppedComparable {
  /**
   * Name of the comparable app.
   * @public
   */
  name: string | undefined;

  /**
   * The comparable app's price.
   * @public
   */
  price: Price | undefined;

  /**
   * Why the comparable app was not used.
   * @public
   */
  reason: string | undefined;
}

/**
 * Which comparable apps were used and which were not.
 * @public
 */
export interface AlternativesOutcome {
  /**
   * Names of the comparable apps whose prices were used.
   * @public
   */
  comparablesUsed: string[] | undefined;

  /**
   * Comparable apps that were not used, with the reason.
   * @public
   */
  comparablesDropped: DroppedComparable[] | undefined;
}

/**
 * A monetizable application. Apps are the top-level resource that own plans, metrics,
 * subscriptions, and usage data.
 * @public
 */
export interface App {
  /**
   * The service-assigned identifier for the app.
   * @public
   */
  appId: string | undefined;

  /**
   * A human-readable display name for the app.
   * @public
   */
  name: string | undefined;

  /**
   * A longer description of what the app does.
   * @public
   */
  description?: string | undefined;

  /**
   * The lifecycle status of the app.
   * @public
   */
  status: AppStatus | undefined;

  /**
   * The time the app was created.
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The resource ARN of this app.
   * @public
   */
  arn?: string | undefined;
}

/**
 * A seller's postal address. All street, city, state, and postal fields are personally identifiable.
 * @public
 */
export interface DeveloperAddress {
  /**
   * The first line of the street address.
   * @public
   */
  street1: string | undefined;

  /**
   * The second line of the street address.
   * @public
   */
  street2?: string | undefined;

  /**
   * The city of the street address.
   * @public
   */
  city: string | undefined;

  /**
   * The state or province.
   * @public
   */
  state: string | undefined;

  /**
   * The postal or ZIP code.
   * @public
   */
  postalCode: string | undefined;

  /**
   * The ISO 3166-1 alpha-2 country code.
   * @public
   */
  country: string | undefined;
}

/**
 * A jurisdiction where the seller is registered to collect tax.
 * @public
 */
export interface TaxRegistration {
  /**
   * The ISO 3166-1 alpha-2 country code.
   * @public
   */
  countryCode: string | undefined;

  /**
   * The state or province code (for example, "NY" or "CA"). Required for US and CA.
   * @public
   */
  state?: string | undefined;

  /**
   * The country-specific collection type (for example, "state_sales_tax", "standard", or "simplified").
   * @public
   */
  collectionType: string | undefined;

  /**
   * Which tax this registration is for, or which entity identifier it carries (for example
   * SALES_USE for a US state, VAT or GST elsewhere, FEDERAL_EIN for a US employer
   * identification number). Optional.
   * @public
   */
  registrationType?: TaxRegistrationType | undefined;

  /**
   * The tax ID issued for this registration (permit number or tax registration number).
   * Optional.
   * @public
   */
  registrationId?: string | undefined;

  /**
   * Jurisdiction below the state, as a code rather than a name: a FIPS code in the US, an IBGE
   * code in Brazil. Requires state. Optional.
   * @public
   */
  locality?: string | undefined;
}

/**
 * An app's seller payment and tax registration, including onboarding status and the seller's legal,
 * tax, and contact details. The seller profile fields are personally identifiable information.
 * @public
 */
export interface AppPaymentRegistration {
  /**
   * The ID of the app this registration belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The onboarding status of the payment registration for this app (ACTIVE, PENDING, or FAILED).
   * @public
   */
  status: AppPaymentRegistrationStatus | undefined;

  /**
   * The payment registration the app is bound to. Pass it to UpdateAppPaymentRegistration on
   * another app to bind that app to the same registration. Absent if the app uses a payment
   * registration created before registrations could be shared.
   * @public
   */
  paymentRegistrationId?: string | undefined;

  /**
   * The onboarding status of this app's payment registration. It has the same value as `status`.
   * Present exactly when `paymentRegistrationId` is.
   * @public
   */
  paymentRegistrationStatus?: PaymentRegistrationStatus | undefined;

  /**
   * Whether a further app may bind to the app's payment registration, and if not, why. Present
   * exactly when paymentRegistrationId is.
   * @public
   */
  additionalAppEligibility?: AdditionalAppEligibility | undefined;

  /**
   * The seller's registered legal name.
   * @public
   */
  legalName?: string | undefined;

  /**
   * The seller's postal address.
   * @public
   */
  developerAddress?: DeveloperAddress | undefined;

  /**
   * The seller's tax registration number (for example, VAT, GST, or EIN).
   * @public
   */
  taxRegistrationNumber?: string | undefined;

  /**
   * Whether the seller registered as an individual or a registered business.
   * @public
   */
  businessType?: BusinessType | undefined;

  /**
   * The seller's primary contact email, read from the seller profile.
   * @public
   */
  email?: string | undefined;

  /**
   * The seller's support email address, displayed in the invoice footer.
   * @public
   */
  supportEmail?: string | undefined;

  /**
   * Customer-facing name (doing-business-as) shown to buyers on invoices, read from the seller profile.
   * @public
   */
  displayName?: string | undefined;

  /**
   * Customer-facing support phone number, read from the seller profile.
   * @public
   */
  supportPhone?: string | undefined;

  /**
   * The jurisdictions where the seller is registered to collect tax.
   * @public
   */
  taxRegistrations?: TaxRegistration[] | undefined;

  /**
   * The time the payment registration was created.
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The time the payment registration was last updated.
   * @public
   */
  updatedAt?: Date | undefined;
}

/**
 * One band of a tiered price or overage schedule: a unit range and the per-unit price that applies
 * within it.
 * @public
 */
export interface TierBand {
  /**
   * The first unit covered by this band.
   * @public
   */
  firstUnit: number | undefined;

  /**
   * The last unit covered by this band. Absent on the final, unbounded band.
   * @public
   */
  lastUnit?: number | undefined;

  /**
   * The per-unit price charged within this band.
   * @public
   */
  unitPrice: Price | undefined;
}

/**
 * A tiered overage schedule: how usage beyond a plan's included allowance is priced across bands.
 * @public
 */
export interface TieredOverage {
  /**
   * Whether the bands price graduated (each band's units at its own rate, summed) or volume (all
   * charged units at the rate of the band reached).
   * @public
   */
  semantics: TierSemantics | undefined;

  /**
   * The ordered price bands, from lowest units to highest.
   * @public
   */
  tiers: TierBand[] | undefined;
}

/**
 * A flat metric grant on a plan: a free allowance plus an optional overage policy for usage beyond
 * it. The flat arm of AppQuotaConfig.
 * @public
 */
export interface AppQuota {
  /**
   * The free allowance included with the plan for this metric.
   * @public
   */
  includedQuantity: number | undefined;

  /**
   * How usage beyond the included allowance is handled.
   * @public
   */
  overagePolicy?: OveragePolicy | undefined;

  /**
   * The per-unit price charged for usage beyond the included allowance under a fixed overage
   * policy.
   * @public
   */
  overagePrice?: Price | undefined;

  /**
   * The tiered overage schedule applied to usage beyond the included allowance under a tiered
   * overage policy.
   * @public
   */
  tieredOverage?: TieredOverage | undefined;

  /**
   * Usage at which further entitlement checks for this metric are denied, in whole units per
   * billing period, counting the included allowance. Must be at least includedQuantity (equal is
   * a hard stop at the allowance) and is allowed only on a grant that charges past its allowance.
   * Checked at entitlement time against usage already recorded; one allowed action's quantity is
   * not clamped. Prepaid usage-pack units sit outside it. One cap per billing period. Absent means
   * no cap.
   * @public
   */
  maxQuantity?: number | undefined;
}

/**
 * A tiered price schedule, selected by the `tiered` arm of `AppQuotaConfig`.
 * Bands count charged units past the free allowance, as TieredOverage bands do.
 * Unlike TieredOverage, which is an overage policy on a flat grant, this is the
 * metric's price model, and its free allowance (includedQuantity) is set
 * separately and may be 0 (tier-priced from the first unit). GRADUATED prices
 * the units within each band at that band's rate and sums; VOLUME prices every
 * charged unit at the rate of the highest band reached.
 * @public
 */
export interface TieredPrice {
  /**
   * Whether the bands price graduated (each band's units at its own rate,
   * summed) or volume (all charged units at the rate of the band reached).
   * @public
   */
  semantics: TierSemantics | undefined;

  /**
   * The ordered price bands, from lowest units to highest. Uses the same
   * TierBand shape (firstUnit/lastUnit/unitPrice) as tiered overage bands.
   * @public
   */
  tiers: TierBand[] | undefined;
}

/**
 * A metric grant priced by a tiered schedule (the `tiered` arm of `AppQuotaConfig`).
 * The free allowance (`includedQuantity`) is set separately from the price schedule and
 * may be 0 (tier-priced from the first charged unit). Carries no overage members: a
 * tiered grant is priced by its tiers, never by an overage policy. See TieredPrice.
 * @public
 */
export interface AppTieredQuota {
  /**
   * The free allowance included with the plan for this metric. May be 0, in which case the metric
   * is tier-priced from the first charged unit.
   * @public
   */
  includedQuantity: number | undefined;

  /**
   * The tiered price schedule applied to charged usage for this metric.
   * @public
   */
  tieredPrice: TieredPrice | undefined;

  /**
   * Usage at which further entitlement checks for this metric are denied, in whole units per
   * billing period, counting the included allowance. Must be at least includedQuantity (equal is
   * a hard stop at the allowance) and is allowed only on a grant that charges past its allowance.
   * Checked at entitlement time against usage already recorded; one allowed action's quantity is
   * not clamped. Prepaid usage-pack units sit outside it. One cap per billing period. Absent means
   * no cap.
   * @public
   */
  maxQuantity?: number | undefined;
}

/**
 * How one metric is priced on a plan: exactly one of a flat grant or a
 * tiered-priced grant. Both arms carry the free allowance (`includedQuantity`)
 * with the same meaning.
 * @public
 */
export type AppQuotaConfig =
  | AppQuotaConfig.FlatMember
  | AppQuotaConfig.TieredMember
  | AppQuotaConfig.$UnknownMember;

/**
 * @public
 */
export namespace AppQuotaConfig {
  /**
   * A flat grant: free allowance plus an optional overage policy.
   * @public
   */
  export interface FlatMember {
    flat: AppQuota;
    tiered?: never;
    $unknown?: never;
  }

  /**
   * A tiered-priced grant: free allowance plus a tier-ladder price schedule.
   * @public
   */
  export interface TieredMember {
    flat?: never;
    tiered: AppTieredQuota;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    flat?: never;
    tiered?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    flat: (value: AppQuota) => T;
    tiered: (value: AppTieredQuota) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Input for ArchiveMetric. This operation carries no scope selector: metric authoring always
 * addresses the live app. Metrics in the sandbox are read-only through this API. Read them with
 * GetMetric or ListMetrics using scope=sandbox or stage=DRAFT.
 * @public
 */
export interface ArchiveMetricRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the metric to archive.
   * @public
   */
  metricId: string | undefined;
}

/**
 * Output for ArchiveMetric. Echoes the archived metric's identifiers.
 * @public
 */
export interface ArchiveMetricResponse {
  /**
   * The ID of the app the archived metric belonged to.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the archived metric.
   * @public
   */
  metricId: string | undefined;
}

/**
 * An input field that failed validation, with the reason it failed.
 * @public
 */
export interface ValidationExceptionField {
  /**
   * The name of the input field that failed validation.
   * @public
   */
  name: string | undefined;

  /**
   * A human-readable description of why the field failed validation.
   * @public
   */
  message: string | undefined;
}

/**
 * Input for ArchivePlan. This operation carries no scope selector: plan authoring always addresses
 * the live app. Plans in the sandbox are read-only through this API. Read them with GetPlan or
 * ListPlans using scope=sandbox or stage=DRAFT.
 * @public
 */
export interface ArchivePlanRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The identifier of the plan. We generate this value when you create the plan. It is unique
   * within the app and is never reused. Treat it as opaque.
   * @public
   */
  planId: string | undefined;
}

/**
 * Output for ArchivePlan. Echoes the archived plan's identifiers.
 * @public
 */
export interface ArchivePlanResponse {
  /**
   * The ID of the app the archived plan belonged to.
   * @public
   */
  appId: string | undefined;

  /**
   * The server-generated identifier of the archived plan.
   * @public
   */
  planId: string | undefined;
}

/**
 * Input for CancelSubscription.
 * @public
 */
export interface CancelSubscriptionRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * An opaque identifier that you assign to an end user. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * The subscription's current effective time, as returned by GetSubscription, used as an optimistic-concurrency check. If GetSubscription
   * returns a pending change, pass `pendingChange.effectiveAt`; otherwise pass `subscription.effectiveAt`. This value does not choose when
   * the cancellation takes effect: a new cancellation takes effect at the end of the current billing period, returned as
   * `cancellationEffectiveAt`. If the subscription's effective time has changed since you read it (for example, because another plan change
   * was made), the value no longer matches and the request fails with ConflictException; call GetSubscription again and retry with the new
   * value. If the subscription is already cancelled or a cancellation is already scheduled, the request returns its current state and does
   * not compare this value.
   * @public
   */
  effectiveAt: Date | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * A user's subscription to a plan for an app.
 * @public
 */
export interface Subscription {
  /**
   * The ID of the app that the subscription belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The opaque end-user identifier that the subscription belongs to.
   * @public
   */
  userId: string | undefined;

  /**
   * The ID of the plan that the user is subscribed to.
   * @public
   */
  planId?: string | undefined;

  /**
   * The time when the subscription took effect.
   * @public
   */
  effectiveAt: Date | undefined;

  /**
   * The fixed reference instant the recurring billing cycle is measured from. It is set when the subscription first takes effect and stays
   * fixed as periods roll forward, so it is normally an older date than the current period — not the start of the current period. For the
   * end of the current cycle, use `currentPeriodEndsAt` on GetSubscriptionResponse (derived from this anchor and the billing cycle) rather
   * than this value.
   * @public
   */
  billingAnchorDate: Date | undefined;

  /**
   * The billing cycle of the subscription, such as monthly or annual.
   * @public
   */
  billingCycle?: BillingCycle | undefined;
}

/**
 * Output for CancelSubscription.
 * @public
 */
export interface CancelSubscriptionResponse {
  /**
   * The subscription as it stands after the cancellation is scheduled.
   * @public
   */
  subscription: Subscription | undefined;

  /**
   * The time when the cancellation takes effect, at the end of the current billing period. The subscription remains active until this time.
   * @public
   */
  cancellationEffectiveAt: Date | undefined;
}

/**
 * Cost-tracking configuration sent on CreateApp or UpdateApp.
 * @public
 */
export interface CostTrackingConfiguration {
  /**
   * The ARN of an IAM role that AWS App Monetization assumes in your account to create and manage
   * the AWS Data Exports export for this app. The role must be in your account and partition, and
   * its name (after any path) must start with AppMonetizationCostTracking. You need iam:PassRole
   * on it. Its trust policy must allow appmonetization.amazonaws.com to assume it, with conditions
   * that pin aws:SourceAccount to your account ID and aws:SourceArn to your account's apps
   * (arn:aws:appmonetization:&lt;Region&gt;:&lt;account&gt;:apps/*). The setup runs in the background after the
   * call returns, and cost data starts arriving within 24-48 hours. Calling UpdateApp with a role
   * again re-runs the setup. A CreateApp retry with the same clientToken must carry the same
   * role: a different role, or a role added or dropped, fails with IdempotencyConflictException.
   * @public
   */
  roleArn: string | undefined;
}

/**
 * Input for CreateApp.
 * @public
 */
export interface CreateAppRequest {
  /**
   * A human-readable display name for the app.
   * @public
   */
  name: string | undefined;

  /**
   * A longer description of what the app does.
   * @public
   */
  description?: string | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, the service ignores the request, but does
   * not return an error.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Optional tags to add to the app when it is created. To add tags when you create the app, you
   * must also have permission for appmonetization:TagResource.
   * @public
   */
  tags?: Record<string, string> | undefined;

  /**
   * Optional cost-tracking configuration: the IAM role AWS App Monetization uses to track this
   * app's AWS costs. To pass a role, you must have permission for iam:PassRole on it.
   * @public
   */
  costTracking?: CostTrackingConfiguration | undefined;
}

/**
 * Output for CreateApp.
 * @public
 */
export interface CreateAppResponse {
  /**
   * The created app, carrying its service-assigned appId and initial status. On an idempotent
   * replay with the same clientToken, this is the app the original call created.
   * @public
   */
  app: App | undefined;
}

/**
 * Input for CreateAppPaymentRegistration. Carries the seller's legal, tax, and contact details used
 * to set up payment collection. Several fields are personally identifiable.
 * @public
 */
export interface CreateAppPaymentRegistrationRequest {
  /**
   * The ID of the app being registered for payment.
   * @public
   */
  appId: string | undefined;

  /**
   * Your registered legal name.
   * @public
   */
  legalName?: string | undefined;

  /**
   * Your business address.
   * @public
   */
  developerAddress?: DeveloperAddress | undefined;

  /**
   * Your tax registration number (for example, VAT, GST, or EIN).
   * @public
   */
  taxRegistrationNumber?: string | undefined;

  /**
   * Whether the seller is an individual or a registered business.
   * @public
   */
  businessType?: BusinessType | undefined;

  /**
   * Your primary contact email for this registration, distinct from supportEmail (the address shown to customers). If you omit it, AWS App
   * Monetization uses supportEmail.
   * @public
   */
  email?: string | undefined;

  /**
   * Your support email address, displayed in the invoice footer.
   * @public
   */
  supportEmail?: string | undefined;

  /**
   * Customer-facing name (doing-business-as) shown to buyers on invoices, distinct from legalName.
   * @public
   */
  displayName?: string | undefined;

  /**
   * Customer-facing support phone number shown to buyers on invoices.
   * @public
   */
  supportPhone?: string | undefined;

  /**
   * Logo printed on the seller's invoices: raw PNG or JPEG bytes, up to 100 KiB. The image type is
   * detected from the bytes. Write-only: the logo is not returned by GetAppPaymentRegistration.
   * @public
   */
  invoiceLogo?: Uint8Array | undefined;

  /**
   * The jurisdictions where the seller is registered to collect tax.
   * @public
   */
  taxRegistrations?: TaxRegistration[] | undefined;

  /**
   * The URL the seller's browser is redirected to after completing hosted registration.
   * @public
   */
  returnUrl: string | undefined;

  /**
   * The URL the seller's browser is redirected to if the hosted registration session expires.
   * @public
   */
  refreshUrl: string | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one time.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for CreateAppPaymentRegistration.
 * @public
 */
export interface CreateAppPaymentRegistrationResponse {
  /**
   * The hosted URL the seller opens to finish entering payment and tax details.
   * @public
   */
  registrationUrl: string | undefined;

  /**
   * The time the registration URL expires.
   * @public
   */
  expiresAt: Date | undefined;
}

/**
 * Input for CreateBillingPortalSession.
 * @public
 */
export interface CreateBillingPortalSessionRequest {
  /**
   * The ID of the app the portal is for.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the end user the portal is for. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * A URL in your app. A plan checkout started from the portal doesn't redirect here: after
   * payment, the buyer returns to the portal's My subscription page. Bound into the session and
   * reused for every checkout the buyer launches from the portal.
   * @public
   */
  returnUrl: string | undefined;

  /**
   * A URL in your app. A plan checkout started from the portal doesn't redirect here: if the
   * buyer cancels, they return to the portal's plans page. Bound into the session alongside
   * returnUrl.
   * @public
   */
  refreshUrl: string | undefined;

  /**
   * The lifetime of the hosted session, in seconds, counted from this call. Omit to use the
   * service default. It does not set how long billingPortalUrl works; see expiresAt.
   * @public
   */
  sessionDurationSeconds?: number | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than
   * one time. If this token matches a previous request, the service ignores the request but
   * does not return an error.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for CreateBillingPortalSession.
 * @public
 */
export interface CreateBillingPortalSessionResponse {
  /**
   * The URL of the billing portal page to redirect the end user's browser to. The URL carries
   * a short-lived session token or a single-use link in its fragment. The link works once,
   * until expiresAt or the end of the session if sooner.
   * @public
   */
  billingPortalUrl: string | undefined;

  /**
   * The billing portal session token carried in the fragment of billingPortalUrl. Absent when
   * billingPortalUrl carries a single-use link instead.
   * @public
   */
  sessionToken?: string | undefined;

  /**
   * The time when the single-use link in `billingPortalUrl` expires, 10 minutes after it was
   * created. After this time the URL no longer works and you must create a new session.
   * @public
   */
  expiresAt: Date | undefined;

  /**
   * A short-lived token that authorizes updates to the buyer profile from the billing portal.
   * Returned only with sessionToken.
   * @public
   */
  manageToken?: string | undefined;
}

/**
 * A single predicate that selects which events contribute to a metric.
 * @public
 */
export interface MetricFilter {
  /**
   * The event property key the filter is evaluated against.
   * @public
   */
  field: string | undefined;

  /**
   * The comparison operator (EQUALS, NOT_EQUALS, IN, or NOT_IN).
   * @public
   */
  operator: FilterOperator | undefined;

  /**
   * The values the field is compared against.
   * @public
   */
  values: string[] | undefined;
}

/**
 * The definition of how raw events are aggregated into a metric: which events to include (filters),
 * how to combine them (function and functionField), how to group them, and over what period.
 * @public
 */
export interface MetricDefinition {
  /**
   * The predicates selecting which events contribute to the metric. Combined with logical AND.
   * @public
   */
  filters: MetricFilter[] | undefined;

  /**
   * The aggregation function applied to matching events (SUM, COUNT, or MAX).
   * @public
   */
  function: AggregationFunction | undefined;

  /**
   * The event property key the aggregation function operates on. Required for SUM and MAX; ignored
   * for COUNT.
   * @public
   */
  functionField?: string | undefined;

  /**
   * The event fields to group aggregated results by.
   * @public
   */
  groupBy: string[] | undefined;

  /**
   * The reset or rollup period for the aggregation.
   * @public
   */
  period: PeriodType | undefined;
}

/**
 * Input for CreateMetric. This operation carries no scope selector: metric authoring always
 * addresses the live app. The sandbox always runs the live app's draft, so its metrics are
 * read-only through this API. Read them with GetMetric or ListMetrics using scope=sandbox or
 * stage=DRAFT.
 * @public
 */
export interface CreateMetricRequest {
  /**
   * The ID of the app the metric belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * A human-readable display name for the metric (for example, `Riddles Solved`).
   * @public
   */
  name: string | undefined;

  /**
   * A description of what the metric measures.
   * @public
   */
  description: string | undefined;

  /**
   * The event type this metric aggregates. Must match the eventType sent on PutEvent.
   * @public
   */
  eventType: string | undefined;

  /**
   * The unit of measure for the metric (for example, "requests" or "tokens").
   * @public
   */
  unitName: string | undefined;

  /**
   * The aggregation definition: filters, aggregation function, grouping, and period.
   * @public
   */
  definition: MetricDefinition | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, the service ignores the request but does not
   * return an error.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Optional tags to add to the metric when it is created. Tagging on create also requires
   * permission for appmonetization:TagResource.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * A usage metric definition for an app. Metrics aggregate raw usage events (by event type) into a
 * metered quantity used for quota enforcement and usage-based billing.
 * @public
 */
export interface Metric {
  /**
   * The ID of the app the metric belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the metric. We assign this value when you create the metric; it is unique within
   * the app. Treat it as opaque.
   * @public
   */
  metricId: string | undefined;

  /**
   * A human-readable display name for the metric.
   * @public
   */
  name: string | undefined;

  /**
   * A description of what the metric measures.
   * @public
   */
  description: string | undefined;

  /**
   * The event type this metric aggregates.
   * @public
   */
  eventType: string | undefined;

  /**
   * The unit of measure for the metric.
   * @public
   */
  unitName: string | undefined;

  /**
   * The aggregation definition: filters, aggregation function, grouping, and period.
   * @public
   */
  definition: MetricDefinition | undefined;

  /**
   * The Amazon Resource Name (ARN) of the metric. Output only.
   * @public
   */
  arn?: string | undefined;

  /**
   * The offering stage this metric was read from: DRAFT or PUBLISHED. Present on metric reads;
   * absent on write responses.
   * @public
   */
  stage?: PlanStage | undefined;
}

/**
 * Output for CreateMetric.
 * @public
 */
export interface CreateMetricResponse {
  /**
   * The newly created metric, in the app's draft. It goes live on the next app-level PublishDraft.
   * @public
   */
  metric: Metric | undefined;
}

/**
 * A single line in a one-time purchase cart: the one-time price to buy and how many units.
 * @public
 */
export interface CheckoutItem {
  /**
   * The id of the one-time price to buy.
   * @public
   */
  oneTimePriceId: string | undefined;

  /**
   * The number of units of the one-time price to buy.
   * @public
   */
  quantity?: number | undefined;
}

/**
 * Input for CreateOneTimeCheckoutSession.
 * @public
 */
export interface CreateOneTimeCheckoutSessionRequest {
  /**
   * The ID of the app the purchase is for.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the end user making the purchase. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * The purchasables to buy. Each line is a usage pack or add-on and the number of units to
   * buy.
   * @public
   */
  items: CheckoutItem[] | undefined;

  /**
   * The URL the buyer's browser is sent to after they complete payment at checkout (the
   * checkout page's success-redirect target). A one-time purchase always requires payment, so
   * there is no cancel-redirect field on this operation.
   * @public
   */
  returnUrl: string | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than
   * one time. If this token matches a previous request, the service ignores the request but
   * does not return an error.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for CreateOneTimeCheckoutSession. A one-time purchase always requires payment, so the
 * response always carries a checkout URL.
 * @public
 */
export interface CreateOneTimeCheckoutSessionResponse {
  /**
   * An absolute HTTP or HTTPS URL the buyer's browser is redirected to in order to complete
   * payment.
   * @public
   */
  checkoutUrl: string | undefined;

  /**
   * The time when the checkout session expires.
   * @public
   */
  expiresAt: Date | undefined;

  /**
   * The ID of the created checkout session.
   * @public
   */
  checkoutSessionId: string | undefined;
}

/**
 * The definition of a one-time price, including its display name, price, and the metric capacity each purchase credits.
 * @public
 */
export interface OneTimePriceDefinition {
  /**
   * A human-readable display name for the one-time price.
   * @public
   */
  name: string | undefined;

  /**
   * The amount and currency charged for one purchase of the one-time price.
   * @public
   */
  price: Price | undefined;

  /**
   * The metric one purchase credits.
   * @public
   */
  metricId: string | undefined;

  /**
   * The units of metricId one purchase credits.
   * @public
   */
  capacity: number | undefined;
}

/**
 * Input for CreateOneTimePrice.
 * @public
 */
export interface CreateOneTimePriceRequest {
  /**
   * The ID of the app the one-time price belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The definition of the one-time price to create, including its display name, price, metric, and credited capacity.
   * @public
   */
  definition: OneTimePriceDefinition | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous
   * request, the service ignores the request but does not return an error.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Optional tags to add to the one-time price when it is created. Tagging on create also requires
   * permission for appmonetization:TagResource.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * A one-time price for an app: a usage pack a buyer can purchase once to credit a metric.
 * @public
 */
export interface OneTimePrice {
  /**
   * The Amazon Resource Name (ARN) of the one-time price.
   * @public
   */
  arn?: string | undefined;

  /**
   * The ID of the app the one-time price belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The service-assigned ID of the one-time price.
   * @public
   */
  oneTimePriceId: string | undefined;

  /**
   * The definition of the one-time price, including its display name, price, metric, and credited capacity.
   * @public
   */
  definition: OneTimePriceDefinition | undefined;

  /**
   * The offering stage the one-time price was read from.
   * @public
   */
  stage?: PlanStage | undefined;
}

/**
 * Output for CreateOneTimePrice.
 * @public
 */
export interface CreateOneTimePriceResponse {
  /**
   * The newly created one-time price.
   * @public
   */
  oneTimePrice: OneTimePrice | undefined;
}

/**
 * How a plan reacts to a failed recurring payment. Each member falls back to the service-wide
 * default when absent.
 * @public
 */
export interface PaymentFailurePolicy {
  /**
   * The total number of payment attempts for a failed recurring payment, including the first
   * attempt, before the failure is final. For example, 3 means the first attempt and up to 2
   * retries.
   * @public
   */
  retryAttempts?: number | undefined;

  /**
   * The number of days over which to retry a failed recurring payment.
   * @public
   */
  retryWindowDays?: number | undefined;

  /**
   * Plan to move the subscriber to once the attempts are exhausted.
   * @public
   */
  downgradeToPlanId?: string | undefined;
}

/**
 * What a plan sells: its price, billing cycle and included usage. A plan has no spend limit:
 * overage past the included usage is billed without a cap.
 * @public
 */
export interface PlanDefinition {
  /**
   * A human-readable display name for the plan.
   * @public
   */
  name: string | undefined;

  /**
   * A human-readable description of the plan.
   * @public
   */
  description?: string | undefined;

  /**
   * How often the plan bills.
   * @public
   */
  billingCycle: BillingCycle | undefined;

  /**
   * The recurring subscription price charged each billing cycle.
   * @public
   */
  subscriptionPrice: Price | undefined;

  /**
   * The usage quotas included with the plan, keyed by metric ID. Each entry prices one metric with
   * either a flat grant or a tiered-priced grant.
   * @public
   */
  includedQuotas?: Record<string, AppQuotaConfig> | undefined;

  /**
   * The product tax code for the plan's price. See ProductTaxCode.
   * @public
   */
  taxCode?: string | undefined;

  /**
   * How the plan handles a failed recurring payment.
   * @public
   */
  paymentFailurePolicy?: PaymentFailurePolicy | undefined;
}

/**
 * Input for CreatePlan. This operation carries no scope selector: plan authoring always addresses
 * the live app. The sandbox always runs the live app's draft, so its plans are read-only through
 * this API. Read them with GetPlan or ListPlans using scope=sandbox or stage=DRAFT.
 * @public
 */
export interface CreatePlanRequest {
  /**
   * The ID of the app the plan belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The pricing and packaging definition for the plan. The plan's identifier is not supplied here:
   * CreatePlan mints a server-generated planId and returns it on the created plan.
   * @public
   */
  definition: PlanDefinition | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, the service ignores the request but does not
   * return an error.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Optional tags to add to the plan when it is created. Tagging on create also requires
   * permission for appmonetization:TagResource.
   * @public
   */
  tags?: Record<string, string> | undefined;
}

/**
 * A pricing plan for an app. Users subscribe to published plans; a plan bundles a subscription price
 * and billing cycle with included usage quotas.
 * @public
 */
export interface Plan {
  /**
   * The ID of the app the plan belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The identifier of the plan. AWS App Monetization generates this value when the plan is
   * created. It is unique within the app and is never reused. Treat it as opaque.
   * @public
   */
  planId: string | undefined;

  /**
   * The plan's pricing and packaging definition.
   * @public
   */
  definition: PlanDefinition | undefined;

  /**
   * The offering stage the plan was read from.
   * @public
   */
  stage?: PlanStage | undefined;

  /**
   * The time the plan was created.
   * @public
   */
  createdAt?: Date | undefined;

  /**
   * The time the plan was last updated.
   * @public
   */
  updatedAt?: Date | undefined;

  /**
   * The Amazon Resource Name (ARN) of the plan.
   * @public
   */
  arn?: string | undefined;
}

/**
 * Output for CreatePlan.
 * @public
 */
export interface CreatePlanResponse {
  /**
   * The newly created plan, carrying its server-generated planId. It exists on the draft (DRAFT)
   * offering until it is published.
   * @public
   */
  plan: Plan | undefined;
}

/**
 * Input for CreateSubscriptionCheckoutSession.
 * @public
 */
export interface CreateSubscriptionCheckoutSessionRequest {
  /**
   * The ID of the app the subscription is for.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the end user being subscribed. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * The plan to subscribe to or change to. Absent to open the hosted pricing page for the
   * buyer to choose; the response then carries planSelectionRequired.pricingUrl.
   * @public
   */
  planId?: string | undefined;

  /**
   * The URL the buyer's browser is sent to after they complete payment at checkout. If the
   * buyer is sent to a hosted checkout page, this is that page's success-redirect target. If you
   * omit `planId`, the buyer chooses a plan on a hosted pricing page. After that checkout, the
   * buyer returns to the hosted pages, not to this URL.
   * @public
   */
  returnUrl: string | undefined;

  /**
   * The URL the buyer's browser is sent to if they cancel or abandon the hosted checkout page
   * without completing payment (the checkout page's cancel-redirect target). Point it at a page
   * where the buyer can retry. If you omit `planId`, the buyer chooses a plan on a hosted pricing
   * page. After that checkout, the buyer returns to the hosted pages, not to this URL.
   * @public
   */
  refreshUrl: string | undefined;

  /**
   * The lifetime of the hosted session, in seconds, counted from this call. Omit to use the
   * service default. It does not set how long pricingUrl works; see expiresAt.
   * @public
   */
  sessionDurationSeconds?: number | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than
   * one time. If this token matches a previous request, the service ignores the request but
   * does not return an error.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * A no-payment plan change and when it takes effect.
 * @public
 */
export interface SubscriptionChange {
  /**
   * The instant the change takes effect: a future period boundary for a scheduled downgrade,
   * or now for a change applied immediately or a no-op.
   * @public
   */
  effectiveAt: Date | undefined;
}

/**
 * A hosted checkout the buyer must complete to pay for a plan.
 * @public
 */
export interface CheckoutRedirect {
  /**
   * An absolute HTTP or HTTPS URL the buyer's browser is redirected to in order to complete
   * payment.
   * @public
   */
  checkoutUrl: string | undefined;

  /**
   * The time when the checkout session expires.
   * @public
   */
  expiresAt: Date | undefined;
}

/**
 * A redirect to the hosted pricing page for the buyer to select a plan.
 * @public
 */
export interface PlanSelectionRedirect {
  /**
   * A hosted pricing page URL that carries a session token or a single-use link in its
   * fragment. The link works once, until expiresAt or the end of the session if sooner.
   * @public
   */
  pricingUrl: string | undefined;

  /**
   * The checkout session token carried in the fragment of pricingUrl. Absent when pricingUrl
   * carries a single-use link instead.
   * @public
   */
  sessionToken?: string | undefined;

  /**
   * The time when the single-use link in `pricingUrl` expires, 10 minutes after it was created.
   * @public
   */
  expiresAt?: Date | undefined;
}

/**
 * The outcome of a subscription checkout. Exactly one member is set.
 * @public
 */
export type CheckoutOutcome =
  | CheckoutOutcome.PaymentNotRequiredMember
  | CheckoutOutcome.PaymentRequiredMember
  | CheckoutOutcome.PlanSelectionRequiredMember
  | CheckoutOutcome.$UnknownMember;

/**
 * @public
 */
export namespace CheckoutOutcome {
  /**
   * The money must be collected (an upgrade with an amount due now, or a paid target that
   * needs a card captured). Redirect the buyer to checkoutUrl.
   * @public
   */
  export interface PaymentRequiredMember {
    paymentRequired: CheckoutRedirect;
    paymentNotRequired?: never;
    planSelectionRequired?: never;
    $unknown?: never;
  }

  /**
   * The plan change needs no payment: a scheduled downgrade (effectiveAt is the next period
   * boundary) or a change applied immediately or a no-op (effectiveAt is now).
   * @public
   */
  export interface PaymentNotRequiredMember {
    paymentRequired?: never;
    paymentNotRequired: SubscriptionChange;
    planSelectionRequired?: never;
    $unknown?: never;
  }

  /**
   * The buyer must select a plan on the hosted pricing page at pricingUrl before checkout can
   * proceed, because no planId was supplied.
   * @public
   */
  export interface PlanSelectionRequiredMember {
    paymentRequired?: never;
    paymentNotRequired?: never;
    planSelectionRequired: PlanSelectionRedirect;
    $unknown?: never;
  }

  /**
   * @public
   */
  export interface $UnknownMember {
    paymentRequired?: never;
    paymentNotRequired?: never;
    planSelectionRequired?: never;
    $unknown: [string, any];
  }

  /**
   * @deprecated unused in schema-serde mode.
   *
   */
  export interface Visitor<T> {
    paymentRequired: (value: CheckoutRedirect) => T;
    paymentNotRequired: (value: SubscriptionChange) => T;
    planSelectionRequired: (value: PlanSelectionRedirect) => T;
    _: (name: string, value: any) => T;
  }
}

/**
 * Output for CreateSubscriptionCheckoutSession.
 * @public
 */
export interface CreateSubscriptionCheckoutSessionResponse {
  /**
   * The outcome of the request. Exactly one member of the union is set.
   * @public
   */
  outcome: CheckoutOutcome | undefined;
}

/**
 * Input for DeleteApp.
 * @public
 */
export interface DeleteAppRequest {
  /**
   * The ID of the app to delete. You can identify the app by either its ID or its Amazon
   * Resource Name (ARN). If you provide both, they must refer to the same app.
   * @public
   */
  appId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the app. You can identify the app by either its ID or its
   * ARN. If you provide both, they must refer to the same app. A sandbox ARN names the app's
   * sandbox; if you also send scope, the two must name the same environment.
   * @public
   */
  identifier?: string | undefined;

  /**
   * The environment to act on: live or sandbox. Optional. You can name the environment with this
   * member, with a sandbox resource ARN, or both; if you send both they must name the same
   * environment, or the request is rejected.
   * @public
   */
  scope?: RequestScope | undefined;
}

/**
 * Output for DeleteApp.
 * @public
 */
export interface DeleteAppResponse {
  /**
   * The ID of the deleted app.
   * @public
   */
  appId: string | undefined;

  /**
   * The resource status after deletion.
   * @public
   */
  status: AppStatus | undefined;

  /**
   * The resource ARN of the deleted app.
   * @public
   */
  arn?: string | undefined;
}

/**
 * Input for DeleteOneTimePrice.
 * @public
 */
export interface DeleteOneTimePriceRequest {
  /**
   * The ID of the app the one-time price belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the one-time price to delete.
   * @public
   */
  oneTimePriceId: string | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous
   * request, the service ignores the request but does not return an error.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Output for DeleteOneTimePrice.
 * @public
 */
export interface DeleteOneTimePriceResponse {}

/**
 * Input for DeleteThirdPartyCost. This operation carries no scope selector: it always addresses the
 * live app. Third-party cost is app-level configuration and is not scoped to the sandbox.
 * @public
 */
export interface DeleteThirdPartyCostRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the cost to remove.
   * @public
   */
  costId: string | undefined;
}

/**
 * Output for DeleteThirdPartyCost.
 * @public
 */
export interface DeleteThirdPartyCostResponse {}

/**
 * Input for GetApp.
 * @public
 */
export interface GetAppRequest {
  /**
   * The ID of the app to read. You can identify the app by either its ID or its Amazon Resource
   * Name (ARN). If you provide both, they must refer to the same app.
   * @public
   */
  appId: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the app. You can identify the app by either its ID or its
   * ARN. If you provide both, they must refer to the same app. A sandbox ARN names the app's
   * sandbox; if you also send scope, the two must name the same environment.
   * @public
   */
  identifier?: string | undefined;

  /**
   * The environment to act on: live or sandbox. Optional. You can name the environment with this
   * member, with a sandbox resource ARN, or both; if you send both they must name the same
   * environment, or the request is rejected.
   * @public
   */
  scope?: RequestScope | undefined;
}

/**
 * Output for GetApp.
 * @public
 */
export interface GetAppResponse {
  /**
   * The requested app.
   * @public
   */
  app: App | undefined;
}

/**
 * Input for GetAppInfraCostSummary.
 * @public
 */
export interface GetAppInfraCostSummaryRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * Start of the reporting window.
   * @public
   */
  startedAt: Date | undefined;

  /**
   * End of the reporting window. Must be after startedAt, at most 720 hours after it,
   * and not in the future.
   * @public
   */
  endedAt: Date | undefined;

  /**
   * Specifies which cost data to return.
   * @public
   */
  costType: CostType | undefined;

  /**
   * The breakdown dimension. Defaults to SERVICE when omitted.
   * @public
   */
  groupBy?: InfraCostSummaryDimension | undefined;

  /**
   * Filter constraints keyed by dimension. A filter dimension may differ from groupBy.
   * @public
   */
  filterBy?: Partial<Record<InfraCostSummaryDimension, string[]>> | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * A cost total for a single value of the groupBy dimension.
 * @public
 */
export interface CostGroup {
  /**
   * The value of the groupBy dimension for this row.
   * @public
   */
  key: string | undefined;

  /**
   * The cost attributed to this group.
   * @public
   */
  cost: string | undefined;
}

/**
 * Output for GetAppInfraCostSummary.
 * @public
 */
export interface GetAppInfraCostSummaryResponse {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The cost data that this summary reflects (echoes the request).
   * @public
   */
  costType: CostType | undefined;

  /**
   * The ISO 4217 currency code of the cost amounts.
   * @public
   */
  currency: Currency | undefined;

  /**
   * The dimension that the summary is grouped by.
   * @public
   */
  groupBy: InfraCostSummaryDimension | undefined;

  /**
   * The total cost for the window.
   * @public
   */
  total: string | undefined;

  /**
   * One row per value of the groupBy dimension (cost per service, user, or UTC day).
   * @public
   */
  groups: CostGroup[] | undefined;

  /**
   * Start of the reporting window the summary covers.
   * @public
   */
  startedAt: Date | undefined;

  /**
   * End of the reporting window the summary covers.
   * @public
   */
  endedAt: Date | undefined;

  /**
   * The time the summary was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Input for GetAppPaymentRegistration.
 * @public
 */
export interface GetAppPaymentRegistrationRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for GetAppPaymentRegistration.
 * @public
 */
export interface GetAppPaymentRegistrationResponse {
  /**
   * The app's current payment registration.
   * @public
   */
  appPaymentRegistration: AppPaymentRegistration | undefined;
}

/**
 * Input for GetAppRevenueSummary.
 * @public
 */
export interface GetAppRevenueSummaryRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The billing period, in "YYYY-MM" form. Defaults to the current month when omitted.
   * @public
   */
  period?: string | undefined;

  /**
   * The breakdown dimension. Defaults to PLAN when omitted.
   * @public
   */
  groupBy?: RevenueSummaryDimension | undefined;

  /**
   * Filter constraints keyed by dimension. A filter dimension may differ from groupBy.
   * @public
   */
  filterBy?: Partial<Record<RevenueSummaryDimension, string[]>> | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * A revenue breakdown for a single value of the groupBy dimension.
 * @public
 */
export interface RevenueGroup {
  /**
   * The value of the groupBy dimension for this row.
   * @public
   */
  key: string | undefined;

  /**
   * The number of users attributed to this group.
   * @public
   */
  users?: number | undefined;

  /**
   * The subscription revenue for this group.
   * @public
   */
  subscriptionRevenue: string | undefined;

  /**
   * The usage-based revenue for this group.
   * @public
   */
  usageRevenue: string | undefined;

  /**
   * The total revenue for this group.
   * @public
   */
  totalRevenue: string | undefined;
}

/**
 * Output for GetAppRevenueSummary.
 * @public
 */
export interface GetAppRevenueSummaryResponse {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The billing period, in "YYYY-MM" form, that the summary covers.
   * @public
   */
  period: string | undefined;

  /**
   * The ISO 4217 currency code of the revenue amounts.
   * @public
   */
  currency: Currency | undefined;

  /**
   * The dimension that the summary is grouped by.
   * @public
   */
  groupBy: RevenueSummaryDimension | undefined;

  /**
   * The total revenue for the period, as the sum of subscription and usage revenue.
   * @public
   */
  totalRevenue: string | undefined;

  /**
   * The subscription revenue for the period.
   * @public
   */
  subscriptionRevenue: string | undefined;

  /**
   * The usage-based revenue for the period.
   * @public
   */
  usageRevenue: string | undefined;

  /**
   * One row per value of the groupBy dimension (revenue per plan).
   * @public
   */
  groups: RevenueGroup[] | undefined;

  /**
   * The time the summary was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Input for GetAppSubscriptionSummary.
 * @public
 */
export interface GetAppSubscriptionSummaryRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The breakdown dimension. Defaults to STATUS when omitted.
   * @public
   */
  groupBy?: SubscriptionSummaryDimension | undefined;

  /**
   * Filter constraints keyed by dimension. A filter dimension may differ from groupBy.
   * @public
   */
  filterBy?: Partial<Record<SubscriptionSummaryDimension, string[]>> | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * A subscriber count for a single value of the groupBy dimension.
 * @public
 */
export interface SubscriptionGroup {
  /**
   * The value of the groupBy dimension for this row.
   * @public
   */
  key: string | undefined;

  /**
   * The number of subscribers in this group.
   * @public
   */
  count: number | undefined;
}

/**
 * Output for GetAppSubscriptionSummary.
 * @public
 */
export interface GetAppSubscriptionSummaryResponse {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The dimension that the summary is grouped by.
   * @public
   */
  groupBy: SubscriptionSummaryDimension | undefined;

  /**
   * The total number of subscribers across the app.
   * @public
   */
  totalSubscribers: number | undefined;

  /**
   * One row per value of the groupBy dimension (subscriber count per status or per plan).
   * @public
   */
  groups: SubscriptionGroup[] | undefined;

  /**
   * The time the summary was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Input for GetAppUsageSummary.
 * @public
 */
export interface GetAppUsageSummaryRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * Start of the reporting window.
   * @public
   */
  startedAt: Date | undefined;

  /**
   * End of the reporting window. Must be after startedAt, at most 720 hours after it,
   * and not in the future.
   * @public
   */
  endedAt: Date | undefined;

  /**
   * The breakdown dimension. Defaults to METRIC when omitted.
   * @public
   */
  groupBy?: UsageSummaryDimension | undefined;

  /**
   * Filter constraints keyed by dimension. A filter dimension may differ from groupBy.
   * @public
   */
  filterBy?: Partial<Record<UsageSummaryDimension, string[]>> | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * A usage total for a single value of the groupBy dimension.
 * @public
 */
export interface UsageGroup {
  /**
   * The value of the groupBy dimension for this row.
   * @public
   */
  key: string | undefined;

  /**
   * The name of the metric, when the summary is grouped by metric.
   * @public
   */
  metricName?: string | undefined;

  /**
   * The number of usage events in this group.
   * @public
   */
  usage: number | undefined;
}

/**
 * Output for GetAppUsageSummary.
 * @public
 */
export interface GetAppUsageSummaryResponse {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The dimension that the summary is grouped by.
   * @public
   */
  groupBy: UsageSummaryDimension | undefined;

  /**
   * The total number of usage events counted across the window.
   * @public
   */
  totalEvents: number | undefined;

  /**
   * One row per value of the groupBy dimension (usage per metric, user, or UTC day).
   * @public
   */
  groups: UsageGroup[] | undefined;

  /**
   * Start of the reporting window the summary covers.
   * @public
   */
  startedAt: Date | undefined;

  /**
   * End of the reporting window the summary covers.
   * @public
   */
  endedAt: Date | undefined;

  /**
   * The time the summary was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Input for GetEntitlementDecision.
 * @public
 */
export interface GetEntitlementDecisionRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * An opaque identifier that you assign to an end user. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * The type of action the user is attempting, used to determine the applicable plan capability and quota. Use the same event type you will
   * send on the event.
   * @public
   */
  eventType: string | undefined;

  /**
   * The environment of the app that this operation applies to. Specify live to use the live app, or sandbox to use the app's isolated test
   * environment.
   * @public
   */
  scope: RequestScope | undefined;

  /**
   * The number of units the pending action will consume, as a non-negative decimal string (the same Quantity shape PutEvent uses). Send the
   * real amount if known, otherwise your best upper estimate (for example a request's max tokens). Used when a metric counts events or sums
   * or maxes the event quantity itself. The decision is DENY when usage already reached the limit, or when folding this event in would push
   * it past (SUM and COUNT add the increment; MAX takes the larger of current usage and the increment).
   * @public
   */
  quantity: string | undefined;

  /**
   * The same event properties you will send on the event. Each metric's filter is applied to them, and a summed or maxed field value is
   * read from them. Omit them or send \{\} when the event has none; a metric that sums or maxes a property then rejects the check, as
   * PutEvent rejects the event. Do not include personally identifiable or otherwise sensitive data in these values.
   * @public
   */
  properties?: Record<string, string> | undefined;
}

/**
 * The quota status of a single metric for the period.
 * @public
 */
export interface EntitlementMetricStatus {
  /**
   * The ID of the metric.
   * @public
   */
  metricId: string | undefined;

  /**
   * The quantity of the metric already used in the current period.
   * @public
   */
  usedQuantity: number | undefined;

  /**
   * The quantity included for the period, prorated after a mid-period plan change. Only metrics
   * with a limit are listed.
   * @public
   */
  includedQuantity: number | undefined;

  /**
   * max(0, includedQuantity - usedQuantity).
   * @public
   */
  remainingQuantity: number | undefined;
}

/**
 * The reason behind an entitlement decision.
 * @public
 */
export interface EntitlementReason {
  /**
   * The category of the reason for the decision.
   * @public
   */
  category: EntitlementReasonCategory | undefined;

  /**
   * The specific reason code for the decision.
   * @public
   */
  code: EntitlementReasonCode | undefined;
}

/**
 * Output for GetEntitlementDecision.
 * @public
 */
export interface GetEntitlementDecisionResponse {
  /**
   * The decision indicating whether the user may perform the action.
   * @public
   */
  decision: EntitlementDecision | undefined;

  /**
   * The reason behind the decision.
   * @public
   */
  reason: EntitlementReason | undefined;

  /**
   * The ID of the plan the decision was evaluated against, when the user has a subscription.
   * @public
   */
  planId?: string | undefined;

  /**
   * The per-metric quota status relevant to the decision.
   * @public
   */
  metrics?: EntitlementMetricStatus[] | undefined;
}

/**
 * Input for GetMetric.
 * @public
 */
export interface GetMetricRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the metric to retrieve.
   * @public
   */
  metricId: string | undefined;

  /**
   * The offering stage to read the metric from: DRAFT (the latest draft) or PUBLISHED (the offering
   * customers see). Absent: PUBLISHED when scope=live, DRAFT when scope=sandbox.
   * @public
   */
  stage?: PlanStage | undefined;

  /**
   * Required. The environment: live or sandbox. live reads the published offering by default;
   * sandbox reads the app's draft.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for GetMetric.
 * @public
 */
export interface GetMetricResponse {
  /**
   * The requested metric.
   * @public
   */
  metric: Metric | undefined;
}

/**
 * Input for GetMetricUsage.
 * @public
 */
export interface GetMetricUsageRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The end user whose usage is read. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * Inclusive start of the reporting window (half-open [startedAt, endedAt)).
   * @public
   */
  startedAt: Date | undefined;

  /**
   * Exclusive end of the reporting window. Must be after startedAt; the window may span at
   * most 744 hours (31 days, the longest monthly billing period). Must not be in the future
   * beyond a small clock-skew allowance.
   * @public
   */
  endedAt: Date | undefined;

  /**
   * Required. The environment: live or sandbox. sandbox reads the app's isolated test
   * environment. Usage is kept separately per environment.
   * @public
   */
  scope: RequestScope | undefined;

  /**
   * Maximum number of per-metric usage entries to return in this page (1-25, default 25).
   * @public
   */
  maxResults?: number | undefined;

  /**
   * Opaque continuation token from a prior response. The window (startedAt/endedAt) must be
   * unchanged across a pagination sequence.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * A single metric's raw usage over the window.
 * @public
 */
export interface MetricUsage {
  /**
   * The metric this usage is for.
   * @public
   */
  metricId: string | undefined;

  /**
   * The metric's usage over the window, as a plain decimal string (for example, "1500" or
   * "12.5"). For a SUM or COUNT metric this is the total; for a MAX metric it is the largest value
   * recorded. Within a fixed window the value can only grow, as late-arriving events are counted.
   * @public
   */
  quantity: string | undefined;
}

/**
 * Output for GetMetricUsage.
 * @public
 */
export interface GetMetricUsageResponse {
  /**
   * One entry per metric in this page, carrying its usage over the window. A metric
   * with no events in the window is returned with usage = 0.
   * @public
   */
  usage: MetricUsage[] | undefined;

  /**
   * Opaque continuation token. Present when more metrics remain; pass it back (with the same
   * window) to read the next page. Absent on the last page.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for GetOneTimePrice.
 * @public
 */
export interface GetOneTimePriceRequest {
  /**
   * The ID of the app the one-time price belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the one-time price to return.
   * @public
   */
  oneTimePriceId: string | undefined;

  /**
   * Required. The environment: live or sandbox. live reads the published offering;
   * sandbox reads the app's draft (what the sandbox runs).
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for GetOneTimePrice.
 * @public
 */
export interface GetOneTimePriceResponse {
  /**
   * The requested one-time price.
   * @public
   */
  oneTimePrice: OneTimePrice | undefined;
}

/**
 * Input for GetPlan.
 * @public
 */
export interface GetPlanRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The identifier of the plan. AWS App Monetization generates this value when you create the
   * plan. It is unique within the app and is never reused. Treat it as opaque.
   * @public
   */
  planId: string | undefined;

  /**
   * The offering stage to read the plan from: DRAFT (the latest draft) or PUBLISHED (the offering
   * customers see). Absent: PUBLISHED when scope=live, DRAFT when scope=sandbox.
   * @public
   */
  stage?: PlanStage | undefined;

  /**
   * Required. The environment: live or sandbox. live reads the published offering by default;
   * sandbox reads the app's draft (what the sandbox runs).
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for GetPlan.
 * @public
 */
export interface GetPlanResponse {
  /**
   * The requested plan.
   * @public
   */
  plan: Plan | undefined;
}

/**
 * One billable action: something a user does that costs money to serve and can be charged for.
 * @public
 */
export interface BillableAction {
  /**
   * Action name, used as the metric key in `plans`, `unitPrices` and `creditPacks`. Unique
   * within the request. Required when there is more than one action. Absent with exactly one
   * action: `usage`.
   * @public
   */
  name?: string | undefined;

  /**
   * Unit the action is counted in, for example `lesson` or `report`. Defaults to `name`.
   * @public
   */
  unit?: string | undefined;

  /**
   * Cost to serve one unit, in USD. Give it on every action or on none: required when another
   * action has `unitCost`, and when `costs.source` is ACTUALS, LIVE or ESTIMATE. Absent on every
   * action: cost to serve is not checked (`costs.source` NONE). When any action's `unitCost` is
   * 0, `costs.source` is required.
   * @public
   */
  unitCost?: number | undefined;

  /**
   * Typical number of units one user consumes per month.
   * @public
   */
  typicalMonthlyUsage: number | undefined;

  /**
   * Minutes one unit saves a customer compared with doing the task by hand. Sets the value of one
   * use, together with `hourlyRate` (required with it): `minutesSaved` / 60 x `hourlyRate` x the
   * value share that `valueShare` describes. Give at most one of `minutesSaved`, `moneySaved`
   * and `valuePerUse` per action: a request that gives two on the same action is rejected.
   * Rejected with `valueKind` EXPERIENTIAL, as are `moneySaved` and `valuePerUse`. Absent: this
   * action's value, if any, is `moneySaved` or `valuePerUse` (see `valuePerUse` for no value).
   * @public
   */
  minutesSaved?: number | undefined;

  /**
   * Money one use saves the buyer, in USD: what they would otherwise spend on it (a service, a
   * contractor, compute or paid staff time). The server values one use at a share of it; the
   * share is set server-side, not an input (`valueShare` does not apply). Give at
   * most one of `minutesSaved`, `moneySaved` and `valuePerUse` per action: a request that gives
   * two on the same action is rejected. Use `valuePerUse` when you have already worked out the
   * dollar value of one use. Rejected with `valueKind` EXPERIENTIAL. Absent: this action's value,
   * if any, is `minutesSaved` or `valuePerUse` (see `valuePerUse` for no value).
   * @public
   */
  moneySaved?: number | undefined;

  /**
   * Value of one unit to a typical customer, in USD: the final dollar value of one use
   * (`valueShare` does not apply), for an action that saves no time or money but has a dollar
   * value (for example a lead worth 2 USD). Give at most one of `minutesSaved`, `moneySaved` and
   * `valuePerUse` per action: a request that gives two on the same action is rejected. One of
   * them is required when another action has a value basis (0 is allowed). When no action has a
   * value basis and there is no experiential estimate (see `valueKind`), the price is based on
   * cost (and comparables, if opted in, or `planOptions.publishedPrice`) and the confidence is
   * LOW. For an action whose value is the time it saves, give `minutesSaved` instead; say how
   * the figures were worked out in `context.valueBasis`. Rejected with `valueKind` EXPERIENTIAL.
   * @public
   */
  valuePerUse?: number | undefined;
}

/**
 * Where the inputs came from, and notes on them. None of these members changes a price, plan,
 * verdict or confidence label; they only label and word the inputs in `summary` and `details`.
 * @public
 */
export interface RequestContext {
  /**
   * The developer's note on non-AWS costs. Absent: the rendered text says none were found
   * (and names any `costs.unknown` items).
   * @public
   */
  nonAwsCostsNote?: string | undefined;

  /**
   * How the value figures (`minutesSaved`, `moneySaved` or `valuePerUse`, and `valueShare`) were
   * worked out, for example "drafting a reply by hand takes about 10 minutes". Shown on the Value
   * row of `summary`, and with the value inputs in `details`. Absent: not shown.
   * @public
   */
  valueBasis?: string | undefined;

  /**
   * Where `market.expectedUsers` came from. Absent: the rendered text labels it a rough guess
   * from the app's category.
   * @public
   */
  expectedUsersBasis?: string | undefined;

  /**
   * Whether each action's `typicalMonthlyUsage` is an estimate or was measured on a deployed app
   * (the last 30 days' average per active user), by action name. Absent for an action: ESTIMATE.
   * @public
   */
  usageSources?: Record<string, UsageSource> | undefined;

  /**
   * One line on who each customer type is, by `market.customerTypes` name. Absent for a type:
   * only its name is shown.
   * @public
   */
  customerTypeDescriptions?: Record<string, string> | undefined;
}

/**
 * Cost inputs beyond each action's `unitCost`. Couplings outside this group: `margins` sets the
 * lowest credit-pack and overage price per unit; `fixedMonthlyCost` with `market.expectedUsers`
 * sets the fixed cost per payer; HIGH confidence needs `source` LIVE or ACTUALS plus comparables
 * in `alternatives` that agree.
 * @public
 */
export interface CostInputs {
  /**
   * Where the cost figures came from. Required when any `actions[].unitCost` is 0. Absent: NONE
   * when no action has `unitCost`, ESTIMATE when every action has it. ACTUALS, LIVE and ESTIMATE
   * need `unitCost` on every action.
   * @public
   */
  source?: CostSource | undefined;

  /**
   * Costs the developer knows exist but could not price, for example `email provider`.
   * Omitted: the costs count as complete but unconfirmed, and the rendered text asks the
   * developer to add any that are missing. Empty (`[]`): the developer confirmed there are no
   * other costs. One or more items: the costs are incomplete, so `costs.status` in the response
   * is INCOMPLETE and the confidence is LOW, and the rendered text names each item. With `source`
   * NONE the items are only shown.
   * @public
   */
  unknown?: string[] | undefined;

  /**
   * Fixed monthly cost to run the app in USD, including non-AWS fixed costs. Defaults to 0. It
   * raises break-even (fixed cost per payer, with `market.expectedUsers`), so it can change the
   * verdict and the price.
   * @public
   */
  fixedMonthlyCost?: number | undefined;

  /**
   * Margins the developer named, each in [0, 1). `costs.coverPrices` in the response shows the
   * price that covers cost to serve at each margin above 0. The lowest margin also sets the
   * lowest overage and credit-pack price per unit; order does not matter. With no value basis
   * and no experiential estimate (see `valueKind`) the price is cost to serve at the lowest
   * margin; omitted means a default margin of 0, labelled as a default, which prices at cost, the same as
   * `[0]`.
   * Omitted, or only 0: `costs.coverPrices` in the response is empty.
   * @public
   */
  margins?: number[] | undefined;
}

/**
 * This app's scores on the characteristics customers decide on, and the weight of each.
 * @public
 */
export interface FeatureScores {
  /**
   * This app's score on each characteristic, from 0 to 1 against the best in class.
   * @public
   */
  appScores: Record<string, number> | undefined;

  /**
   * How much each characteristic matters, shared by every customer type that has no
   * `featureWeights` of its own; they also rank the comparables when more than 5 are usable.
   * Weights are relative. Absent: equal weights.
   * @public
   */
  weights?: Record<string, number> | undefined;
}

/**
 * Replacement checkout drop-off rates, by pricing model: the share of buyers who start a checkout
 * but don't finish. Each member replaces the service's benchmark for that pricing model.
 * @public
 */
export interface CheckoutDropOff {
  /**
   * Share of buyers who start signing up for a Free plan but don't finish. In [0, 1); 1 is
   * rejected. Absent: the service's benchmark for that pricing model.
   * @public
   */
  freePlan?: number | undefined;

  /**
   * Share of buyers who start a checkout for a flat plan but don't finish. In [0, 1); 1 is
   * rejected. Absent: the service's benchmark for that pricing model.
   * @public
   */
  flat?: number | undefined;

  /**
   * Share of buyers who start a checkout for per-use pricing but don't finish. In [0, 1); 1 is
   * rejected. Absent: the service's benchmark for that pricing model.
   * @public
   */
  perUse?: number | undefined;

  /**
   * Share of buyers who start a checkout for a tiered plan but don't finish. In [0, 1); 1 is
   * rejected. Absent: the service's benchmark for that pricing model.
   * @public
   */
  tiered?: number | undefined;
}

/**
 * One type of customer. Usage and value per use are relative to an ordinary user of the app, and
 * independent of each other: a heavy user can be worth less per use.
 * @public
 */
export interface CustomerType {
  /**
   * Short name of the customer type, for example `solo devs`.
   * @public
   */
  name: string | undefined;

  /**
   * Share of users of this type. Shares are relative: they are scaled to sum to 100.
   * @public
   */
  share: number | undefined;

  /**
   * Uses per month as a multiple of each action's `typicalMonthlyUsage` (2 = twice as many).
   * @public
   */
  usageMultiplier: number | undefined;

  /**
   * Value of one use as a multiple of an ordinary user's (0.5 = half, 2 = twice).
   * @public
   */
  valuePerUseMultiplier: number | undefined;

  /**
   * How similar customers of this type are in how much they use the app. Absent: the segment's
   * default.
   * @public
   */
  usageSpread?: UsageSpread | undefined;

  /**
   * How much each characteristic in `features` matters to this type, when it differs from the
   * shared `features.weights`. Absent: `features.weights` (equal weights when that is absent
   * too). Used only when a comparable or an outside option in `alternatives` is scored by
   * `features`; sent otherwise, it is rejected.
   * @public
   */
  featureWeights?: Record<string, number> | undefined;
}

/**
 * For a deployed app: how many of its users pay today.
 * @public
 */
export interface MeasuredConversion {
  /**
   * Users who pay. At most `users`.
   * @public
   */
  payingUsers: number | undefined;

  /**
   * Users of the app.
   * @public
   */
  users: number | undefined;
}

/**
 * Who the customers are, how many there are, how many pay today and how many drop out at checkout.
 * Coupling outside this group: `expectedUsers` with `costs.fixedMonthlyCost` sets the fixed cost
 * per payer. `measuredConversion` is used only without a value estimate, and `checkoutDropOff`
 * only with one (see each member).
 * @public
 */
export interface MarketInputs {
  /**
   * Market size: the number of potential customers, meaning people who have the problem the app
   * solves and would consider paying for a tool to solve it. Paying users are this number times
   * the modeled paying share. Do not count installs, sign-ups or people who would only try the
   * app. It changes paying users, cost to serve and the verdict, and the price only when fixed
   * cost per paying user decides it. Defaults to the service's pre-launch benchmark.
   * @public
   */
  expectedUsers?: number | undefined;

  /**
   * For a deployed app: how many of its users pay today. It takes effect when at least 30 users
   * pay; with fewer, it is ignored with no error and the segment's benchmark conversion is used.
   * `payingUsers` must not exceed `users`. Used only without a value estimate (no action has
   * `minutesSaved`, `moneySaved` or `valuePerUse`, and there is no experiential estimate, see
   * `valueKind`): then paying users are the market size (`expectedUsers`, or its benchmark)
   * times `payingUsers` / `users` instead of times the segment's benchmark conversion, which
   * sets the fixed and Free-plan cost per paying user behind the cost-based price, the Free
   * plan's quota (or a trial instead), and the what-if results in
   * `planOptions.evaluatedPlanPrices`. With a value estimate the modeled demand sets the paying
   * share, and the measured conversion is shown in the rendered text but not used. Absent: the
   * segment's benchmark conversion.
   * @public
   */
  measuredConversion?: MeasuredConversion | undefined;

  /**
   * The types of customer who use the app, from one to three, each with its share of users and
   * how its usage and value per use differ from an ordinary user. Absent: one ordinary type.
   * @public
   */
  customerTypes?: CustomerType[] | undefined;

  /**
   * The developer's own checkout drop-off rates, one per pricing model, in place of the service's
   * benchmarks. A member that is absent keeps its benchmark; `\{\}` keeps all four. Used only with
   * a value estimate; without one the price does not depend on them. Absent: every benchmark.
   * @public
   */
  checkoutDropOff?: CheckoutDropOff | undefined;
}

/**
 * A price to evaluate for one recommended plan, or for one action's rate on the pay-as-you-go
 * plan.
 * @public
 */
export interface PlanPrice {
  /**
   * Plan code as returned in `plans`, for example `pro`. Each plan code appears once.
   * @public
   */
  planCode: string | undefined;

  /**
   * With `pay_as_you_go` only: the action this rate is for, one of `actions[].name`; the other
   * actions keep their recommended rates. Absent on `pay_as_you_go`: one rate for every charged
   * action, accepted only when `pricingModel` is PER_USE.
   * @public
   */
  actionName?: string | undefined;

  /**
   * Price per billing cycle, or per use for `pay_as_you_go` (at least 0.01). A whole number of
   * cents. USD only: another currencyCode is rejected.
   * @public
   */
  price: Price | undefined;
}

/**
 * The developer's current or intended monthly price.
 * @public
 */
export interface PublishedPrice {
  /**
   * The currency of the price. USD only: another currencyCode is rejected.
   * @public
   */
  currencyCode: string | undefined;

  /**
   * The price amount.
   * @public
   */
  amount: string | undefined;
}

/**
 * The pricing model and optional plans to consider, prices to evaluate, and the developer's own
 * price. The response's `planOptions.freeTier` and `planOptions.maxTier` report the outcome of
 * the inclusion members. A per-use price
 * has no Free, Max or Annual plan, so `freeTierInclusion`, `maxTierInclusion` or
 * `annualPlanInclusion` INCLUDE together with a `pricingModelPreference` of PER_USE or
 * PER_USE_SPLIT is rejected. A Free plan makes a flat price tiered, so `freeTierInclusion`
 * INCLUDE with FLAT is rejected too: TIERED with `freeTierInclusion` INCLUDE asks for a Free plan.
 * @public
 */
export interface PlanOptions {
  /**
   * Pricing model to use instead of letting the service choose. `planOptions.preferenceOutcome`
   * in the response says whether it was used. Absent: the service chooses (`preferenceOutcome`
   * NOT_REQUESTED). PER_USE_SPLIT needs two or more actions. PER_USE or PER_USE_SPLIT with
   * `freeTierInclusion`, `maxTierInclusion` or `annualPlanInclusion` INCLUDE is rejected, and so
   * is FLAT with `freeTierInclusion` INCLUDE.
   * @public
   */
  pricingModelPreference?: PricingModel | undefined;

  /**
   * Whether to include a Free plan. Absent: the segment's default, which considers a Free plan
   * for CONSUMER and PROSUMER and not for ENTERPRISE; with a `pricingModelPreference`, a Free
   * plan is considered only for TIERED. INCLUDE with no `pricingModelPreference` limits the
   * choice to TIERED; INCLUDE with a PER_USE, PER_USE_SPLIT or FLAT preference is rejected. The
   * response's `planOptions.freeTier` gives the outcome.
   * @public
   */
  freeTierInclusion?: PlanInclusion | undefined;

  /**
   * Whether to include a Max plan for heavy users. On the default menu for CONSUMER and
   * PROSUMER; for ENTERPRISE only when this is INCLUDE. Only with a value estimate: when no
   * action has a value basis (`minutesSaved`, `moneySaved` or `valuePerUse`) and there is no
   * experiential estimate (see `valueKind`), the price is cost-based and this is ignored, with
   * no error: the response has no Max plan and no `planOptions.maxTier` outcome. A Max plan goes
   * with a TIERED or FLAT model, never PER_USE or PER_USE_SPLIT: INCLUDE with a PER_USE or
   * PER_USE_SPLIT preference is rejected, and a per-use model the service chooses has no Max plan.
   * Absent, for CONSUMER and PROSUMER: a TIERED recommendation includes it unless it would
   * clearly lower the modeled profit or almost no paying customer would move up to it; a FLAT
   * one includes it only when it improves the recommendation. Absent, for ENTERPRISE: no Max
   * plan. A TIERED Max is unlimited (`includedQuantity` 1,000,000,000 with NO_OVERAGE_THROTTLE)
   * unless its buyers' usage would cost too much of the Max price; then it has an allowance and
   * overage. A FLAT Max always has an allowance.
   * @public
   */
  maxTierInclusion?: PlanInclusion | undefined;

  /**
   * Whether to add an annual plan (`Annual`). Absent: it is added when a subscription (FLAT or
   * TIERED) is recommended, without changing the pricing model, unless every action is used
   * less than once a month on average (`typicalMonthlyUsage` below 1). INCLUDE adds it at any
   * usage and, when the request sends no `pricingModelPreference`, also limits the choice to
   * subscriptions; INCLUDE with a PER_USE or PER_USE_SPLIT preference is rejected. EXCLUDE
   * leaves it out.
   * @public
   */
  annualPlanInclusion?: PlanInclusion | undefined;

  /**
   * Whether to add one-time credit packs alongside the plans, the response's `creditPacks`.
   * Absent: EXCLUDE. INCLUDE is allowed with every pricing model, per-use included.
   * @public
   */
  creditPackInclusion?: PlanInclusion | undefined;

  /**
   * Prices to evaluate instead of the recommended ones, one per plan. Each is evaluated against
   * the same modeled demand and returned in `planOptions.evaluatedPlanPrices`, with the
   * recommended plans and credit packs rebuilt at that price; the recommendation itself does
   * not change. A `pro` price is evaluated with the Max plan as recommended; when that Max would
   * sit too close to the `pro` price, Max is re-priced or left out, as the recommendation does
   * when it moves Pro, and the rendered text says which. A `max` price in the same request
   * does not change this, so a `pro` item is the same as for that `pro` price alone. A
   * `max` price must be above Pro's price, and is evaluated with this request's `pro` price if
   * it has one.
   * Absent: none, and `planOptions.evaluatedPlanPrices` is empty.
   * @public
   */
  planPrices?: PlanPrice[] | undefined;

  /**
   * Your current or intended monthly price, in USD (another currencyCode is rejected). Shown for
   * comparison, except when no action has a value basis and no comparables are used: then it is
   * the recommended price, raised to cost to serve at the lowest margin in `costs.margins` (0, which is
   * cost, when margins are omitted) when it is below that. Absent: no price is shown for comparison,
   * and the price comes from the value estimate, comparables or cost.
   * @public
   */
  publishedPrice?: PublishedPrice | undefined;
}

/**
 * Input for GetPlanRecommendation. Only `segment`, `appType` and `actions` are required. The
 * optional inputs are grouped by what they describe: `costs`, `alternatives`, `market` and
 * `planOptions`. Each optional member's doc says what its absence means. The service checks the
 * inputs against each other itself and rejects, with a ValidationException naming the member, the
 * combinations stated on `valueKind`, `hourlyRate`, `valueShare`, `features`, a customer type's
 * `featureWeights` and the `planOptions` inclusion members, each an input the rest of the request
 * leaves unused or contradicts. Members
 * this structure does not define are ignored. Smallest call
 * that returns MEDIUM confidence:
 * `\{"segment":"CONSUMER","appType":"DAILY_WORKFLOW","actions":[\{"unitCost":0.02,"typicalMonthlyUsage":30,"valuePerUse":0.40\}]\}`.
 * @public
 */
export interface GetPlanRecommendationRequest {
  /**
   * Display name of the app, used in the rendered text. Absent: `your app`.
   * @public
   */
  appName?: string | undefined;

  /**
   * Who buys the app.
   * @public
   */
  segment: CustomerSegment | undefined;

  /**
   * Kind of app. It sets the service's usage and value benchmarks for this kind of app.
   * @public
   */
  appType: PlanRecommendationAppType | undefined;

  /**
   * What kind of value the app gives its users. Absent: PRODUCTIVITY. An experiential app has no
   * time or money value, so with EXPERIENTIAL each of `actions[].minutesSaved`,
   * `actions[].moneySaved`, `actions[].valuePerUse`, `hourlyRate` and `valueShare` that is sent
   * is rejected. With EXPERIENTIAL, no `planOptions.publishedPrice` and no comparables used, a
   * CONSUMER app is valued at the typical monthly price of public apps of its `appType` (there
   * is none for API_WRAPPER), shown as an estimate. That estimate is not used when it is too
   * close to a typical user's usage cost, so the estimate alone never makes the verdict
   * NOT_MONETIZABLE.
   * The estimate exists only for CONSUMER: a PROSUMER or ENTERPRISE experiential app with no
   * `planOptions.publishedPrice` and no usable comparables is priced from cost (verdict
   * COST_ONLY, or COST_NOT_CHECKED when costs are not checked: no `unitCost`, or `costs.source`
   * NONE; confidence LOW).
   * @public
   */
  valueKind?: ValueKind | undefined;

  /**
   * The things that your app charges for, each with its cost to serve, typical usage, and value
   * to a customer. Names must be unique. Give a value basis (`minutesSaved`, `moneySaved` or
   * `valuePerUse`, one per action) on every action or on none: when no action has a value basis
   * and there is no experiential estimate (see `valueKind`), the price is based on cost (and
   * comparables, if opted in, or `planOptions.publishedPrice`) and the confidence is LOW. Give
   * `unitCost` on every action or on none.
   * @public
   */
  actions: BillableAction[] | undefined;

  /**
   * What one hour of a customer's time is worth, in USD: the hourly rate of the person whose time
   * the app saves. Required when any action has `minutesSaved`. There is no default. It is used
   * only with `actions[].minutesSaved`: sent when no action has `minutesSaved`, or with
   * `valueKind` EXPERIENTIAL, it is rejected.
   * @public
   */
  hourlyRate?: number | undefined;

  /**
   * The most a typical customer would pay for the app, as a share of the time value it saves them
   * (`minutesSaved` / 60 times `hourlyRate`). Above 1 when the minutes understate the value. The
   * value of one use of an action with `minutesSaved` is `minutesSaved` / 60 times `hourlyRate`
   * times the share; the share does not apply to `moneySaved` or `valuePerUse`. When an action's
   * value is above 0, each outside option's `monthlyCost` is also weighed at this share (see
   * `OutsideOption`). Absent: the service's benchmark share. For PROSUMER this value scales the
   * service's benchmark share instead of replacing it. With usable comparables the recommended
   * price uses the service's benchmark share for comparables instead, but this value still sets
   * the price from the app's value alone, which the confidence and the texts compare with.
   * Rejected unless an action's `minutesSaved`, `moneySaved` or `valuePerUse` is above 0 and,
   * besides, an action has `minutesSaved` (0 counts) or an outside option's `monthlyCost` is
   * above 0: otherwise it changes nothing (with no value above 0 there is no value estimate, and
   * an outside option counts in full). Rejected with `valueKind` EXPERIENTIAL.
   * @public
   */
  valueShare?: number | undefined;

  /**
   * How this app scores on the characteristics customers decide on, and how much each one
   * matters. Required when a comparable or an outside option in `alternatives` is scored by
   * `features`, and used only then: sent when no comparable and no outside option is scored by
   * `features`, it is rejected. A comparable with `alternatives.comparablesOptIn` OPTED_OUT is
   * validated but not used, so `features` scored only against such comparables is validated
   * with them and changes nothing. Absent: every comparable and outside option is scored by its
   * `quality`.
   * @public
   */
  features?: FeatureScores | undefined;

  /**
   * Cost inputs beyond each action's `unitCost`: where the costs came from, any costs that could
   * not be priced, fixed monthly cost and target margins. Absent: `costs.source` is inferred from
   * `actions[].unitCost`, and the costs count as complete but unconfirmed (see `costs.unknown`).
   * @public
   */
  costs?: CostInputs | undefined;

  /**
   * What customers could use instead of the app: comparable apps and what they do without any
   * product. Absent: no comparables (`comparablesOptIn` OPTED_OUT) and no outside options.
   * @public
   */
  alternatives?: AlternativeInputs | undefined;

  /**
   * Who the customers are, how many there are and, for a deployed app, how many pay today; and
   * any checkout drop-off rates to use instead of the benchmarks. Absent: each member's default
   * (see `MarketInputs`).
   * @public
   */
  market?: MarketInputs | undefined;

  /**
   * The pricing model and optional plans to consider, prices to evaluate, and the developer's own
   * price (`publishedPrice`). Absent: each member's default (see `PlanOptions`); the service
   * chooses the pricing model and plans.
   * @public
   */
  planOptions?: PlanOptions | undefined;

  /**
   * Where the inputs came from, and notes on them. Changes no price, plan, verdict or
   * confidence label: only how `summary` and `details` label and word the inputs. Absent: the
   * rendered text uses default labels.
   * @public
   */
  context?: RequestContext | undefined;
}

/**
 * Modeled monthly outcome of one pricing model.
 * @public
 */
export interface ModelComparison {
  /**
   * The pricing model. With a value estimate a per-use model is listed as PER_USE, also when
   * `pricingModel` is PER_USE_SPLIT; without one the only row is `pricingModel`.
   * @public
   */
  pricingModel: PricingModel | undefined;

  /**
   * Modeled monthly profit, which can be negative.
   * @public
   */
  monthlyProfit: string | undefined;

  /**
   * Modeled monthly revenue.
   * @public
   */
  monthlyRevenue: Price | undefined;

  /**
   * Profit as a share of revenue, to 2 decimal places. Absent when revenue is zero.
   * @public
   */
  margin?: number | undefined;

  /**
   * Modeled share of potential customers who pay, to 2 decimal places.
   * @public
   */
  paidShare: number | undefined;
}

/**
 * How the recommendation compares with other pricing models.
 * @public
 */
export interface PricingAnalysis {
  /**
   * Modeled outcome of each pricing model compared, under the same modeled demand.
   * @public
   */
  modelComparison: ModelComparison[] | undefined;

  /**
   * Caveats on the comparison of pricing models by modeled profit. Empty when none applies or
   * none was checked (see `PricingModelCaveat`).
   * @public
   */
  pricingModelCaveats: PricingModelCaveat[] | undefined;

  /**
   * The pricing model the comparison would pick if every pricing model lost the same share of
   * buyers at checkout. Present when `pricingModelCaveats` has CHECKOUT_DROP_OFF.
   * @public
   */
  frictionAlternative?: PricingModel | undefined;
}

/**
 * Cost to serve one payer at one modeled scale.
 * @public
 */
export interface BreakEvenPoint {
  /**
   * Monthly cost to serve one payer, including the payer's share of fixed cost and free users.
   * Up to 4 decimal places.
   * @public
   */
  costPerPayer: Price | undefined;

  /**
   * Modeled number of payers, as a whole number.
   * @public
   */
  payers: number | undefined;
}

/**
 * Cost to serve one payer at the expected number of payers, at one tenth and at ten times.
 * @public
 */
export interface BreakEvenRange {
  /**
   * Cost to serve one payer at the expected number of payers.
   * @public
   */
  expected: BreakEvenPoint | undefined;

  /**
   * Cost to serve one payer at one tenth the expected number of payers.
   * @public
   */
  low: BreakEvenPoint | undefined;

  /**
   * Cost to serve one payer at ten times the expected number of payers.
   * @public
   */
  high: BreakEvenPoint | undefined;
}

/**
 * The price that covers cost to serve at one margin.
 * @public
 */
export interface CostCover {
  /**
   * The target margin this price covers.
   * @public
   */
  margin: number | undefined;

  /**
   * Up to 4 decimal places.
   * @public
   */
  price: Price | undefined;
}

/**
 * How the recommended price relates to cost to serve.
 * @public
 */
export interface CostOutcome {
  /**
   * Whether the costs behind `verdict` and `costs.breakEven` are complete.
   * @public
   */
  status: PlanRecommendationCostStatus | undefined;

  /**
   * Whether the recommended price covers cost to serve as modeled, was raised to cover it, or
   * could not cover it at any price.
   * @public
   */
  coverStatus: CostCoverStatus | undefined;

  /**
   * The price that covers cost to serve at each margin above 0 in the request's
   * `costs.margins`. Reference only.
   * @public
   */
  coverPrices: CostCover[] | undefined;

  /**
   * Cost to serve one payer at the expected number of payers, at one tenth and at ten times.
   * @public
   */
  breakEven?: BreakEvenRange | undefined;

  /**
   * Share of revenue left after cost to serve at the recommended price and expected scale, to 2
   * decimal places.
   * @public
   */
  impliedMargin?: number | undefined;
}

/**
 * A one-time pack of units of one action.
 * @public
 */
export interface RecommendedCreditPack {
  /**
   * Pack name shown to buyers.
   * @public
   */
  name: string | undefined;

  /**
   * An action's key within the recommendation, used in `plans`, `unitPrices` and `creditPacks`: a
   * `name` in the request's `actions`. The developer maps it to the app's metric.
   * @public
   */
  actionName: string | undefined;

  /**
   * Units in the pack.
   * @public
   */
  quantity: number | undefined;

  /**
   * The pack price.
   * @public
   */
  price: Price | undefined;
}

/**
 * Included units of one action in a plan.
 * @public
 */
export interface RecommendedQuota {
  /**
   * An action's key within the recommendation, used in `plans`, `unitPrices` and `creditPacks`: a
   * `name` in the request's `actions`. The developer maps it to the app's metric.
   * @public
   */
  actionName: string | undefined;

  /**
   * The number of units included.
   * @public
   */
  includedQuantity: number | undefined;

  /**
   * What happens to usage past the included units.
   * @public
   */
  overagePolicy: OveragePolicy | undefined;

  /**
   * Price per unit past the included quantity. With APPLY_FIXED_OVERAGE only. Overage is not
   * capped.
   * @public
   */
  overagePrice?: Price | undefined;
}

/**
 * One recommended plan.
 * @public
 */
export interface RecommendedPlan {
  /**
   * This plan's key within the recommendation, for example `pro`. The request's
   * `planOptions.planPrices`, and this plan's `upgradePlanCodes` and
   * `downgradePlanCodes`, refer to plans by it. It is not a PlanId:
   * CreatePlan assigns the PlanId when the plan is created.
   * @public
   */
  planCode: string | undefined;

  /**
   * Plan name shown to buyers, for example `Pro` or `Annual`.
   * @public
   */
  name: string | undefined;

  /**
   * How often the plan bills, as in CreatePlan's `definition.billingCycle`.
   * @public
   */
  billingCycle: BillingCycle | undefined;

  /**
   * Subscription price per billing cycle.
   * @public
   */
  price: Price | undefined;

  /**
   * Units included per action, with what happens past them.
   * @public
   */
  includedQuotas: RecommendedQuota[] | undefined;

  /**
   * Plan codes a subscriber can upgrade to, cheapest first.
   * @public
   */
  upgradePlanCodes: string[] | undefined;

  /**
   * Plan codes a subscriber can downgrade to, cheapest first.
   * @public
   */
  downgradePlanCodes: string[] | undefined;
}

/**
 * Modeled monthly outcome of one price in the request's `planOptions.planPrices`.
 * @public
 */
export interface EvaluatedPlanPrice {
  /**
   * The plan code this price was evaluated for.
   * @public
   */
  planCode: string | undefined;

  /**
   * The price evaluated: for `pay_as_you_go` with an `actionName` in the request, that action's
   * rate.
   * @public
   */
  price: Price | undefined;

  /**
   * Modeled monthly profit at this price, which can be negative.
   * @public
   */
  monthlyProfit: string | undefined;

  /**
   * Modeled share of potential customers who pay, to 2 decimal places.
   * @public
   */
  paidShare: number | undefined;

  /**
   * Viability verdict at this price.
   * @public
   */
  verdict: RecommendationVerdict | undefined;

  /**
   * The recommended plans rebuilt at this price by the same rules, in the same form as the
   * response's `plans`: a `pro` price sets Pro's overage rates and the annual plan, and a
   * `pay_as_you_go` rate sets that action's rate. At the recommended price, equal to `plans`.
   * @public
   */
  plans?: RecommendedPlan[] | undefined;

  /**
   * The credit packs at this price, in the same form as the response's `creditPacks`. At the
   * recommended price, equal to `creditPacks`.
   * @public
   */
  creditPacks?: RecommendedCreditPack[] | undefined;
}

/**
 * The Free plan's modeled outcome. Absent when `plans` has no Free plan and no free trial is
 * suggested, for example when the request's `planOptions.freeTierInclusion` is EXCLUDE, or is
 * absent for ENTERPRISE with no `planOptions.pricingModelPreference`, or absent with a
 * `pricingModelPreference` other than TIERED. One case
 * is NOT_INCLUDED instead of absent: a per-use model the service chose, with no
 * `pricingModelPreference`, for a segment whose default considers a Free plan (`statusSource`
 * SEGMENT_DEFAULT). `planOptions.freeTierInclusion` INCLUDE never gives a per-use model: with no
 * preference it limits the choice to TIERED, and with a PER_USE or PER_USE_SPLIT preference it is
 * rejected.
 * @public
 */
export interface FreeTierOutcome {
  /**
   * Whether a Free plan is included, or what is suggested instead.
   * @public
   */
  status: FreeTierStatus | undefined;

  /**
   * Whether `status` follows the request's `planOptions.freeTierInclusion` or the segment's
   * default.
   * @public
   */
  statusSource?: FreeTierStatusSource | undefined;

  /**
   * Length of the suggested free trial. TRIAL_SUGGESTED only.
   * @public
   */
  trialDays?: number | undefined;

  /**
   * Modeled number of free users, as a whole number. INCLUDED, or NOT_INCLUDED with what a Free
   * plan would cost.
   * @public
   */
  freeUsers?: number | undefined;

  /**
   * Modeled share of free users who convert to the paid plan. Not returned.
   * @public
   */
  conversion?: number | undefined;

  /**
   * Monthly cost of serving the free users: for INCLUDED, the Free plan's cost; for
   * TRIAL_SUGGESTED and NOT_INCLUDED, what a Free plan at the default quota would cost.
   * Up to 4 decimal places.
   * @public
   */
  monthlyCost?: Price | undefined;
}

/**
 * The Max plan's modeled outcome. Absent when the request's `planOptions.maxTierInclusion` was
 * EXCLUDE, when `segment` is ENTERPRISE and `planOptions.maxTierInclusion` is not INCLUDE, when
 * there is no value estimate (no action has a value basis and there is no experiential estimate,
 * see `valueKind`; the price is then cost-based), and when `pricingModel` is PER_USE or
 * PER_USE_SPLIT. `planOptions.maxTierInclusion` INCLUDE with a PER_USE or PER_USE_SPLIT
 * `planOptions.pricingModelPreference` is rejected; with no preference, a per-use model the service
 * chooses has no Max plan and this is absent.
 * @public
 */
export interface MaxTierOutcome {
  /**
   * Whether a Max plan is included, and why.
   * @public
   */
  status: MaxTierStatus | undefined;

  /**
   * The Max plan's price.
   * @public
   */
  price?: Price | undefined;
}

/**
 * What became of the request's `planOptions`.
 * @public
 */
export interface PlanOptionsOutcome {
  /**
   * Whether the request's `planOptions.pricingModelPreference` was used.
   * @public
   */
  preferenceOutcome: PricingPreferenceOutcome | undefined;

  /**
   * The Free plan's modeled outcome, or the free trial suggested instead of it.
   * @public
   */
  freeTier?: FreeTierOutcome | undefined;

  /**
   * The Max plan's modeled outcome. On the default menu for CONSUMER and PROSUMER; for ENTERPRISE
   * only when the request's `planOptions.maxTierInclusion` is INCLUDE.
   * @public
   */
  maxTier?: MaxTierOutcome | undefined;

  /**
   * Modeled outcome of each price in the request's `planOptions.planPrices`.
   * @public
   */
  evaluatedPlanPrices: EvaluatedPlanPrice[] | undefined;
}

/**
 * Lowest and highest price in a range.
 * @public
 */
export interface PriceRange {
  /**
   * The lowest price in the range.
   * @public
   */
  low: Price | undefined;

  /**
   * The highest price in the range.
   * @public
   */
  high: Price | undefined;
}

/**
 * Price per use of one action.
 * @public
 */
export interface UnitPrice {
  /**
   * An action's key within the recommendation, used in `plans`, `unitPrices` and `creditPacks`: a
   * `name` in the request's `actions`. The developer maps it to the app's metric.
   * @public
   */
  actionName: string | undefined;

  /**
   * The price per use.
   * @public
   */
  price: Price | undefined;
}

/**
 * Output for GetPlanRecommendation. The recommendation is at the top level; `costs`,
 * `alternatives`, `planOptions` and `analysis` hold what backs it. `summary` and `details` are
 * always returned.
 * @public
 */
export interface GetPlanRecommendationResponse {
  /**
   * The recommended pricing model. Equals the request's `planOptions.pricingModelPreference`
   * when `planOptions.preferenceOutcome` is HONORED.
   * @public
   */
  pricingModel: PricingModel | undefined;

  /**
   * Recommended monthly price of the main paid plan, for FLAT and TIERED. When an annual plan is
   * recommended, it is in `plans` with `billingCycle` ANNUAL; this is still the monthly price.
   * @public
   */
  recommendedPrice?: Price | undefined;

  /**
   * Prices whose modeled profit is within a few percent of the best, when the profit curve is
   * flat near its top. `recommendedPrice` is the middle of this range.
   * @public
   */
  recommendedPriceRange?: PriceRange | undefined;

  /**
   * Price per use of each action, for PER_USE and PER_USE_SPLIT.
   * @public
   */
  unitPrices?: UnitPrice[] | undefined;

  /**
   * The recommended plans. To create them, map each `actionName` to the app's metric ID.
   * @public
   */
  plans: RecommendedPlan[] | undefined;

  /**
   * One-time credit packs sold alongside the plans. Empty unless the request's
   * `planOptions.creditPackInclusion` was INCLUDE.
   * @public
   */
  creditPacks: RecommendedCreditPack[] | undefined;

  /**
   * Viability verdict.
   * @public
   */
  verdict: RecommendationVerdict | undefined;

  /**
   * Confidence in the recommendation.
   * @public
   */
  confidence: RecommendationConfidence | undefined;

  /**
   * Why the confidence is what it is.
   * @public
   */
  confidenceReason: string | undefined;

  /**
   * What the price is based on: modeled demand, or, without a value estimate, cost or
   * comparables.
   * @public
   */
  basis: string | undefined;

  /**
   * How the recommended price relates to cost to serve.
   * @public
   */
  costs: CostOutcome | undefined;

  /**
   * Which comparable apps were used and which were not.
   * @public
   */
  alternatives: AlternativesOutcome | undefined;

  /**
   * What became of the request's `planOptions`: the pricing-model preference, the Free and Max
   * plans and the evaluated plan prices.
   * @public
   */
  planOptions: PlanOptionsOutcome | undefined;

  /**
   * How the recommendation compares with other pricing models.
   * @public
   */
  analysis: PricingAnalysis | undefined;

  /**
   * Identifies the recommendation model and benchmark data behind this answer, for support. It changes when
   * either changes.
   * @public
   */
  recommendationVersion: string | undefined;

  /**
   * The recommendation as text for the developer: the price, the plans, the reasons and the
   * assumptions behind them.
   * @public
   */
  summary: string | undefined;

  /**
   * The same text as `summary` with a Details section on how the recommendation was worked out,
   * for a developer who asks for details. Some figures appear only in `summary` and `details`.
   * @public
   */
  details: string | undefined;
}

/**
 * Input for GetSubscription.
 * @public
 */
export interface GetSubscriptionRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * An opaque identifier that you assign to an end user. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * A scheduled change that has not taken effect yet.
 * @public
 */
export interface PendingChange {
  /**
   * The plan the subscription moves to. Absent for a cancellation.
   * @public
   */
  planId?: string | undefined;

  /**
   * Display name of planId's plan, when known.
   * @public
   */
  planName?: string | undefined;

  /**
   * The time when the pending change takes effect, at the end of the current billing period.
   * @public
   */
  effectiveAt: Date | undefined;
}

/**
 * Output for GetSubscription.
 * @public
 */
export interface GetSubscriptionResponse {
  /**
   * The user's current subscription.
   * @public
   */
  subscription: Subscription | undefined;

  /**
   * The scheduled change to the subscription, if one is pending; null otherwise.
   * @public
   */
  pendingChange?: PendingChange | undefined;

  /**
   * The time when the current billing period ends and the next begins. Pending changes take effect and usage quotas reset at this time.
   * Null for one-time subscriptions.
   * @public
   */
  currentPeriodEndsAt?: Date | undefined;
}

/**
 * Input for GetSubscriptionHistory.
 * @public
 */
export interface GetSubscriptionHistoryRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * An opaque identifier that you assign to an end user. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * Returns records whose effectiveDate is at or after this instant (inclusive).
   * @public
   */
  effectiveAfter?: Date | undefined;

  /**
   * Returns records whose effectiveDate is before this instant (exclusive).
   * @public
   */
  effectiveBefore?: Date | undefined;

  /**
   * The maximum number of items to return in a single page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request to retrieve the following page; absent when
   * there are no more results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for GetSubscriptionHistory.
 * @public
 */
export interface GetSubscriptionHistoryResponse {
  /**
   * The page of historical subscription records for the user.
   * @public
   */
  items: Subscription[] | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request to retrieve the following page; absent when
   * there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for GetThirdPartyCost.
 * @public
 */
export interface GetThirdPartyCostRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the cost to return.
   * @public
   */
  costId: string | undefined;
}

/**
 * A seller-declared, non-AWS recurring cost for an app. A flat monthly charge that stands until the
 * developer updates or removes it (no proration, no usage scaling).
 * @public
 */
export interface ThirdPartyCostItem {
  /**
   * The ID of the app the cost belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the cost.
   * @public
   */
  costId: string | undefined;

  /**
   * A human-readable label for the cost (for example, "Anthropic API").
   * @public
   */
  label: string | undefined;

  /**
   * The flat monthly amount as a decimal string (for example, "12.50").
   * @public
   */
  amount: string | undefined;

  /**
   * How often the cost recurs. MONTHLY is the only value today.
   * @public
   */
  frequency: ThirdPartyCostFrequency | undefined;

  /**
   * The currency of the amount. USD is the only supported currency.
   * @public
   */
  currency: Currency | undefined;

  /**
   * A free-form description of the cost.
   * @public
   */
  description?: string | undefined;

  /**
   * First month (YYYY-MM) the cost applies in. Absent means the cost has no start month.
   * @public
   */
  effectiveFrom?: string | undefined;

  /**
   * Last month (YYYY-MM) the cost applies in. Absent means the cost has no end month.
   * @public
   */
  effectiveTo?: string | undefined;

  /**
   * The time the cost was created.
   * @public
   */
  createdAt: Date | undefined;

  /**
   * The time the cost was last updated.
   * @public
   */
  updatedAt: Date | undefined;
}

/**
 * Output for GetThirdPartyCost.
 * @public
 */
export interface GetThirdPartyCostResponse {
  /**
   * The requested third-party cost.
   * @public
   */
  item: ThirdPartyCostItem | undefined;
}

/**
 * Input for ListApps.
 * @public
 */
export interface ListAppsRequest {
  /**
   * The maximum number of items to return in a single page. Valid range: 1 to 100.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request
   * to retrieve the following page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Output for ListApps.
 * @public
 */
export interface ListAppsResponse {
  /**
   * The page of apps owned by the caller's account.
   * @public
   */
  apps: App[] | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request
   * to retrieve the following page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for ListMetrics.
 * @public
 */
export interface ListMetricsRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The offering stage to list metrics from: DRAFT (the latest authored draft) or PUBLISHED (the
   * published offering customers see). Absent: PUBLISHED when scope=live, DRAFT when scope=sandbox. A stage with
   * nothing published lists as empty.
   * @public
   */
  stage?: PlanStage | undefined;

  /**
   * The maximum number of items to return in a single page. Valid range is 1 to 100.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request to
   * retrieve the following page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Required. The environment: live or sandbox. live reads the published offering by default;
   * sandbox reads the app's draft (what the sandbox runs).
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for ListMetrics.
 * @public
 */
export interface ListMetricsResponse {
  /**
   * A list of metrics.
   * @public
   */
  metrics: Metric[] | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request to
   * retrieve the following page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for ListOneTimePrices.
 * @public
 */
export interface ListOneTimePricesRequest {
  /**
   * The ID of the app whose one-time prices are listed.
   * @public
   */
  appId: string | undefined;

  /**
   * The offering stage to list one-time prices from: DRAFT (the latest authored draft) or PUBLISHED
   * (the published offering customers see). Absent: PUBLISHED when scope=live, DRAFT when scope=sandbox.
   * @public
   */
  stage?: PlanStage | undefined;

  /**
   * The maximum number of one-time prices to return in a single call. To retrieve the remaining results, make another call with the
   * nextToken value that is returned in the response.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * The pagination token that is returned by a previous call. Use it to retrieve the next page of results. Omit this parameter on the first
   * call.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Required. The environment: live or sandbox. live reads the published offering by default;
   * sandbox reads the app's draft (what the sandbox runs).
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for ListOneTimePrices.
 * @public
 */
export interface ListOneTimePricesResponse {
  /**
   * The one-time prices for the app.
   * @public
   */
  oneTimePrices: OneTimePrice[] | undefined;

  /**
   * The pagination token to use in a subsequent call to retrieve the next page of results. This value is absent when there are no more
   * results to return.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for ListPlans.
 * @public
 */
export interface ListPlansRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * Which offering stage to list plans from: DRAFT (the latest authored draft) or PUBLISHED (the
   * published offering customers see). Absent: PUBLISHED when scope=live, DRAFT when scope=sandbox. A stage with
   * nothing published yet lists as empty.
   * @public
   */
  stage?: PlanStage | undefined;

  /**
   * The maximum number of items to return in a single page. Valid range is 1 to 100.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request to
   * retrieve the following page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Required. The environment: live or sandbox. live reads the published offering by default;
   * sandbox reads the app's draft (what the sandbox runs).
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for ListPlans.
 * @public
 */
export interface ListPlansResponse {
  /**
   * The page of plans for the app; each carries the stage it was read from.
   * @public
   */
  plans: Plan[] | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request to
   * retrieve the following page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for ListSubscriptions.
 * @public
 */
export interface ListSubscriptionsRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The maximum number of items to return in a single page.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request to retrieve the following page; absent when
   * there are no more results.
   * @public
   */
  nextToken?: string | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * A summary of a user's subscription to a plan for an app, read from the user's latest
 * subscription record. While a change is scheduled, planId, effectiveAt and billingCycle describe
 * the scheduled change. Call GetSubscription for the subscription in effect.
 * @public
 */
export interface SubscriptionSummary {
  /**
   * The ID of the app that the subscription belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The opaque end-user identifier that the subscription belongs to.
   * @public
   */
  userId: string | undefined;

  /**
   * The ID of the plan on the user's latest subscription record. If a plan change is scheduled,
   * this is the plan the subscription moves to; if a cancellation is scheduled or has taken
   * effect, it is absent. Call GetSubscription for the plan in effect.
   * @public
   */
  planId?: string | undefined;

  /**
   * The time when the subscription took effect.
   * @public
   */
  effectiveAt: Date | undefined;

  /**
   * The fixed reference instant the recurring billing cycle is measured from. It is set when the subscription first takes effect and stays
   * fixed as periods roll forward, so it is normally an older date than the current period — not the start of the current period. The
   * resolved current-period end (`currentPeriodEndsAt`) is available on GetSubscription for a single user; this summary carries only the
   * anchor.
   * @public
   */
  billingAnchorDate: Date | undefined;

  /**
   * The billing cycle of the subscription, such as monthly or annual.
   * @public
   */
  billingCycle?: BillingCycle | undefined;
}

/**
 * Output for ListSubscriptions.
 * @public
 */
export interface ListSubscriptionsResponse {
  /**
   * The page of subscription summaries for the app.
   * @public
   */
  items: SubscriptionSummary[] | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request to retrieve the following page; absent when
   * there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for ListTagsForResource.
 * @public
 */
export interface ListTagsForResourceRequest {
  /**
   * ARN of the app, pricing plan, billing metric or one-time price whose tags to list.
   * @public
   */
  resourceArn: string | undefined;
}

/**
 * Output for ListTagsForResource.
 * @public
 */
export interface ListTagsForResourceResponse {
  /**
   * The tags on the resource.
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * Input for ListThirdPartyCosts.
 * @public
 */
export interface ListThirdPartyCostsRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The maximum number of items to return in a single page. Valid range: 1-100.
   * @public
   */
  maxResults?: number | undefined;

  /**
   * An opaque pagination token. Pass the value returned in a response back on the next request to
   * retrieve the following page; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Output for ListThirdPartyCosts.
 * @public
 */
export interface ListThirdPartyCostsResponse {
  /**
   * The app's declared third-party costs.
   * @public
   */
  items: ThirdPartyCostItem[] | undefined;

  /**
   * The pagination token; absent when there are no more results.
   * @public
   */
  nextToken?: string | undefined;
}

/**
 * Input for PublishDraft. This operation carries no scope selector: publishing is a lifecycle
 * transition on the live app. The sandbox always runs the app's draft and is never published to
 * directly, so publish always addresses the live app.
 * @public
 */
export interface PublishDraftRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;
}

/**
 * Output for PublishDraft.
 * @public
 */
export interface PublishDraftResponse {
  /**
   * The app after publish. The published draft is now live.
   * @public
   */
  app: App | undefined;
}

/**
 * Input for PutAwsServiceEvent.
 * @public
 */
export interface PutAwsServiceEventRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous
   * request, the service ignores the request, but does not return an error.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * An opaque identifier that you assign to an end user. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * The AWS service name that emitted the usage event.
   * @public
   */
  service: string | undefined;

  /**
   * The AWS operation (API action) that produced the usage event.
   * @public
   */
  operation: string | undefined;

  /**
   * A non-negative decimal quantity represented as a string (for example, "1500" or "12.5").
   * @public
   */
  quantity?: string | undefined;

  /**
   * The time the event occurred, as an ISO-8601 date-time in UTC (for example, "2026-07-26T15:04:05Z").
   * @public
   */
  timestamp: Date | undefined;

  /**
   * The AWS Region in which the event occurred.
   * @public
   */
  awsRegion?: string | undefined;

  /**
   * The key/value properties carried on a usage event. Property values can be referenced by metric filters and grouping.
   * @public
   */
  properties?: Record<string, string> | undefined;

  /**
   * The environment of the app that this operation applies to. Specify live to use the live app, or sandbox to use the app's isolated test
   * environment.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for PutAwsServiceEvent.
 * @public
 */
export interface PutAwsServiceEventResponse {
  /**
   * The ID assigned to the recorded event.
   * @public
   */
  eventId: string | undefined;

  /**
   * The processing status of the accepted event.
   * @public
   */
  status: ServiceEventStatus | undefined;
}

/**
 * One developer-computed charge.
 * @public
 */
export interface CustomCharge {
  /**
   * Caller-chosen stable id for THIS charge. It is the idempotency and replace key: re-submitting
   * the same chargeId within its assigned period upserts the charge in place. A chargeId is bound
   * to the first period it is accepted into; re-submitting it after that period rolls over is
   * refused (ConflictException) rather than billing it again, so it must be unique per charge for
   * this user across all periods — use a UUID or your own invoice-line id (the caller does not
   * know the billing period, so it cannot be encoded in the id).
   * @public
   */
  chargeId: string | undefined;

  /**
   * Human-readable description, surfaced on the invoice line.
   * @public
   */
  description: string | undefined;

  /**
   * The charge, as a decimal string in major currency units (for example, "12.50").
   * @public
   */
  amount: string | undefined;

  /**
   * The ISO 4217 currency of the amount. Only USD is supported; a non-USD value is
   * rejected.
   * @public
   */
  currency: string | undefined;

  /**
   * Optional metric this charge derives from. Omitted for a charge not tied to a metric
   * (a flat or custom fee).
   * @public
   */
  metricId?: string | undefined;

  /**
   * Optional product tax code; defaults to the service default when omitted.
   * @public
   */
  taxCode?: string | undefined;
}

/**
 * @public
 */
export interface PutCustomChargesRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The end user these charges bill.
   * @public
   */
  userId: string | undefined;

  /**
   * The custom charges to add to this user's next invoice. Stored at the submitted grain; the
   * service never splits a charge. Accepted all-or-nothing.
   * @public
   */
  charges: CustomCharge[] | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * @public
 */
export interface PutCustomChargesResponse {
  /**
   * The billing period the service assigned these charges to, resolved from the user's current
   * subscription. The caller supplies no window; this reports where the charges landed.
   * @public
   */
  billingPeriodStartAt: Date | undefined;

  /**
   * End of the assigned billing period.
   * @public
   */
  billingPeriodEndAt: Date | undefined;
}

/**
 * Input for PutEvent.
 * @public
 */
export interface PutEventRequest {
  /**
   * The ID of the app the event belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one
   * time. If this token matches a previous request, the service ignores the request but does not
   * return an error.
   * @public
   */
  clientToken?: string | undefined;

  /**
   * The ID of the end user the event is attributed to. Do not include personally identifiable or otherwise sensitive data in this value.
   * @public
   */
  userId: string | undefined;

  /**
   * The event type. Correlates with the event type of the metrics that aggregate it.
   * @public
   */
  eventType: string | undefined;

  /**
   * The amount of usage the event represents, as a non-negative decimal string (for example, "1" or
   * "12.5").
   * @public
   */
  quantity: string | undefined;

  /**
   * The time the event occurred.
   * @public
   */
  timestamp: Date | undefined;

  /**
   * The key/value properties carried on the event, usable in metric filters and grouping.
   * When a metric sums or takes the max of a property, that property's value must be a plain
   * non-negative decimal (up to 15 digits before the point and 6 after; no sign, exponent, spaces,
   * or commas, for example "1200" or "12.5"), and events that break this are rejected.
   * @public
   */
  properties?: Record<string, string> | undefined;

  /**
   * The environment of the app that this operation applies to: the live app or the app's isolated
   * sandbox test environment.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for PutEvent.
 * @public
 */
export interface PutEventResponse {
  /**
   * The server-assigned identifier for the recorded event.
   * @public
   */
  eventId: string | undefined;

  /**
   * The status of the recorded event.
   * @public
   */
  status: string | undefined;
}

/**
 * Input for PutThirdPartyCost. This operation carries no scope selector: it always addresses the
 * live app. Third-party cost is app-level configuration and is not scoped to the sandbox.
 * @public
 */
export interface PutThirdPartyCostRequest {
  /**
   * The ID of the app the cost belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the cost. Omit it to create a new cost, or supply an existing cost ID to update that
   * cost in place.
   * @public
   */
  costId?: string | undefined;

  /**
   * A human-readable label for the cost (for example, "Anthropic API").
   * @public
   */
  label: string | undefined;

  /**
   * A flat monthly amount as a decimal string (for example, "12.50").
   * @public
   */
  amount: string | undefined;

  /**
   * How often the cost recurs. MONTHLY is the only value today.
   * @public
   */
  frequency?: ThirdPartyCostFrequency | undefined;

  /**
   * The currency of the amount. Defaults to USD when omitted (USD is the only supported currency).
   * @public
   */
  currency?: Currency | undefined;

  /**
   * A free-form description of the cost.
   * @public
   */
  description?: string | undefined;

  /**
   * First month (YYYY-MM) the cost applies in. Absent means the cost has no start month.
   * @public
   */
  effectiveFrom?: string | undefined;

  /**
   * Last month (YYYY-MM) the cost applies in. Absent means the cost has no end month. When both
   * are present, effectiveFrom must not be after effectiveTo.
   * @public
   */
  effectiveTo?: string | undefined;

  /**
   * AWS App Monetization does not use this value for this operation. To retry without creating a
   * duplicate cost, pass the `costId` returned by the first call.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Output for PutThirdPartyCost.
 * @public
 */
export interface PutThirdPartyCostResponse {
  /**
   * The third-party cost that was created or updated.
   * @public
   */
  item: ThirdPartyCostItem | undefined;
}

/**
 * Input for TagResource.
 * @public
 */
export interface TagResourceRequest {
  /**
   * ARN of the app, pricing plan, billing metric or one-time price to tag.
   * @public
   */
  resourceArn: string | undefined;

  /**
   * Tags to add. A tag whose key already exists on the resource has its value overwritten.
   * @public
   */
  tags: Record<string, string> | undefined;
}

/**
 * Output for TagResource.
 * @public
 */
export interface TagResourceResponse {}

/**
 * Input for UntagResource.
 * @public
 */
export interface UntagResourceRequest {
  /**
   * ARN of the app, pricing plan, billing metric or one-time price to remove tags from.
   * @public
   */
  resourceArn: string | undefined;

  /**
   * Keys of the tags to remove. A key that is not on the resource is ignored.
   * @public
   */
  tagKeys: string[] | undefined;
}

/**
 * Output for UntagResource.
 * @public
 */
export interface UntagResourceResponse {}

/**
 * Input for UpdateApp.
 * @public
 */
export interface UpdateAppRequest {
  /**
   * The ID of the app to update. You can identify the app by either its ID or its Amazon
   * Resource Name (ARN). If you provide both, they must refer to the same app.
   * @public
   */
  appId: string | undefined;

  /**
   * A human-readable display name for the app.
   * @public
   */
  name?: string | undefined;

  /**
   * The new description. An empty string clears it; omitting the member keeps the current one.
   * @public
   */
  description?: string | undefined;

  /**
   * The Amazon Resource Name (ARN) of the app. You can identify the app by either its ID or its
   * ARN. If you provide both, they must refer to the same app. A sandbox ARN names the app's
   * sandbox; if you also send scope, the two must name the same environment.
   * @public
   */
  identifier?: string | undefined;

  /**
   * The environment to act on: live or sandbox. Optional. You can name the environment with this
   * member, with a sandbox resource ARN, or both; if you send both they must name the same
   * environment, or the request is rejected.
   * @public
   */
  scope?: RequestScope | undefined;

  /**
   * Optional cost-tracking configuration: the IAM role AWS App Monetization uses to track
   * this app's AWS costs. Passing a role also requires permission for iam:PassRole on it. You
   * can send it with or without a new name or description.
   * @public
   */
  costTracking?: CostTrackingConfiguration | undefined;
}

/**
 * Output for UpdateApp.
 * @public
 */
export interface UpdateAppResponse {
  /**
   * The updated app.
   * @public
   */
  app: App | undefined;
}

/**
 * Updates mutable fields on a payment registration. All top-level fields are optional — omitting a
 * field leaves the existing value unchanged. Supplying a sub-structure (for example,
 * developerAddress) replaces it entirely. Status is immutable via this operation. For an app bound
 * to a payment registration the edit applies to that registration and therefore to every app bound
 * to it. With paymentRegistrationId the call instead binds the app to that registration, or
 * rebinds it from another one, and carries no legal details.
 * @public
 */
export interface UpdateAppPaymentRegistrationRequest {
  /**
   * The ID of the app whose payment registration is updated.
   * @public
   */
  appId: string | undefined;

  /**
   * Binds the app to this payment registration, owned by the caller, or rebinds it from another
   * one. Cannot be combined with legal-detail or contact members. Naming the registration the
   * app already holds succeeds without a write.
   * @public
   */
  paymentRegistrationId?: string | undefined;

  /**
   * Your registered legal name.
   * @public
   */
  legalName?: string | undefined;

  /**
   * Your business address.
   * @public
   */
  developerAddress?: DeveloperAddress | undefined;

  /**
   * Your tax registration number (for example, VAT, GST, or EIN).
   * @public
   */
  taxRegistrationNumber?: string | undefined;

  /**
   * Your primary contact email for this registration, distinct from supportEmail (the address shown to customers).
   * @public
   */
  email?: string | undefined;

  /**
   * Your support email address, displayed in the invoice footer.
   * @public
   */
  supportEmail?: string | undefined;

  /**
   * Customer-facing name (doing-business-as) shown to buyers on invoices, distinct from legalName.
   * @public
   */
  displayName?: string | undefined;

  /**
   * Customer-facing support phone number shown to buyers on invoices.
   * @public
   */
  supportPhone?: string | undefined;

  /**
   * Logo printed on the seller's invoices: raw PNG or JPEG bytes, up to 100 KiB. The image type is
   * detected from the bytes. Write-only: the logo is not returned by GetAppPaymentRegistration.
   * @public
   */
  invoiceLogo?: Uint8Array | undefined;

  /**
   * The jurisdictions where the seller is registered to collect tax.
   * @public
   */
  taxRegistrations?: TaxRegistration[] | undefined;

  /**
   * Required. The environment: live or sandbox.
   * @public
   */
  scope: RequestScope | undefined;
}

/**
 * Output for UpdateAppPaymentRegistration.
 * @public
 */
export interface UpdateAppPaymentRegistrationResponse {
  /**
   * The app's updated payment registration.
   * @public
   */
  appPaymentRegistration: AppPaymentRegistration | undefined;
}

/**
 * Input for UpdateMetric. This operation carries no scope selector: metric authoring always
 * addresses the live app. The sandbox always runs the live app's draft, so its metrics are
 * read-only through this API. Read them with GetMetric or ListMetrics using scope=sandbox or
 * stage=DRAFT.
 * @public
 */
export interface UpdateMetricRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the metric to update.
   * @public
   */
  metricId: string | undefined;

  /**
   * A human-readable display name for the metric.
   * @public
   */
  name?: string | undefined;

  /**
   * A description of what the metric measures.
   * @public
   */
  description?: string | undefined;

  /**
   * The event type this metric aggregates.
   * @public
   */
  eventType?: string | undefined;

  /**
   * The unit of measure for the metric (for example, "requests"), in lowercase snake_case.
   * @public
   */
  unitName?: string | undefined;

  /**
   * The aggregation definition: filters, aggregation function, grouping, and period.
   * @public
   */
  definition?: MetricDefinition | undefined;
}

/**
 * Output for UpdateMetric.
 * @public
 */
export interface UpdateMetricResponse {
  /**
   * The updated metric.
   * @public
   */
  metric: Metric | undefined;
}

/**
 * Input for UpdateOneTimePrice.
 * @public
 */
export interface UpdateOneTimePriceRequest {
  /**
   * The ID of the app the one-time price belongs to.
   * @public
   */
  appId: string | undefined;

  /**
   * The ID of the one-time price to update.
   * @public
   */
  oneTimePriceId: string | undefined;

  /**
   * The new definition to apply to the one-time price, including its display name, price, metric, and credited capacity.
   * @public
   */
  definition: OneTimePriceDefinition | undefined;

  /**
   * A unique, case-sensitive identifier to ensure that the operation completes no more than one time. If this token matches a previous
   * request, the service ignores the request but does not return an error.
   * @public
   */
  clientToken?: string | undefined;
}

/**
 * Output for UpdateOneTimePrice.
 * @public
 */
export interface UpdateOneTimePriceResponse {
  /**
   * The updated one-time price.
   * @public
   */
  oneTimePrice: OneTimePrice | undefined;
}

/**
 * Input for UpdatePlan. This operation carries no scope selector: plan authoring always addresses
 * the live app. The sandbox always runs the live app's draft, so its plans are read-only through
 * this API. Read them with GetPlan or ListPlans using scope=sandbox or stage=DRAFT.
 * @public
 */
export interface UpdatePlanRequest {
  /**
   * The ID of the app.
   * @public
   */
  appId: string | undefined;

  /**
   * The identifier of the plan. AWS App Monetization generates this value when you create the
   * plan. It is unique within the app and is never reused. Treat it as opaque.
   * @public
   */
  planId: string | undefined;

  /**
   * The plan's updated pricing and packaging definition.
   * @public
   */
  definition: PlanDefinition | undefined;
}

/**
 * Output for UpdatePlan.
 * @public
 */
export interface UpdatePlanResponse {
  /**
   * The updated plan.
   * @public
   */
  plan: Plan | undefined;
}
