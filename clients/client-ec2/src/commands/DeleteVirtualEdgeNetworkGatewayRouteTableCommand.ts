// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteVirtualEdgeNetworkGatewayRouteTableRequest,
  DeleteVirtualEdgeNetworkGatewayRouteTableResult,
} from "../models/models_3";
import { DeleteVirtualEdgeNetworkGatewayRouteTable$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteVirtualEdgeNetworkGatewayRouteTableCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput extends DeleteVirtualEdgeNetworkGatewayRouteTableRequest {}
/**
 * @public
 *
 * The output of {@link DeleteVirtualEdgeNetworkGatewayRouteTableCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput extends DeleteVirtualEdgeNetworkGatewayRouteTableResult, __MetadataBearer {}

/**
 * <p>Deletes a virtual edge network gateway route table. A route table must not have any route table associations prior to deletion. You don't need to delete the routes in the route table first.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DeleteVirtualEdgeNetworkGatewayRouteTableCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DeleteVirtualEdgeNetworkGatewayRouteTableCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DeleteVirtualEdgeNetworkGatewayRouteTableRequest
 *   ClientToken: "STRING_VALUE",
 *   VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE", // required
 *   DryRun: true || false,
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayRouteTableCommand(input);
 * const response = await client.send(command);
 * // { // DeleteVirtualEdgeNetworkGatewayRouteTableResult
 * //   VirtualEdgeNetworkGatewayRouteTable: { // VirtualEdgeNetworkGatewayRouteTable
 * //     VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE",
 * //     VirtualEdgeNetworkGatewayRouteTableArn: "STRING_VALUE",
 * //     VirtualEdgeNetworkGatewayId: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     AddressType: "ipv4" || "ipv6",
 * //     AvailabilityZoneId: "STRING_VALUE",
 * //     AvailabilityZone: "STRING_VALUE",
 * //     State: "create-in-progress" || "create-complete" || "create-failed" || "update-in-progress" || "update-complete" || "update-failed" || "delete-in-progress" || "delete-complete" || "delete-failed",
 * //     StateReason: "STRING_VALUE",
 * //     Tags: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * //   ClientToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput - {@link DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput}
 * @returns {@link DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput}
 * @see {@link DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput} for command's `input` shape.
 * @see {@link DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To delete a virtual edge network gateway route table
 * ```javascript
 * // This example deletes a route table.
 * const input = {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayRouteTableCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   VirtualEdgeNetworkGatewayRouteTable: {
 *     AddressType: "ipv4",
 *     AvailabilityZone: "us-east-1a",
 *     AvailabilityZoneId: "use1-az1",
 *     OwnerId: "111122223333",
 *     State: "delete-in-progress",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "Prod Route Table"
 *       },
 *       {
 *         Key: "Environment",
 *         Value: "Production"
 *       }
 *     ],
 *     VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0",
 *     VirtualEdgeNetworkGatewayRouteTableArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway-route-table/vengw-rtb-1234567890abcdef0",
 *     VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteVirtualEdgeNetworkGatewayRouteTableCommand extends command<DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput, DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput>(
  _ep0,
  _mw0,
  "DeleteVirtualEdgeNetworkGatewayRouteTable",
  DeleteVirtualEdgeNetworkGatewayRouteTable$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteVirtualEdgeNetworkGatewayRouteTableRequest;
      output: DeleteVirtualEdgeNetworkGatewayRouteTableResult;
    };
    sdk: {
      input: DeleteVirtualEdgeNetworkGatewayRouteTableCommandInput;
      output: DeleteVirtualEdgeNetworkGatewayRouteTableCommandOutput;
    };
  };
}
