// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest,
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult,
} from "../models/models_5";
import { DescribeVirtualEdgeNetworkGatewayAllowedAdvertisements$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput extends DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest {}
/**
 * @public
 *
 * The output of {@link DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand}.
 */
export interface DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput extends DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult, __MetadataBearer {}

/**
 * <p>Describes the allowed advertisements for your virtual edge network gateways.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest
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
 * const command = new DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult
 * //   VirtualEdgeNetworkGatewayAllowedAdvertisements: [ // VirtualEdgeNetworkGatewayAllowedAdvertisementList
 * //     { // VirtualEdgeNetworkGatewayAllowedAdvertisement
 * //       VirtualEdgeNetworkGatewayId: "STRING_VALUE",
 * //       IpamPoolId: "STRING_VALUE",
 * //       Ipv4CidrBlock: "STRING_VALUE",
 * //       Ipv6CidrBlock: "STRING_VALUE",
 * //       OwnerId: "STRING_VALUE",
 * //       State: "create-in-progress" || "create-complete" || "create-failed" || "delete-in-progress" || "delete-complete" || "delete-failed",
 * //       StateReason: "STRING_VALUE",
 * //       Types: [ // VirtualEdgeNetworkGatewayAllowedAdvertisementTypeList
 * //         "internet" || "aws-global-network",
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput - {@link DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput}
 * @returns {@link DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput}
 * @see {@link DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput} for command's `input` shape.
 * @see {@link DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe the allowed advertisements for a virtual edge network gateway
 * ```javascript
 * // This example describes the allowed advertisements for the specified virtual edge network gateway.
 * const input = {
 *   Filters: [
 *     {
 *       Name: "virtual-edge-network-gateway-id",
 *       Values: [
 *         "vengw-1234567890abcdef0"
 *       ]
 *     }
 *   ]
 * };
 * const command = new DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   VirtualEdgeNetworkGatewayAllowedAdvertisements: [
 *     {
 *       IpamPoolId: "ipam-pool-1234567890abcdef0",
 *       Ipv4CidrBlock: "203.0.113.0/24",
 *       OwnerId: "111122223333",
 *       State: "create-complete",
 *       Types: [
 *         "internet"
 *       ],
 *       VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0"
 *     },
 *     {
 *       Ipv4CidrBlock: "198.51.100.16/28",
 *       OwnerId: "111122223333",
 *       State: "create-complete",
 *       Types: [
 *         "internet"
 *       ],
 *       VirtualEdgeNetworkGatewayId: "vengw-1234567890abcdef0"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommand extends command<DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput, DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeVirtualEdgeNetworkGatewayAllowedAdvertisements",
  DescribeVirtualEdgeNetworkGatewayAllowedAdvertisements$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsRequest;
      output: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsResult;
    };
    sdk: {
      input: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandInput;
      output: DescribeVirtualEdgeNetworkGatewayAllowedAdvertisementsCommandOutput;
    };
  };
}
