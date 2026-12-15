// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutTypePolicyInput, PutTypePolicyOutput } from "../models/models_0";
import { PutTypePolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutTypePolicyCommand}.
 */
export interface PutTypePolicyCommandInput extends PutTypePolicyInput {}
/**
 * @public
 *
 * The output of {@link PutTypePolicyCommand}.
 */
export interface PutTypePolicyCommandOutput extends PutTypePolicyOutput, __MetadataBearer {}

/**
 * Creates or replaces the type policy for a private resource type. The type must be in your current account and Region. A type policy
 * shares the type with other accounts. Those accounts are in your organization in Organizations. Allowed accounts can use the type in
 * their templates. They refer to it by its type name. They don't need to register or activate it.
 *
 * You must call this action as the organization's management account. That account must own the type. To register the type, use
 * RegisterType. You can share only private resource types (`RESOURCE`). You can't share modules or Hooks. You can't share a type with
 * accounts outside the organization. A type policy works only in the Region where you create it.
 *
 * Each type has no more than one type policy. If a policy already exists, `PutTypePolicy` replaces it.
 *
 * A type policy uses the IAM JSON policy format. It can have 1 to 25 statements. The document can be up to 8,192 characters. A type
 * policy must meet the following requirements:
 *
 * - `Version` must be `2012-10-17`.
 * - `Effect` must be `Allow` or `Deny`. An explicit `Deny` beats any `Allow`.
 * - `Action` must be exactly `cloudformation:DescribeType`.
 * - `Resource` must be the unversioned ARN of the type. Use the ARN in the management account and current Region. For example:
 *   `arn:aws:cloudformation:us-east-1:123456789012:type/resource/MyOrg-Storage-Bucket`. Don't add a version ID. Don't add a trailing
 *   wildcard such as `/*`.
 * - `Principal` must be `"*"` or an `AWS` principal. An `AWS` principal lists 1 to 50 account IDs or account root ARNs. A `"*"` principal
 *   must also include a `Condition`. The condition must use `aws:PrincipalOrgID` or `aws:PrincipalOrgPaths`.
 * - `Condition` supports only a few operators and keys. Use `StringEquals` with `aws:PrincipalOrgID`. Or use `ForAnyValue:StringEquals`
 *   or `ForAnyValue:StringLike` with `aws:PrincipalOrgPaths`. Condition values must stay in your own organization.
 *   `ForAnyValue:StringEquals` matches an account's full path. To cover an organizational unit (OU), use `ForAnyValue:StringLike`. This
 *   also covers its child OUs. Use a path that ends in `/*`.
 * - `NotAction`, `NotResource`, and `NotPrincipal` aren't supported. `Sid` values must be alphanumeric.
 *
 * A shared type has these security notes:
 *
 * - **Credentials in member accounts** – The type's execution role isn't shared. The management account set that role. It did so when it
 *   registered the type. In a member account, the type's handlers need Amazon Web Services credentials. They get them from the stack
 *   operation's `RoleARN` parameter. The caller sets this service role. Without a `RoleARN`, the handlers get no credentials.
 *   CloudFormation doesn't pass the caller's credentials to them. The shared type might call Amazon Web Services services. Then the
 *   member account must set a `RoleARN`. That role must grant the permissions the type needs.
 * - **Handler logs** – The management account can set a logging configuration (`LoggingConfig`). It sets this when it registers the type.
 *   If it does, CloudFormation sends handler logs to the management account's log group. These logs come from stack operations in member
 *   accounts. They can include resource property values. They can also include error messages.
 * - **Name precedence** – Templates refer to types by name. A member account might have its own private type with the same name. A public
 *   or Amazon Web Services type might also share the name. In either case, CloudFormation uses that type instead of the shared type. To
 *   prevent this, deny `cloudformation:RegisterType` for those accounts. Use IAM policies or service control policies (SCPs).
 * - **Monitoring** – CloudFormation records `PutTypePolicy` and `DeleteTypePolicy` calls as events in CloudTrail. These events appear in
 *   the management account. Watch them. They track which accounts can use your types.
 *
 * To view a type policy, use GetTypePolicy. To stop sharing a type, use DeleteTypePolicy.
 *
 * Type policies aren't supported in the Amazon Web Services GovCloud (US) Regions or the Amazon Web Services China Regions.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudFormationClient, PutTypePolicyCommand } from "@aws-sdk/client-cloudformation"; // ES Modules import
 * // const { CloudFormationClient, PutTypePolicyCommand } = require("@aws-sdk/client-cloudformation"); // CommonJS import
 * // import type { CloudFormationClientConfig } from "@aws-sdk/client-cloudformation";
 * const config = {}; // type is CloudFormationClientConfig
 * const client = new CloudFormationClient(config);
 * const input = { // PutTypePolicyInput
 *   Type: "RESOURCE" || "MODULE" || "HOOK", // required
 *   TypeName: "STRING_VALUE", // required
 *   PolicyDocument: "STRING_VALUE", // required
 * };
 * const command = new PutTypePolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutTypePolicyCommandInput - {@link PutTypePolicyCommandInput}
 * @returns {@link PutTypePolicyCommandOutput}
 * @see {@link PutTypePolicyCommandInput} for command's `input` shape.
 * @see {@link PutTypePolicyCommandOutput} for command's `response` shape.
 * @see {@link CloudFormationClientResolvedConfig | config} for CloudFormationClient's `config` shape.
 *
 * @throws {@link CFNRegistryException} (client fault)
 *
 * An error occurred during a CloudFormation registry operation.
 *
 * @throws {@link TypeNotFoundException} (client fault)
 *
 * The specified extension doesn't exist in the CloudFormation registry.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request isn't valid. For example, the type policy document doesn't meet the requirements for PutTypePolicy.
 *
 * @throws {@link CloudFormationServiceException}
 *
 * Base exception class for all service exceptions from CloudFormation service.
 *
 * @public
 */
export class PutTypePolicyCommand extends command<PutTypePolicyCommandInput, PutTypePolicyCommandOutput>(
  _ep0,
  _mw0,
  "PutTypePolicy",
  PutTypePolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutTypePolicyInput;
      output: {};
    };
    sdk: {
      input: PutTypePolicyCommandInput;
      output: PutTypePolicyCommandOutput;
    };
  };
}
