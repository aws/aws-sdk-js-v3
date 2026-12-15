// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest,
  DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult,
} from "../models/models_3";
import { DeleteVirtualEdgeNetworkGatewayAllowedAdvertisement$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput extends DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest {}
/**
 * @public
 *
 * The output of {@link DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand}.
 */
export interface DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput extends DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult, __MetadataBearer {}

/**
 * <p>Deletes an allowed advertisement from a virtual edge network gateway.</p>
 *          <p>An allowed advertisement is identified by the ID of the virtual edge network gateway and its CIDR block.</p>
 *          <p>An allowed advertisement must not be used by a secondary subnet, and must not cover an advertised route, prior to deletion.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest
 *   VirtualEdgeNetworkGatewayId: "STRING_VALUE", // required
 *   DryRun: true || false,
 *   Ipv4CidrBlock: "STRING_VALUE",
 *   Ipv6CidrBlock: "STRING_VALUE",
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand(input);
 * const response = await client.send(command);
 * // { // DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult
 * //   VirtualEdgeNetworkGatewayAllowedAdvertisement: { // VirtualEdgeNetworkGatewayAllowedAdvertisement
 * //     VirtualEdgeNetworkGatewayId: "STRING_VALUE",
 * //     IpamPoolId: "STRING_VALUE",
 * //     Ipv4CidrBlock: "STRING_VALUE",
 * //     Ipv6CidrBlock: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     State: "create-in-progress" || "create-complete" || "create-failed" || "delete-in-progress" || "delete-complete" || "delete-failed",
 * //     StateReason: "STRING_VALUE",
 * //     Types: [ // VirtualEdgeNetworkGatewayAllowedAdvertisementTypeList
 * //       "internet" || "aws-global-network",
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput - {@link DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput}
 * @returns {@link DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput}
 * @see {@link DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput} for command's `input` shape.
 * @see {@link DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To delete an allowed advertisement
 * ```javascript
 * // This example deletes the allowed advertisement for a CIDR block from a virtual edge network gateway.
 * const input = {
 *   Ipv4CidrBlock: "203.0.113.0/24",
 *   VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0"
 * };
 * const command = new DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGatewayAllowedAdvertisement: {
 *     IpamPoolId: "ipam-pool-1234567890abcdef0",
 *     Ipv4CidrBlock: "203.0.113.0/24",
 *     OwnerId: "111122223333",
 *     State: "delete-in-progress",
 *     Types: [
 *       "internet"
 *     ],
 *     VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommand extends command<DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput, DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput>(
  _ep0,
  _mw0,
  "DeleteVirtualEdgeNetworkGatewayAllowedAdvertisement",
  DeleteVirtualEdgeNetworkGatewayAllowedAdvertisement$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementRequest;
      output: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementResult;
    };
    sdk: {
      input: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandInput;
      output: DeleteVirtualEdgeNetworkGatewayAllowedAdvertisementCommandOutput;
    };
  };
}
