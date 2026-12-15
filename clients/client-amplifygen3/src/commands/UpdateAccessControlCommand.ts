// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAccessControlRequest, UpdateAccessControlResponse } from "../models/models_0";
import { UpdateAccessControl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAccessControlCommand}.
 */
export interface UpdateAccessControlCommandInput extends UpdateAccessControlRequest {}
/**
 * @public
 *
 * The output of {@link UpdateAccessControlCommand}.
 */
export interface UpdateAccessControlCommandOutput extends UpdateAccessControlResponse, __MetadataBearer {}

/**
 * Updates the access control configuration for an environment of a Gen 3 app.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, UpdateAccessControlCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, UpdateAccessControlCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // UpdateAccessControlRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   Scope: "ALL_DEPLOYMENTS" || "NON_ACTIVE_DEPLOYMENTS",
 *   Rule: { // AccessControlRule Union: only one key present
 *     AnyAuthenticatedUser: {},
 *     UserClaims: [ // AccessRuleConditionList
 *       { // AccessRuleCondition
 *         Key: "STRING_VALUE", // required
 *         Operator: "EQUALS" || "CONTAINS" || "BEGINS_WITH" || "ENDS_WITH",
 *         Value: "STRING_VALUE", // required
 *       },
 *     ],
 *   },
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new UpdateAccessControlCommand(input);
 * const response = await client.send(command);
 * // { // UpdateAccessControlResponse
 * //   Status: "ENABLING" || "ENABLED" || "ENABLE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DISABLING" || "DISABLED" || "DISABLE_FAILED", // required
 * //   StatusReason: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param UpdateAccessControlCommandInput - {@link UpdateAccessControlCommandInput}
 * @returns {@link UpdateAccessControlCommandOutput}
 * @see {@link UpdateAccessControlCommandInput} for command's `input` shape.
 * @see {@link UpdateAccessControlCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred. Retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate exceeds the allowed limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains invalid parameters or is otherwise malformed.
 *
 * @throws {@link AmplifyGen3ServiceException}
 *
 * Base exception class for all service exceptions from AmplifyGen3 service.
 *
 * @public
 */
export class UpdateAccessControlCommand extends command<UpdateAccessControlCommandInput, UpdateAccessControlCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAccessControl",
  UpdateAccessControl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAccessControlRequest;
      output: UpdateAccessControlResponse;
    };
    sdk: {
      input: UpdateAccessControlCommandInput;
      output: UpdateAccessControlCommandOutput;
    };
  };
}
