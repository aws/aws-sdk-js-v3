// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAppInfraCostSummaryRequest, GetAppInfraCostSummaryResponse } from "../models/models_0";
import { GetAppInfraCostSummary$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAppInfraCostSummaryCommand}.
 */
export interface GetAppInfraCostSummaryCommandInput extends GetAppInfraCostSummaryRequest {}
/**
 * @public
 *
 * The output of {@link GetAppInfraCostSummaryCommand}.
 */
export interface GetAppInfraCostSummaryCommandOutput extends GetAppInfraCostSummaryResponse, __MetadataBearer {}

/**
 * Returns infrastructure cost for an app, grouped by service (the default), user, or time. To use
 * this operation, you must also have permission for ce:GetCostAndUsage on your primary billing
 * view.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetAppInfraCostSummaryCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetAppInfraCostSummaryCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetAppInfraCostSummaryRequest
 *   appId: "STRING_VALUE", // required
 *   startedAt: new Date("TIMESTAMP"), // required
 *   endedAt: new Date("TIMESTAMP"), // required
 *   costType: "ESTIMATE" || "ACTUAL", // required
 *   groupBy: "SERVICE" || "USER" || "TIME",
 *   filterBy: { // InfraCostSummaryFilterBy
 *     "<keys>": [ // FilterValues
 *       "STRING_VALUE",
 *     ],
 *   },
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new GetAppInfraCostSummaryCommand(input);
 * const response = await client.send(command);
 * // { // GetAppInfraCostSummaryResponse
 * //   appId: "STRING_VALUE", // required
 * //   costType: "ESTIMATE" || "ACTUAL", // required
 * //   currency: "USD", // required
 * //   groupBy: "SERVICE" || "USER" || "TIME", // required
 * //   total: "STRING_VALUE", // required
 * //   groups: [ // CostGroupList // required
 * //     { // CostGroup
 * //       key: "STRING_VALUE", // required
 * //       cost: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   startedAt: new Date("TIMESTAMP"), // required
 * //   endedAt: new Date("TIMESTAMP"), // required
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetAppInfraCostSummaryCommandInput - {@link GetAppInfraCostSummaryCommandInput}
 * @returns {@link GetAppInfraCostSummaryCommandOutput}
 * @see {@link GetAppInfraCostSummaryCommandInput} for command's `input` shape.
 * @see {@link GetAppInfraCostSummaryCommandOutput} for command's `response` shape.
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
export class GetAppInfraCostSummaryCommand extends command<GetAppInfraCostSummaryCommandInput, GetAppInfraCostSummaryCommandOutput>(
  _ep0,
  _mw0,
  "GetAppInfraCostSummary",
  GetAppInfraCostSummary$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAppInfraCostSummaryRequest;
      output: GetAppInfraCostSummaryResponse;
    };
    sdk: {
      input: GetAppInfraCostSummaryCommandInput;
      output: GetAppInfraCostSummaryCommandOutput;
    };
  };
}
