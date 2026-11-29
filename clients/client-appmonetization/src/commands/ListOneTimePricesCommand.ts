// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListOneTimePricesRequest, ListOneTimePricesResponse } from "../models/models_0";
import { ListOneTimePrices$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListOneTimePricesCommand}.
 */
export interface ListOneTimePricesCommandInput extends ListOneTimePricesRequest {}
/**
 * @public
 *
 * The output of {@link ListOneTimePricesCommand}.
 */
export interface ListOneTimePricesCommandOutput extends ListOneTimePricesResponse, __MetadataBearer {}

/**
 * Lists the one-time prices for an app. Returns a paginated list; use the nextToken value to retrieve additional pages.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, ListOneTimePricesCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, ListOneTimePricesCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // ListOneTimePricesRequest
 *   appId: "STRING_VALUE", // required
 *   stage: "DRAFT" || "PUBLISHED",
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new ListOneTimePricesCommand(input);
 * const response = await client.send(command);
 * // { // ListOneTimePricesResponse
 * //   oneTimePrices: [ // OneTimePriceList // required
 * //     { // OneTimePrice
 * //       arn: "STRING_VALUE",
 * //       appId: "STRING_VALUE", // required
 * //       oneTimePriceId: "STRING_VALUE", // required
 * //       definition: { // OneTimePriceDefinition
 * //         name: "STRING_VALUE", // required
 * //         price: { // Price
 * //           currencyCode: "STRING_VALUE", // required
 * //           amount: "STRING_VALUE", // required
 * //         },
 * //         metricId: "STRING_VALUE", // required
 * //         capacity: Number("long"), // required
 * //       },
 * //       stage: "DRAFT" || "PUBLISHED",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListOneTimePricesCommandInput - {@link ListOneTimePricesCommandInput}
 * @returns {@link ListOneTimePricesCommandOutput}
 * @see {@link ListOneTimePricesCommandInput} for command's `input` shape.
 * @see {@link ListOneTimePricesCommandOutput} for command's `response` shape.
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
export class ListOneTimePricesCommand extends command<ListOneTimePricesCommandInput, ListOneTimePricesCommandOutput>(
  _ep0,
  _mw0,
  "ListOneTimePrices",
  ListOneTimePrices$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListOneTimePricesRequest;
      output: ListOneTimePricesResponse;
    };
    sdk: {
      input: ListOneTimePricesCommandInput;
      output: ListOneTimePricesCommandOutput;
    };
  };
}
