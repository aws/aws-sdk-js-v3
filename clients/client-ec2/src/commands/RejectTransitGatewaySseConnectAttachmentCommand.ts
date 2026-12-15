// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  RejectTransitGatewaySseConnectAttachmentRequest,
  RejectTransitGatewaySseConnectAttachmentResult,
} from "../models/models_8";
import { RejectTransitGatewaySseConnectAttachment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RejectTransitGatewaySseConnectAttachmentCommand}.
 */
export interface RejectTransitGatewaySseConnectAttachmentCommandInput extends RejectTransitGatewaySseConnectAttachmentRequest {}
/**
 * @public
 *
 * The output of {@link RejectTransitGatewaySseConnectAttachmentCommand}.
 */
export interface RejectTransitGatewaySseConnectAttachmentCommandOutput extends RejectTransitGatewaySseConnectAttachmentResult, __MetadataBearer {}

/**
 * <p>Rejects an SSE Connect attachment to a transit gateway. To use this operation, you must have ownership of the transit gateway
 *             and must have shared it with the SSE Connect owner using Amazon Web Services Resource Access Manager (Amazon Web Services RAM).</p>
 *          <p>The attachment must be in the <code>pendingAcceptance</code> state. To accept the attachment, use
 *             <a>AcceptTransitGatewaySseConnectAttachment</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, RejectTransitGatewaySseConnectAttachmentCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, RejectTransitGatewaySseConnectAttachmentCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // RejectTransitGatewaySseConnectAttachmentRequest
 *   TransitGatewayAttachmentId: "STRING_VALUE", // required
 *   DryRun: true || false,
 * };
 * const command = new RejectTransitGatewaySseConnectAttachmentCommand(input);
 * const response = await client.send(command);
 * // { // RejectTransitGatewaySseConnectAttachmentResult
 * //   TransitGatewayAttachment: { // TransitGatewayAttachment
 * //     TransitGatewayAttachmentId: "STRING_VALUE",
 * //     TransitGatewayId: "STRING_VALUE",
 * //     TransitGatewayOwnerId: "STRING_VALUE",
 * //     ResourceOwnerId: "STRING_VALUE",
 * //     ResourceType: "vpc" || "vpn" || "vpn-concentrator" || "direct-connect-gateway" || "connect" || "peering" || "tgw-peering" || "network-function" || "client-vpn" || "sse-connect",
 * //     ResourceId: "STRING_VALUE",
 * //     State: "initiating" || "initiatingRequest" || "pendingAcceptance" || "rollingBack" || "pending" || "available" || "modifying" || "deleting" || "deleted" || "failed" || "rejected" || "rejecting" || "failing",
 * //     Association: { // TransitGatewayAttachmentAssociation
 * //       TransitGatewayRouteTableId: "STRING_VALUE",
 * //       TransitGatewayPolicyTableId: "STRING_VALUE",
 * //       State: "associating" || "associated" || "disassociating" || "disassociated",
 * //     },
 * //     CreationTime: new Date("TIMESTAMP"),
 * //     Tags: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //     NatGatewaySupport: "enabled" || "disabled" || "enabling" || "disabling",
 * //   },
 * // };
 *
 * ```
 *
 * @param RejectTransitGatewaySseConnectAttachmentCommandInput - {@link RejectTransitGatewaySseConnectAttachmentCommandInput}
 * @returns {@link RejectTransitGatewaySseConnectAttachmentCommandOutput}
 * @see {@link RejectTransitGatewaySseConnectAttachmentCommandInput} for command's `input` shape.
 * @see {@link RejectTransitGatewaySseConnectAttachmentCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @public
 */
export class RejectTransitGatewaySseConnectAttachmentCommand extends command<RejectTransitGatewaySseConnectAttachmentCommandInput, RejectTransitGatewaySseConnectAttachmentCommandOutput>(
  _ep0,
  _mw0,
  "RejectTransitGatewaySseConnectAttachment",
  RejectTransitGatewaySseConnectAttachment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RejectTransitGatewaySseConnectAttachmentRequest;
      output: RejectTransitGatewaySseConnectAttachmentResult;
    };
    sdk: {
      input: RejectTransitGatewaySseConnectAttachmentCommandInput;
      output: RejectTransitGatewaySseConnectAttachmentCommandOutput;
    };
  };
}
