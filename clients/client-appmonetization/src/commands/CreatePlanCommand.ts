// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreatePlanRequest, CreatePlanResponse } from "../models/models_0";
import { CreatePlan$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreatePlanCommand}.
 */
export interface CreatePlanCommandInput extends CreatePlanRequest {}
/**
 * @public
 *
 * The output of {@link CreatePlanCommand}.
 */
export interface CreatePlanCommandOutput extends CreatePlanResponse, __MetadataBearer {}

/**
 * Creates a pricing plan for an app. The plan's identifier is not supplied in the request; AWS App
 * Monetization mints a server-generated planId and returns it on the created plan. The new plan
 * exists on the draft (DRAFT) offering until it is published with PublishDraft.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, CreatePlanCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, CreatePlanCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // CreatePlanRequest
 *   appId: "STRING_VALUE", // required
 *   definition: { // PlanDefinition
 *     name: "STRING_VALUE", // required
 *     description: "STRING_VALUE",
 *     billingCycle: "MONTHLY" || "ANNUAL" || "ONE_TIME", // required
 *     subscriptionPrice: { // Price
 *       currencyCode: "STRING_VALUE", // required
 *       amount: "STRING_VALUE", // required
 *     },
 *     includedQuotas: { // AppQuotaMap
 *       "<keys>": { // AppQuotaConfig Union: only one key present
 *         flat: { // AppQuota
 *           includedQuantity: Number("long"), // required
 *           overagePolicy: "NO_OVERAGE_THROTTLE" || "APPLY_FIXED_OVERAGE" || "APPLY_TIERED_OVERAGE",
 *           overagePrice: {
 *             currencyCode: "STRING_VALUE", // required
 *             amount: "STRING_VALUE", // required
 *           },
 *           tieredOverage: { // TieredOverage
 *             semantics: "GRADUATED" || "VOLUME", // required
 *             tiers: [ // TierBandList // required
 *               { // TierBand
 *                 firstUnit: Number("long"), // required
 *                 lastUnit: Number("long"),
 *                 unitPrice: "<Price>", // required
 *               },
 *             ],
 *           },
 *           maxQuantity: Number("long"),
 *         },
 *         tiered: { // AppTieredQuota
 *           includedQuantity: Number("long"), // required
 *           tieredPrice: { // TieredPrice
 *             semantics: "GRADUATED" || "VOLUME", // required
 *             tiers: [ // required
 *               {
 *                 firstUnit: Number("long"), // required
 *                 lastUnit: Number("long"),
 *                 unitPrice: "<Price>", // required
 *               },
 *             ],
 *           },
 *           maxQuantity: Number("long"),
 *         },
 *       },
 *     },
 *     taxCode: "STRING_VALUE",
 *     paymentFailurePolicy: { // PaymentFailurePolicy
 *       retryAttempts: Number("int"),
 *       retryWindowDays: Number("int"),
 *       downgradeToPlanId: "STRING_VALUE",
 *     },
 *   },
 *   clientToken: "STRING_VALUE",
 *   tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreatePlanCommand(input);
 * const response = await client.send(command);
 * // { // CreatePlanResponse
 * //   plan: { // Plan
 * //     appId: "STRING_VALUE", // required
 * //     planId: "STRING_VALUE", // required
 * //     definition: { // PlanDefinition
 * //       name: "STRING_VALUE", // required
 * //       description: "STRING_VALUE",
 * //       billingCycle: "MONTHLY" || "ANNUAL" || "ONE_TIME", // required
 * //       subscriptionPrice: { // Price
 * //         currencyCode: "STRING_VALUE", // required
 * //         amount: "STRING_VALUE", // required
 * //       },
 * //       includedQuotas: { // AppQuotaMap
 * //         "<keys>": { // AppQuotaConfig Union: only one key present
 * //           flat: { // AppQuota
 * //             includedQuantity: Number("long"), // required
 * //             overagePolicy: "NO_OVERAGE_THROTTLE" || "APPLY_FIXED_OVERAGE" || "APPLY_TIERED_OVERAGE",
 * //             overagePrice: {
 * //               currencyCode: "STRING_VALUE", // required
 * //               amount: "STRING_VALUE", // required
 * //             },
 * //             tieredOverage: { // TieredOverage
 * //               semantics: "GRADUATED" || "VOLUME", // required
 * //               tiers: [ // TierBandList // required
 * //                 { // TierBand
 * //                   firstUnit: Number("long"), // required
 * //                   lastUnit: Number("long"),
 * //                   unitPrice: "<Price>", // required
 * //                 },
 * //               ],
 * //             },
 * //             maxQuantity: Number("long"),
 * //           },
 * //           tiered: { // AppTieredQuota
 * //             includedQuantity: Number("long"), // required
 * //             tieredPrice: { // TieredPrice
 * //               semantics: "GRADUATED" || "VOLUME", // required
 * //               tiers: [ // required
 * //                 {
 * //                   firstUnit: Number("long"), // required
 * //                   lastUnit: Number("long"),
 * //                   unitPrice: "<Price>", // required
 * //                 },
 * //               ],
 * //             },
 * //             maxQuantity: Number("long"),
 * //           },
 * //         },
 * //       },
 * //       taxCode: "STRING_VALUE",
 * //       paymentFailurePolicy: { // PaymentFailurePolicy
 * //         retryAttempts: Number("int"),
 * //         retryWindowDays: Number("int"),
 * //         downgradeToPlanId: "STRING_VALUE",
 * //       },
 * //     },
 * //     stage: "DRAFT" || "PUBLISHED",
 * //     createdAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"),
 * //     arn: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param CreatePlanCommandInput - {@link CreatePlanCommandInput}
 * @returns {@link CreatePlanCommandOutput}
 * @see {@link CreatePlanCommandInput} for command's `input` shape.
 * @see {@link CreatePlanCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource, such as a duplicate identifier or a version mismatch. Retrieve the current state of the resource and retry the request.
 *
 * @throws {@link IdempotencyConflictException} (client fault)
 *  The clientToken was reused with a request that differs from the original request. Retry the operation with a new clientToken.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link InvalidConfigurationException} (client fault)
 *  The requested configuration is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link RevisionConflictException} (client fault)
 *  The request's revision does not match the resource's current revision. Retry with the current revision.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would cause a service quota to be exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request failed input validation.
 *
 * @throws {@link AppMonetizationServiceException}
 * <p>Base exception class for all service exceptions from AppMonetization service.</p>
 *
 *
 * @public
 */
export class CreatePlanCommand extends command<CreatePlanCommandInput, CreatePlanCommandOutput>(
  _ep0,
  _mw0,
  "CreatePlan",
  CreatePlan$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreatePlanRequest;
      output: CreatePlanResponse;
    };
    sdk: {
      input: CreatePlanCommandInput;
      output: CreatePlanCommandOutput;
    };
  };
}
