// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest,
  DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult,
} from "../models/models_3";
import { DeleteVirtualEdgeNetworkGatewayRouteTableAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput extends DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest {}
/**
 * @public
 *
 * The output of {@link DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput extends DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult, __MetadataBearer {}

/**
 * <p>Deletes an association between a virtual edge network gateway route table and a secondary subnet.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest
 *   ClientToken: "STRING_VALUE",
 *   VirtualEdgeNetworkGatewayRouteTableAssociationId: "STRING_VALUE", // required
 *   DryRun: true || false,
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand(input);
 * const response = await client.send(command);
 * // { // DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult
 * //   VirtualEdgeNetworkGatewayRouteTableAssociation: { // VirtualEdgeNetworkGatewayRouteTableAssociation
 * //     VirtualEdgeNetworkGatewayRouteTableAssociationId: "STRING_VALUE",
 * //     VirtualEdgeNetworkGatewayRouteTableAssociationArn: "STRING_VALUE",
 * //     VirtualEdgeNetworkGatewayRouteTableId: "STRING_VALUE",
 * //     SecondarySubnetId: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     AvailabilityZoneId: "STRING_VALUE",
 * //     AvailabilityZone: "STRING_VALUE",
 * //     BgpOptions: { // VirtualEdgeNetworkGatewayRouteTableAssociationBgpOptions
 * //       RoutePropagationEnabled: true || false,
 * //       RouteFilter: { // VirtualEdgeNetworkGatewayRouteTableAssociationRouteFilter
 * //         MaxPrefixLength: Number("int"),
 * //       },
 * //     },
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
 * @param DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput - {@link DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput}
 * @returns {@link DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput}
 * @see {@link DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput} for command's `input` shape.
 * @see {@link DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To delete a route table association
 * ```javascript
 * // This example deletes a route table association.
 * const input = {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   VirtualEdgeNetworkGatewayRouteTableAssociationId: "vengw-rtb-assoc-1234567890abcdef0"
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   VirtualEdgeNetworkGatewayRouteTableAssociation: {
 *     AvailabilityZone: "us-east-1a",
 *     AvailabilityZoneId: "use1-az1",
 *     BgpOptions: {
 *       RouteFilter: {
 *         MaxPrefixLength: 28
 *       },
 *       RoutePropagationEnabled: true
 *     },
 *     OwnerId: "111122223333",
 *     SecondarySubnetId: "ss-1234567890abcdef0",
 *     State: "delete-in-progress",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "Prod Route Table Association"
 *       },
 *       {
 *         Key: "Environment",
 *         Value: "Production"
 *       }
 *     ],
 *     VirtualEdgeNetworkGatewayRouteTableAssociationArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway-route-table-association/vengw-rtb-assoc-1234567890abcdef0",
 *     VirtualEdgeNetworkGatewayRouteTableAssociationId: "vengw-rtb-assoc-1234567890abcdef0",
 *     VirtualEdgeNetworkGatewayRouteTableId: "vengw-rtb-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommand extends command<DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput, DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteVirtualEdgeNetworkGatewayRouteTableAssociation",
  DeleteVirtualEdgeNetworkGatewayRouteTableAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationRequest;
      output: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationResult;
    };
    sdk: {
      input: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandInput;
      output: DeleteVirtualEdgeNetworkGatewayRouteTableAssociationCommandOutput;
    };
  };
}
