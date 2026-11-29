// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteSecondaryNetworkAclAssociationRequest,
  DeleteSecondaryNetworkAclAssociationResult,
} from "../models/models_3";
import { DeleteSecondaryNetworkAclAssociation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSecondaryNetworkAclAssociationCommand}.
 */
export interface DeleteSecondaryNetworkAclAssociationCommandInput extends DeleteSecondaryNetworkAclAssociationRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSecondaryNetworkAclAssociationCommand}.
 */
export interface DeleteSecondaryNetworkAclAssociationCommandOutput extends DeleteSecondaryNetworkAclAssociationResult, __MetadataBearer {}

/**
 * <p>Deletes an association between a secondary network ACL and a secondary subnet.</p>
 *          <p>A secondary subnet that isn't associated with a secondary network ACL denies all inbound and outbound traffic.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DeleteSecondaryNetworkAclAssociationCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DeleteSecondaryNetworkAclAssociationCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DeleteSecondaryNetworkAclAssociationRequest
 *   ClientToken: "STRING_VALUE",
 *   DryRun: true || false,
 *   SecondaryNetworkAclAssociationId: "STRING_VALUE", // required
 * };
 * const command = new DeleteSecondaryNetworkAclAssociationCommand(input);
 * const response = await client.send(command);
 * // { // DeleteSecondaryNetworkAclAssociationResult
 * //   SecondaryNetworkAclAssociation: { // SecondaryNetworkAclAssociation
 * //     SecondaryNetworkAclAssociationId: "STRING_VALUE",
 * //     SecondaryNetworkAclAssociationArn: "STRING_VALUE",
 * //     SecondaryNetworkAclId: "STRING_VALUE",
 * //     SecondarySubnetId: "STRING_VALUE",
 * //     OwnerId: "STRING_VALUE",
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
 * @param DeleteSecondaryNetworkAclAssociationCommandInput - {@link DeleteSecondaryNetworkAclAssociationCommandInput}
 * @returns {@link DeleteSecondaryNetworkAclAssociationCommandOutput}
 * @see {@link DeleteSecondaryNetworkAclAssociationCommandInput} for command's `input` shape.
 * @see {@link DeleteSecondaryNetworkAclAssociationCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To delete a secondary network ACL association
 * ```javascript
 * // This example deletes a secondary network ACL association.
 * const input = {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   SecondaryNetworkAclAssociationId: "snacl-assoc-1234567890abcdef0"
 * };
 * const command = new DeleteSecondaryNetworkAclAssociationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   ClientToken: "550e8400-e29b-41d4-a716-446655440000",
 *   SecondaryNetworkAclAssociation: {
 *     AvailabilityZone: "us-east-1a",
 *     AvailabilityZoneId: "use1-az1",
 *     OwnerId: "111122223333",
 *     SecondaryNetworkAclAssociationArn: "arn:aws:ec2:us-east-1:111122223333:secondary-network-acl-association/snacl-assoc-1234567890abcdef0",
 *     SecondaryNetworkAclAssociationId: "snacl-assoc-1234567890abcdef0",
 *     SecondaryNetworkAclId: "snacl-1234567890abcdef0",
 *     SecondarySubnetId: "ss-1234567890abcdef0",
 *     State: "delete-in-progress",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "Prod Network ACL Association"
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
export class DeleteSecondaryNetworkAclAssociationCommand extends command<DeleteSecondaryNetworkAclAssociationCommandInput, DeleteSecondaryNetworkAclAssociationCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSecondaryNetworkAclAssociation",
  DeleteSecondaryNetworkAclAssociation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSecondaryNetworkAclAssociationRequest;
      output: DeleteSecondaryNetworkAclAssociationResult;
    };
    sdk: {
      input: DeleteSecondaryNetworkAclAssociationCommandInput;
      output: DeleteSecondaryNetworkAclAssociationCommandOutput;
    };
  };
}
