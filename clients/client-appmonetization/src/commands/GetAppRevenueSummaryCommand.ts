// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAppRevenueSummaryRequest, GetAppRevenueSummaryResponse } from "../models/models_0";
import { GetAppRevenueSummary$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAppRevenueSummaryCommand}.
 */
export interface GetAppRevenueSummaryCommandInput extends GetAppRevenueSummaryRequest {}
/**
 * @public
 *
 * The output of {@link GetAppRevenueSummaryCommand}.
 */
export interface GetAppRevenueSummaryCommandOutput extends GetAppRevenueSummaryResponse, __MetadataBearer {}

/**
 * Returns billed revenue for an app for a billing period, grouped by plan.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetAppRevenueSummaryCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetAppRevenueSummaryCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetAppRevenueSummaryRequest
 *   appId: "STRING_VALUE", // required
 *   period: "STRING_VALUE",
 *   groupBy: "PLAN",
 *   filterBy: { // RevenueSummaryFilterBy
 *     "<keys>": [ // FilterValues
 *       "STRING_VALUE",
 *     ],
 *   },
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new GetAppRevenueSummaryCommand(input);
 * const response = await client.send(command);
 * // { // GetAppRevenueSummaryResponse
 * //   appId: "STRING_VALUE", // required
 * //   period: "STRING_VALUE", // required
 * //   currency: "USD", // required
 * //   groupBy: "PLAN", // required
 * //   totalRevenue: "STRING_VALUE", // required
 * //   subscriptionRevenue: "STRING_VALUE", // required
 * //   usageRevenue: "STRING_VALUE", // required
 * //   groups: [ // RevenueGroupList // required
 * //     { // RevenueGroup
 * //       key: "STRING_VALUE", // required
 * //       users: Number("int"),
 * //       subscriptionRevenue: "STRING_VALUE", // required
 * //       usageRevenue: "STRING_VALUE", // required
 * //       totalRevenue: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetAppRevenueSummaryCommandInput - {@link GetAppRevenueSummaryCommandInput}
 * @returns {@link GetAppRevenueSummaryCommandOutput}
 * @see {@link GetAppRevenueSummaryCommandInput} for command's `input` shape.
 * @see {@link GetAppRevenueSummaryCommandOutput} for command's `response` shape.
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
export class GetAppRevenueSummaryCommand extends command<GetAppRevenueSummaryCommandInput, GetAppRevenueSummaryCommandOutput>(
  _ep0,
  _mw0,
  "GetAppRevenueSummary",
  GetAppRevenueSummary$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAppRevenueSummaryRequest;
      output: GetAppRevenueSummaryResponse;
    };
    sdk: {
      input: GetAppRevenueSummaryCommandInput;
      output: GetAppRevenueSummaryCommandOutput;
    };
  };
}
