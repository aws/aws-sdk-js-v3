// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeVirtualEdgeNetworkGatewaysRequest,
  DescribeVirtualEdgeNetworkGatewaysResult,
} from "../models/models_5";
import { DescribeVirtualEdgeNetworkGateways$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVirtualEdgeNetworkGatewaysCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewaysCommandInput extends DescribeVirtualEdgeNetworkGatewaysRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVirtualEdgeNetworkGatewaysCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewaysCommandOutput extends DescribeVirtualEdgeNetworkGatewaysResult, __MetadataBearer {}

/**
 * <p>Describes one or more virtual edge network gateways.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVirtualEdgeNetworkGatewaysCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVirtualEdgeNetworkGatewaysCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVirtualEdgeNetworkGatewaysRequest
 *   VirtualEdgeNetworkGatewayIds: [ // VirtualEdgeNetworkGatewayIdList
 *     "STRING_VALUE",
 *   ],
 *   DryRun: true || false,
 *   Filters: [ // FilterList
 *     { // Filter
 *       Name: "STRING_VALUE",
 *       Values: [ // ValueStringList
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new DescribeVirtualEdgeNetworkGatewaysCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVirtualEdgeNetworkGatewaysResult
 * //   VirtualEdgeNetworkGateways: [ // VirtualEdgeNetworkGatewayList
 * //     { // VirtualEdgeNetworkGateway
 * //       VirtualEdgeNetworkGatewayId: "STRING_VALUE",
 * //       VirtualEdgeNetworkGatewayArn: "STRING_VALUE",
 * //       OwnerId: "STRING_VALUE",
 * //       SecondaryNetworkId: "STRING_VALUE",
 * //       AvailabilityZoneId: "STRING_VALUE",
 * //       AvailabilityZone: "STRING_VALUE",
 * //       State: "create-in-progress" || "create-complete" || "create-failed" || "update-in-progress" || "update-complete" || "update-failed" || "delete-in-progress" || "delete-complete" || "delete-failed",
 * //       StateReason: "STRING_VALUE",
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
 * @param DescribeVirtualEdgeNetworkGatewaysCommandInput - {@link DescribeVirtualEdgeNetworkGatewaysCommandInput}
 * @returns {@link DescribeVirtualEdgeNetworkGatewaysCommandOutput}
 * @see {@link DescribeVirtualEdgeNetworkGatewaysCommandInput} for command's `input` shape.
 * @see {@link DescribeVirtualEdgeNetworkGatewaysCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe specified virtual edge network gateways
 * ```javascript
 * // This example describes the specified virtual edge network gateways.
 * const input = {
 *   VirtualEdgeNetworkGatewayIds: [
 *     "vengw-1234567890abcdef0",
 *     "vengw-1234567890abcdef1"
 *   ]
 * };
 * const command = new DescribeVirtualEdgeNetworkGatewaysCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGateways: [
 *     {
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       OwnerId: "111122223333",
 *       SecondaryNetworkId: "sn-1234567890abcdef0",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Virtual Edge Network Gateway"
 *         }
 *       ],
 *       VirtualEdgeNetworkGatewayArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway/vengw-1234567890abcdef0",
 *       VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0"
 *     },
 *     {
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       OwnerId: "111122223333",
 *       SecondaryNetworkId: "sn-1234567890abcdef1",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Dev Virtual Edge Network Gateway"
 *         }
 *       ],
 *       VirtualEdgeNetworkGatewayArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway/vengw-1234567890abcdef1",
 *       VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef1"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVirtualEdgeNetworkGatewaysCommand extends command<DescribeVirtualEdgeNetworkGatewaysCommandInput, DescribeVirtualEdgeNetworkGatewaysCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVirtualEdgeNetworkGateways",
  DescribeVirtualEdgeNetworkGateways$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVirtualEdgeNetworkGatewaysRequest;
      output: DescribeVirtualEdgeNetworkGatewaysResult;
    };
    sdk: {
      input: DescribeVirtualEdgeNetworkGatewaysCommandInput;
      output: DescribeVirtualEdgeNetworkGatewaysCommandOutput;
    };
  };
}
