// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdatePlanRequest, UpdatePlanResponse } from "../models/models_0";
import { UpdatePlan$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdatePlanCommand}.
 */
export interface UpdatePlanCommandInput extends UpdatePlanRequest {}
/**
 * @public
 *
 * The output of {@link UpdatePlanCommand}.
 */
export interface UpdatePlanCommandOutput extends UpdatePlanResponse, __MetadataBearer {}

/**
 * Updates an existing plan. Only a draft plan, one that has never been published, can be modified.
 * After a plan is published, all of its fields are frozen and any update is rejected with a
 * ConflictException. To change the terms of a published plan, archive it and create a new plan.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, UpdatePlanCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, UpdatePlanCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // UpdatePlanRequest
 *   appId: "STRING_VALUE", // required
 *   planId: "STRING_VALUE", // required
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
 * };
 * const command = new UpdatePlanCommand(input);
 * const response = await client.send(command);
 * // { // UpdatePlanResponse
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
 * @param UpdatePlanCommandInput - {@link UpdatePlanCommandInput}
 * @returns {@link UpdatePlanCommandOutput}
 * @see {@link UpdatePlanCommandInput} for command's `input` shape.
 * @see {@link UpdatePlanCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource, such as a duplicate identifier or a version mismatch. Retrieve the current state of the resource and retry the request.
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
export class UpdatePlanCommand extends command<UpdatePlanCommandInput, UpdatePlanCommandOutput>(
  _ep0,
  _mw0,
  "UpdatePlan",
  UpdatePlan$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdatePlanRequest;
      output: UpdatePlanResponse;
    };
    sdk: {
      input: UpdatePlanCommandInput;
      output: UpdatePlanCommandOutput;
    };
  };
}
