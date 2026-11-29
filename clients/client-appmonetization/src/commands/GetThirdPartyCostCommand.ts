// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetThirdPartyCostRequest, GetThirdPartyCostResponse } from "../models/models_0";
import { GetThirdPartyCost$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetThirdPartyCostCommand}.
 */
export interface GetThirdPartyCostCommandInput extends GetThirdPartyCostRequest {}
/**
 * @public
 *
 * The output of {@link GetThirdPartyCostCommand}.
 */
export interface GetThirdPartyCostCommandOutput extends GetThirdPartyCostResponse, __MetadataBearer {}

/**
 * Returns a single third-party cost by its identifier. An unknown cost identifier returns a
 * ResourceNotFoundException.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, GetThirdPartyCostCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, GetThirdPartyCostCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // GetThirdPartyCostRequest
 *   appId: "STRING_VALUE", // required
 *   costId: "STRING_VALUE", // required
 * };
 * const command = new GetThirdPartyCostCommand(input);
 * const response = await client.send(command);
 * // { // GetThirdPartyCostResponse
 * //   item: { // ThirdPartyCostItem
 * //     appId: "STRING_VALUE", // required
 * //     costId: "STRING_VALUE", // required
 * //     label: "STRING_VALUE", // required
 * //     amount: "STRING_VALUE", // required
 * //     frequency: "MONTHLY", // required
 * //     currency: "USD", // required
 * //     description: "STRING_VALUE",
 * //     effectiveFrom: "STRING_VALUE",
 * //     effectiveTo: "STRING_VALUE",
 * //     createdAt: new Date("TIMESTAMP"), // required
 * //     updatedAt: new Date("TIMESTAMP"), // required
 * //   },
 * // };
 *
 * ```
 *
 * @param GetThirdPartyCostCommandInput - {@link GetThirdPartyCostCommandInput}
 * @returns {@link GetThirdPartyCostCommandOutput}
 * @see {@link GetThirdPartyCostCommandInput} for command's `input` shape.
 * @see {@link GetThirdPartyCostCommandOutput} for command's `response` shape.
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
export class GetThirdPartyCostCommand extends command<GetThirdPartyCostCommandInput, GetThirdPartyCostCommandOutput>(
  _ep0,
  _mw0,
  "GetThirdPartyCost",
  GetThirdPartyCost$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetThirdPartyCostRequest;
      output: GetThirdPartyCostResponse;
    };
    sdk: {
      input: GetThirdPartyCostCommandInput;
      output: GetThirdPartyCostCommandOutput;
    };
  };
}
