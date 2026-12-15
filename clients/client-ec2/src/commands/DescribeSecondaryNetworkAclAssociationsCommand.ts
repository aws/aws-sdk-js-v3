// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeSecondaryNetworkAclAssociationsRequest,
  DescribeSecondaryNetworkAclAssociationsResult,
} from "../models/models_5";
import { DescribeSecondaryNetworkAclAssociations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeSecondaryNetworkAclAssociationsCommand}.
 */
export interface DescribeSecondaryNetworkAclAssociationsCommandInput extends DescribeSecondaryNetworkAclAssociationsRequest {}
/**
 * @public
 *
 * The output of {@link DescribeSecondaryNetworkAclAssociationsCommand}.
 */
export interface DescribeSecondaryNetworkAclAssociationsCommandOutput extends DescribeSecondaryNetworkAclAssociationsResult, __MetadataBearer {}

/**
 * <p>Describes one or more secondary network ACL associations.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeSecondaryNetworkAclAssociationsCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeSecondaryNetworkAclAssociationsCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeSecondaryNetworkAclAssociationsRequest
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
 *   SecondaryNetworkAclAssociationIds: [ // SecondaryNetworkAclAssociationIdList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DescribeSecondaryNetworkAclAssociationsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeSecondaryNetworkAclAssociationsResult
 * //   SecondaryNetworkAclAssociations: [ // SecondaryNetworkAclAssociationList
 * //     { // SecondaryNetworkAclAssociation
 * //       SecondaryNetworkAclAssociationId: "STRING_VALUE",
 * //       SecondaryNetworkAclAssociationArn: "STRING_VALUE",
 * //       SecondaryNetworkAclId: "STRING_VALUE",
 * //       SecondarySubnetId: "STRING_VALUE",
 * //       OwnerId: "STRING_VALUE",
 * //       AvailabilityZoneId: "STRING_VALUE",
 * //       AvailabilityZone: "STRING_VALUE",
 * //       State: "create-in-progress" || "create-complete" || "create-failed" || "update-in-progress" || "update-complete" || "update-failed" || "delete-in-progress" || "delete-complete" || "delete-failed",
 * //       StateReason: "STRING_VALUE",
 * //       Tags: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeSecondaryNetworkAclAssociationsCommandInput - {@link DescribeSecondaryNetworkAclAssociationsCommandInput}
 * @returns {@link DescribeSecondaryNetworkAclAssociationsCommandOutput}
 * @see {@link DescribeSecondaryNetworkAclAssociationsCommandInput} for command's `input` shape.
 * @see {@link DescribeSecondaryNetworkAclAssociationsCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe specified secondary network ACL associations
 * ```javascript
 * // This example describes the specified secondary network ACL associations.
 * const input = {
 *   SecondaryNetworkAclAssociationIds: [
 *     "snacl-assoc-1234567890abcdef0",
 *     "snacl-assoc-1234567890abcdef1"
 *   ]
 * };
 * const command = new DescribeSecondaryNetworkAclAssociationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SecondaryNetworkAclAssociations: [
 *     {
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       OwnerId: "111122223333",
 *       SecondaryNetworkAclAssociationArn: "arn:aws:ec2:us-east-1:111122223333:secondary-network-acl-association/snacl-assoc-1234567890abcdef0",
 *       SecondaryNetworkAclAssociationId: "snacl-assoc-1234567890abcdef0",
 *       SecondaryNetworkAclId: "snacl-1234567890abcdef0",
 *       SecondarySubnetId: "ss-1234567890abcdef0",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Network ACL Association"
 *         }
 *       ]
 *     },
 *     {
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       OwnerId: "111122223333",
 *       SecondaryNetworkAclAssociationArn: "arn:aws:ec2:us-east-1:111122223333:secondary-network-acl-association/snacl-assoc-1234567890abcdef1",
 *       SecondaryNetworkAclAssociationId: "snacl-assoc-1234567890abcdef1",
 *       SecondaryNetworkAclId: "snacl-1234567890abcdef0",
 *       SecondarySubnetId: "ss-1234567890abcdef1",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Dev Network ACL Association"
 *         }
 *       ]
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeSecondaryNetworkAclAssociationsCommand extends command<DescribeSecondaryNetworkAclAssociationsCommandInput, DescribeSecondaryNetworkAclAssociationsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeSecondaryNetworkAclAssociations",
  DescribeSecondaryNetworkAclAssociations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeSecondaryNetworkAclAssociationsRequest;
      output: DescribeSecondaryNetworkAclAssociationsResult;
    };
    sdk: {
      input: DescribeSecondaryNetworkAclAssociationsCommandInput;
      output: DescribeSecondaryNetworkAclAssociationsCommandOutput;
    };
  };
}
