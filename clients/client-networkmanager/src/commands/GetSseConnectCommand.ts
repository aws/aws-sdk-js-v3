// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSseConnectRequest, GetSseConnectResponse } from "../models/models_0";
import { GetSseConnect$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSseConnectCommand}.
 */
export interface GetSseConnectCommandInput extends GetSseConnectRequest {}
/**
 * @public
 *
 * The output of {@link GetSseConnectCommand}.
 */
export interface GetSseConnectCommandOutput extends GetSseConnectResponse, __MetadataBearer {}

/**
 * <p>Returns information about an SSE connect, including its state, link status, Regions, and peer health.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, GetSseConnectCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, GetSseConnectCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // GetSseConnectRequest
 *   SseConnectId: "STRING_VALUE", // required
 * };
 * const command = new GetSseConnectCommand(input);
 * const response = await client.send(command);
 * // { // GetSseConnectResponse
 * //   SseConnect: { // SseConnect
 * //     SseConnectId: "STRING_VALUE",
 * //     SseConnectArn: "STRING_VALUE",
 * //     Description: "STRING_VALUE",
 * //     SseRegions: [ // SseRegionList
 * //       { // SseConnectSseRegion
 * //         RegionName: "STRING_VALUE",
 * //         PeerHealthStatus: "HEALTHY" || "UNHEALTHY",
 * //       },
 * //     ],
 * //     AttachmentRegions: [ // SseConnectAttachmentRegionList
 * //       { // SseConnectAttachmentRegion
 * //         RegionName: "STRING_VALUE",
 * //       },
 * //     ],
 * //     SseVendor: "STRING_VALUE",
 * //     State: "CREATING" || "AVAILABLE" || "UPDATING" || "FAILED" || "DELETING" || "DELETED",
 * //     PartnerLinkStatus: "PENDING" || "LINKED" || "NOT_LINKED",
 * //     CreatedAt: new Date("TIMESTAMP"),
 * //     UpdatedAt: new Date("TIMESTAMP"),
 * //     Tags: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param GetSseConnectCommandInput - {@link GetSseConnectCommandInput}
 * @returns {@link GetSseConnectCommandOutput}
 * @see {@link GetSseConnectCommandInput} for command's `input` shape.
 * @see {@link GetSseConnectCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request has failed due to an internal error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource could not be found.</p>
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
 * @example To get an SSE connect
 * ```javascript
 * // The following example returns an SSE connect that is linked to the SSE provider and has an attachment in aa-example-1.
 * const input = {
 *   SseConnectId: "sse-connect-1234567890abcdef0"
 * };
 * const command = new GetSseConnectCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnect: {
 *     AttachmentRegions: [
 *       {
 *         RegionName: "aa-example-1"
 *       }
 *     ],
 *     Description: "Branch internet egress",
 *     PartnerLinkStatus: "LINKED",
 *     SseConnectArn: "arn:aws:networkmanager::111122223333:sse-connect/sse-connect-1234567890abcdef0",
 *     SseConnectId: "sse-connect-1234567890abcdef0",
 *     SseRegions: [
 *       {
 *         PeerHealthStatus: "HEALTHY",
 *         RegionName: "aa-example-1"
 *       },
 *       {
 *         PeerHealthStatus: "HEALTHY",
 *         RegionName: "aa-example-2"
 *       }
 *     ],
 *     SseVendor: "PALO_ALTO",
 *     State: "AVAILABLE"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetSseConnectCommand extends command<GetSseConnectCommandInput, GetSseConnectCommandOutput>(
  _ep0,
  _mw0,
  "GetSseConnect",
  GetSseConnect$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSseConnectRequest;
      output: GetSseConnectResponse;
    };
    sdk: {
      input: GetSseConnectCommandInput;
      output: GetSseConnectCommandOutput;
    };
  };
}
