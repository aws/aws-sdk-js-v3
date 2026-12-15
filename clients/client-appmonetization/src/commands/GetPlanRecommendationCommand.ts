// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetPlanRecommendationRequest, GetPlanRecommendationResponse } from "../models/models_0";
import { GetPlanRecommendation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPlanRecommendationCommand}.
 */
export interface GetPlanRecommendationCommandInput extends GetPlanRecommendationRequest {}
/**
 * @public
 *
 * The output of {@link GetPlanRecommendationCommand}.
 */
export interface GetPlanRecommendationCommandOutput extends GetPlanRecommendationResponse, __MetadataBearer {}

/**
 * Returns a recommended pricing model and plan set for an app, calculated from the billable actions, costs, customer types, alternatives
 * and preferences in the request. Built to be called by an agent working with the developer: most inputs are estimates the agent gathers
 * from the app's code and from the developer (who the users are, what an action saves them, what it costs to serve), and each optional
 * member's documentation says what its absence means, so send only the inputs you have a basis for. Stateless: nothing is stored, no app
 * is required, and repeating a request returns the same recommendation unless the service has been updated in between. Every response
 * carries the rendered texts summary and details. Smallest call (MEDIUM confidence):
 * \{"segment":"CONSUMER","appType":"DAILY_WORKFLOW","actions":[\{"unitCost":0.02,"typicalMonthlyUsage":30,"valuePerUse":0.40\}]\}.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetPlanRecommendationCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetPlanRecommendationCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetPlanRecommendationRequest
 *   appName: "STRING_VALUE",
 *   segment: "CONSUMER" || "PROSUMER" || "ENTERPRISE", // required
 *   appType: "INFRASTRUCTURE" || "DAILY_WORKFLOW" || "PERIODIC_WORKFLOW" || "POINT_UTILITY" || "CREATIVE" || "API_WRAPPER", // required
 *   valueKind: "PRODUCTIVITY" || "EXPERIENTIAL",
 *   actions: [ // BillableActionList // required
 *     { // BillableAction
 *       name: "STRING_VALUE",
 *       unit: "STRING_VALUE",
 *       unitCost: Number("double"),
 *       typicalMonthlyUsage: Number("double"), // required
 *       minutesSaved: Number("double"),
 *       moneySaved: Number("double"),
 *       valuePerUse: Number("double"),
 *     },
 *   ],
 *   hourlyRate: Number("double"),
 *   valueShare: Number("double"),
 *   features: { // FeatureScores
 *     appScores: { // FeatureScoreMap // required
 *       "<keys>": Number("double"),
 *     },
 *     weights: { // FeatureWeightMap
 *       "<keys>": Number("double"),
 *     },
 *   },
 *   costs: { // CostInputs
 *     source: "ACTUALS" || "LIVE" || "ESTIMATE" || "NONE",
 *     unknown: [ // UnknownCostList
 *       "STRING_VALUE",
 *     ],
 *     fixedMonthlyCost: Number("double"),
 *     margins: [ // MarginList
 *       Number("double"),
 *     ],
 *   },
 *   alternatives: { // AlternativeInputs
 *     comparablesOptIn: "OPTED_IN" || "OPTED_OUT",
 *     comparables: [ // ComparableList
 *       { // Comparable
 *         name: "STRING_VALUE",
 *         url: "STRING_VALUE", // required
 *         mechanism: "PAID_SUB" || "PER_REQUEST" || "FREE_CAPPED" || "FREEMIUM" || "ONE_TIME", // required
 *         price: { // Price
 *           currencyCode: "STRING_VALUE", // required
 *           amount: "STRING_VALUE", // required
 *         },
 *         cap: Number("double"),
 *         includedUnits: Number("double"),
 *         overageRate: Number("double"),
 *         quality: Number("double"),
 *         features: {
 *           "<keys>": Number("double"),
 *         },
 *       },
 *     ],
 *     outsideOptions: [ // OutsideOptionList
 *       { // OutsideOption
 *         name: "STRING_VALUE", // required
 *         monthlyCost: Number("double"), // required
 *         quality: Number("double"),
 *         features: {
 *           "<keys>": Number("double"),
 *         },
 *       },
 *     ],
 *   },
 *   market: { // MarketInputs
 *     expectedUsers: Number("long"),
 *     measuredConversion: { // MeasuredConversion
 *       payingUsers: Number("long"), // required
 *       users: Number("long"), // required
 *     },
 *     customerTypes: [ // CustomerTypeList
 *       { // CustomerType
 *         name: "STRING_VALUE", // required
 *         share: Number("double"), // required
 *         usageMultiplier: Number("double"), // required
 *         valuePerUseMultiplier: Number("double"), // required
 *         usageSpread: "SIMILAR" || "NORMAL" || "VARIED" || "EXTREME",
 *         featureWeights: {
 *           "<keys>": Number("double"),
 *         },
 *       },
 *     ],
 *     checkoutDropOff: { // CheckoutDropOff
 *       freePlan: Number("double"),
 *       flat: Number("double"),
 *       perUse: Number("double"),
 *       tiered: Number("double"),
 *     },
 *   },
 *   planOptions: { // PlanOptions
 *     pricingModelPreference: "FLAT" || "TIERED" || "PER_USE" || "PER_USE_SPLIT",
 *     freeTierInclusion: "INCLUDE" || "EXCLUDE",
 *     maxTierInclusion: "INCLUDE" || "EXCLUDE",
 *     annualPlanInclusion: "INCLUDE" || "EXCLUDE",
 *     creditPackInclusion: "INCLUDE" || "EXCLUDE",
 *     planPrices: [ // PlanPriceList
 *       { // PlanPrice
 *         planCode: "STRING_VALUE", // required
 *         actionName: "STRING_VALUE",
 *         price: {
 *           currencyCode: "STRING_VALUE", // required
 *           amount: "STRING_VALUE", // required
 *         },
 *       },
 *     ],
 *     publishedPrice: { // PublishedPrice
 *       currencyCode: "STRING_VALUE", // required
 *       amount: "STRING_VALUE", // required
 *     },
 *   },
 *   context: { // RequestContext
 *     nonAwsCostsNote: "STRING_VALUE",
 *     valueBasis: "STRING_VALUE",
 *     expectedUsersBasis: "STRING_VALUE",
 *     usageSources: { // UsageSourceMap
 *       "<keys>": "ESTIMATE" || "MEASURED",
 *     },
 *     customerTypeDescriptions: { // CustomerTypeDescriptionMap
 *       "<keys>": "STRING_VALUE",
 *     },
 *   },
 * };
 * const command = new GetPlanRecommendationCommand(input);
 * const response = await client.send(command);
 * // { // GetPlanRecommendationResponse
 * //   pricingModel: "FLAT" || "TIERED" || "PER_USE" || "PER_USE_SPLIT", // required
 * //   recommendedPrice: { // Price
 * //     currencyCode: "STRING_VALUE", // required
 * //     amount: "STRING_VALUE", // required
 * //   },
 * //   recommendedPriceRange: { // PriceRange
 * //     low: {
 * //       currencyCode: "STRING_VALUE", // required
 * //       amount: "STRING_VALUE", // required
 * //     },
 * //     high: {
 * //       currencyCode: "STRING_VALUE", // required
 * //       amount: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   unitPrices: [ // UnitPriceList
 * //     { // UnitPrice
 * //       actionName: "STRING_VALUE", // required
 * //       price: "<Price>", // required
 * //     },
 * //   ],
 * //   plans: [ // RecommendedPlanList // required
 * //     { // RecommendedPlan
 * //       planCode: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       billingCycle: "MONTHLY" || "ANNUAL" || "ONE_TIME", // required
 * //       price: "<Price>", // required
 * //       includedQuotas: [ // RecommendedQuotaList // required
 * //         { // RecommendedQuota
 * //           actionName: "STRING_VALUE", // required
 * //           includedQuantity: Number("long"), // required
 * //           overagePolicy: "NO_OVERAGE_THROTTLE" || "APPLY_FIXED_OVERAGE" || "APPLY_TIERED_OVERAGE", // required
 * //           overagePrice: "<Price>",
 * //         },
 * //       ],
 * //       upgradePlanCodes: [ // RecommendedPlanCodeList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       downgradePlanCodes: [ // required
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //   ],
 * //   creditPacks: [ // RecommendedCreditPackList // required
 * //     { // RecommendedCreditPack
 * //       name: "STRING_VALUE", // required
 * //       actionName: "STRING_VALUE", // required
 * //       quantity: Number("long"), // required
 * //       price: "<Price>", // required
 * //     },
 * //   ],
 * //   verdict: "HEALTHY" || "THIN_MARGIN" || "NOT_MONETIZABLE" || "COST_ONLY" || "COST_NOT_CHECKED", // required
 * //   confidence: "HIGH" || "MEDIUM" || "LOW", // required
 * //   confidenceReason: "STRING_VALUE", // required
 * //   basis: "STRING_VALUE", // required
 * //   costs: { // CostOutcome
 * //     status: "COMPLETE" || "INCOMPLETE" || "NOT_CHECKED", // required
 * //     coverStatus: "MODELED" || "COVERED" || "ARITHMETIC" || "NOT_CHECKED", // required
 * //     coverPrices: [ // CostCoverList // required
 * //       { // CostCover
 * //         margin: Number("double"), // required
 * //         price: "<Price>", // required
 * //       },
 * //     ],
 * //     breakEven: { // BreakEvenRange
 * //       expected: { // BreakEvenPoint
 * //         costPerPayer: "<Price>", // required
 * //         payers: Number("double"), // required
 * //       },
 * //       low: {
 * //         costPerPayer: "<Price>", // required
 * //         payers: Number("double"), // required
 * //       },
 * //       high: {
 * //         costPerPayer: "<Price>", // required
 * //         payers: Number("double"), // required
 * //       },
 * //     },
 * //     impliedMargin: Number("double"),
 * //   },
 * //   alternatives: { // AlternativesOutcome
 * //     comparablesUsed: [ // ComparableNameList // required
 * //       "STRING_VALUE",
 * //     ],
 * //     comparablesDropped: [ // DroppedComparableList // required
 * //       { // DroppedComparable
 * //         name: "STRING_VALUE", // required
 * //         price: "<Price>", // required
 * //         reason: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //   },
 * //   planOptions: { // PlanOptionsOutcome
 * //     preferenceOutcome: "HONORED" || "NOT_HONORED" || "NOT_REQUESTED", // required
 * //     freeTier: { // FreeTierOutcome
 * //       status: "INCLUDED" || "TRIAL_SUGGESTED" || "NOT_INCLUDED", // required
 * //       statusSource: "REQUESTED" || "SEGMENT_DEFAULT",
 * //       trialDays: Number("int"),
 * //       freeUsers: Number("double"),
 * //       conversion: Number("double"),
 * //       monthlyCost: "<Price>",
 * //     },
 * //     maxTier: { // MaxTierOutcome
 * //       status: "INCLUDED" || "INCLUDED_AS_REQUESTED" || "NOT_INCLUDED", // required
 * //       price: "<Price>",
 * //     },
 * //     evaluatedPlanPrices: [ // EvaluatedPlanPriceList // required
 * //       { // EvaluatedPlanPrice
 * //         planCode: "STRING_VALUE", // required
 * //         price: "<Price>", // required
 * //         monthlyProfit: "STRING_VALUE", // required
 * //         paidShare: Number("double"), // required
 * //         verdict: "HEALTHY" || "THIN_MARGIN" || "NOT_MONETIZABLE" || "COST_ONLY" || "COST_NOT_CHECKED", // required
 * //         plans: [
 * //           {
 * //             planCode: "STRING_VALUE", // required
 * //             name: "STRING_VALUE", // required
 * //             billingCycle: "MONTHLY" || "ANNUAL" || "ONE_TIME", // required
 * //             price: "<Price>", // required
 * //             includedQuotas: [ // required
 * //               {
 * //                 actionName: "STRING_VALUE", // required
 * //                 includedQuantity: Number("long"), // required
 * //                 overagePolicy: "NO_OVERAGE_THROTTLE" || "APPLY_FIXED_OVERAGE" || "APPLY_TIERED_OVERAGE", // required
 * //                 overagePrice: "<Price>",
 * //               },
 * //             ],
 * //             upgradePlanCodes: [ // required
 * //               "STRING_VALUE",
 * //             ],
 * //             downgradePlanCodes: [ // required
 * //               "STRING_VALUE",
 * //             ],
 * //           },
 * //         ],
 * //         creditPacks: [
 * //           {
 * //             name: "STRING_VALUE", // required
 * //             actionName: "STRING_VALUE", // required
 * //             quantity: Number("long"), // required
 * //             price: "<Price>", // required
 * //           },
 * //         ],
 * //       },
 * //     ],
 * //   },
 * //   analysis: { // PricingAnalysis
 * //     modelComparison: [ // ModelComparisonList // required
 * //       { // ModelComparison
 * //         pricingModel: "FLAT" || "TIERED" || "PER_USE" || "PER_USE_SPLIT", // required
 * //         monthlyProfit: "STRING_VALUE", // required
 * //         monthlyRevenue: "<Price>", // required
 * //         margin: Number("double"),
 * //         paidShare: Number("double"), // required
 * //       },
 * //     ],
 * //     pricingModelCaveats: [ // PricingModelCaveatList // required
 * //       "CLOSE_CALL" || "CHECKOUT_DROP_OFF",
 * //     ],
 * //     frictionAlternative: "FLAT" || "TIERED" || "PER_USE" || "PER_USE_SPLIT",
 * //   },
 * //   recommendationVersion: "STRING_VALUE", // required
 * //   summary: "STRING_VALUE", // required
 * //   details: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetPlanRecommendationCommandInput - {@link GetPlanRecommendationCommandInput}
 * @returns {@link GetPlanRecommendationCommandOutput}
 * @see {@link GetPlanRecommendationCommandInput} for command's `input` shape.
 * @see {@link GetPlanRecommendationCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request failed input validation.
 *
 * @throws {@link AppMonetizationServiceException}
 *
 * Base exception class for all service exceptions from AppMonetization service.
 *
 * @public
 */
export class GetPlanRecommendationCommand extends command<GetPlanRecommendationCommandInput, GetPlanRecommendationCommandOutput>(
  _ep0,
  _mw0,
  "GetPlanRecommendation",
  GetPlanRecommendation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetPlanRecommendationRequest;
      output: GetPlanRecommendationResponse;
    };
    sdk: {
      input: GetPlanRecommendationCommandInput;
      output: GetPlanRecommendationCommandOutput;
    };
  };
}
