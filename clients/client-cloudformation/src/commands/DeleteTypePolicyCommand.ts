// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteTypePolicyInput, DeleteTypePolicyOutput } from "../models/models_0";
import { DeleteTypePolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteTypePolicyCommand}.
 */
export interface DeleteTypePolicyCommandInput extends DeleteTypePolicyInput {}
/**
 * @public
 *
 * The output of {@link DeleteTypePolicyCommand}.
 */
export interface DeleteTypePolicyCommandOutput extends DeleteTypePolicyOutput, __MetadataBearer {}

/**
 * <p>Deletes the type policy for a private resource type. The type must be in your current
 *       account and Region. After you delete the policy, other accounts can't use the type. Only the
 *       management account can call this action. The account must belong to an organization in Organizations.</p>
 *          <p>Deleting a type policy doesn't deregister or change the type. The type stays registered in
 *       your account. The type might have no type policy. In that case, the call still succeeds and
 *       changes nothing.</p>
 *          <p>Before you delete a type policy, check your member accounts. They might have stacks that
 *       use this type. After you delete the policy, those accounts can't use the type. Stack
 *       operations that rely on it might fail.</p>
 *          <p>CloudFormation records <code>DeleteTypePolicy</code> calls as events in CloudTrail.
 *       These events appear in the management account. We recommend that you watch them.</p>
 *          <p>For more about sharing resource types, see <a>PutTypePolicy</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudFormationClient, DeleteTypePolicyCommand } from "@aws-sdk/client-cloudformation"; // ES Modules import
 * // const { CloudFormationClient, DeleteTypePolicyCommand } = require("@aws-sdk/client-cloudformation"); // CommonJS import
 * // import type { CloudFormationClientConfig } from "@aws-sdk/client-cloudformation";
 * const config = {}; // type is CloudFormationClientConfig
 * const client = new CloudFormationClient(config);
 * const input = { // DeleteTypePolicyInput
 *   Type: "RESOURCE" || "MODULE" || "HOOK", // required
 *   TypeName: "STRING_VALUE", // required
 * };
 * const command = new DeleteTypePolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteTypePolicyCommandInput - {@link DeleteTypePolicyCommandInput}
 * @returns {@link DeleteTypePolicyCommandOutput}
 * @see {@link DeleteTypePolicyCommandInput} for command's `input` shape.
 * @see {@link DeleteTypePolicyCommandOutput} for command's `response` shape.
 * @see {@link CloudFormationClientResolvedConfig | config} for CloudFormationClient's `config` shape.
 *
 * @throws {@link CFNRegistryException} (client fault)
 *  <p>An error occurred during a CloudFormation registry operation.</p>
 *
 * @throws {@link TypeNotFoundException} (client fault)
 *  <p>The specified extension doesn't exist in the CloudFormation registry.</p>
 *
 * @throws {@link CloudFormationServiceException}
 * <p>Base exception class for all service exceptions from CloudFormation service.</p>
 *
 *
 * @public
 */
export class DeleteTypePolicyCommand extends command<DeleteTypePolicyCommandInput, DeleteTypePolicyCommandOutput>(
  _ep0,
  _mw0,
  "DeleteTypePolicy",
  DeleteTypePolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteTypePolicyInput;
      output: {};
    };
    sdk: {
      input: DeleteTypePolicyCommandInput;
      output: DeleteTypePolicyCommandOutput;
    };
  };
}
