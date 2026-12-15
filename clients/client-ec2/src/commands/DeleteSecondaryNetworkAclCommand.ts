// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteSecondaryNetworkAclRequest, DeleteSecondaryNetworkAclResult } from "../models/models_3";
import { DeleteSecondaryNetworkAcl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSecondaryNetworkAclCommand}.
 */
export interface DeleteSecondaryNetworkAclCommandInput extends DeleteSecondaryNetworkAclRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSecondaryNetworkAclCommand}.
 */
export interface DeleteSecondaryNetworkAclCommandOutput extends DeleteSecondaryNetworkAclResult, __MetadataBearer {}

/**
 * <p>Deletes a secondary network ACL. You must delete all associations for the secondary network ACL before you can delete it. You don't need to delete its entries first.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DeleteSecondaryNetworkAclCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DeleteSecondaryNetworkAclCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DeleteSecondaryNetworkAclRequest
 *   ClientToken: "STRING_VALUE",
 *   DryRun: true || false,
 *   SecondaryNetworkAclId: "STRING_VALUE", // required
 * };
 * const command = new DeleteSecondaryNetworkAclCommand(input);
 * const response = await client.send(command);
 * // { // DeleteSecondaryNetworkAclResult
 * //   SecondaryNetworkAcl: { // SecondaryNetworkAcl
 * //     SecondaryNetworkAclId: "STRING_VALUE",
 * //     SecondaryNetworkAclArn: "STRING_VALUE",
 * //     SecondaryNetworkId: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
 * //     AvailabilityZoneId: "STRING_VALUE",
 * //     AvailabilityZone: "STRING_VALUE",
 * //     AddressType: "ipv4" || "ipv6",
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
 * @param DeleteSecondaryNetworkAclCommandInput - {@link DeleteSecondaryNetworkAclCommandInput}
 * @returns {@link DeleteSecondaryNetworkAclCommandOutput}
 * @see {@link DeleteSecondaryNetworkAclCommandInput} for command's `input` shape.
 * @see {@link DeleteSecondaryNetworkAclCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To delete a secondary network ACL
 * ```javascript
 * // This example deletes a secondary network ACL.
 * const input = {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   SecondaryNetworkAclId: "snacl-1234567890abcdef0"
 * };
 * const command = new DeleteSecondaryNetworkAclCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   SecondaryNetworkAcl: {
 *     AddressType: "ipv4",
 *     AvailabilityZone: "us-east-1a",
 *     AvailabilityZoneId: "use1-az1",
 *     OwnerId: "111122223333",
 *     SecondaryNetworkAclArn: "arn:aws:ec2:us-east-1:111122223333:secondary-network-acl/snacl-1234567890abcdef0",
 *     SecondaryNetworkAclId: "snacl-1234567890abcdef0",
 *     SecondaryNetworkId: "sn-1234567890abcdef0",
 *     State: "delete-in-progress",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "Prod Network ACL"
 *       },
 *       {
 *         Key: "Environment",
 *         Value: "Production"
 *       }
 *     ]
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteSecondaryNetworkAclCommand extends command<DeleteSecondaryNetworkAclCommandInput, DeleteSecondaryNetworkAclCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSecondaryNetworkAcl",
  DeleteSecondaryNetworkAcl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSecondaryNetworkAclRequest;
      output: DeleteSecondaryNetworkAclResult;
    };
    sdk: {
      input: DeleteSecondaryNetworkAclCommandInput;
      output: DeleteSecondaryNetworkAclCommandOutput;
    };
  };
}
