// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListPartnerAvailabilitySearchesRequest,
  ListPartnerAvailabilitySearchesResponse,
} from "../models/models_0";
import { ListPartnerAvailabilitySearches$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListPartnerAvailabilitySearchesCommand}.
 */
export interface ListPartnerAvailabilitySearchesCommandInput extends ListPartnerAvailabilitySearchesRequest {}
/**
 * @public
 *
 * The output of {@link ListPartnerAvailabilitySearchesCommand}.
 */
export interface ListPartnerAvailabilitySearchesCommandOutput extends ListPartnerAvailabilitySearchesResponse, __MetadataBearer {}

/**
 * <p>Lists the partner availability searches that you started in the last 24 hours. Each item is a summary that doesn't include the searched address. For more information about the address and the partner results, see <a>GetPartnerAvailabilitySearch</a>.</p> <p>We recommend using pagination to ensure that the operation returns quickly and successfully.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { InterconnectClient, ListPartnerAvailabilitySearchesCommand } from "@aws-sdk/client-interconnect"; // ES Modules import
 * // const { InterconnectClient, ListPartnerAvailabilitySearchesCommand } = require("@aws-sdk/client-interconnect"); // CommonJS import
 * // import type { InterconnectClientConfig } from "@aws-sdk/client-interconnect";
 * const config = {}; // type is InterconnectClientConfig
 * const client = new InterconnectClient(config);
 * const input = { // ListPartnerAvailabilitySearchesRequest
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListPartnerAvailabilitySearchesCommand(input);
 * const response = await client.send(command);
 * // { // ListPartnerAvailabilitySearchesResponse
 * //   items: [ // PartnerAvailabilitySearchSummaryList // required
 * //     { // PartnerAvailabilitySearchSummary
 * //       id: "STRING_VALUE", // required
 * //       status: "PENDING" || "PARTIAL" || "COMPLETE" || "FAILED", // required
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListPartnerAvailabilitySearchesCommandInput - {@link ListPartnerAvailabilitySearchesCommandInput}
 * @returns {@link ListPartnerAvailabilitySearchesCommandOutput}
 * @see {@link ListPartnerAvailabilitySearchesCommandInput} for command's `input` shape.
 * @see {@link ListPartnerAvailabilitySearchesCommandOutput} for command's `response` shape.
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
export class ListPartnerAvailabilitySearchesCommand extends command<ListPartnerAvailabilitySearchesCommandInput, ListPartnerAvailabilitySearchesCommandOutput>(
  _ep0,
  _mw0,
  "ListPartnerAvailabilitySearches",
  ListPartnerAvailabilitySearches$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListPartnerAvailabilitySearchesRequest;
      output: ListPartnerAvailabilitySearchesResponse;
    };
    sdk: {
      input: ListPartnerAvailabilitySearchesCommandInput;
      output: ListPartnerAvailabilitySearchesCommandOutput;
    };
  };
}
