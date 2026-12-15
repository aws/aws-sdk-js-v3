// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreatePermissionSetInput, CreatePermissionSetOutput } from "../models/models_0";
import { CreatePermissionSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreatePermissionSetCommand}.
 */
export interface CreatePermissionSetCommandInput extends CreatePermissionSetInput {}
/**
 * @public
 *
 * The output of {@link CreatePermissionSetCommand}.
 */
export interface CreatePermissionSetCommandOutput extends CreatePermissionSetOutput, __MetadataBearer {}

/**
 * Creates a new permission set in the environment. Returns the identifier the service assigned to it; retrieve its attributes with
 * GetPermissionSet.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, CreatePermissionSetCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, CreatePermissionSetCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // CreatePermissionSetInput
 *   environmentArn: "STRING_VALUE", // required
 *   name: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   permissions: [ // PermissionsList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new CreatePermissionSetCommand(input);
 * const response = await client.send(command);
 * // { // CreatePermissionSetOutput
 * //   permissionSetId: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreatePermissionSetCommandInput - {@link CreatePermissionSetCommandInput}
 * @returns {@link CreatePermissionSetCommandOutput}
 * @see {@link CreatePermissionSetCommandInput} for command's `input` shape.
 * @see {@link CreatePermissionSetCommandOutput} for command's `response` shape.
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
 * @example Create a permission set
 * ```javascript
 * // Creates a permission set for the payments compliance team running a PCI-DSS assessment.
 * const input = {
 *   description: "Access for the payments compliance team to review the PCI-DSS assessment and manage its projects.",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   name: "Payments Auditor",
 *   permissions: [
 *     "view_assessments",
 *     "manage_projects"
 *   ]
 * };
 * const command = new CreatePermissionSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   permissionSetId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreatePermissionSetCommand extends command<CreatePermissionSetCommandInput, CreatePermissionSetCommandOutput>(
  _ep0,
  _mw0,
  "CreatePermissionSet",
  CreatePermissionSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreatePermissionSetInput;
      output: CreatePermissionSetOutput;
    };
    sdk: {
      input: CreatePermissionSetCommandInput;
      output: CreatePermissionSetCommandOutput;
    };
  };
}
