// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdatePermissionSetInput, UpdatePermissionSetOutput } from "../models/models_0";
import { UpdatePermissionSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdatePermissionSetCommand}.
 */
export interface UpdatePermissionSetCommandInput extends UpdatePermissionSetInput {}
/**
 * @public
 *
 * The output of {@link UpdatePermissionSetCommand}.
 */
export interface UpdatePermissionSetCommandOutput extends UpdatePermissionSetOutput, __MetadataBearer {}

/**
 * <p>Updates an existing permission set. Omitted fields are left unchanged. Returns no content; retrieve the updated attributes with GetPermissionSet.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, UpdatePermissionSetCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, UpdatePermissionSetCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // UpdatePermissionSetInput
 *   environmentArn: "STRING_VALUE", // required
 *   permissionSetId: "STRING_VALUE", // required
 *   name: "STRING_VALUE",
 *   description: "STRING_VALUE",
 *   permissions: [ // PermissionsList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new UpdatePermissionSetCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdatePermissionSetCommandInput - {@link UpdatePermissionSetCommandInput}
 * @returns {@link UpdatePermissionSetCommandOutput}
 * @see {@link UpdatePermissionSetCommandInput} for command's `input` shape.
 * @see {@link UpdatePermissionSetCommandOutput} for command's `response` shape.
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
 * @example Update a permission set
 * ```javascript
 * // Upgrades the payments auditor permission set from reviewing assessments to running them.
 * const input = {
 *   description: "Access for the payments compliance team to run the PCI-DSS assessment and manage its projects.",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   permissionSetId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888",
 *   permissions: [
 *     "run_assessments",
 *     "manage_projects"
 *   ]
 * };
 * const command = new UpdatePermissionSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdatePermissionSetCommand extends command<UpdatePermissionSetCommandInput, UpdatePermissionSetCommandOutput>(
  _ep0,
  _mw0,
  "UpdatePermissionSet",
  UpdatePermissionSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdatePermissionSetInput;
      output: {};
    };
    sdk: {
      input: UpdatePermissionSetCommandInput;
      output: UpdatePermissionSetCommandOutput;
    };
  };
}
