// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutAccessGroupPolicyInput, PutAccessGroupPolicyOutput } from "../models/models_0";
import { PutAccessGroupPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutAccessGroupPolicyCommand}.
 */
export interface PutAccessGroupPolicyCommandInput extends PutAccessGroupPolicyInput {}
/**
 * @public
 *
 * The output of {@link PutAccessGroupPolicyCommand}.
 */
export interface PutAccessGroupPolicyCommandOutput extends PutAccessGroupPolicyOutput, __MetadataBearer {}

/**
 * <p>Sets the resource policy of the specified access group. The change can take a short time to apply to calls to the IssueGrantContext operation of IAM CODA Access.</p> <p>An empty policy document resets the access group to its default policy, which allows principals in the owning account to call that operation if their identity-based policies also allow it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CODAClient, PutAccessGroupPolicyCommand } from "@aws-sdk/client-coda"; // ES Modules import
 * // const { CODAClient, PutAccessGroupPolicyCommand } = require("@aws-sdk/client-coda"); // CommonJS import
 * // import type { CODAClientConfig } from "@aws-sdk/client-coda";
 * const config = {}; // type is CODAClientConfig
 * const client = new CODAClient(config);
 * const input = { // PutAccessGroupPolicyInput
 *   ClientToken: "STRING_VALUE",
 *   AccessGroupArn: "STRING_VALUE", // required
 *   PolicyDocument: "STRING_VALUE", // required
 * };
 * const command = new PutAccessGroupPolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutAccessGroupPolicyCommandInput - {@link PutAccessGroupPolicyCommandInput}
 * @returns {@link PutAccessGroupPolicyCommandOutput}
 * @see {@link PutAccessGroupPolicyCommandInput} for command's `input` shape.
 * @see {@link PutAccessGroupPolicyCommandOutput} for command's `response` shape.
 * @see {@link CODAClientResolvedConfig | config} for CODAClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request was rejected because it conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected server-side error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The request was rejected because it referenced a resource that does not exist.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was rejected because of throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request was rejected because the input is not valid.</p>
 *
 * @throws {@link CODAServiceException}
 * <p>Base exception class for all service exceptions from CODA service.</p>
 *
 *
 * @public
 */
export class PutAccessGroupPolicyCommand extends command<PutAccessGroupPolicyCommandInput, PutAccessGroupPolicyCommandOutput>(
  _ep0,
  _mw0,
  "PutAccessGroupPolicy",
  PutAccessGroupPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutAccessGroupPolicyInput;
      output: {};
    };
    sdk: {
      input: PutAccessGroupPolicyCommandInput;
      output: PutAccessGroupPolicyCommandOutput;
    };
  };
}
