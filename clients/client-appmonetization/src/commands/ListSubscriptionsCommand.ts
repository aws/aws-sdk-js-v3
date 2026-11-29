// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListSubscriptionsRequest, ListSubscriptionsResponse } from "../models/models_0";
import { ListSubscriptions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListSubscriptionsCommand}.
 */
export interface ListSubscriptionsCommandInput extends ListSubscriptionsRequest {}
/**
 * @public
 *
 * The output of {@link ListSubscriptionsCommand}.
 */
export interface ListSubscriptionsCommandOutput extends ListSubscriptionsResponse, __MetadataBearer {}

/**
 * Returns the subscriptions for an app. We recommend using pagination to ensure that the operation returns quickly and successfully.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, ListSubscriptionsCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, ListSubscriptionsCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // ListSubscriptionsRequest
 *   appId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new ListSubscriptionsCommand(input);
 * const response = await client.send(command);
 * // { // ListSubscriptionsResponse
 * //   items: [ // SubscriptionSummaryList // required
 * //     { // SubscriptionSummary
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
 * @param ListSubscriptionsCommandInput - {@link ListSubscriptionsCommandInput}
 * @returns {@link ListSubscriptionsCommandOutput}
 * @see {@link ListSubscriptionsCommandInput} for command's `input` shape.
 * @see {@link ListSubscriptionsCommandOutput} for command's `response` shape.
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
export class ListSubscriptionsCommand extends command<ListSubscriptionsCommandInput, ListSubscriptionsCommandOutput>(
  _ep0,
  _mw0,
  "ListSubscriptions",
  ListSubscriptions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListSubscriptionsRequest;
      output: ListSubscriptionsResponse;
    };
    sdk: {
      input: ListSubscriptionsCommandInput;
      output: ListSubscriptionsCommandOutput;
    };
  };
}
