// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSubscriptionHistoryRequest, GetSubscriptionHistoryResponse } from "../models/models_0";
import { GetSubscriptionHistory$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSubscriptionHistoryCommand}.
 */
export interface GetSubscriptionHistoryCommandInput extends GetSubscriptionHistoryRequest {}
/**
 * @public
 *
 * The output of {@link GetSubscriptionHistoryCommand}.
 */
export interface GetSubscriptionHistoryCommandOutput extends GetSubscriptionHistoryResponse, __MetadataBearer {}

/**
 * Returns the historical subscription records for a user. We recommend using pagination to ensure that the operation returns quickly and successfully.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetSubscriptionHistoryCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetSubscriptionHistoryCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetSubscriptionHistoryRequest
 *   appId: "STRING_VALUE", // required
 *   userId: "STRING_VALUE", // required
 *   effectiveAfter: new Date("TIMESTAMP"),
 *   effectiveBefore: new Date("TIMESTAMP"),
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new GetSubscriptionHistoryCommand(input);
 * const response = await client.send(command);
 * // { // GetSubscriptionHistoryResponse
 * //   items: [ // SubscriptionRecordList // required
 * //     { // Subscription
 * //       appId: "STRING_VALUE", // required
 * //       userId: "STRING_VALUE", // required
 * //       planId: "STRING_VALUE",
 * //       effectiveAt: new Date("TIMESTAMP"), // required
 * //       billingAnchorDate: new Date("TIMESTAMP"), // required
 * //       billingCycle: "MONTHLY" || "ANNUAL" || "ONE_TIME",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetSubscriptionHistoryCommandInput - {@link GetSubscriptionHistoryCommandInput}
 * @returns {@link GetSubscriptionHistoryCommandOutput}
 * @see {@link GetSubscriptionHistoryCommandInput} for command's `input` shape.
 * @see {@link GetSubscriptionHistoryCommandOutput} for command's `response` shape.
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
 * <p>Base exception class for all service exceptions from AppMonetization service.</p>
 *
 *
 * @public
 */
export class GetSubscriptionHistoryCommand extends command<GetSubscriptionHistoryCommandInput, GetSubscriptionHistoryCommandOutput>(
  _ep0,
  _mw0,
  "GetSubscriptionHistory",
  GetSubscriptionHistory$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSubscriptionHistoryRequest;
      output: GetSubscriptionHistoryResponse;
    };
    sdk: {
      input: GetSubscriptionHistoryCommandInput;
      output: GetSubscriptionHistoryCommandOutput;
    };
  };
}
