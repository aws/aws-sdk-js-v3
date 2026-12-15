// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest,
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult,
} from "../models/models_5";
import { DescribeVirtualEdgeNetworkGatewayRouteTableAssociations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput extends DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput extends DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult, __MetadataBearer {}

/**
 * <p>Describes one or more virtual edge network gateway route table associations.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest
 *   VirtualEdgeNetworkGatewayRouteTableAssociationIds: [ // VirtualEdgeNetworkGatewayRouteTableAssociationIdList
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
 * const command = new DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult
 * //   VirtualEdgeNetworkGatewayRouteTableAssociations: [ // VirtualEdgeNetworkGatewayRouteTableAssociationList
 * //     { // VirtualEdgeNetworkGatewayRouteTableAssociation
 * //       VirtualEdgeNetworkGatewayRouteTableAssociationId: "STRING_VALUE",
 * //       VirtualEdgeNetworkGatewayRouteTableAssociationArn: "STRING_VALUE",
 * //       VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE",
 * //       SecondarySubnetId: "STRING_VALUE",
 * //       OwnerId: "STRING_VALUE",
 * //       AvailabilityZoneId: "STRING_VALUE",
 * //       AvailabilityZone: "STRING_VALUE",
 * //       BgpOptions: { // VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions
 * //         RoutePropagationEnabled: true || false,
 * //         RouteFilter: { // VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter
 * //           MaxPrefixLength: Number("int"),
 * //         },
 * //       },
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
 * @param DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput - {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput}
 * @returns {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput}
 * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput} for command's `input` shape.
 * @see {@link DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe specified route table associations
 * ```javascript
 * // This example describes the specified route table associations.
 * const input = {
 *   VirtualEdgeNetworkGatewayRouteTableAssociationIds: [
 *     "vengw-rtb-assoc-1234567890abcdef0",
 *     "vengw-rtb-assoc-1234567890abcdef1"
 *   ]
 * };
 * const command = new DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGatewayRouteTableAssociations: [
 *     {
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       BgpOptions: {
 *         RouteFilter: {
 *           MaxPrefixLength: 28
 *         },
 *         RoutePropagationEnabled: true
 *       },
 *       OwnerId: "111122223333",
 *       SecondarySubnetId: "ss-1234567890abcdef0",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Route Table Association"
 *         }
 *       ],
 *       VirtualEdgeNetworkGatewayRouteTableAssociationArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway-route-table-association/vengw-rtb-assoc-1234567890abcdef0",
 *       VirtualEdgeNetworkGatewayRouteTableAssociationId: "vengw-rtb-assoc-1234567890abcdef0",
 *       VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 *     },
 *     {
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       BgpOptions: {
 *         RouteFilter: {
 *           MaxPrefixLength: 28
 *         },
 *         RoutePropagationEnabled: true
 *       },
 *       OwnerId: "111122223333",
 *       SecondarySubnetId: "ss-1234567890abcdef1",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Dev Route Table Association"
 *         }
 *       ],
 *       VirtualEdgeNetworkGatewayRouteTableAssociationArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway-route-table-association/vengw-rtb-assoc-1234567890abcdef1",
 *       VirtualEdgeNetworkGatewayRouteTableAssociationId: "vengw-rtb-assoc-1234567890abcdef1",
 *       VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommand extends command<DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput, DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVirtualEdgeNetworkGatewayRouteTableAssociations",
  DescribeVirtualEdgeNetworkGatewayRouteTableAssociations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsRequest;
      output: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsResult;
    };
    sdk: {
      input: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandInput;
      output: DescribeVirtualEdgeNetworkGatewayRouteTableAssociationsCommandOutput;
    };
  };
}
