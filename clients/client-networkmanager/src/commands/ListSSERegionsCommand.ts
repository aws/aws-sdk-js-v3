// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListSSERegionsRequest, ListSSERegionsResponse } from "../models/models_1";
import { ListSSERegions$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListSSERegionsCommand}.
 */
export interface ListSSERegionsCommandInput extends ListSSERegionsRequest {}
/**
 * @public
 *
 * The output of {@link ListSSERegionsCommand}.
 */
export interface ListSSERegionsCommandOutput extends ListSSERegionsResponse, __MetadataBearer {}

/**
 * <p>Lists the Regions where an SSE provider is available. You can specify these Regions when you create or update an SSE connect. Results are paginated. Use the <code>NextToken</code> parameter to retrieve additional results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, ListSSERegionsCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, ListSSERegionsCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // ListSSERegionsRequest
 *   SseVendor: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListSSERegionsCommand(input);
 * const response = await client.send(command);
 * // { // ListSSERegionsResponse
 * //   Regions: [ // ExternalRegionCodeList // required
 * //     "STRING_VALUE",
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListSSERegionsCommandInput - {@link ListSSERegionsCommandInput}
 * @returns {@link ListSSERegionsCommandOutput}
 * @see {@link ListSSERegionsCommandInput} for command's `input` shape.
 * @see {@link ListSSERegionsCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request has failed due to an internal error.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints.</p>
 *
 * @throws {@link NetworkManagerServiceException}
 * <p>Base exception class for all service exceptions from NetworkManager service.</p>
 *
 *
 * @example To list the Regions where an SSE provider is available
 * ```javascript
 * // The following example lists where an SSE provider is available.
 * const input = {
 *   SseVendor: "PALO_ALTO"
 * };
 * const command = new ListSSERegionsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Regions: [
 *     "aa-example-3",
 *     "aa-example-1",
 *     "aa-example-2"
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListSSERegionsCommand extends command<ListSSERegionsCommandInput, ListSSERegionsCommandOutput>(
  _ep0,
  _mw0,
  "ListSSERegions",
  ListSSERegions$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListSSERegionsRequest;
      output: ListSSERegionsResponse;
    };
    sdk: {
      input: ListSSERegionsCommandInput;
      output: ListSSERegionsCommandOutput;
    };
  };
}
