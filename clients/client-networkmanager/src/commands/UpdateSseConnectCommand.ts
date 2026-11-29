// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateSseConnectRequest, UpdateSseConnectResponse } from "../models/models_1";
import { UpdateSseConnect$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateSseConnectCommand}.
 */
export interface UpdateSseConnectCommandInput extends UpdateSseConnectRequest {}
/**
 * @public
 *
 * The output of {@link UpdateSseConnectCommand}.
 */
export interface UpdateSseConnectCommandOutput extends UpdateSseConnectResponse, __MetadataBearer {}

/**
 * <p>Updates the description or the Regions of an SSE connect. Specify at least one of <code>Description</code> or <code>SseRegions</code>. You can't change the SSE provider. The SSE connect must be in the <code>AVAILABLE</code> state.</p>
 *          <p>You can't remove a Region while a core network is attached to the SSE connect in that Region. Update the core network attachment first.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, UpdateSseConnectCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, UpdateSseConnectCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // UpdateSseConnectRequest
 *   SseConnectId: "STRING_VALUE", // required
 *   SseRegions: [ // SseRegionNameList
 *     "STRING_VALUE",
 *   ],
 *   Description: "STRING_VALUE",
 *   DryRun: true || false,
 * };
 * const command = new UpdateSseConnectCommand(input);
 * const response = await client.send(command);
 * // { // UpdateSseConnectResponse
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
 * @param UpdateSseConnectCommandInput - {@link UpdateSseConnectCommandInput}
 * @returns {@link UpdateSseConnectCommandOutput}
 * @see {@link UpdateSseConnectCommandInput} for command's `input` shape.
 * @see {@link UpdateSseConnectCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict processing the request. Updating or deleting the resource can
 *             cause an inconsistent state.</p>
 *
 * @throws {@link DryRunOperation} (client fault)
 *  <p>You have the required permissions. You specified the <code>DryRun</code> parameter, so the request didn't run.</p>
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
 * @example To update the Regions of an SSE connect
 * ```javascript
 * // The following example replaces the Regions of an SSE connect with aa-example-1, aa-example-2, and aa-example-3.
 * const input = {
 *   SseConnectId: "sse-connect-1234567890abcdef0",
 *   SseRegions: [
 *     "aa-example-1",
 *     "aa-example-2",
 *     "aa-example-3"
 *   ]
 * };
 * const command = new UpdateSseConnectCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnect: {
 *     Description: "Branch internet egress",
 *     PartnerLinkStatus: "LINKED",
 *     SseConnectArn: "arn:aws:networkmanager::111122223333:sse-connect/sse-connect-1234567890abcdef0",
 *     SseConnectId: "sse-connect-1234567890abcdef0",
 *     SseRegions: [
 *       {
 *         RegionName: "aa-example-1"
 *       },
 *       {
 *         RegionName: "aa-example-2"
 *       },
 *       {
 *         RegionName: "aa-example-3"
 *       }
 *     ],
 *     SseVendor: "PALO_ALTO",
 *     State: "UPDATING"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateSseConnectCommand extends command<UpdateSseConnectCommandInput, UpdateSseConnectCommandOutput>(
  _ep0,
  _mw0,
  "UpdateSseConnect",
  UpdateSseConnect$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateSseConnectRequest;
      output: UpdateSseConnectResponse;
    };
    sdk: {
      input: UpdateSseConnectCommandInput;
      output: UpdateSseConnectCommandOutput;
    };
  };
}
