// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListSseConnectsRequest, ListSseConnectsResponse } from "../models/models_0";
import { ListSseConnects$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListSseConnectsCommand}.
 */
export interface ListSseConnectsCommandInput extends ListSseConnectsRequest {}
/**
 * @public
 *
 * The output of {@link ListSseConnectsCommand}.
 */
export interface ListSseConnectsCommandOutput extends ListSseConnectsResponse, __MetadataBearer {}

/**
 * <p>Lists the SSE connects in your account. Results are paginated. Use the <code>NextToken</code> parameter to retrieve additional results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, ListSseConnectsCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, ListSseConnectsCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // ListSseConnectsRequest
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListSseConnectsCommand(input);
 * const response = await client.send(command);
 * // { // ListSseConnectsResponse
 * //   SseConnects: [ // SseConnectList // required
 * //     { // SseConnect
 * //       SseConnectId: "STRING_VALUE",
 * //       SseConnectArn: "STRING_VALUE",
 * //       Description: "STRING_VALUE",
 * //       SseRegions: [ // SseRegionList
 * //         { // SseConnectSseRegion
 * //           RegionName: "STRING_VALUE",
 * //           PeerHealthStatus: "HEALTHY" || "UNHEALTHY",
 * //         },
 * //       ],
 * //       AttachmentRegions: [ // SseConnectAttachmentRegionList
 * //         { // SseConnectAttachmentRegion
 * //           RegionName: "STRING_VALUE",
 * //         },
 * //       ],
 * //       SseVendor: "STRING_VALUE",
 * //       State: "CREATING" || "AVAILABLE" || "UPDATING" || "FAILED" || "DELETING" || "DELETED",
 * //       PartnerLinkStatus: "PENDING" || "LINKED" || "NOT_LINKED",
 * //       CreatedAt: new Date("TIMESTAMP"),
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //       Tags: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListSseConnectsCommandInput - {@link ListSseConnectsCommandInput}
 * @returns {@link ListSseConnectsCommandOutput}
 * @see {@link ListSseConnectsCommandInput} for command's `input` shape.
 * @see {@link ListSseConnectsCommandOutput} for command's `response` shape.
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
 * @example To list SSE connects
 * ```javascript
 * // The following example lists the SSE connects in your account.
 * const input = { /* empty *\/ };
 * const command = new ListSseConnectsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnects: [
 *     {
 *       Description: "Branch internet egress",
 *       PartnerLinkStatus: "LINKED",
 *       SseConnectArn: "arn:aws:networkmanager::111122223333:sse-connect/sse-connect-1234567890abcdef0",
 *       SseConnectId: "sse-connect-1234567890abcdef0",
 *       SseVendor: "PALO_ALTO",
 *       State: "AVAILABLE"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListSseConnectsCommand extends command<ListSseConnectsCommandInput, ListSseConnectsCommandOutput>(
  _ep0,
  _mw0,
  "ListSseConnects",
  ListSseConnects$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListSseConnectsRequest;
      output: ListSseConnectsResponse;
    };
    sdk: {
      input: ListSseConnectsCommandInput;
      output: ListSseConnectsCommandOutput;
    };
  };
}
