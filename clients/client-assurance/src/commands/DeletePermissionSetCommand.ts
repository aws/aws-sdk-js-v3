// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeletePermissionSetInput, DeletePermissionSetOutput } from "../models/models_0";
import { DeletePermissionSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeletePermissionSetCommand}.
 */
export interface DeletePermissionSetCommandInput extends DeletePermissionSetInput {}
/**
 * @public
 *
 * The output of {@link DeletePermissionSetCommand}.
 */
export interface DeletePermissionSetCommandOutput extends DeletePermissionSetOutput, __MetadataBearer {}

/**
 * Deletes a permission set.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, DeletePermissionSetCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, DeletePermissionSetCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // DeletePermissionSetInput
 *   environmentArn: "STRING_VALUE", // required
 *   permissionSetId: "STRING_VALUE", // required
 * };
 * const command = new DeletePermissionSetCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeletePermissionSetCommandInput - {@link DeletePermissionSetCommandInput}
 * @returns {@link DeletePermissionSetCommandOutput}
 * @see {@link DeletePermissionSetCommandInput} for command's `input` shape.
 * @see {@link DeletePermissionSetCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated
 * but lacks permission to invoke the operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * A conflict occurred (for example, resource already exists).
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal server error occurred.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request failed validation.
 *
 * @throws {@link AssuranceServiceException}
 *
 * Base exception class for all service exceptions from Assurance service.
 *
 * @example Delete a permission set
 * ```javascript
 * // Deletes the payments auditor permission set after the PCI-DSS assessment is complete.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   permissionSetId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888"
 * };
 * const command = new DeletePermissionSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeletePermissionSetCommand extends command<DeletePermissionSetCommandInput, DeletePermissionSetCommandOutput>(
  _ep0,
  _mw0,
  "DeletePermissionSet",
  DeletePermissionSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeletePermissionSetInput;
      output: {};
    };
    sdk: {
      input: DeletePermissionSetCommandInput;
      output: DeletePermissionSetCommandOutput;
    };
  };
}
