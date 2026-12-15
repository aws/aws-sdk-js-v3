// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListThirdPartyCostsRequest, ListThirdPartyCostsResponse } from "../models/models_0";
import { ListThirdPartyCosts$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListThirdPartyCostsCommand}.
 */
export interface ListThirdPartyCostsCommandInput extends ListThirdPartyCostsRequest {}
/**
 * @public
 *
 * The output of {@link ListThirdPartyCostsCommand}.
 */
export interface ListThirdPartyCostsCommandOutput extends ListThirdPartyCostsResponse, __MetadataBearer {}

/**
 * Returns the third-party costs for an app. To calculate a total, sum the amount of the returned
 * items; the costs are not prorated. Returns a paginated list; we recommend using pagination to
 * ensure that the operation returns quickly and successfully.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, ListThirdPartyCostsCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, ListThirdPartyCostsCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // ListThirdPartyCostsRequest
 *   appId: "STRING_VALUE", // required
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListThirdPartyCostsCommand(input);
 * const response = await client.send(command);
 * // { // ListThirdPartyCostsResponse
 * //   items: [ // ThirdPartyCostItemList // required
 * //     { // ThirdPartyCostItem
 * //       appId: "STRING_VALUE", // required
 * //       costId: "STRING_VALUE", // required
 * //       label: "STRING_VALUE", // required
 * //       amount: "STRING_VALUE", // required
 * //       frequency: "MONTHLY", // required
 * //       currency: "USD", // required
 * //       description: "STRING_VALUE",
 * //       effectiveFrom: "STRING_VALUE",
 * //       effectiveTo: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListThirdPartyCostsCommandInput - {@link ListThirdPartyCostsCommandInput}
 * @returns {@link ListThirdPartyCostsCommandOutput}
 * @see {@link ListThirdPartyCostsCommandInput} for command's `input` shape.
 * @see {@link ListThirdPartyCostsCommandOutput} for command's `response` shape.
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
export class ListThirdPartyCostsCommand extends command<ListThirdPartyCostsCommandInput, ListThirdPartyCostsCommandOutput>(
  _ep0,
  _mw0,
  "ListThirdPartyCosts",
  ListThirdPartyCosts$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListThirdPartyCostsRequest;
      output: ListThirdPartyCostsResponse;
    };
    sdk: {
      input: ListThirdPartyCostsCommandInput;
      output: ListThirdPartyCostsCommandOutput;
    };
  };
}
