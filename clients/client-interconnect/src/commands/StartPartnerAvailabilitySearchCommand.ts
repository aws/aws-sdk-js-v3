// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartPartnerAvailabilitySearchRequest, StartPartnerAvailabilitySearchResponse } from "../models/models_0";
import { StartPartnerAvailabilitySearch$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartPartnerAvailabilitySearchCommand}.
 */
export interface StartPartnerAvailabilitySearchCommandInput extends StartPartnerAvailabilitySearchRequest {}
/**
 * @public
 *
 * The output of {@link StartPartnerAvailabilitySearchCommand}.
 */
export interface StartPartnerAvailabilitySearchCommandOutput extends StartPartnerAvailabilitySearchResponse, __MetadataBearer {}

/**
 * <p>Starts a search for Last Mile partners that can provide connectivity at the specified address.</p> <p>The search runs in the background. Use <a>GetPartnerAvailabilitySearch</a> with the returned identifier to get the results.</p> <important> <p>By calling <code>StartPartnerAvailabilitySearch</code>, you authorize Amazon Web Services to share the address, Amazon Web Services Region, and bandwidth in your request with the partners that Amazon Web Services queries for availability. You certify that you have the authority to share this information. Providing the partner with your information might involve transferring it to another country or region.</p> </important>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { InterconnectClient, StartPartnerAvailabilitySearchCommand } from "@aws-sdk/client-interconnect"; // ES Modules import
 * // const { InterconnectClient, StartPartnerAvailabilitySearchCommand } = require("@aws-sdk/client-interconnect"); // CommonJS import
 * // import type { InterconnectClientConfig } from "@aws-sdk/client-interconnect";
 * const config = {}; // type is InterconnectClientConfig
 * const client = new InterconnectClient(config);
 * const input = { // StartPartnerAvailabilitySearchRequest
 *   address: { // Address
 *     street: "STRING_VALUE", // required
 *     addressNumber: "STRING_VALUE",
 *     locality: "STRING_VALUE", // required
 *     region: "STRING_VALUE", // required
 *     postalCode: "STRING_VALUE", // required
 *     country: "STRING_VALUE", // required
 *   },
 *   bandwidth: "STRING_VALUE",
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new StartPartnerAvailabilitySearchCommand(input);
 * const response = await client.send(command);
 * // { // StartPartnerAvailabilitySearchResponse
 * //   id: "STRING_VALUE", // required
 * //   canonicalAddress: { // Address
 * //     street: "STRING_VALUE", // required
 * //     addressNumber: "STRING_VALUE",
 * //     locality: "STRING_VALUE", // required
 * //     region: "STRING_VALUE", // required
 * //     postalCode: "STRING_VALUE", // required
 * //     country: "STRING_VALUE", // required
 * //   },
 * // };
 *
 * ```
 *
 * @param StartPartnerAvailabilitySearchCommandInput - {@link StartPartnerAvailabilitySearchCommandInput}
 * @returns {@link StartPartnerAvailabilitySearchCommandOutput}
 * @see {@link StartPartnerAvailabilitySearchCommandInput} for command's `input` shape.
 * @see {@link StartPartnerAvailabilitySearchCommandOutput} for command's `response` shape.
 * @see {@link InterconnectClientResolvedConfig | config} for InterconnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The calling principal is not allowed to access the specified resource, or the resource does not exist.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request was denied due to a conflict.</p>
 *
 * @throws {@link InterconnectClientException} (client fault)
 *  <p>The request was denied due to incorrect client supplied parameters.</p>
 *
 * @throws {@link InterconnectServerException} (server fault)
 *  <p>The request resulted in an exception internal to the service.</p>
 *
 * @throws {@link InterconnectValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints specified.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request specifies a resource that does not exist on the server.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The requested operation would result in the calling principal exceeding their allotted quota.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link InterconnectServiceException}
 * <p>Base exception class for all service exceptions from Interconnect service.</p>
 *
 *
 * @public
 */
export class StartPartnerAvailabilitySearchCommand extends command<StartPartnerAvailabilitySearchCommandInput, StartPartnerAvailabilitySearchCommandOutput>(
  _ep0,
  _mw0,
  "StartPartnerAvailabilitySearch",
  StartPartnerAvailabilitySearch$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartPartnerAvailabilitySearchRequest;
      output: StartPartnerAvailabilitySearchResponse;
    };
    sdk: {
      input: StartPartnerAvailabilitySearchCommandInput;
      output: StartPartnerAvailabilitySearchCommandOutput;
    };
  };
}
