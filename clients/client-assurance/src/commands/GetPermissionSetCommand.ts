// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetPermissionSetInput, GetPermissionSetOutput } from "../models/models_0";
import { GetPermissionSet$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPermissionSetCommand}.
 */
export interface GetPermissionSetCommandInput extends GetPermissionSetInput {}
/**
 * @public
 *
 * The output of {@link GetPermissionSetCommand}.
 */
export interface GetPermissionSetCommandOutput extends GetPermissionSetOutput, __MetadataBearer {}

/**
 * <p>Retrieves a permission set by ID.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetPermissionSetCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetPermissionSetCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetPermissionSetInput
 *   environmentArn: "STRING_VALUE", // required
 *   permissionSetId: "STRING_VALUE", // required
 * };
 * const command = new GetPermissionSetCommand(input);
 * const response = await client.send(command);
 * // { // GetPermissionSetOutput
 * //   permissionSet: { // PermissionSetDetail
 * //     permissionSetId: "STRING_VALUE", // required
 * //     name: "STRING_VALUE", // required
 * //     description: "STRING_VALUE",
 * //     permissions: [ // PermissionsList // required
 * //       "STRING_VALUE",
 * //     ],
 * //     createdAt: new Date("TIMESTAMP"), // required
 * //     updatedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param GetPermissionSetCommandInput - {@link GetPermissionSetCommandInput}
 * @returns {@link GetPermissionSetCommandOutput}
 * @see {@link GetPermissionSetCommandInput} for command's `input` shape.
 * @see {@link GetPermissionSetCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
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
 * @example Get a permission set
 * ```javascript
 * // Retrieves the payments auditor permission set to confirm the permissions it grants before assigning it.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   permissionSetId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888"
 * };
 * const command = new GetPermissionSetCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   permissionSet: {
 *     createdAt: "2026-03-14T09:30:00Z",
 *     description: "Access for the payments compliance team to review the PCI-DSS assessment and manage its projects.",
 *     name: "Payments Auditor",
 *     permissionSetId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE88888",
 *     permissions: [
 *       "view_assessments",
 *       "manage_projects"
 *     ],
 *     updatedAt: "2026-03-14T10:15:00Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetPermissionSetCommand extends command<GetPermissionSetCommandInput, GetPermissionSetCommandOutput>(
  _ep0,
  _mw0,
  "GetPermissionSet",
  GetPermissionSet$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetPermissionSetInput;
      output: GetPermissionSetOutput;
    };
    sdk: {
      input: GetPermissionSetCommandInput;
      output: GetPermissionSetCommandOutput;
    };
  };
}
