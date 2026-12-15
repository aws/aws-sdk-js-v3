// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutEventRequest, PutEventResponse } from "../models/models_0";
import { PutEvent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutEventCommand}.
 */
export interface PutEventCommandInput extends PutEventRequest {}
/**
 * @public
 *
 * The output of {@link PutEventCommand}.
 */
export interface PutEventCommandOutput extends PutEventResponse, __MetadataBearer {}

/**
 * Records a usage event for a user of an app. Usage events are the raw input that metrics aggregate.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, PutEventCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, PutEventCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // PutEventRequest
 *   appId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   userId: "STRING_VALUE", // required
 *   eventType: "STRING_VALUE", // required
 *   quantity: "STRING_VALUE", // required
 *   timestamp: new Date("TIMESTAMP"), // required
 *   properties: { // EventProperties
 *     "<keys>": "STRING_VALUE",
 *   },
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new PutEventCommand(input);
 * const response = await client.send(command);
 * // { // PutEventResponse
 * //   eventId: "STRING_VALUE", // required
 * //   status: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param PutEventCommandInput - {@link PutEventCommandInput}
 * @returns {@link PutEventCommandOutput}
 * @see {@link PutEventCommandInput} for command's `input` shape.
 * @see {@link PutEventCommandOutput} for command's `response` shape.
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
export class PutEventCommand extends command<PutEventCommandInput, PutEventCommandOutput>(
  _ep0,
  _mw0,
  "PutEvent",
  PutEvent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutEventRequest;
      output: PutEventResponse;
    };
    sdk: {
      input: PutEventCommandInput;
      output: PutEventCommandOutput;
    };
  };
}
