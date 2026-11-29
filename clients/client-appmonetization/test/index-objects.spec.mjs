import {
  AccessDeniedException,
  AccessDeniedException$,
  AdditionalAppEligibility,
  AggregationFunction,
  AlternativeInputs$,
  AlternativesOutcome$,
  App$,
  AppMonetization,
  AppMonetizationClient,
  AppMonetizationServiceException,
  AppPaymentRegistration$,
  AppPaymentRegistrationStatus,
  AppQuota$,
  AppQuotaConfig$,
  AppStatus,
  AppTieredQuota$,
  ArchiveMetric$,
  ArchiveMetricCommand,
  ArchiveMetricRequest$,
  ArchiveMetricResponse$,
  ArchivePlan$,
  ArchivePlanCommand,
  ArchivePlanRequest$,
  ArchivePlanResponse$,
  BillableAction$,
  BillingCycle,
  BreakEvenPoint$,
  BreakEvenRange$,
  BusinessType,
  CancelSubscription$,
  CancelSubscriptionCommand,
  CancelSubscriptionRequest$,
  CancelSubscriptionResponse$,
  CheckoutDropOff$,
  CheckoutItem$,
  CheckoutOutcome$,
  CheckoutRedirect$,
  Comparable$,
  ComparableMechanism,
  ComparablesOptIn,
  ConflictException,
  ConflictException$,
  CostCover$,
  CostCoverStatus,
  CostGroup$,
  CostInputs$,
  CostOutcome$,
  CostSource,
  CostTrackingConfiguration$,
  CostType,
  CreateApp$,
  CreateAppCommand,
  CreateAppPaymentRegistration$,
  CreateAppPaymentRegistrationCommand,
  CreateAppPaymentRegistrationRequest$,
  CreateAppPaymentRegistrationResponse$,
  CreateAppRequest$,
  CreateAppResponse$,
  CreateBillingPortalSession$,
  CreateBillingPortalSessionCommand,
  CreateBillingPortalSessionRequest$,
  CreateBillingPortalSessionResponse$,
  CreateMetric$,
  CreateMetricCommand,
  CreateMetricRequest$,
  CreateMetricResponse$,
  CreateOneTimeCheckoutSession$,
  CreateOneTimeCheckoutSessionCommand,
  CreateOneTimeCheckoutSessionRequest$,
  CreateOneTimeCheckoutSessionResponse$,
  CreateOneTimePrice$,
  CreateOneTimePriceCommand,
  CreateOneTimePriceRequest$,
  CreateOneTimePriceResponse$,
  CreatePlan$,
  CreatePlanCommand,
  CreatePlanRequest$,
  CreatePlanResponse$,
  CreateSubscriptionCheckoutSession$,
  CreateSubscriptionCheckoutSessionCommand,
  CreateSubscriptionCheckoutSessionRequest$,
  CreateSubscriptionCheckoutSessionResponse$,
  Currency,
  CustomCharge$,
  CustomerSegment,
  CustomerType$,
  DeleteApp$,
  DeleteAppCommand,
  DeleteAppRequest$,
  DeleteAppResponse$,
  DeleteOneTimePrice$,
  DeleteOneTimePriceCommand,
  DeleteOneTimePriceRequest$,
  DeleteOneTimePriceResponse$,
  DeleteThirdPartyCost$,
  DeleteThirdPartyCostCommand,
  DeleteThirdPartyCostRequest$,
  DeleteThirdPartyCostResponse$,
  DeveloperAddress$,
  DroppedComparable$,
  EntitlementDecision,
  EntitlementMetricStatus$,
  EntitlementReason$,
  EntitlementReasonCategory,
  EntitlementReasonCode,
  EvaluatedPlanPrice$,
  FeatureScores$,
  FilterOperator,
  FreeTierOutcome$,
  FreeTierStatus,
  FreeTierStatusSource,
  GetApp$,
  GetAppCommand,
  GetAppInfraCostSummary$,
  GetAppInfraCostSummaryCommand,
  GetAppInfraCostSummaryRequest$,
  GetAppInfraCostSummaryResponse$,
  GetAppPaymentRegistration$,
  GetAppPaymentRegistrationCommand,
  GetAppPaymentRegistrationRequest$,
  GetAppPaymentRegistrationResponse$,
  GetAppRequest$,
  GetAppResponse$,
  GetAppRevenueSummary$,
  GetAppRevenueSummaryCommand,
  GetAppRevenueSummaryRequest$,
  GetAppRevenueSummaryResponse$,
  GetAppSubscriptionSummary$,
  GetAppSubscriptionSummaryCommand,
  GetAppSubscriptionSummaryRequest$,
  GetAppSubscriptionSummaryResponse$,
  GetAppUsageSummary$,
  GetAppUsageSummaryCommand,
  GetAppUsageSummaryRequest$,
  GetAppUsageSummaryResponse$,
  GetEntitlementDecision$,
  GetEntitlementDecisionCommand,
  GetEntitlementDecisionRequest$,
  GetEntitlementDecisionResponse$,
  GetMetric$,
  GetMetricCommand,
  GetMetricRequest$,
  GetMetricResponse$,
  GetMetricUsage$,
  GetMetricUsageCommand,
  GetMetricUsageRequest$,
  GetMetricUsageResponse$,
  GetOneTimePrice$,
  GetOneTimePriceCommand,
  GetOneTimePriceRequest$,
  GetOneTimePriceResponse$,
  GetPlan$,
  GetPlanCommand,
  GetPlanRecommendation$,
  GetPlanRecommendationCommand,
  GetPlanRecommendationRequest$,
  GetPlanRecommendationResponse$,
  GetPlanRequest$,
  GetPlanResponse$,
  GetSubscription$,
  GetSubscriptionCommand,
  GetSubscriptionHistory$,
  GetSubscriptionHistoryCommand,
  GetSubscriptionHistoryRequest$,
  GetSubscriptionHistoryResponse$,
  GetSubscriptionRequest$,
  GetSubscriptionResponse$,
  GetThirdPartyCost$,
  GetThirdPartyCostCommand,
  GetThirdPartyCostRequest$,
  GetThirdPartyCostResponse$,
  IdempotencyConflictException,
  IdempotencyConflictException$,
  InfraCostSummaryDimension,
  InternalServerException,
  InternalServerException$,
  InvalidConfigurationException,
  InvalidConfigurationException$,
  ListApps$,
  ListAppsCommand,
  ListAppsRequest$,
  ListAppsResponse$,
  ListMetrics$,
  ListMetricsCommand,
  ListMetricsRequest$,
  ListMetricsResponse$,
  ListOneTimePrices$,
  ListOneTimePricesCommand,
  ListOneTimePricesRequest$,
  ListOneTimePricesResponse$,
  ListPlans$,
  ListPlansCommand,
  ListPlansRequest$,
  ListPlansResponse$,
  ListSubscriptions$,
  ListSubscriptionsCommand,
  ListSubscriptionsRequest$,
  ListSubscriptionsResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  ListThirdPartyCosts$,
  ListThirdPartyCostsCommand,
  ListThirdPartyCostsRequest$,
  ListThirdPartyCostsResponse$,
  MarketInputs$,
  MaxTierOutcome$,
  MaxTierStatus,
  MeasuredConversion$,
  Metric$,
  MetricDefinition$,
  MetricFilter$,
  MetricUsage$,
  ModelComparison$,
  OneTimePrice$,
  OneTimePriceDefinition$,
  OutsideOption$,
  OveragePolicy,
  paginateGetMetricUsage,
  paginateGetSubscriptionHistory,
  paginateListApps,
  paginateListMetrics,
  paginateListOneTimePrices,
  paginateListPlans,
  paginateListSubscriptions,
  paginateListThirdPartyCosts,
  PaymentFailurePolicy$,
  PaymentRegistrationStatus,
  PendingChange$,
  PeriodType,
  Plan$,
  PlanDefinition$,
  PlanInclusion,
  PlanOptions$,
  PlanOptionsOutcome$,
  PlanPrice$,
  PlanRecommendationAppType,
  PlanRecommendationCostStatus,
  PlanSelectionRedirect$,
  PlanStage,
  Price$,
  PriceRange$,
  PricingAnalysis$,
  PricingModel,
  PricingModelCaveat,
  PricingPreferenceOutcome,
  PublishDraft$,
  PublishDraftCommand,
  PublishDraftRequest$,
  PublishDraftResponse$,
  PublishedPrice$,
  PutAwsServiceEvent$,
  PutAwsServiceEventCommand,
  PutAwsServiceEventRequest$,
  PutAwsServiceEventResponse$,
  PutCustomCharges$,
  PutCustomChargesCommand,
  PutCustomChargesRequest$,
  PutCustomChargesResponse$,
  PutEvent$,
  PutEventCommand,
  PutEventRequest$,
  PutEventResponse$,
  PutThirdPartyCost$,
  PutThirdPartyCostCommand,
  PutThirdPartyCostRequest$,
  PutThirdPartyCostResponse$,
  RecommendationConfidence,
  RecommendationVerdict,
  RecommendedCreditPack$,
  RecommendedPlan$,
  RecommendedQuota$,
  RequestContext$,
  RequestScope,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  RevenueGroup$,
  RevenueSummaryDimension,
  RevisionConflictException,
  RevisionConflictException$,
  ServiceEventStatus,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  ServiceUnavailableException,
  ServiceUnavailableException$,
  Subscription$,
  SubscriptionChange$,
  SubscriptionGroup$,
  SubscriptionSummary$,
  SubscriptionSummaryDimension,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  TagResourceResponse$,
  TaxRegistration$,
  TaxRegistrationType,
  ThirdPartyCostFrequency,
  ThirdPartyCostItem$,
  ThrottlingException,
  ThrottlingException$,
  TierBand$,
  TieredOverage$,
  TieredPrice$,
  TierSemantics,
  UnitPrice$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UntagResourceResponse$,
  UpdateApp$,
  UpdateAppCommand,
  UpdateAppPaymentRegistration$,
  UpdateAppPaymentRegistrationCommand,
  UpdateAppPaymentRegistrationRequest$,
  UpdateAppPaymentRegistrationResponse$,
  UpdateAppRequest$,
  UpdateAppResponse$,
  UpdateMetric$,
  UpdateMetricCommand,
  UpdateMetricRequest$,
  UpdateMetricResponse$,
  UpdateOneTimePrice$,
  UpdateOneTimePriceCommand,
  UpdateOneTimePriceRequest$,
  UpdateOneTimePriceResponse$,
  UpdatePlan$,
  UpdatePlanCommand,
  UpdatePlanRequest$,
  UpdatePlanResponse$,
  UsageGroup$,
  UsageSource,
  UsageSpread,
  UsageSummaryDimension,
  ValidationException,
  ValidationException$,
  ValidationExceptionField$,
  ValidationExceptionReason,
  ValueKind,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof AppMonetizationClient === "function");
assert(typeof AppMonetization === "function");
// commands
assert(typeof ArchiveMetricCommand === "function");
assert(typeof ArchiveMetric$ === "object");
assert(typeof ArchivePlanCommand === "function");
assert(typeof ArchivePlan$ === "object");
assert(typeof CancelSubscriptionCommand === "function");
assert(typeof CancelSubscription$ === "object");
assert(typeof CreateAppCommand === "function");
assert(typeof CreateApp$ === "object");
assert(typeof CreateAppPaymentRegistrationCommand === "function");
assert(typeof CreateAppPaymentRegistration$ === "object");
assert(typeof CreateBillingPortalSessionCommand === "function");
assert(typeof CreateBillingPortalSession$ === "object");
assert(typeof CreateMetricCommand === "function");
assert(typeof CreateMetric$ === "object");
assert(typeof CreateOneTimeCheckoutSessionCommand === "function");
assert(typeof CreateOneTimeCheckoutSession$ === "object");
assert(typeof CreateOneTimePriceCommand === "function");
assert(typeof CreateOneTimePrice$ === "object");
assert(typeof CreatePlanCommand === "function");
assert(typeof CreatePlan$ === "object");
assert(typeof CreateSubscriptionCheckoutSessionCommand === "function");
assert(typeof CreateSubscriptionCheckoutSession$ === "object");
assert(typeof DeleteAppCommand === "function");
assert(typeof DeleteApp$ === "object");
assert(typeof DeleteOneTimePriceCommand === "function");
assert(typeof DeleteOneTimePrice$ === "object");
assert(typeof DeleteThirdPartyCostCommand === "function");
assert(typeof DeleteThirdPartyCost$ === "object");
assert(typeof GetAppCommand === "function");
assert(typeof GetApp$ === "object");
assert(typeof GetAppInfraCostSummaryCommand === "function");
assert(typeof GetAppInfraCostSummary$ === "object");
assert(typeof GetAppPaymentRegistrationCommand === "function");
assert(typeof GetAppPaymentRegistration$ === "object");
assert(typeof GetAppRevenueSummaryCommand === "function");
assert(typeof GetAppRevenueSummary$ === "object");
assert(typeof GetAppSubscriptionSummaryCommand === "function");
assert(typeof GetAppSubscriptionSummary$ === "object");
assert(typeof GetAppUsageSummaryCommand === "function");
assert(typeof GetAppUsageSummary$ === "object");
assert(typeof GetEntitlementDecisionCommand === "function");
assert(typeof GetEntitlementDecision$ === "object");
assert(typeof GetMetricCommand === "function");
assert(typeof GetMetric$ === "object");
assert(typeof GetMetricUsageCommand === "function");
assert(typeof GetMetricUsage$ === "object");
assert(typeof GetOneTimePriceCommand === "function");
assert(typeof GetOneTimePrice$ === "object");
assert(typeof GetPlanCommand === "function");
assert(typeof GetPlan$ === "object");
assert(typeof GetPlanRecommendationCommand === "function");
assert(typeof GetPlanRecommendation$ === "object");
assert(typeof GetSubscriptionCommand === "function");
assert(typeof GetSubscription$ === "object");
assert(typeof GetSubscriptionHistoryCommand === "function");
assert(typeof GetSubscriptionHistory$ === "object");
assert(typeof GetThirdPartyCostCommand === "function");
assert(typeof GetThirdPartyCost$ === "object");
assert(typeof ListAppsCommand === "function");
assert(typeof ListApps$ === "object");
assert(typeof ListMetricsCommand === "function");
assert(typeof ListMetrics$ === "object");
assert(typeof ListOneTimePricesCommand === "function");
assert(typeof ListOneTimePrices$ === "object");
assert(typeof ListPlansCommand === "function");
assert(typeof ListPlans$ === "object");
assert(typeof ListSubscriptionsCommand === "function");
assert(typeof ListSubscriptions$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof ListThirdPartyCostsCommand === "function");
assert(typeof ListThirdPartyCosts$ === "object");
assert(typeof PublishDraftCommand === "function");
assert(typeof PublishDraft$ === "object");
assert(typeof PutAwsServiceEventCommand === "function");
assert(typeof PutAwsServiceEvent$ === "object");
assert(typeof PutCustomChargesCommand === "function");
assert(typeof PutCustomCharges$ === "object");
assert(typeof PutEventCommand === "function");
assert(typeof PutEvent$ === "object");
assert(typeof PutThirdPartyCostCommand === "function");
assert(typeof PutThirdPartyCost$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateAppCommand === "function");
assert(typeof UpdateApp$ === "object");
assert(typeof UpdateAppPaymentRegistrationCommand === "function");
assert(typeof UpdateAppPaymentRegistration$ === "object");
assert(typeof UpdateMetricCommand === "function");
assert(typeof UpdateMetric$ === "object");
assert(typeof UpdateOneTimePriceCommand === "function");
assert(typeof UpdateOneTimePrice$ === "object");
assert(typeof UpdatePlanCommand === "function");
assert(typeof UpdatePlan$ === "object");
// structural schemas
assert(typeof AlternativeInputs$ === "object");
assert(typeof AlternativesOutcome$ === "object");
assert(typeof App$ === "object");
assert(typeof AppPaymentRegistration$ === "object");
assert(typeof AppQuota$ === "object");
assert(typeof AppQuotaConfig$ === "object");
assert(typeof AppTieredQuota$ === "object");
assert(typeof ArchiveMetricRequest$ === "object");
assert(typeof ArchiveMetricResponse$ === "object");
assert(typeof ArchivePlanRequest$ === "object");
assert(typeof ArchivePlanResponse$ === "object");
assert(typeof BillableAction$ === "object");
assert(typeof BreakEvenPoint$ === "object");
assert(typeof BreakEvenRange$ === "object");
assert(typeof CancelSubscriptionRequest$ === "object");
assert(typeof CancelSubscriptionResponse$ === "object");
assert(typeof CheckoutDropOff$ === "object");
assert(typeof CheckoutItem$ === "object");
assert(typeof CheckoutOutcome$ === "object");
assert(typeof CheckoutRedirect$ === "object");
assert(typeof Comparable$ === "object");
assert(typeof CostCover$ === "object");
assert(typeof CostGroup$ === "object");
assert(typeof CostInputs$ === "object");
assert(typeof CostOutcome$ === "object");
assert(typeof CostTrackingConfiguration$ === "object");
assert(typeof CreateAppPaymentRegistrationRequest$ === "object");
assert(typeof CreateAppPaymentRegistrationResponse$ === "object");
assert(typeof CreateAppRequest$ === "object");
assert(typeof CreateAppResponse$ === "object");
assert(typeof CreateBillingPortalSessionRequest$ === "object");
assert(typeof CreateBillingPortalSessionResponse$ === "object");
assert(typeof CreateMetricRequest$ === "object");
assert(typeof CreateMetricResponse$ === "object");
assert(typeof CreateOneTimeCheckoutSessionRequest$ === "object");
assert(typeof CreateOneTimeCheckoutSessionResponse$ === "object");
assert(typeof CreateOneTimePriceRequest$ === "object");
assert(typeof CreateOneTimePriceResponse$ === "object");
assert(typeof CreatePlanRequest$ === "object");
assert(typeof CreatePlanResponse$ === "object");
assert(typeof CreateSubscriptionCheckoutSessionRequest$ === "object");
assert(typeof CreateSubscriptionCheckoutSessionResponse$ === "object");
assert(typeof CustomCharge$ === "object");
assert(typeof CustomerType$ === "object");
assert(typeof DeleteAppRequest$ === "object");
assert(typeof DeleteAppResponse$ === "object");
assert(typeof DeleteOneTimePriceRequest$ === "object");
assert(typeof DeleteOneTimePriceResponse$ === "object");
assert(typeof DeleteThirdPartyCostRequest$ === "object");
assert(typeof DeleteThirdPartyCostResponse$ === "object");
assert(typeof DeveloperAddress$ === "object");
assert(typeof DroppedComparable$ === "object");
assert(typeof EntitlementMetricStatus$ === "object");
assert(typeof EntitlementReason$ === "object");
assert(typeof EvaluatedPlanPrice$ === "object");
assert(typeof FeatureScores$ === "object");
assert(typeof FreeTierOutcome$ === "object");
assert(typeof GetAppInfraCostSummaryRequest$ === "object");
assert(typeof GetAppInfraCostSummaryResponse$ === "object");
assert(typeof GetAppPaymentRegistrationRequest$ === "object");
assert(typeof GetAppPaymentRegistrationResponse$ === "object");
assert(typeof GetAppRequest$ === "object");
assert(typeof GetAppResponse$ === "object");
assert(typeof GetAppRevenueSummaryRequest$ === "object");
assert(typeof GetAppRevenueSummaryResponse$ === "object");
assert(typeof GetAppSubscriptionSummaryRequest$ === "object");
assert(typeof GetAppSubscriptionSummaryResponse$ === "object");
assert(typeof GetAppUsageSummaryRequest$ === "object");
assert(typeof GetAppUsageSummaryResponse$ === "object");
assert(typeof GetEntitlementDecisionRequest$ === "object");
assert(typeof GetEntitlementDecisionResponse$ === "object");
assert(typeof GetMetricRequest$ === "object");
assert(typeof GetMetricResponse$ === "object");
assert(typeof GetMetricUsageRequest$ === "object");
assert(typeof GetMetricUsageResponse$ === "object");
assert(typeof GetOneTimePriceRequest$ === "object");
assert(typeof GetOneTimePriceResponse$ === "object");
assert(typeof GetPlanRecommendationRequest$ === "object");
assert(typeof GetPlanRecommendationResponse$ === "object");
assert(typeof GetPlanRequest$ === "object");
assert(typeof GetPlanResponse$ === "object");
assert(typeof GetSubscriptionHistoryRequest$ === "object");
assert(typeof GetSubscriptionHistoryResponse$ === "object");
assert(typeof GetSubscriptionRequest$ === "object");
assert(typeof GetSubscriptionResponse$ === "object");
assert(typeof GetThirdPartyCostRequest$ === "object");
assert(typeof GetThirdPartyCostResponse$ === "object");
assert(typeof ListAppsRequest$ === "object");
assert(typeof ListAppsResponse$ === "object");
assert(typeof ListMetricsRequest$ === "object");
assert(typeof ListMetricsResponse$ === "object");
assert(typeof ListOneTimePricesRequest$ === "object");
assert(typeof ListOneTimePricesResponse$ === "object");
assert(typeof ListPlansRequest$ === "object");
assert(typeof ListPlansResponse$ === "object");
assert(typeof ListSubscriptionsRequest$ === "object");
assert(typeof ListSubscriptionsResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof ListThirdPartyCostsRequest$ === "object");
assert(typeof ListThirdPartyCostsResponse$ === "object");
assert(typeof MarketInputs$ === "object");
assert(typeof MaxTierOutcome$ === "object");
assert(typeof MeasuredConversion$ === "object");
assert(typeof Metric$ === "object");
assert(typeof MetricDefinition$ === "object");
assert(typeof MetricFilter$ === "object");
assert(typeof MetricUsage$ === "object");
assert(typeof ModelComparison$ === "object");
assert(typeof OneTimePrice$ === "object");
assert(typeof OneTimePriceDefinition$ === "object");
assert(typeof OutsideOption$ === "object");
assert(typeof PaymentFailurePolicy$ === "object");
assert(typeof PendingChange$ === "object");
assert(typeof Plan$ === "object");
assert(typeof PlanDefinition$ === "object");
assert(typeof PlanOptions$ === "object");
assert(typeof PlanOptionsOutcome$ === "object");
assert(typeof PlanPrice$ === "object");
assert(typeof PlanSelectionRedirect$ === "object");
assert(typeof Price$ === "object");
assert(typeof PriceRange$ === "object");
assert(typeof PricingAnalysis$ === "object");
assert(typeof PublishDraftRequest$ === "object");
assert(typeof PublishDraftResponse$ === "object");
assert(typeof PublishedPrice$ === "object");
assert(typeof PutAwsServiceEventRequest$ === "object");
assert(typeof PutAwsServiceEventResponse$ === "object");
assert(typeof PutCustomChargesRequest$ === "object");
assert(typeof PutCustomChargesResponse$ === "object");
assert(typeof PutEventRequest$ === "object");
assert(typeof PutEventResponse$ === "object");
assert(typeof PutThirdPartyCostRequest$ === "object");
assert(typeof PutThirdPartyCostResponse$ === "object");
assert(typeof RecommendedCreditPack$ === "object");
assert(typeof RecommendedPlan$ === "object");
assert(typeof RecommendedQuota$ === "object");
assert(typeof RequestContext$ === "object");
assert(typeof RevenueGroup$ === "object");
assert(typeof Subscription$ === "object");
assert(typeof SubscriptionChange$ === "object");
assert(typeof SubscriptionGroup$ === "object");
assert(typeof SubscriptionSummary$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof TagResourceResponse$ === "object");
assert(typeof TaxRegistration$ === "object");
assert(typeof ThirdPartyCostItem$ === "object");
assert(typeof TierBand$ === "object");
assert(typeof TieredOverage$ === "object");
assert(typeof TieredPrice$ === "object");
assert(typeof UnitPrice$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UntagResourceResponse$ === "object");
assert(typeof UpdateAppPaymentRegistrationRequest$ === "object");
assert(typeof UpdateAppPaymentRegistrationResponse$ === "object");
assert(typeof UpdateAppRequest$ === "object");
assert(typeof UpdateAppResponse$ === "object");
assert(typeof UpdateMetricRequest$ === "object");
assert(typeof UpdateMetricResponse$ === "object");
assert(typeof UpdateOneTimePriceRequest$ === "object");
assert(typeof UpdateOneTimePriceResponse$ === "object");
assert(typeof UpdatePlanRequest$ === "object");
assert(typeof UpdatePlanResponse$ === "object");
assert(typeof UsageGroup$ === "object");
assert(typeof ValidationExceptionField$ === "object");
// enums
assert(typeof AdditionalAppEligibility === "object");
assert(typeof AggregationFunction === "object");
assert(typeof AppPaymentRegistrationStatus === "object");
assert(typeof AppStatus === "object");
assert(typeof BillingCycle === "object");
assert(typeof BusinessType === "object");
assert(typeof ComparableMechanism === "object");
assert(typeof ComparablesOptIn === "object");
assert(typeof CostCoverStatus === "object");
assert(typeof CostSource === "object");
assert(typeof CostType === "object");
assert(typeof Currency === "object");
assert(typeof CustomerSegment === "object");
assert(typeof EntitlementDecision === "object");
assert(typeof EntitlementReasonCategory === "object");
assert(typeof EntitlementReasonCode === "object");
assert(typeof FilterOperator === "object");
assert(typeof FreeTierStatus === "object");
assert(typeof FreeTierStatusSource === "object");
assert(typeof InfraCostSummaryDimension === "object");
assert(typeof MaxTierStatus === "object");
assert(typeof OveragePolicy === "object");
assert(typeof PaymentRegistrationStatus === "object");
assert(typeof PeriodType === "object");
assert(typeof PlanInclusion === "object");
assert(typeof PlanRecommendationAppType === "object");
assert(typeof PlanRecommendationCostStatus === "object");
assert(typeof PlanStage === "object");
assert(typeof PricingModel === "object");
assert(typeof PricingModelCaveat === "object");
assert(typeof PricingPreferenceOutcome === "object");
assert(typeof RecommendationConfidence === "object");
assert(typeof RecommendationVerdict === "object");
assert(typeof RequestScope === "object");
assert(typeof RevenueSummaryDimension === "object");
assert(typeof ServiceEventStatus === "object");
assert(typeof SubscriptionSummaryDimension === "object");
assert(typeof TaxRegistrationType === "object");
assert(typeof ThirdPartyCostFrequency === "object");
assert(typeof TierSemantics === "object");
assert(typeof UsageSource === "object");
assert(typeof UsageSpread === "object");
assert(typeof UsageSummaryDimension === "object");
assert(typeof ValidationExceptionReason === "object");
assert(typeof ValueKind === "object");
// errors
assert(AccessDeniedException.prototype instanceof AppMonetizationServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof AppMonetizationServiceException);
assert(typeof ConflictException$ === "object");
assert(IdempotencyConflictException.prototype instanceof AppMonetizationServiceException);
assert(typeof IdempotencyConflictException$ === "object");
assert(InternalServerException.prototype instanceof AppMonetizationServiceException);
assert(typeof InternalServerException$ === "object");
assert(InvalidConfigurationException.prototype instanceof AppMonetizationServiceException);
assert(typeof InvalidConfigurationException$ === "object");
assert(ResourceNotFoundException.prototype instanceof AppMonetizationServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(RevisionConflictException.prototype instanceof AppMonetizationServiceException);
assert(typeof RevisionConflictException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof AppMonetizationServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ServiceUnavailableException.prototype instanceof AppMonetizationServiceException);
assert(typeof ServiceUnavailableException$ === "object");
assert(ThrottlingException.prototype instanceof AppMonetizationServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof AppMonetizationServiceException);
assert(typeof ValidationException$ === "object");
assert(AppMonetizationServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateGetMetricUsage === "function");
assert(typeof paginateGetSubscriptionHistory === "function");
assert(typeof paginateListApps === "function");
assert(typeof paginateListMetrics === "function");
assert(typeof paginateListOneTimePrices === "function");
assert(typeof paginateListPlans === "function");
assert(typeof paginateListSubscriptions === "function");
assert(typeof paginateListThirdPartyCosts === "function");
console.log(`AppMonetization index test passed.`);
