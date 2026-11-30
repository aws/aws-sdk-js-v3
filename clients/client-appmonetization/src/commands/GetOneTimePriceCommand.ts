// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetOneTimePriceRequest, GetOneTimePriceResponse } from "../models/models_0";
import { GetOneTimePrice$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetOneTimePriceCommand}.
 */
export interface GetOneTimePriceCommandInput extends GetOneTimePriceRequest {}
/**
 * @public
 *
 * The output of {@link GetOneTimePriceCommand}.
 */
export interface GetOneTimePriceCommandOutput extends GetOneTimePriceResponse, __MetadataBearer {}

/**
 * Returns the details of a one-time price.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetOneTimePriceCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetOneTimePriceCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetOneTimePriceRequest
 *   appId: "STRING_VALUE", // required
 *   oneTimePriceId: "STRING_VALUE", // required
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new GetOneTimePriceCommand(input);
 * const response = await client.send(command);
 * // { // GetOneTimePriceResponse
 * //   oneTimePrice: { // OneTimePrice
 * //     arn: "STRING_VALUE",
 * //     appId: "STRING_VALUE", // required
 * //     oneTimePriceId: "STRING_VALUE", // required
 * //     definition: { // OneTimePriceDefinition
 * //       name: "STRING_VALUE", // required
 * //       price: { // Price
 * //         currencyCode: "STRING_VALUE", // required
 * //         amount: "STRING_VALUE", // required
 * //       },
 * //       metricId: "STRING_VALUE", // required
 * //       capacity: Number("long"), // required
 * //     },
 * //     stage: "DRAFT" || "PUBLISHED",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetOneTimePriceCommandInput - {@link GetOneTimePriceCommandInput}
 * @returns {@link GetOneTimePriceCommandOutput}
 * @see {@link GetOneTimePriceCommandInput} for command's `input` shape.
 * @see {@link GetOneTimePriceCommandOutput} for command's `response` shape.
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
export class GetOneTimePriceCommand extends command<GetOneTimePriceCommandInput, GetOneTimePriceCommandOutput>(
  _ep0,
  _mw0,
  "GetOneTimePrice",
  GetOneTimePrice$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetOneTimePriceRequest;
      output: GetOneTimePriceResponse;
    };
    sdk: {
      input: GetOneTimePriceCommandInput;
      output: GetOneTimePriceCommandOutput;
    };
  };
}
