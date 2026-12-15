// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeSecondaryNetworkAclsRequest, DescribeSecondaryNetworkAclsResult } from "../models/models_5";
import { DescribeSecondaryNetworkAcls$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeSecondaryNetworkAclsCommand}.
 */
export interface DescribeSecondaryNetworkAclsCommandInput extends DescribeSecondaryNetworkAclsRequest {}
/**
 * @public
 *
 * The output of {@link DescribeSecondaryNetworkAclsCommand}.
 */
export interface DescribeSecondaryNetworkAclsCommandOutput extends DescribeSecondaryNetworkAclsResult, __MetadataBearer {}

/**
 * <p>Describes one or more secondary network ACLs.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, DescribeSecondaryNetworkAclsCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, DescribeSecondaryNetworkAclsCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // DescribeSecondaryNetworkAclsRequest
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
 *   SecondaryNetworkAclIds: [ // SecondaryNetworkAclIdList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new DescribeSecondaryNetworkAclsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeSecondaryNetworkAclsResult
 * //   SecondaryNetworkAcls: [ // SecondaryNetworkAclList
 * //     { // SecondaryNetworkAcl
 * //       SecondaryNetworkAclId: "STRING_VALUE",
 * //       SecondaryNetworkAclArn: "STRING_VALUE",
 * //       SecondaryNetworkId: "STRING_VALUE",
 * //       OwnerId: "STRING_VALUE",
 * //       AvailabilityZoneId: "STRING_VALUE",
 * //       AvailabilityZone: "STRING_VALUE",
 * //       AddressType: "ipv4" || "ipv6",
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
 * @param DescribeSecondaryNetworkAclsCommandInput - {@link DescribeSecondaryNetworkAclsCommandInput}
 * @returns {@link DescribeSecondaryNetworkAclsCommandOutput}
 * @see {@link DescribeSecondaryNetworkAclsCommandInput} for command's `input` shape.
 * @see {@link DescribeSecondaryNetworkAclsCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 * <p>Base exception class for all service exceptions from EC2 service.</p>
 *
 *
 * @example To describe specified secondary network ACLs
 * ```javascript
 * // This example describes the specified secondary network ACLs.
 * const input = {
 *   SecondaryNetworkAclIds: [
 *     "snacl-1234567890abcdef0",
 *     "snacl-1234567890abcdef1"
 *   ]
 * };
 * const command = new DescribeSecondaryNetworkAclsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SecondaryNetworkAcls: [
 *     {
 *       AddressType: "ipv4",
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       OwnerId: "111122223333",
 *       SecondaryNetworkAclArn: "arn:aws:ec2:us-east-1:111122223333:secondary-network-acl/snacl-1234567890abcdef0",
 *       SecondaryNetworkAclId: "snacl-1234567890abcdef0",
 *       SecondaryNetworkId: "sn-1234567890abcdef0",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Prod Network ACL"
 *         }
 *       ]
 *     },
 *     {
 *       AddressType: "ipv4",
 *       AvailabilityZone: "us-east-1a",
 *       AvailabilityZoneId: "use1-az1",
 *       OwnerId: "111122223333",
 *       SecondaryNetworkAclArn: "arn:aws:ec2:us-east-1:111122223333:secondary-network-acl/snacl-1234567890abcdef1",
 *       SecondaryNetworkAclId: "snacl-1234567890abcdef1",
 *       SecondaryNetworkId: "sn-1234567890abcdef0",
 *       State: "create-complete",
 *       Tags: [
 *         {
 *           Key: "Name",
 *           Value: "Dev Network ACL"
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
export class DescribeSecondaryNetworkAclsCommand extends command<DescribeSecondaryNetworkAclsCommandInput, DescribeSecondaryNetworkAclsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeSecondaryNetworkAcls",
  DescribeSecondaryNetworkAcls$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeSecondaryNetworkAclsRequest;
      output: DescribeSecondaryNetworkAclsResult;
    };
    sdk: {
      input: DescribeSecondaryNetworkAclsCommandInput;
      output: DescribeSecondaryNetworkAclsCommandOutput;
    };
  };
}
