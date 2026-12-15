// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListPlansRequest, ListPlansResponse } from "../models/models_0";
import { ListPlans$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListPlansCommand}.
 */
export interface ListPlansCommandInput extends ListPlansRequest {}
/**
 * @public
 *
 * The output of {@link ListPlansCommand}.
 */
export interface ListPlansCommandOutput extends ListPlansResponse, __MetadataBearer {}

/**
 * Returns the plans for an app. We recommend using pagination to ensure that the operation returns
 * quickly and successfully.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, ListPlansCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, ListPlansCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // ListPlansRequest
 *   appId: "STRING_VALUE", // required
 *   stage: "DRAFT" || "PUBLISHED",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new ListPlansCommand(input);
 * const response = await client.send(command);
 * // { // ListPlansResponse
 * //   plans: [ // PlanList // required
 * //     { // Plan
 * //       appId: "STRING_VALUE", // required
 * //       planId: "STRING_VALUE", // required
 * //       definition: { // PlanDefinition
 * //         name: "STRING_VALUE", // required
 * //         description: "STRING_VALUE",
 * //         billingCycle: "MONTHLY" || "ANNUAL" || "ONE_TIME", // required
 * //         subscriptionPrice: { // Price
 * //           currencyCode: "STRING_VALUE", // required
 * //           amount: "STRING_VALUE", // required
 * //         },
 * //         includedQuotas: { // AppQuotaMap
 * //           "<keys>": { // AppQuotaConfig Union: only one key present
 * //             flat: { // AppQuota
 * //               includedQuantity: Number("long"), // required
 * //               overagePolicy: "NO_OVERAGE_THROTTLE" || "APPLY_FIXED_OVERAGE" || "APPLY_TIERED_OVERAGE",
 * //               overagePrice: {
 * //                 currencyCode: "STRING_VALUE", // required
 * //                 amount: "STRING_VALUE", // required
 * //               },
 * //               tieredOverage: { // TieredOverage
 * //                 semantics: "GRADUATED" || "VOLUME", // required
 * //                 tiers: [ // TierBandList // required
 * //                   { // TierBand
 * //                     firstUnit: Number("long"), // required
 * //                     lastUnit: Number("long"),
 * //                     unitPrice: "<Price>", // required
 * //                   },
 * //                 ],
 * //               },
 * //               maxQuantity: Number("long"),
 * //             },
 * //             tiered: { // AppTieredQuota
 * //               includedQuantity: Number("long"), // required
 * //               tieredPrice: { // TieredPrice
 * //                 semantics: "GRADUATED" || "VOLUME", // required
 * //                 tiers: [ // required
 * //                   {
 * //                     firstUnit: Number("long"), // required
 * //                     lastUnit: Number("long"),
 * //                     unitPrice: "<Price>", // required
 * //                   },
 * //                 ],
 * //               },
 * //               maxQuantity: Number("long"),
 * //             },
 * //           },
 * //         },
 * //         taxCode: "STRING_VALUE",
 * //         paymentFailurePolicy: { // PaymentFailurePolicy
 * //           retryAttempts: Number("int"),
 * //           retryWindowDays: Number("int"),
 * //           downgradeToPlanId: "STRING_VALUE",
 * //         },
 * //       },
 * //       stage: "DRAFT" || "PUBLISHED",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //       arn: "STRING_VALUE",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListPlansCommandInput - {@link ListPlansCommandInput}
 * @returns {@link ListPlansCommandOutput}
 * @see {@link ListPlansCommandInput} for command's `input` shape.
 * @see {@link ListPlansCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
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
export class ListPlansCommand extends command<ListPlansCommandInput, ListPlansCommandOutput>(
  _ep0,
  _mw0,
  "ListPlans",
  ListPlans$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListPlansRequest;
      output: ListPlansResponse;
    };
    sdk: {
      input: ListPlansCommandInput;
      output: ListPlansCommandOutput;
    };
  };
}
