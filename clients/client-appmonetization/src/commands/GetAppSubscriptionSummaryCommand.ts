// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAppSubscriptionSummaryRequest, GetAppSubscriptionSummaryResponse } from "../models/models_0";
import { GetAppSubscriptionSummary$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAppSubscriptionSummaryCommand}.
 */
export interface GetAppSubscriptionSummaryCommandInput extends GetAppSubscriptionSummaryRequest {}
/**
 * @public
 *
 * The output of {@link GetAppSubscriptionSummaryCommand}.
 */
export interface GetAppSubscriptionSummaryCommandOutput extends GetAppSubscriptionSummaryResponse, __MetadataBearer {}

/**
 * Returns subscription counts for an app, grouped by status (the default) or by plan. The summary contains no subscriber personally identifiable information.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetAppSubscriptionSummaryCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetAppSubscriptionSummaryCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetAppSubscriptionSummaryRequest
 *   appId: "STRING_VALUE", // required
 *   groupBy: "STATUS" || "PLAN",
 *   filterBy: { // SubscriptionSummaryFilterBy
 *     "<keys>": [ // FilterValues
 *       "STRING_VALUE",
 *     ],
 *   },
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new GetAppSubscriptionSummaryCommand(input);
 * const response = await client.send(command);
 * // { // GetAppSubscriptionSummaryResponse
 * //   appId: "STRING_VALUE", // required
 * //   groupBy: "STATUS" || "PLAN", // required
 * //   totalSubscribers: Number("int"), // required
 * //   groups: [ // SubscriptionGroupList // required
 * //     { // SubscriptionGroup
 * //       key: "STRING_VALUE", // required
 * //       count: Number("int"), // required
 * //     },
 * //   ],
 * //   updatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetAppSubscriptionSummaryCommandInput - {@link GetAppSubscriptionSummaryCommandInput}
 * @returns {@link GetAppSubscriptionSummaryCommandOutput}
 * @see {@link GetAppSubscriptionSummaryCommandInput} for command's `input` shape.
 * @see {@link GetAppSubscriptionSummaryCommandOutput} for command's `response` shape.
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
export class GetAppSubscriptionSummaryCommand extends command<GetAppSubscriptionSummaryCommandInput, GetAppSubscriptionSummaryCommandOutput>(
  _ep0,
  _mw0,
  "GetAppSubscriptionSummary",
  GetAppSubscriptionSummary$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAppSubscriptionSummaryRequest;
      output: GetAppSubscriptionSummaryResponse;
    };
    sdk: {
      input: GetAppSubscriptionSummaryCommandInput;
      output: GetAppSubscriptionSummaryCommandOutput;
    };
  };
}
