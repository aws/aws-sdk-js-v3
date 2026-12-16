// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ResetSecurityGroupAttributeRequest, ResetSecurityGroupAttributeResult } from "../models/models_8";
import { ResetSecurityGroupAttribute$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ResetSecurityGroupAttributeCommand}.
 */
export interface ResetSecurityGroupAttributeCommandInput extends ResetSecurityGroupAttributeRequest {}
/**
 * @public
 *
 * The output of {@link ResetSecurityGroupAttributeCommand}.
 */
export interface ResetSecurityGroupAttributeCommandOutput extends ResetSecurityGroupAttributeResult, __MetadataBearer {}

/**
 * Resets an attribute of the specified security group to its default value. To reset `MaxRules` and use your account-level quota for
 * inbound or outbound rules per security group, specify `maxRules` for `Attribute`.
 *
 * The reset is asynchronous. To check the result, use DescribeSecurityGroups. The reset fails if the security group has more rules than
 * that quota, or if a network interface that uses the security group would exceed one of its security group quotas. If another update is
 * in progress, the request fails with an `IncorrectState` error.
 *
 * For more information about `MaxRules` and security group quotas, see [Amazon VPC
 * quotas](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-security-groups) in the *Amazon VPC User
 * Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, ResetSecurityGroupAttributeCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, ResetSecurityGroupAttributeCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // ResetSecurityGroupAttributeRequest
 *   GroupId: "STRING_VALUE", // required
 *   Attribute: "maxRules", // required
 *   DryRun: true || false,
 * };
 * const command = new ResetSecurityGroupAttributeCommand(input);
 * const response = await client.send(command);
 * // { // ResetSecurityGroupAttributeResult
 * //   GroupId: "STRING_VALUE",
 * //   MaxRulesUpdate: { // MaxRulesUpdate
 * //     Value: Number("int"),
 * //     Status: "modify-in-progress" || "modify-complete" || "modify-failed",
 * //     Message: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param ResetSecurityGroupAttributeCommandInput - {@link ResetSecurityGroupAttributeCommandInput}
 * @returns {@link ResetSecurityGroupAttributeCommandOutput}
 * @see {@link ResetSecurityGroupAttributeCommandInput} for command's `input` shape.
 * @see {@link ResetSecurityGroupAttributeCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 *
 * Base exception class for all service exceptions from EC2 service.
 *
 * @public
 */
export class ResetSecurityGroupAttributeCommand extends command<ResetSecurityGroupAttributeCommandInput, ResetSecurityGroupAttributeCommandOutput>(
  _ep0,
  _mw0,
  "ResetSecurityGroupAttribute",
  ResetSecurityGroupAttribute$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ResetSecurityGroupAttributeRequest;
      output: ResetSecurityGroupAttributeResult;
    };
    sdk: {
      input: ResetSecurityGroupAttributeCommandInput;
      output: ResetSecurityGroupAttributeCommandOutput;
    };
  };
}
