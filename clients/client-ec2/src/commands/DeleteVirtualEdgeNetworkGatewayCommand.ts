// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteVirtualEdgeNetworkGatewayRequest, DeleteVirtualEdgeNetworkGatewayResult } from "../models/models_3";
import { DeleteVirtualEdgeNetworkGateway$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteVirtualEdgeNetworkGatewayCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayCommandInput extends DeleteVirtualEdgeNetworkGatewayRequest {}
/**
 * @public
 *
 * The output of {@link DeleteVirtualEdgeNetworkGatewayCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayCommandOutput extends DeleteVirtualEdgeNetworkGatewayResult, __MetadataBearer {}

/**
 * <p>Deletes a virtual edge network gateway. A virtual edge network gateway must not have any route tables or allowed advertisements prior to deletion.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DeleteVirtualEdgeNetworkGatewayCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DeleteVirtualEdgeNetworkGatewayCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DeleteVirtualEdgeNetworkGatewayRequest
 *   ClientToken: "STRING_VALUE",
 *   VirtualEdgeNetworkGatewayId: "STRING_VALUE", // required
 *   DryRun: true || false,
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayCommand(input);
 * const response = await client.send(command);
 * // { // DeleteVirtualEdgeNetworkGatewayResult
 * //   VirtualEdgeNetworkGateway: { // VirtualEdgeNetworkGateway
 * //     VirtualEdgeNetworkGatewayId: "STRING_VALUE",
 * //     VirtualEdgeNetworkGatewayArn: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     SecondaryNetworkId: "STRING_VALUE",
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
 * @param DeleteVirtualEdgeNetworkGatewayCommandInput - {@link DeleteVirtualEdgeNetworkGatewayCommandInput}
 * @returns {@link DeleteVirtualEdgeNetworkGatewayCommandOutput}
 * @see {@link DeleteVirtualEdgeNetworkGatewayCommandInput} for command's `input` shape.
 * @see {@link DeleteVirtualEdgeNetworkGatewayCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To delete a virtual edge network gateway
 * ```javascript
 * // This example deletes a virtual edge network gateway.
 * const input = {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0"
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   VirtualEdgeNetworkGateway: {
 *     AvailabilityZone: "us-east-1a",
 *     AvailabilityZoneId: "use1-az1",
 *     OwnerId: "111122223333",
 *     SecondaryNetworkId: "sn-1234567890abcdef0",
 *     State: "delete-in-progress",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "Prod Virtual Edge Network Gateway"
 *       },
 *       {
 *         Key: "Environment",
 *         Value: "Production"
 *       }
 *     ],
 *     VirtualEdgeNetworkGatewayArn: "arn:aws:ec2:us-east-1:111122223333:virtual-edge-network-gateway/vengw-1234567890abcdef0",
 *     VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteVirtualEdgeNetworkGatewayCommand extends command<DeleteVirtualEdgeNetworkGatewayCommandInput, DeleteVirtualEdgeNetworkGatewayCommandOutput>(
  _ep0,
  _mw0,
  "DeleteVirtualEdgeNetworkGateway",
  DeleteVirtualEdgeNetworkGateway$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteVirtualEdgeNetworkGatewayRequest;
      output: DeleteVirtualEdgeNetworkGatewayResult;
    };
    sdk: {
      input: DeleteVirtualEdgeNetworkGatewayCommandInput;
      output: DeleteVirtualEdgeNetworkGatewayCommandOutput;
    };
  };
}
