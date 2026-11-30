// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteThirdPartyCostRequest, DeleteThirdPartyCostResponse } from "../models/models_0";
import { DeleteThirdPartyCost$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteThirdPartyCostCommand}.
 */
export interface DeleteThirdPartyCostCommandInput extends DeleteThirdPartyCostRequest {}
/**
 * @public
 *
 * The output of {@link DeleteThirdPartyCostCommand}.
 */
export interface DeleteThirdPartyCostCommandOutput extends DeleteThirdPartyCostResponse, __MetadataBearer {}

/**
 * Removes a third-party cost. This operation is idempotent: removing a cost that is already absent
 * still succeeds. A missing or unauthorized parent app returns a ResourceNotFoundException.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, DeleteThirdPartyCostCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, DeleteThirdPartyCostCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // DeleteThirdPartyCostRequest
 *   appId: "STRING_VALUE", // required
 *   costId: "STRING_VALUE", // required
 * };
 * const command = new DeleteThirdPartyCostCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteThirdPartyCostCommandInput - {@link DeleteThirdPartyCostCommandInput}
 * @returns {@link DeleteThirdPartyCostCommandOutput}
 * @see {@link DeleteThirdPartyCostCommandInput} for command's `input` shape.
 * @see {@link DeleteThirdPartyCostCommandOutput} for command's `response` shape.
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
export class DeleteThirdPartyCostCommand extends command<DeleteThirdPartyCostCommandInput, DeleteThirdPartyCostCommandOutput>(
  _ep0,
  _mw0,
  "DeleteThirdPartyCost",
  DeleteThirdPartyCost$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteThirdPartyCostRequest;
      output: {};
    };
    sdk: {
      input: DeleteThirdPartyCostCommandInput;
      output: DeleteThirdPartyCostCommandOutput;
    };
  };
}
