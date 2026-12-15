// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteSupplyChainPolicyExceptionRequest } from "../models/models_0";
import { DeleteSupplyChainPolicyException$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSupplyChainPolicyExceptionCommand}.
 */
export interface DeleteSupplyChainPolicyExceptionCommandInput extends DeleteSupplyChainPolicyExceptionRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSupplyChainPolicyExceptionCommand}.
 */
export interface DeleteSupplyChainPolicyExceptionCommandOutput extends __MetadataBearer {}

/**
 * Deletes a policy exception. Subsequent decisions no longer consider this exception.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ContinuumClient, DeleteSupplyChainPolicyExceptionCommand } from "@aws-sdk/client-continuum"; // ES Modules import
 * // const { ContinuumClient, DeleteSupplyChainPolicyExceptionCommand } = require("@aws-sdk/client-continuum"); // CommonJS import
 * // import type { ContinuumClientConfig } from "@aws-sdk/client-continuum";
 * const config = {}; // type is ContinuumClientConfig
 * const client = new ContinuumClient(config);
 * const input = { // DeleteSupplyChainPolicyExceptionRequest
 *   id: "STRING_VALUE", // required
 * };
 * const command = new DeleteSupplyChainPolicyExceptionCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteSupplyChainPolicyExceptionCommandInput - {@link DeleteSupplyChainPolicyExceptionCommandInput}
 * @returns {@link DeleteSupplyChainPolicyExceptionCommandOutput}
 * @see {@link DeleteSupplyChainPolicyExceptionCommandInput} for command's `input` shape.
 * @see {@link DeleteSupplyChainPolicyExceptionCommandOutput} for command's `response` shape.
 * @see {@link ContinuumClientResolvedConfig | config} for ContinuumClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have permission to perform this action. Verify that your IAM policy includes the required permissions.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource. Check the state of the resource and try again.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An unexpected error occurred on the server. Try the request again.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request isn't valid. Check the request parameters and try again.
 *
 * @throws {@link ContinuumServiceException}
 *
 * Base exception class for all service exceptions from Continuum service.
 *
 * @public
 */
export class DeleteSupplyChainPolicyExceptionCommand extends command<DeleteSupplyChainPolicyExceptionCommandInput, DeleteSupplyChainPolicyExceptionCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSupplyChainPolicyException",
  DeleteSupplyChainPolicyException$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSupplyChainPolicyExceptionRequest;
      output: {};
    };
    sdk: {
      input: DeleteSupplyChainPolicyExceptionCommandInput;
      output: DeleteSupplyChainPolicyExceptionCommandOutput;
    };
  };
}
