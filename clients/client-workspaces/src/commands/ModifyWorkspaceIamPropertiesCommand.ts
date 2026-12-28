// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ModifyWorkspaceIamPropertiesRequest, ModifyWorkspaceIamPropertiesResult } from "../models/models_1";
import { ModifyWorkspaceIamProperties$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ModifyWorkspaceIamPropertiesCommand}.
 */
export interface ModifyWorkspaceIamPropertiesCommandInput extends ModifyWorkspaceIamPropertiesRequest {}
/**
 * @public
 *
 * The output of {@link ModifyWorkspaceIamPropertiesCommand}.
 */
export interface ModifyWorkspaceIamPropertiesCommandOutput extends ModifyWorkspaceIamPropertiesResult, __MetadataBearer {}

/**
 * Modifies the IAM role associated with a WorkSpace or with a WorkSpace directory.
 *
 * Specify the identifier of a WorkSpace to set the role for that WorkSpace, or the identifier of a directory to set the default role for
 * the WorkSpaces in that directory. WorkSpaces that have a role of their own keep it; a WorkSpace that has no role of its own uses the
 * default role of its directory.
 *
 * To remove a role instead of replacing it, specify `WORKSPACE_IAM_ROLE_ARN` in `PropertiesToDelete`.
 *
 * > **Note:**
 * >
 * > Removing or replacing a role does not revoke credentials that a WorkSpace already obtained for it. Those credentials remain valid
 * > until they expire. To end them sooner, revoke the active sessions for the role in IAM.
 * >
 * > Revoking sessions affects every use of the role, not only the WorkSpaces that you changed. A WorkSpace that still uses the role
 * > obtains new credentials the next time it requests them.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { WorkSpacesClient, ModifyWorkspaceIamPropertiesCommand } from "@aws-sdk/client-workspaces"; // ES Modules import
 * // const { WorkSpacesClient, ModifyWorkspaceIamPropertiesCommand } = require("@aws-sdk/client-workspaces"); // CommonJS import
 * // import type { WorkSpacesClientConfig } from "@aws-sdk/client-workspaces";
 * const config = {}; // type is WorkSpacesClientConfig
 * const client = new WorkSpacesClient(config);
 * const input = { // ModifyWorkspaceIamPropertiesRequest
 *   ResourceId: "STRING_VALUE", // required
 *   WorkspaceIamRoleArn: "STRING_VALUE",
 *   PropertiesToDelete: [ // DeletableIamPropertiesList
 *     "WORKSPACE_IAM_ROLE_ARN",
 *   ],
 * };
 * const command = new ModifyWorkspaceIamPropertiesCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param ModifyWorkspaceIamPropertiesCommandInput - {@link ModifyWorkspaceIamPropertiesCommandInput}
 * @returns {@link ModifyWorkspaceIamPropertiesCommandOutput}
 * @see {@link ModifyWorkspaceIamPropertiesCommandInput} for command's `input` shape.
 * @see {@link ModifyWorkspaceIamPropertiesCommandOutput} for command's `response` shape.
 * @see {@link WorkSpacesClientResolvedConfig | config} for WorkSpacesClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * The user is not authorized to access a resource.
 *
 * @throws {@link InvalidParameterValuesException} (client fault)
 *
 * One or more parameter values are not valid.
 *
 * @throws {@link OperationNotSupportedException} (client fault)
 *
 * This operation is not supported.
 *
 * @throws {@link ResourceLimitExceededException} (client fault)
 *
 * Your resource limits have been exceeded.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource could not be found.
 *
 * @throws {@link WorkSpacesServiceException}
 *
 * Base exception class for all service exceptions from WorkSpaces service.
 *
 * @public
 */
export class ModifyWorkspaceIamPropertiesCommand extends command<ModifyWorkspaceIamPropertiesCommandInput, ModifyWorkspaceIamPropertiesCommandOutput>(
  _ep0,
  _mw0,
  "ModifyWorkspaceIamProperties",
  ModifyWorkspaceIamProperties$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ModifyWorkspaceIamPropertiesRequest;
      output: {};
    };
    sdk: {
      input: ModifyWorkspaceIamPropertiesCommandInput;
      output: ModifyWorkspaceIamPropertiesCommandOutput;
    };
  };
}
