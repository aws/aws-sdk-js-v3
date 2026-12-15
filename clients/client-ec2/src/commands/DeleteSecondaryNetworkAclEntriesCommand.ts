// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteSecondaryNetworkAclEntriesRequest,
  DeleteSecondaryNetworkAclEntriesResult,
} from "../models/models_3";
import { DeleteSecondaryNetworkAclEntries$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSecondaryNetworkAclEntriesCommand}.
 */
export interface DeleteSecondaryNetworkAclEntriesCommandInput extends DeleteSecondaryNetworkAclEntriesRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSecondaryNetworkAclEntriesCommand}.
 */
export interface DeleteSecondaryNetworkAclEntriesCommandOutput extends DeleteSecondaryNetworkAclEntriesResult, __MetadataBearer {}

/**
 * <p>Deletes one or more entries from a secondary network ACL.</p>
 *          <p>You identify each entry by its direction and rule number.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DeleteSecondaryNetworkAclEntriesCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DeleteSecondaryNetworkAclEntriesCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DeleteSecondaryNetworkAclEntriesRequest
 *   DryRun: true || false,
 *   Entries: [ // SecondaryNetworkAclEntryKeyRequestList
 *     { // SecondaryNetworkAclEntryKeyRequest
 *       Direction: "ingress" || "egress",
 *       RuleNumber: Number("int"),
 *     },
 *   ],
 *   SecondaryNetworkAclId: "STRING_VALUE", // required
 * };
 * const command = new DeleteSecondaryNetworkAclEntriesCommand(input);
 * const response = await client.send(command);
 * // { // DeleteSecondaryNetworkAclEntriesResult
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
 * @param DeleteSecondaryNetworkAclEntriesCommandInput - {@link DeleteSecondaryNetworkAclEntriesCommandInput}
 * @returns {@link DeleteSecondaryNetworkAclEntriesCommandOutput}
 * @see {@link DeleteSecondaryNetworkAclEntriesCommandInput} for command's `input` shape.
 * @see {@link DeleteSecondaryNetworkAclEntriesCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To delete an entry from a secondary network ACL
 * ```javascript
 * // This example deletes an inbound entry from a secondary network ACL.
 * const input = {
 *   Entries: [
 *     {
 *       Direction: "ingress",
 *       RuleNumber: 100
 *     }
 *   ],
 *   SecondaryNetworkAclId: "snacl-1234567890abcdef0"
 * };
 * const command = new DeleteSecondaryNetworkAclEntriesCommand(input);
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
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteSecondaryNetworkAclEntriesCommand extends command<DeleteSecondaryNetworkAclEntriesCommandInput, DeleteSecondaryNetworkAclEntriesCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSecondaryNetworkAclEntries",
  DeleteSecondaryNetworkAclEntries$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSecondaryNetworkAclEntriesRequest;
      output: DeleteSecondaryNetworkAclEntriesResult;
    };
    sdk: {
      input: DeleteSecondaryNetworkAclEntriesCommandInput;
      output: DeleteSecondaryNetworkAclEntriesCommandOutput;
    };
  };
}
