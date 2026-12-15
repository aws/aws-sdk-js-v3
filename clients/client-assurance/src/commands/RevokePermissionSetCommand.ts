// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RevokePermissionSetInput, RevokePermissionSetOutput } from "../models/models_0";
import { RevokePermissionSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RevokePermissionSetCommand}.
 */
export interface RevokePermissionSetCommandInput extends RevokePermissionSetInput {}
/**
 * @public
 *
 * The output of {@link RevokePermissionSetCommand}.
 */
export interface RevokePermissionSetCommandOutput extends RevokePermissionSetOutput, __MetadataBearer {}

/**
 * <p>Revokes a permission set assignment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, RevokePermissionSetCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, RevokePermissionSetCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // RevokePermissionSetInput
 *   environmentArn: "STRING_VALUE", // required
 *   assignmentId: "STRING_VALUE", // required
 * };
 * const command = new RevokePermissionSetCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param RevokePermissionSetCommandInput - {@link RevokePermissionSetCommandInput}
 * @returns {@link RevokePermissionSetCommandOutput}
 * @see {@link RevokePermissionSetCommandInput} for command's `input` shape.
 * @see {@link RevokePermissionSetCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>A conflict occurred (for example, resource already exists).</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Revoke a permission set assignment
 * ```javascript
 * // Revokes the auditor's permission set assignment on the payments-prod project once the PCI-DSS assessment work is done.
 * const input = {
 *   assignmentId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE99999",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 * };
 * const command = new RevokePermissionSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RevokePermissionSetCommand extends command<RevokePermissionSetCommandInput, RevokePermissionSetCommandOutput>(
  _ep0,
  _mw0,
  "RevokePermissionSet",
  RevokePermissionSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RevokePermissionSetInput;
      output: {};
    };
    sdk: {
      input: RevokePermissionSetCommandInput;
      output: RevokePermissionSetCommandOutput;
    };
  };
}
