// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteSseConnectRequest, DeleteSseConnectResponse } from "../models/models_0";
import { DeleteSseConnect$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSseConnectCommand}.
 */
export interface DeleteSseConnectCommandInput extends DeleteSseConnectRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSseConnectCommand}.
 */
export interface DeleteSseConnectCommandOutput extends DeleteSseConnectResponse, __MetadataBearer {}

/**
 * <p>Deletes an SSE connect. You must delete all attachments of the SSE connect before you delete it. Deleting an SSE connect doesn't cancel your subscription with the SSE provider.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, DeleteSseConnectCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, DeleteSseConnectCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // DeleteSseConnectRequest
 *   SseConnectId: "STRING_VALUE", // required
 *   DryRun: true || false,
 * };
 * const command = new DeleteSseConnectCommand(input);
 * const response = await client.send(command);
 * // { // DeleteSseConnectResponse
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
 * @param DeleteSseConnectCommandInput - {@link DeleteSseConnectCommandInput}
 * @returns {@link DeleteSseConnectCommandOutput}
 * @see {@link DeleteSseConnectCommandInput} for command's `input` shape.
 * @see {@link DeleteSseConnectCommandOutput} for command's `response` shape.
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
 * @example To delete an SSE connect
 * ```javascript
 * // The following example deletes an SSE connect that has no attachments.
 * const input = {
 *   SseConnectId: "sse-connect-1234567890abcdef0"
 * };
 * const command = new DeleteSseConnectCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnect: {
 *     PartnerLinkStatus: "LINKED",
 *     SseConnectArn: "arn:aws:networkmanager::111122223333:sse-connect/sse-connect-1234567890abcdef0",
 *     SseConnectId: "sse-connect-1234567890abcdef0",
 *     SseVendor: "PALO_ALTO",
 *     State: "DELETING"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteSseConnectCommand extends command<DeleteSseConnectCommandInput, DeleteSseConnectCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSseConnect",
  DeleteSseConnect$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSseConnectRequest;
      output: DeleteSseConnectResponse;
    };
    sdk: {
      input: DeleteSseConnectCommandInput;
      output: DeleteSseConnectCommandOutput;
    };
  };
}
