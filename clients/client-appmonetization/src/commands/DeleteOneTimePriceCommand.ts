// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteOneTimePriceRequest, DeleteOneTimePriceResponse } from "../models/models_0";
import { DeleteOneTimePrice$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteOneTimePriceCommand}.
 */
export interface DeleteOneTimePriceCommandInput extends DeleteOneTimePriceRequest {}
/**
 * @public
 *
 * The output of {@link DeleteOneTimePriceCommand}.
 */
export interface DeleteOneTimePriceCommandOutput extends DeleteOneTimePriceResponse, __MetadataBearer {}

/**
 * Deletes a one-time price from an app. This operation is idempotent.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, DeleteOneTimePriceCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, DeleteOneTimePriceCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // DeleteOneTimePriceRequest
 *   appId: "STRING_VALUE", // required
 *   oneTimePriceId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new DeleteOneTimePriceCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteOneTimePriceCommandInput - {@link DeleteOneTimePriceCommandInput}
 * @returns {@link DeleteOneTimePriceCommandOutput}
 * @see {@link DeleteOneTimePriceCommandInput} for command's `input` shape.
 * @see {@link DeleteOneTimePriceCommandOutput} for command's `response` shape.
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
 * @throws {@link InvalidConfigurationException} (client fault)
 *  The requested configuration is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link RevisionConflictException} (client fault)
 *  The request's revision does not match the resource's current revision. Retry with the current revision.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would cause a service quota to be exceeded.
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
export class DeleteOneTimePriceCommand extends command<DeleteOneTimePriceCommandInput, DeleteOneTimePriceCommandOutput>(
  _ep0,
  _mw0,
  "DeleteOneTimePrice",
  DeleteOneTimePrice$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteOneTimePriceRequest;
      output: {};
    };
    sdk: {
      input: DeleteOneTimePriceCommandInput;
      output: DeleteOneTimePriceCommandOutput;
    };
  };
}
