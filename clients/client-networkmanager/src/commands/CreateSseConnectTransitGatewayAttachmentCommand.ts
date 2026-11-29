// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateSseConnectTransitGatewayAttachmentRequest,
  CreateSseConnectTransitGatewayAttachmentResponse,
} from "../models/models_0";
import { CreateSseConnectTransitGatewayAttachment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSseConnectTransitGatewayAttachmentCommand}.
 */
export interface CreateSseConnectTransitGatewayAttachmentCommandInput extends CreateSseConnectTransitGatewayAttachmentRequest {}
/**
 * @public
 *
 * The output of {@link CreateSseConnectTransitGatewayAttachmentCommand}.
 */
export interface CreateSseConnectTransitGatewayAttachmentCommandOutput extends CreateSseConnectTransitGatewayAttachmentResponse, __MetadataBearer {}

/**
 * <p>Creates an attachment between an SSE connect and a transit gateway. The attachment is in the Region of the transit gateway, which doesn't need to be one of the Regions of the SSE connect. The SSE connect must be in the <code>AVAILABLE</code> state.</p>
 *          <p>If another account owns the transit gateway, the attachment is in the <code>PENDING_ATTACHMENT_ACCEPTANCE</code> state until the transit gateway owner accepts it. You can't change the transit gateway of an attachment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, CreateSseConnectTransitGatewayAttachmentCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, CreateSseConnectTransitGatewayAttachmentCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // CreateSseConnectTransitGatewayAttachmentRequest
 *   SseConnectId: "STRING_VALUE", // required
 *   TransitGatewayArn: "STRING_VALUE", // required
 *   DryRun: true || false,
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new CreateSseConnectTransitGatewayAttachmentCommand(input);
 * const response = await client.send(command);
 * // { // CreateSseConnectTransitGatewayAttachmentResponse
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
 * @param CreateSseConnectTransitGatewayAttachmentCommandInput - {@link CreateSseConnectTransitGatewayAttachmentCommandInput}
 * @returns {@link CreateSseConnectTransitGatewayAttachmentCommandOutput}
 * @see {@link CreateSseConnectTransitGatewayAttachmentCommandInput} for command's `input` shape.
 * @see {@link CreateSseConnectTransitGatewayAttachmentCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>A service limit was exceeded.</p>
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
 * @example To attach a transit gateway to an SSE connect
 * ```javascript
 * // The following example creates an attachment between an SSE connect and a transit gateway in aa-example-1.
 * const input = {
 *   SseConnectId: "sse-connect-1234567890abcdef0",
 *   TransitGatewayArn: "arn:aws:ec2:aa-example-1:111122223333:transit-gateway/tgw-1234567890abcdef0"
 * };
 * const command = new CreateSseConnectTransitGatewayAttachmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnectTransitGatewayAttachment: {
 *     OwnerAccountId: "111122223333",
 *     SseConnectId: "sse-connect-1234567890abcdef0",
 *     SseConnectTransitGatewayAttachmentArn: "arn:aws:networkmanager::111122223333:sse-connect-tgw-attachment/sse-connect-tgw-attach-1234567890abcdef0",
 *     SseConnectTransitGatewayAttachmentId: "sse-connect-tgw-attach-1234567890abcdef0",
 *     State: "CREATING",
 *     TransitGatewayArn: "arn:aws:ec2:aa-example-1:111122223333:transit-gateway/tgw-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateSseConnectTransitGatewayAttachmentCommand extends command<CreateSseConnectTransitGatewayAttachmentCommandInput, CreateSseConnectTransitGatewayAttachmentCommandOutput>(
  _ep0,
  _mw0,
  "CreateSseConnectTransitGatewayAttachment",
  CreateSseConnectTransitGatewayAttachment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSseConnectTransitGatewayAttachmentRequest;
      output: CreateSseConnectTransitGatewayAttachmentResponse;
    };
    sdk: {
      input: CreateSseConnectTransitGatewayAttachmentCommandInput;
      output: CreateSseConnectTransitGatewayAttachmentCommandOutput;
    };
  };
}
