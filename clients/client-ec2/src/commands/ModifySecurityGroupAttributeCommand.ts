// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ModifySecurityGroupAttributeRequest, ModifySecurityGroupAttributeResult } from "../models/models_8";
import { ModifySecurityGroupAttribute$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ModifySecurityGroupAttributeCommand}.
 */
export interface ModifySecurityGroupAttributeCommandInput extends ModifySecurityGroupAttributeRequest {}
/**
 * @public
 *
 * The output of {@link ModifySecurityGroupAttributeCommand}.
 */
export interface ModifySecurityGroupAttributeCommandOutput extends ModifySecurityGroupAttributeResult, __MetadataBearer {}

/**
 * Modifies an attribute of the specified security group. To modify the maximum number of inbound or outbound rules, specify `MaxRules`.
 * If you don't specify an attribute, the request fails. Use `MaxRules` to set a limit for one security group that differs from your quota
 * for inbound or outbound rules per security group. The value applies separately to IPv4 inbound, IPv4 outbound, IPv6 inbound, and IPv6
 * outbound rules.
 *
 * The update is asynchronous. The operation returns `maxRulesUpdate` with a status of `modify-in-progress`. To check the result, use
 * DescribeSecurityGroups. The update fails if the security group has more rules than the new value, or if a network interface that uses
 * the security group would exceed its quota for security group rules per network interface. If another update is in progress, the request
 * fails with an `IncorrectState` error. To remove `MaxRules`, use ResetSecurityGroupAttribute.
 *
 * For more information about `MaxRules` and security group quotas, see [Amazon VPC
 * quotas](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-security-groups) in the *Amazon VPC User
 * Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { EC2Client, ModifySecurityGroupAttributeCommand } from "@aws-sdk/client-ec2"; // ES Modules import
 * // const { EC2Client, ModifySecurityGroupAttributeCommand } = require("@aws-sdk/client-ec2"); // CommonJS import
 * // import type { EC2ClientConfig } from "@aws-sdk/client-ec2";
 * const config = {}; // type is EC2ClientConfig
 * const client = new EC2Client(config);
 * const input = { // ModifySecurityGroupAttributeRequest
 *   GroupId: "STRING_VALUE", // required
 *   MaxRules: Number("int"),
 *   DryRun: true || false,
 * };
 * const command = new ModifySecurityGroupAttributeCommand(input);
 * const response = await client.send(command);
 * // { // ModifySecurityGroupAttributeResult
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
 * @param ModifySecurityGroupAttributeCommandInput - {@link ModifySecurityGroupAttributeCommandInput}
 * @returns {@link ModifySecurityGroupAttributeCommandOutput}
 * @see {@link ModifySecurityGroupAttributeCommandInput} for command's `input` shape.
 * @see {@link ModifySecurityGroupAttributeCommandOutput} for command's `response` shape.
 * @see {@link EC2ClientResolvedConfig | config} for EC2Client's `config` shape.
 *
 * @throws {@link EC2ServiceException}
 *
 * Base exception class for all service exceptions from EC2 service.
 *
 * @public
 */
export class ModifySecurityGroupAttributeCommand extends command<ModifySecurityGroupAttributeCommandInput, ModifySecurityGroupAttributeCommandOutput>(
  _ep0,
  _mw0,
  "ModifySecurityGroupAttribute",
  ModifySecurityGroupAttribute$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ModifySecurityGroupAttributeRequest;
      output: ModifySecurityGroupAttributeResult;
    };
    sdk: {
      input: ModifySecurityGroupAttributeCommandInput;
      output: ModifySecurityGroupAttributeCommandOutput;
    };
  };
}
