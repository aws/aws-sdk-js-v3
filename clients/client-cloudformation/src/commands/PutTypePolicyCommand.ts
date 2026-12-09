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
 * <p>Creates or replaces the type policy for a private resource type. The type must be in your
 *       current account and Region. A type policy shares the type with other accounts. Those accounts
 *       are in your organization in Organizations. Allowed accounts can use the type in their
 *       templates. They refer to it by its type name. They don't need to register or activate
 *       it.</p>
 *          <p>You must call this action as the organization's management account. That account must own
 *       the type. To register the type, use <a>RegisterType</a>. You can share only private
 *       resource types (<code>RESOURCE</code>). You can't share modules or Hooks. You can't share a
 *       type with accounts outside the organization. A type policy works only in the Region where you
 *       create it.</p>
 *          <p>Each type has no more than one type policy. If a policy already exists,
 *         <code>PutTypePolicy</code> replaces it.</p>
 *          <p>A type policy uses the IAM JSON policy format. It can have 1 to 25 statements. The
 *       document can be up to 8,192 characters. A type policy must meet the following requirements:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <code>Version</code> must be <code>2012-10-17</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>Effect</code> must be <code>Allow</code> or <code>Deny</code>. An explicit
 *             <code>Deny</code> beats any <code>Allow</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>Action</code> must be exactly <code>cloudformation:DescribeType</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>Resource</code> must be the unversioned ARN of the type. Use the ARN in the
 *           management account and current Region. For example:
 *             <code>arn:aws:cloudformation:us-east-1:123456789012:type/resource/MyOrg-Storage-Bucket</code>.
 *           Don't add a version ID. Don't add a trailing wildcard such as <code>/*</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>Principal</code> must be <code>"*"</code> or an <code>AWS</code> principal. An
 *             <code>AWS</code> principal lists 1 to 50 account IDs or account root ARNs. A
 *             <code>"*"</code> principal must also include a <code>Condition</code>. The condition must
 *           use <code>aws:PrincipalOrgID</code> or <code>aws:PrincipalOrgPaths</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>Condition</code> supports only a few operators and keys. Use
 *             <code>StringEquals</code> with <code>aws:PrincipalOrgID</code>. Or use
 *             <code>ForAnyValue:StringEquals</code> or <code>ForAnyValue:StringLike</code> with
 *             <code>aws:PrincipalOrgPaths</code>. Condition values must stay in your own organization.
 *             <code>ForAnyValue:StringEquals</code> matches an account's full path. To cover an
 *           organizational unit (OU), use <code>ForAnyValue:StringLike</code>. This also covers its
 *           child OUs. Use a path that ends in <code>/*</code>.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <code>NotAction</code>, <code>NotResource</code>, and <code>NotPrincipal</code> aren't
 *           supported. <code>Sid</code> values must be alphanumeric.</p>
 *             </li>
 *          </ul>
 *          <p>A shared type has these security notes:</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <b>Credentials in member accounts</b> – The type's
 *           execution role isn't shared. The management account set that role. It did so when it
 *           registered the type. In a member account, the type's handlers need Amazon Web Services credentials. They
 *           get them from the stack operation's <code>RoleARN</code> parameter. The caller sets this
 *           service role. Without a <code>RoleARN</code>, the handlers get no credentials. CloudFormation
 *           doesn't pass the caller's credentials to them. The shared type might call Amazon Web Services services.
 *           Then the member account must set a <code>RoleARN</code>. That role must grant the
 *           permissions the type needs.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Handler logs</b> – The management account can set a
 *           logging configuration (<code>LoggingConfig</code>). It sets this when it registers the
 *           type. If it does, CloudFormation sends handler logs to the management account's log group.
 *           These logs come from stack operations in member accounts. They can include resource
 *           property values. They can also include error messages.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Name precedence</b> – Templates refer to types by name. A
 *           member account might have its own private type with the same name. A public or Amazon Web Services type
 *           might also share the name. In either case, CloudFormation uses that type instead of the shared
 *           type. To prevent this, deny <code>cloudformation:RegisterType</code> for those accounts.
 *           Use IAM policies or service control policies (SCPs).</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Monitoring</b> – CloudFormation records
 *             <code>PutTypePolicy</code> and <code>DeleteTypePolicy</code> calls as events in CloudTrail. These events appear in the management account. Watch them. They track
 *           which accounts can use your types.</p>
 *             </li>
 *          </ul>
 *          <p>To view a type policy, use <a>GetTypePolicy</a>. To stop sharing a type, use
 *         <a>DeleteTypePolicy</a>.</p>
 *          <p>Type policies aren't supported in the Amazon Web Services GovCloud (US) Regions or the Amazon Web Services China Regions.</p>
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
 *  <p>An error occurred during a CloudFormation registry operation.</p>
 *
 * @throws {@link TypeNotFoundException} (client fault)
 *  <p>The specified extension doesn't exist in the CloudFormation registry.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request isn't valid. For example, the type policy document doesn't meet the
 *    requirements for <a>PutTypePolicy</a>.</p>
 *
 * @throws {@link CloudFormationServiceException}
 * <p>Base exception class for all service exceptions from CloudFormation service.</p>
 *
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
