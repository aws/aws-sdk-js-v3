// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteSseConnectTransitGatewayAttachmentRequest,
  DeleteSseConnectTransitGatewayAttachmentResponse,
} from "../models/models_0";
import { DeleteSseConnectTransitGatewayAttachment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSseConnectTransitGatewayAttachmentCommand}.
 */
export interface DeleteSseConnectTransitGatewayAttachmentCommandInput extends DeleteSseConnectTransitGatewayAttachmentRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSseConnectTransitGatewayAttachmentCommand}.
 */
export interface DeleteSseConnectTransitGatewayAttachmentCommandOutput extends DeleteSseConnectTransitGatewayAttachmentResponse, __MetadataBearer {}

/**
 * <p>Deletes an SSE connect transit gateway attachment. Before you delete the attachment, update the transit gateway route tables that direct traffic to it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, DeleteSseConnectTransitGatewayAttachmentCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, DeleteSseConnectTransitGatewayAttachmentCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // DeleteSseConnectTransitGatewayAttachmentRequest
 *   SseConnectTransitGatewayAttachmentId: "STRING_VALUE", // required
 *   DryRun: true || false,
 * };
 * const command = new DeleteSseConnectTransitGatewayAttachmentCommand(input);
 * const response = await client.send(command);
 * // { // DeleteSseConnectTransitGatewayAttachmentResponse
 * //   SseConnectTransitGatewayAttachment: { // SseConnectTransitGatewayAttachment
 * //     SseConnectTransitGatewayAttachmentId: "STRING_VALUE",
 * //     SseConnectTransitGatewayAttachmentArn: "STRING_VALUE",
 * //     SseConnectId: "STRING_VALUE",
 * //     OwnerAccountId: "STRING_VALUE",
 * //     TransitGatewayArn: "STRING_VALUE",
 * //     TransitGatewayAttachmentId: "STRING_VALUE",
 * //     State: "CREATING" || "PENDING_ATTACHMENT_ACCEPTANCE" || "AVAILABLE" || "UPDATING" || "FAILED" || "REJECTED" || "DELETING" || "DELETED",
 * //     StateReason: { // SseConnectTransitGatewayAttachmentStateReason
 * //       Code: "TRANSIT_GATEWAY_OWNER_REJECTED",
 * //       Message: "STRING_VALUE",
 * //     },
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
 * @param DeleteSseConnectTransitGatewayAttachmentCommandInput - {@link DeleteSseConnectTransitGatewayAttachmentCommandInput}
 * @returns {@link DeleteSseConnectTransitGatewayAttachmentCommandOutput}
 * @see {@link DeleteSseConnectTransitGatewayAttachmentCommandInput} for command's `input` shape.
 * @see {@link DeleteSseConnectTransitGatewayAttachmentCommandOutput} for command's `response` shape.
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
 * @example To delete an SSE connect transit gateway attachment
 * ```javascript
 * // The following example deletes an SSE connect transit gateway attachment.
 * const input = {
 *   SseConnectTransitGatewayAttachmentId: "sse-connect-tgw-attach-1234567890abcdef0"
 * };
 * const command = new DeleteSseConnectTransitGatewayAttachmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnectTransitGatewayAttachment: {
 *     OwnerAccountId: "111122223333",
 *     SseConnectId: "sse-connect-1234567890abcdef0",
 *     SseConnectTransitGatewayAttachmentArn: "arn:aws:networkmanager::111122223333:sse-connect-tgw-attachment/sse-connect-tgw-attach-1234567890abcdef0",
 *     SseConnectTransitGatewayAttachmentId: "sse-connect-tgw-attach-1234567890abcdef0",
 *     State: "DELETING",
 *     TransitGatewayArn: "arn:aws:ec2:aa-example-1:111122223333:transit-gateway/tgw-1234567890abcdef0",
 *     TransitGatewayAttachmentId: "tgw-attach-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteSseConnectTransitGatewayAttachmentCommand extends command<DeleteSseConnectTransitGatewayAttachmentCommandInput, DeleteSseConnectTransitGatewayAttachmentCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSseConnectTransitGatewayAttachment",
  DeleteSseConnectTransitGatewayAttachment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSseConnectTransitGatewayAttachmentRequest;
      output: DeleteSseConnectTransitGatewayAttachmentResponse;
    };
    sdk: {
      input: DeleteSseConnectTransitGatewayAttachmentCommandInput;
      output: DeleteSseConnectTransitGatewayAttachmentCommandOutput;
    };
  };
}
