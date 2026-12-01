// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateEnvironmentInput, UpdateEnvironmentOutput } from "../models/models_0";
import { UpdateEnvironment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateEnvironmentCommand}.
 */
export interface UpdateEnvironmentCommandInput extends UpdateEnvironmentInput {}
/**
 * @public
 *
 * The output of {@link UpdateEnvironmentCommand}.
 */
export interface UpdateEnvironmentCommandOutput extends UpdateEnvironmentOutput, __MetadataBearer {}

/**
 * <p>Updates a governance environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, UpdateEnvironmentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, UpdateEnvironmentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // UpdateEnvironmentInput
 *   environmentArn: "STRING_VALUE", // required
 *   description: "STRING_VALUE",
 *   identityStore: { // IdentityStoreUpdate Union: only one key present
 *     config: { // IdentityStoreConfig
 *       instanceArn: "STRING_VALUE", // required
 *       identityCenterRole: "STRING_VALUE", // required
 *     },
 *     disabled: true || false,
 *   },
 *   operatorRole: "STRING_VALUE",
 *   kmsKeyArn: "STRING_VALUE",
 *   regions: [ // RegionList
 *     "STRING_VALUE",
 *   ],
 *   environmentScope: "ORGANIZATION" || "SINGLE_ACCOUNT",
 *   organizationalUnitIds: { // OrganizationalUnitIdsUpdate Union: only one key present
 *     organizationalUnitIds: [ // OrganizationalUnitIdList
 *       "STRING_VALUE",
 *     ],
 *     cleared: true || false,
 *   },
 * };
 * const command = new UpdateEnvironmentCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateEnvironmentCommandInput - {@link UpdateEnvironmentCommandInput}
 * @returns {@link UpdateEnvironmentCommandOutput}
 * @see {@link UpdateEnvironmentCommandInput} for command's `input` shape.
 * @see {@link UpdateEnvironmentCommandOutput} for command's `response` shape.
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
 * @example Update a governance environment
 * ```javascript
 * // Updates the description of the payments team's governance environment.
 * const input = {
 *   description: "Governance environment for the payments team's PCI-DSS assessment (Q1 scope).",
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 * };
 * const command = new UpdateEnvironmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class UpdateEnvironmentCommand extends command<UpdateEnvironmentCommandInput, UpdateEnvironmentCommandOutput>(
  _ep0,
  _mw0,
  "UpdateEnvironment",
  UpdateEnvironment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateEnvironmentInput;
      output: {};
    };
    sdk: {
      input: UpdateEnvironmentCommandInput;
      output: UpdateEnvironmentCommandOutput;
    };
  };
}
