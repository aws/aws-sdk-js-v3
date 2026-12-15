// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutAwsServiceEventRequest, PutAwsServiceEventResponse } from "../models/models_0";
import { PutAwsServiceEvent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutAwsServiceEventCommand}.
 */
export interface PutAwsServiceEventCommandInput extends PutAwsServiceEventRequest {}
/**
 * @public
 *
 * The output of {@link PutAwsServiceEventCommand}.
 */
export interface PutAwsServiceEventCommandOutput extends PutAwsServiceEventResponse, __MetadataBearer {}

/**
 * Records an AWS service usage event for cost attribution. The event is accepted and processed asynchronously.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, PutAwsServiceEventCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, PutAwsServiceEventCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // PutAwsServiceEventRequest
 *   appId: "STRING_VALUE", // required
 *   clientToken: "STRING_VALUE",
 *   userId: "STRING_VALUE", // required
 *   service: "STRING_VALUE", // required
 *   operation: "STRING_VALUE", // required
 *   quantity: "STRING_VALUE",
 *   timestamp: new Date("TIMESTAMP"), // required
 *   awsRegion: "STRING_VALUE",
 *   properties: { // EventProperties
 *     "<keys>": "STRING_VALUE",
 *   },
 *   scope: "sandbox" || "live", // required
 * };
 * const command = new PutAwsServiceEventCommand(input);
 * const response = await client.send(command);
 * // { // PutAwsServiceEventResponse
 * //   eventId: "STRING_VALUE", // required
 * //   status: "ACCEPTED", // required
 * // };
 *
 * ```
 *
 * @param PutAwsServiceEventCommandInput - {@link PutAwsServiceEventCommandInput}
 * @returns {@link PutAwsServiceEventCommandOutput}
 * @see {@link PutAwsServiceEventCommandInput} for command's `input` shape.
 * @see {@link PutAwsServiceEventCommandOutput} for command's `response` shape.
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
export class PutAwsServiceEventCommand extends command<PutAwsServiceEventCommandInput, PutAwsServiceEventCommandOutput>(
  _ep0,
  _mw0,
  "PutAwsServiceEvent",
  PutAwsServiceEvent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutAwsServiceEventRequest;
      output: PutAwsServiceEventResponse;
    };
    sdk: {
      input: PutAwsServiceEventCommandInput;
      output: PutAwsServiceEventCommandOutput;
    };
  };
}
