// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutThirdPartyCostRequest, PutThirdPartyCostResponse } from "../models/models_0";
import { PutThirdPartyCost$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutThirdPartyCostCommand}.
 */
export interface PutThirdPartyCostCommandInput extends PutThirdPartyCostRequest {}
/**
 * @public
 *
 * The output of {@link PutThirdPartyCostCommand}.
 */
export interface PutThirdPartyCostCommandOutput extends PutThirdPartyCostResponse, __MetadataBearer {}

/**
 * Adds or updates a seller-declared third-party (non-AWS) monthly cost for an app. Omit the cost
 * identifier to create a new cost, or supply an existing cost identifier to update it in place. The
 * amount is a flat monthly value, and currency defaults to USD when omitted.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, PutThirdPartyCostCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, PutThirdPartyCostCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // PutThirdPartyCostRequest
 *   appId: "STRING_VALUE", // required
 *   costId: "STRING_VALUE",
 *   label: "STRING_VALUE", // required
 *   amount: "STRING_VALUE", // required
 *   frequency: "MONTHLY",
 *   currency: "USD",
 *   description: "STRING_VALUE",
 *   effectiveFrom: "STRING_VALUE",
 *   effectiveTo: "STRING_VALUE",
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new PutThirdPartyCostCommand(input);
 * const response = await client.send(command);
 * // { // PutThirdPartyCostResponse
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
 * @param PutThirdPartyCostCommandInput - {@link PutThirdPartyCostCommandInput}
 * @returns {@link PutThirdPartyCostCommandOutput}
 * @see {@link PutThirdPartyCostCommandInput} for command's `input` shape.
 * @see {@link PutThirdPartyCostCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource, such as a duplicate identifier or a version mismatch. Retrieve the current state of the resource and retry the request.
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
export class PutThirdPartyCostCommand extends command<PutThirdPartyCostCommandInput, PutThirdPartyCostCommandOutput>(
  _ep0,
  _mw0,
  "PutThirdPartyCost",
  PutThirdPartyCost$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutThirdPartyCostRequest;
      output: PutThirdPartyCostResponse;
    };
    sdk: {
      input: PutThirdPartyCostCommandInput;
      output: PutThirdPartyCostCommandOutput;
    };
  };
}
