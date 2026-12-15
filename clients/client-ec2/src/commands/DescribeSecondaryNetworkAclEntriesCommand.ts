// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeSecondaryNetworkAclEntriesRequest,
  DescribeSecondaryNetworkAclEntriesResult,
} from "../models/models_5";
import { DescribeSecondaryNetworkAclEntries$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeSecondaryNetworkAclEntriesCommand}.
 */
export interface DescribeSecondaryNetworkAclEntriesCommandInput extends DescribeSecondaryNetworkAclEntriesRequest {}
/**
 * @public
 *
 * The output of {@link DescribeSecondaryNetworkAclEntriesCommand}.
 */
export interface DescribeSecondaryNetworkAclEntriesCommandOutput extends DescribeSecondaryNetworkAclEntriesResult, __MetadataBearer {}

/**
 * <p>Describes the entries in your secondary network ACLs.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeSecondaryNetworkAclEntriesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeSecondaryNetworkAclEntriesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeSecondaryNetworkAclEntriesRequest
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
 * const command = new DescribeSecondaryNetworkAclEntriesCommand(input);
 * const response = await client.send(command);
 * // { // DescribeSecondaryNetworkAclEntriesResult
 * //   SecondaryNetworkAclEntries: [ // SecondaryNetworkAclEntryList
 * //     { // SecondaryNetworkAclEntry
 * //       SecondaryNetworkAclId: "STRING_VALUE",
 * //       RuleNumber: Number("int"),
 * //       Protocol: Number("int"),
 * //       PortRange: { // SecondaryNetworkAclEntryPortRange
 * //         From: Number("int"),
 * //         To: Number("int"),
 * //       },
 * //       IcmpTypeCode: { // SecondaryNetworkAclEntryIcmpTypeCode
 * //         Code: Number("int"),
 * //         Type: Number("int"),
 * //       },
 * //       Ipv4CidrBlock: "STRING_VALUE",
 * //       Ipv6CidrBlock: "STRING_VALUE",
 * //       Direction: "ingress" || "egress",
 * //       Action: "allow" || "deny",
 * //       OwnerId: "STRING_VALUE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeSecondaryNetworkAclEntriesCommandInput - {@link DescribeSecondaryNetworkAclEntriesCommandInput}
 * @returns {@link DescribeSecondaryNetworkAclEntriesCommandOutput}
 * @see {@link DescribeSecondaryNetworkAclEntriesCommandInput} for command's `input` shape.
 * @see {@link DescribeSecondaryNetworkAclEntriesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe the entries in a secondary network ACL
 * ```javascript
 * // This example describes the entries in the specified secondary network ACL.
 * const input = {
 *   Filters: [
 *     {
 *       Name: "secondary-network-acl-id",
 *       Values: [
 *         "snacl-1234567890abcdef0"
 *       ]
 *     }
 *   ]
 * };
 * const command = new DescribeSecondaryNetworkAclEntriesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SecondaryNetworkAclEntries: [
 *     {
 *       Action: "allow",
 *       Direction: "ingress",
 *       Ipv4CidrBlock: "0.0.0.0/0",
 *       OwnerId: "111122223333",
 *       PortRange: {
 *         From: 443,
 *         To: 443
 *       },
 *       Protocol: 6,
 *       RuleNumber: 100,
 *       SecondaryNetworkAclId: "snacl-1234567890abcdef0"
 *     },
 *     {
 *       Action: "allow",
 *       Direction: "ingress",
 *       Ipv4CidrBlock: "10.0.0.0/24",
 *       OwnerId: "111122223333",
 *       PortRange: {
 *         From: 179,
 *         To: 179
 *       },
 *       Protocol: 6,
 *       RuleNumber: 110,
 *       SecondaryNetworkAclId: "snacl-1234567890abcdef0"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeSecondaryNetworkAclEntriesCommand extends command<DescribeSecondaryNetworkAclEntriesCommandInput, DescribeSecondaryNetworkAclEntriesCommandOutput>(
  _ep0,
  _mw0,
  "DescribeSecondaryNetworkAclEntries",
  DescribeSecondaryNetworkAclEntries$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeSecondaryNetworkAclEntriesRequest;
      output: DescribeSecondaryNetworkAclEntriesResult;
    };
    sdk: {
      input: DescribeSecondaryNetworkAclEntriesCommandInput;
      output: DescribeSecondaryNetworkAclEntriesCommandOutput;
    };
  };
}
