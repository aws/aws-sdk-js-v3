// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetSseConnectTransitGatewayAttachmentRequest,
  GetSseConnectTransitGatewayAttachmentResponse,
} from "../models/models_0";
import { GetSseConnectTransitGatewayAttachment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSseConnectTransitGatewayAttachmentCommand}.
 */
export interface GetSseConnectTransitGatewayAttachmentCommandInput extends GetSseConnectTransitGatewayAttachmentRequest {}
/**
 * @public
 *
 * The output of {@link GetSseConnectTransitGatewayAttachmentCommand}.
 */
export interface GetSseConnectTransitGatewayAttachmentCommandOutput extends GetSseConnectTransitGatewayAttachmentResponse, __MetadataBearer {}

/**
 * <p>Returns information about an SSE connect transit gateway attachment, including the ID of the underlying transit gateway attachment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, GetSseConnectTransitGatewayAttachmentCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, GetSseConnectTransitGatewayAttachmentCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // GetSseConnectTransitGatewayAttachmentRequest
 *   SseConnectTransitGatewayAttachmentId: "STRING_VALUE", // required
 * };
 * const command = new GetSseConnectTransitGatewayAttachmentCommand(input);
 * const response = await client.send(command);
 * // { // GetSseConnectTransitGatewayAttachmentResponse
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
 * @param GetSseConnectTransitGatewayAttachmentCommandInput - {@link GetSseConnectTransitGatewayAttachmentCommandInput}
 * @returns {@link GetSseConnectTransitGatewayAttachmentCommandOutput}
 * @see {@link GetSseConnectTransitGatewayAttachmentCommandInput} for command's `input` shape.
 * @see {@link GetSseConnectTransitGatewayAttachmentCommandOutput} for command's `response` shape.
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
 * @example To get an SSE connect transit gateway attachment
 * ```javascript
 * // The following example returns an SSE connect transit gateway attachment that is waiting for the transit gateway owner to accept it.
 * const input = {
 *   SseConnectTransitGatewayAttachmentId: "sse-connect-tgw-attach-1234567890abcdef0"
 * };
 * const command = new GetSseConnectTransitGatewayAttachmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnectTransitGatewayAttachment: {
 *     OwnerAccountId: "111122223333",
 *     SseConnectId: "sse-connect-1234567890abcdef0",
 *     SseConnectTransitGatewayAttachmentArn: "arn:aws:networkmanager::111122223333:sse-connect-tgw-attachment/sse-connect-tgw-attach-1234567890abcdef0",
 *     SseConnectTransitGatewayAttachmentId: "sse-connect-tgw-attach-1234567890abcdef0",
 *     State: "PENDING_ATTACHMENT_ACCEPTANCE",
 *     TransitGatewayArn: "arn:aws:ec2:aa-example-1:444455556666:transit-gateway/tgw-1234567890abcdef0",
 *     TransitGatewayAttachmentId: "tgw-attach-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetSseConnectTransitGatewayAttachmentCommand extends command<GetSseConnectTransitGatewayAttachmentCommandInput, GetSseConnectTransitGatewayAttachmentCommandOutput>(
  _ep0,
  _mw0,
  "GetSseConnectTransitGatewayAttachment",
  GetSseConnectTransitGatewayAttachment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSseConnectTransitGatewayAttachmentRequest;
      output: GetSseConnectTransitGatewayAttachmentResponse;
    };
    sdk: {
      input: GetSseConnectTransitGatewayAttachmentCommandInput;
      output: GetSseConnectTransitGatewayAttachmentCommandOutput;
    };
  };
}
