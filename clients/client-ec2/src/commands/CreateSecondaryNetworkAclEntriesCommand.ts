// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  CreateSecondaryNetworkAclEntriesRequest,
  CreateSecondaryNetworkAclEntriesResult,
} from "../models/models_2";
import { CreateSecondaryNetworkAclEntries$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSecondaryNetworkAclEntriesCommand}.
 */
export interface CreateSecondaryNetworkAclEntriesCommandInput extends CreateSecondaryNetworkAclEntriesRequest {}
/**
 * @public
 *
 * The output of {@link CreateSecondaryNetworkAclEntriesCommand}.
 */
export interface CreateSecondaryNetworkAclEntriesCommandOutput extends CreateSecondaryNetworkAclEntriesResult, __MetadataBearer {}

/**
 * <p>Creates one or more entries in a secondary network ACL.</p>
 *          <p>Each secondary network ACL has a set of numbered ingress entries and a separate set of numbered egress entries. When determining whether a packet is allowed in or out of a secondary subnet that is associated with the secondary network ACL, we process the entries in ascending order by rule number. Each entry must have a unique combination of direction and rule number in the secondary network ACL.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, CreateSecondaryNetworkAclEntriesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, CreateSecondaryNetworkAclEntriesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // CreateSecondaryNetworkAclEntriesRequest
 *   DryRun: true || false,
 *   Entries: [ // SecondaryNetworkAclEntryRequestList // required
 *     { // SecondaryNetworkAclEntryRequest
 *       Action: "allow" || "deny",
 *       Direction: "ingress" || "egress",
 *       IcmpTypeCode: { // SecondaryNetworkAclEntryIcmpTypeCodeRequest
 *         Code: Number("int"),
 *         Type: Number("int"),
 *       },
 *       Ipv4CidrBlock: "STRING_VALUE",
 *       Ipv6CidrBlock: "STRING_VALUE",
 *       PortRange: { // SecondaryNetworkAclEntryPortRangeRequest
 *         From: Number("int"),
 *         To: Number("int"),
 *       },
 *       Protocol: Number("int"),
 *       RuleNumber: Number("int"),
 *     },
 *   ],
 *   SecondaryNetworkAclId: "STRING_VALUE", // required
 * };
 * const command = new CreateSecondaryNetworkAclEntriesCommand(input);
 * const response = await client.send(command);
 * // { // CreateSecondaryNetworkAclEntriesResult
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
 * // };
 *
 * ```
 *
 * @param CreateSecondaryNetworkAclEntriesCommandInput - {@link CreateSecondaryNetworkAclEntriesCommandInput}
 * @returns {@link CreateSecondaryNetworkAclEntriesCommandOutput}
 * @see {@link CreateSecondaryNetworkAclEntriesCommandInput} for command's `input` shape.
 * @see {@link CreateSecondaryNetworkAclEntriesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To create entries in a secondary network ACL
 * ```javascript
 * // This example creates two inbound entries: one that allows HTTPS from anywhere, and one that allows BGP (TCP port 179) from the secondary subnet.
 * const input = {
 *   Entries: [
 *     {
 *       Action: "allow",
 *       Direction: "ingress",
 *       Ipv4CidrBlock: "0.0.0.0/0",
 *       PortRange: {
 *         From: 443,
 *         To: 443
 *       },
 *       Protocol: 6,
 *       RuleNumber: 100
 *     },
 *     {
 *       Action: "allow",
 *       Direction: "ingress",
 *       Ipv4CidrBlock: "10.0.0.0/24",
 *       PortRange: {
 *         From: 179,
 *         To: 179
 *       },
 *       Protocol: 6,
 *       RuleNumber: 110
 *     }
 *   ],
 *   SecondaryNetworkAclId: "snacl-1234567890abcdef0"
 * };
 * const command = new CreateSecondaryNetworkAclEntriesCommand(input);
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
export class CreateSecondaryNetworkAclEntriesCommand extends command<CreateSecondaryNetworkAclEntriesCommandInput, CreateSecondaryNetworkAclEntriesCommandOutput>(
  _ep0,
  _mw0,
  "CreateSecondaryNetworkAclEntries",
  CreateSecondaryNetworkAclEntries$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSecondaryNetworkAclEntriesRequest;
      output: CreateSecondaryNetworkAclEntriesResult;
    };
    sdk: {
      input: CreateSecondaryNetworkAclEntriesCommandInput;
      output: CreateSecondaryNetworkAclEntriesCommandOutput;
    };
  };
}
