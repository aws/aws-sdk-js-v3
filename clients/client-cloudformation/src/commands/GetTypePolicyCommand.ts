// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetTypePolicyInput, GetTypePolicyOutput } from "../models/models_0";
import { GetTypePolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetTypePolicyCommand}.
 */
export interface GetTypePolicyCommandInput extends GetTypePolicyInput {}
/**
 * @public
 *
 * The output of {@link GetTypePolicyCommand}.
 */
export interface GetTypePolicyCommandOutput extends GetTypePolicyOutput, __MetadataBearer {}

/**
 * <p>Returns the type policy for a private resource type. The type must be in your current
 *       account and Region. A type policy says which accounts can use the type. Those accounts are in
 *       your organization. Only the management account can call this action. The account must belong
 *       to an organization in Organizations.</p>
 *          <p>The type might have no type policy yet. In that case, this action returns a
 *         <code>TypePolicyNotFoundException</code> error.</p>
 *          <p>For more about sharing resource types, see <a>PutTypePolicy</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudFormationClient, GetTypePolicyCommand } from "@aws-sdk/client-cloudformation"; // ES Modules import
 * // const { CloudFormationClient, GetTypePolicyCommand } = require("@aws-sdk/client-cloudformation"); // CommonJS import
 * // import type { CloudFormationClientConfig } from "@aws-sdk/client-cloudformation";
 * const config = {}; // type is CloudFormationClientConfig
 * const client = new CloudFormationClient(config);
 * const input = { // GetTypePolicyInput
 *   Type: "RESOURCE" || "MODULE" || "HOOK", // required
 *   TypeName: "STRING_VALUE", // required
 * };
 * const command = new GetTypePolicyCommand(input);
 * const response = await client.send(command);
 * // { // GetTypePolicyOutput
 * //   PolicyDocument: "STRING_VALUE",
 * //   OrganizationId: "STRING_VALUE",
 * //   OwnerAccountId: "STRING_VALUE",
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetTypePolicyCommandInput - {@link GetTypePolicyCommandInput}
 * @returns {@link GetTypePolicyCommandOutput}
 * @see {@link GetTypePolicyCommandInput} for command's `input` shape.
 * @see {@link GetTypePolicyCommandOutput} for command's `response` shape.
 * @see {@link CloudFormationClientResolvedConfig | config} for CloudFormationClient's `config` shape.
 *
 * @throws {@link CFNRegistryException} (client fault)
 *  <p>An error occurred during a CloudFormation registry operation.</p>
 *
 * @throws {@link TypeNotFoundException} (client fault)
 *  <p>The specified extension doesn't exist in the CloudFormation registry.</p>
 *
 * @throws {@link TypePolicyNotFoundException} (client fault)
 *  <p>The specified resource type doesn't have a type policy. To create one, use <a>PutTypePolicy</a>.</p>
 *
 * @throws {@link CloudFormationServiceException}
 * <p>Base exception class for all service exceptions from CloudFormation service.</p>
 *
 *
 * @public
 */
export class GetTypePolicyCommand extends command<GetTypePolicyCommandInput, GetTypePolicyCommandOutput>(
  _ep0,
  _mw0,
  "GetTypePolicy",
  GetTypePolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetTypePolicyInput;
      output: GetTypePolicyOutput;
    };
    sdk: {
      input: GetTypePolicyCommandInput;
      output: GetTypePolicyCommandOutput;
    };
  };
}
