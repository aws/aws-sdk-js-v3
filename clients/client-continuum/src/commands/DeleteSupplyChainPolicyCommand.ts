// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteSupplyChainPolicyRequest } from "../models/models_0";
import { DeleteSupplyChainPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSupplyChainPolicyCommand}.
 */
export interface DeleteSupplyChainPolicyCommandInput extends DeleteSupplyChainPolicyRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSupplyChainPolicyCommand}.
 */
export interface DeleteSupplyChainPolicyCommandOutput extends __MetadataBearer {}

/**
 * <p>Deletes a policy and every policy exception that references it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, DeleteSupplyChainPolicyCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, DeleteSupplyChainPolicyCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // DeleteSupplyChainPolicyRequest
 *   id: "STRING_VALUE", // required
 * };
 * const command = new DeleteSupplyChainPolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteSupplyChainPolicyCommandInput - {@link DeleteSupplyChainPolicyCommandInput}
 * @returns {@link DeleteSupplyChainPolicyCommandOutput}
 * @see {@link DeleteSupplyChainPolicyCommandInput} for command's `input` shape.
 * @see {@link DeleteSupplyChainPolicyCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource. Check the state of the resource and try again.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An unexpected error occurred on the server. Try the request again.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request isn't valid. Check the request parameters and try again.</p>
 *
 * @throws {@link ContinuumServiceException}
 * <p>Base exception class for all service exceptions from Continuum service.</p>
 *
 *
 * @public
 */
export class DeleteSupplyChainPolicyCommand extends command<DeleteSupplyChainPolicyCommandInput, DeleteSupplyChainPolicyCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSupplyChainPolicy",
  DeleteSupplyChainPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSupplyChainPolicyRequest;
      output: {};
    };
    sdk: {
      input: DeleteSupplyChainPolicyCommandInput;
      output: DeleteSupplyChainPolicyCommandOutput;
    };
  };
}
