// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeVirtualEdgeNetworkGatewayRouteTablesRequest,
  DescribeVirtualEdgeNetworkGatewayRouteTablesResult,
} from "../models/models_5";
import { DescribeVirtualEdgeNetworkGatewayRouteTables$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput extends DescribeVirtualEdgeNetworkGatewayRouteTablesRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput extends DescribeVirtualEdgeNetworkGatewayRouteTablesResult, __MetadataBearer {}

/**
 * <p>Describes one or more virtual edge network gateway route tables.</p>
 *          <p>To view the routes in a route table, use <a>DescribeVirtualEdgeNetworkGatewayRoutes</a>, <a>DescribeVirtualEdgeNetworkGatewayRouteTableRib</a>, or <a>DescribeVirtualEdgeNetworkGatewayRouteTableFib</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTablesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTablesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVirtualEdgeNetworkGatewayRouteTablesRequest
 *   VirtualEdgeNetworkGatewayRouteTableIds: [ // VirtualEdgeNetworkGatewayRouteTableIdList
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
 * const command = new DescribeVirtualEdgeNetworkGatewayRouteTablesCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVirtualEdgeNetworkGatewayRouteTablesResult
 * //   VirtualEdgeNetworkGatewayRouteTables: [ // VirtualEdgeNetworkGatewayRouteTableList
 * //     { // VirtualEdgeNetworkGatewayRouteTable
 * //       VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE",
 * //       VirtualEdgeNetworkGatewayRouteTableArn: "STRING_VALUE",
 * //       VirtualEdgeNetworkGatewayId: "STRING_VALUE",
 * //       OwnerId: "STRING_VALUE",
 * //       AddressType: "ipv4" || "ipv6",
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
 * @param DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput - {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput}
 * @returns {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput}
 * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput} for command's `input` shape.
 * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe specified virtual edge network gateway route tables
 * ```javascript
 * // This example describes the specified route tables.
 * const input = {
 *   VirtualEdgeNetworkGatewayRouteTableIds: [
 *     "vengw-rtb-1234567890abcdef0",
 *     "vengw-rtb-1234567890abcdef1"
 *   ]
 * };
 * const command = new DescribeVirtualEdgeNetworkGatewayRouteTablesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGatewayRouteTables: [
 *     {
 *       AddressType: "ipv4",
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       OwnerId: "111122223333",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Route Table"
 *         }
 *       ],
 *       VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0",
 *       VirtualEdgeNetworkGatewayRouteTableArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway-route-table/vengw-rtb-1234567890abcdef0",
 *       VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 *     },
 *     {
 *       AddressType: "ipv4",
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       OwnerId: "111122223333",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Dev Route Table"
 *         }
 *       ],
 *       VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0",
 *       VirtualEdgeNetworkGatewayRouteTableArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway-route-table/vengw-rtb-1234567890abcdef1",
 *       VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef1"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVirtualEdgeNetworkGatewayRouteTablesCommand extends command<DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput, DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVirtualEdgeNetworkGatewayRouteTables",
  DescribeVirtualEdgeNetworkGatewayRouteTables$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVirtualEdgeNetworkGatewayRouteTablesRequest;
      output: DescribeVirtualEdgeNetworkGatewayRouteTablesResult;
    };
    sdk: {
      input: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandInput;
      output: DescribeVirtualEdgeNetworkGatewayRouteTablesCommandOutput;
    };
  };
}
