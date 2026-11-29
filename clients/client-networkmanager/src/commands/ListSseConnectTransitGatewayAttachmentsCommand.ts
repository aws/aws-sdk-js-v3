// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListSseConnectTransitGatewayAttachmentsRequest,
  ListSseConnectTransitGatewayAttachmentsResponse,
} from "../models/models_0";
import { ListSseConnectTransitGatewayAttachments$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListSseConnectTransitGatewayAttachmentsCommand}.
 */
export interface ListSseConnectTransitGatewayAttachmentsCommandInput extends ListSseConnectTransitGatewayAttachmentsRequest {}
/**
 * @public
 *
 * The output of {@link ListSseConnectTransitGatewayAttachmentsCommand}.
 */
export interface ListSseConnectTransitGatewayAttachmentsCommandOutput extends ListSseConnectTransitGatewayAttachmentsResponse, __MetadataBearer {}

/**
 * <p>Lists the SSE connect transit gateway attachments in your account. You can return only the attachments of a specific SSE connect. Results are paginated. Use the <code>NextToken</code> parameter to retrieve additional results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, ListSseConnectTransitGatewayAttachmentsCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, ListSseConnectTransitGatewayAttachmentsCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // ListSseConnectTransitGatewayAttachmentsRequest
 *   SseConnectId: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListSseConnectTransitGatewayAttachmentsCommand(input);
 * const response = await client.send(command);
 * // { // ListSseConnectTransitGatewayAttachmentsResponse
 * //   SseConnectTransitGatewayAttachments: [ // SseConnectTransitGatewayAttachmentList // required
 * //     { // SseConnectTransitGatewayAttachment
 * //       SseConnectTransitGatewayAttachmentId: "STRING_VALUE",
 * //       SseConnectTransitGatewayAttachmentArn: "STRING_VALUE",
 * //       SseConnectId: "STRING_VALUE",
 * //       OwnerAccountId: "STRING_VALUE",
 * //       TransitGatewayArn: "STRING_VALUE",
 * //       TransitGatewayAttachmentId: "STRING_VALUE",
 * //       State: "CREATING" || "PENDING_ATTACHMENT_ACCEPTANCE" || "AVAILABLE" || "UPDATING" || "FAILED" || "REJECTED" || "DELETING" || "DELETED",
 * //       StateReason: { // SseConnectTransitGatewayAttachmentStateReason
 * //         Code: "TRANSIT_GATEWAY_OWNER_REJECTED",
 * //         Message: "STRING_VALUE",
 * //       },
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
 * @param ListSseConnectTransitGatewayAttachmentsCommandInput - {@link ListSseConnectTransitGatewayAttachmentsCommandInput}
 * @returns {@link ListSseConnectTransitGatewayAttachmentsCommandOutput}
 * @see {@link ListSseConnectTransitGatewayAttachmentsCommandInput} for command's `input` shape.
 * @see {@link ListSseConnectTransitGatewayAttachmentsCommandOutput} for command's `response` shape.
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
 * @example To list the transit gateway attachments of an SSE connect
 * ```javascript
 * // The following example lists the transit gateway attachments of an SSE connect.
 * const input = {
 *   SseConnectId: "sse-connect-1234567890abcdef0"
 * };
 * const command = new ListSseConnectTransitGatewayAttachmentsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnectTransitGatewayAttachments: [
 *     {
 *       OwnerAccountId: "111122223333",
 *       SseConnectId: "sse-connect-1234567890abcdef0",
 *       SseConnectTransitGatewayAttachmentArn: "arn:aws:networkmanager::111122223333:sse-connect-tgw-attachment/sse-connect-tgw-attach-1234567890abcdef0",
 *       SseConnectTransitGatewayAttachmentId: "sse-connect-tgw-attach-1234567890abcdef0",
 *       State: "AVAILABLE",
 *       TransitGatewayArn: "arn:aws:ec2:aa-example-1:111122223333:transit-gateway/tgw-1234567890abcdef0",
 *       TransitGatewayAttachmentId: "tgw-attach-1234567890abcdef0"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListSseConnectTransitGatewayAttachmentsCommand extends command<ListSseConnectTransitGatewayAttachmentsCommandInput, ListSseConnectTransitGatewayAttachmentsCommandOutput>(
  _ep0,
  _mw0,
  "ListSseConnectTransitGatewayAttachments",
  ListSseConnectTransitGatewayAttachments$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListSseConnectTransitGatewayAttachmentsRequest;
      output: ListSseConnectTransitGatewayAttachmentsResponse;
    };
    sdk: {
      input: ListSseConnectTransitGatewayAttachmentsCommandInput;
      output: ListSseConnectTransitGatewayAttachmentsCommandOutput;
    };
  };
}
