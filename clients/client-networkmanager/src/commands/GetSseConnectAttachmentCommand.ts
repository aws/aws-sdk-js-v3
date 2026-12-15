// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSseConnectAttachmentRequest, GetSseConnectAttachmentResponse } from "../models/models_0";
import { GetSseConnectAttachment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSseConnectAttachmentCommand}.
 */
export interface GetSseConnectAttachmentCommandInput extends GetSseConnectAttachmentRequest {}
/**
 * @public
 *
 * The output of {@link GetSseConnectAttachmentCommand}.
 */
export interface GetSseConnectAttachmentCommandOutput extends GetSseConnectAttachmentResponse, __MetadataBearer {}

/**
 * <p>Returns information about an attachment between an SSE connect and a Cloud WAN core network.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, GetSseConnectAttachmentCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, GetSseConnectAttachmentCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // GetSseConnectAttachmentRequest
 *   AttachmentId: "STRING_VALUE", // required
 * };
 * const command = new GetSseConnectAttachmentCommand(input);
 * const response = await client.send(command);
 * // { // GetSseConnectAttachmentResponse
 * //   SseConnectAttachment: { // SseConnectAttachment
 * //     Attachment: { // Attachment
 * //       CoreNetworkId: "STRING_VALUE",
 * //       CoreNetworkArn: "STRING_VALUE",
 * //       AttachmentId: "STRING_VALUE",
 * //       OwnerAccountId: "STRING_VALUE",
 * //       AttachmentType: "CONNECT" || "SITE_TO_SITE_VPN" || "VPC" || "DIRECT_CONNECT_GATEWAY" || "TRANSIT_GATEWAY_ROUTE_TABLE",
 * //       State: "REJECTED" || "PENDING_ATTACHMENT_ACCEPTANCE" || "CREATING" || "FAILED" || "AVAILABLE" || "UPDATING" || "PENDING_NETWORK_UPDATE" || "PENDING_TAG_ACCEPTANCE" || "DELETING",
 * //       EdgeLocation: "STRING_VALUE",
 * //       EdgeLocations: [ // ExternalRegionCodeList
 * //         "STRING_VALUE",
 * //       ],
 * //       ResourceArn: "STRING_VALUE",
 * //       AttachmentPolicyRuleNumber: Number("int"),
 * //       SegmentName: "STRING_VALUE",
 * //       NetworkFunctionGroupName: "STRING_VALUE",
 * //       NatGatewaySupport: "ENABLED" || "ENABLING" || "DISABLED" || "DISABLING" || "PENDING_ATTACHMENT_ACCEPTANCE",
 * //       NatSystemRouteSupport: true || false,
 * //       Tags: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //       ProposedSegmentChange: { // ProposedSegmentChange
 * //         Tags: [
 * //           {
 * //             Key: "STRING_VALUE",
 * //             Value: "STRING_VALUE",
 * //           },
 * //         ],
 * //         AttachmentPolicyRuleNumber: Number("int"),
 * //         SegmentName: "STRING_VALUE",
 * //       },
 * //       ProposedNetworkFunctionGroupChange: { // ProposedNetworkFunctionGroupChange
 * //         Tags: [
 * //           {
 * //             Key: "STRING_VALUE",
 * //             Value: "STRING_VALUE",
 * //           },
 * //         ],
 * //         AttachmentPolicyRuleNumber: Number("int"),
 * //         NetworkFunctionGroupName: "STRING_VALUE",
 * //       },
 * //       CreatedAt: new Date("TIMESTAMP"),
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //       LastModificationErrors: [ // AttachmentErrorList
 * //         { // AttachmentError
 * //           Code: "VPC_NOT_FOUND" || "SUBNET_NOT_FOUND" || "SUBNET_DUPLICATED_IN_AVAILABILITY_ZONE" || "SUBNET_NO_FREE_ADDRESSES" || "SUBNET_UNSUPPORTED_AVAILABILITY_ZONE" || "SUBNET_NO_IPV6_CIDRS" || "SECURITY_GROUP_REFERENCING_UNSUPPORTED_AVAILABILITY_ZONE" || "VPN_CONNECTION_NOT_FOUND" || "MAXIMUM_NO_ENCAP_LIMIT_EXCEEDED" || "DIRECT_CONNECT_GATEWAY_NOT_FOUND" || "DIRECT_CONNECT_GATEWAY_EXISTING_ATTACHMENTS" || "DIRECT_CONNECT_GATEWAY_NO_PRIVATE_VIF" || "VPN_EXISTING_ASSOCIATIONS" || "VPN_STATIC_ROUTES_NAT_UNSUPPORTED" || "VPC_UNSUPPORTED_FEATURES" || "DIRECT_CONNECT_GATEWAY_TOPOLOGY_RESTRICTIONS" || "CREATION_FAILED" || "UPDATE_FAILED" || "DELETION_FAILED",
 * //           Message: "STRING_VALUE",
 * //           ResourceArn: "STRING_VALUE",
 * //           RequestId: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //     SseConnectArn: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetSseConnectAttachmentCommandInput - {@link GetSseConnectAttachmentCommandInput}
 * @returns {@link GetSseConnectAttachmentCommandOutput}
 * @see {@link GetSseConnectAttachmentCommandInput} for command's `input` shape.
 * @see {@link GetSseConnectAttachmentCommandOutput} for command's `response` shape.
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
 * @example To get an SSE connect core network attachment
 * ```javascript
 * // The following example returns an attachment between an SSE connect and a Cloud WAN core network.
 * const input = {
 *   AttachmentId: "attachment-1234567890abcdef0"
 * };
 * const command = new GetSseConnectAttachmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnectAttachment: {
 *     Attachment: {
 *       AttachmentId: "attachment-1234567890abcdef0",
 *       CoreNetworkId: "core-network-1234567890abcdef0",
 *       OwnerAccountId: "111122223333",
 *       State: "AVAILABLE"
 *     },
 *     SseConnectArn: "arn:aws:networkmanager::111122223333:sse-connect/sse-connect-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetSseConnectAttachmentCommand extends command<GetSseConnectAttachmentCommandInput, GetSseConnectAttachmentCommandOutput>(
  _ep0,
  _mw0,
  "GetSseConnectAttachment",
  GetSseConnectAttachment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSseConnectAttachmentRequest;
      output: GetSseConnectAttachmentResponse;
    };
    sdk: {
      input: GetSseConnectAttachmentCommandInput;
      output: GetSseConnectAttachmentCommandOutput;
    };
  };
}
