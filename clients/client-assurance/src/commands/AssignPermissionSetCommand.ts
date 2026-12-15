// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssignPermissionSetInput, AssignPermissionSetOutput } from "../models/models_0";
import { AssignPermissionSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssignPermissionSetCommand}.
 */
export interface AssignPermissionSetCommandInput extends AssignPermissionSetInput {}
/**
 * @public
 *
 * The output of {@link AssignPermissionSetCommand}.
 */
export interface AssignPermissionSetCommandOutput extends AssignPermissionSetOutput, __MetadataBearer {}

/**
 * <p>Assigns a permission set to a principal with optional scopes.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, AssignPermissionSetCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, AssignPermissionSetCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // AssignPermissionSetInput
 *   environmentArn: "STRING_VALUE", // required
 *   principalType: "USER" || "GROUP", // required
 *   principalId: "STRING_VALUE", // required
 *   permissionSetId: "STRING_VALUE", // required
 *   scopes: [ // AssignmentScopeList
 *     { // AssignmentScope
 *       type: "ENVIRONMENT" || "PROJECT", // required
 *       id: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new AssignPermissionSetCommand(input);
 * const response = await client.send(command);
 * // { // AssignPermissionSetOutput
 * //   assignmentIds: [ // AssignmentIdList // required
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param AssignPermissionSetCommandInput - {@link AssignPermissionSetCommandInput}
 * @returns {@link AssignPermissionSetCommandOutput}
 * @see {@link AssignPermissionSetCommandInput} for command's `input` shape.
 * @see {@link AssignPermissionSetCommandOutput} for command's `response` shape.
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
 * @example Assign a permission set
 * ```javascript
 * // Assigns the payments auditor permission set to an auditor's IAM Identity Center user, scoped to the payments-prod project.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   permissionSetId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888",
 *   principalId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE12345",
 *   principalType: "USER",
 *   scopes: [
 *     {
 *       id: "payments-prod",
 *       type: "PROJECT"
 *     }
 *   ]
 * };
 * const command = new AssignPermissionSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   assignmentIds: [
 *     "a1b2c3d4-5678-90ab-cdef-EXAMPLE99999"
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class AssignPermissionSetCommand extends command<AssignPermissionSetCommandInput, AssignPermissionSetCommandOutput>(
  _ep0,
  _mw0,
  "AssignPermissionSet",
  AssignPermissionSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssignPermissionSetInput;
      output: AssignPermissionSetOutput;
    };
    sdk: {
      input: AssignPermissionSetCommandInput;
      output: AssignPermissionSetCommandOutput;
    };
  };
}
