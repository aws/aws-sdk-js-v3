// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { EnableAccessControlRequest, EnableAccessControlResponse } from "../models/models_0";
import { EnableAccessControl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link EnableAccessControlCommand}.
 */
export interface EnableAccessControlCommandInput extends EnableAccessControlRequest {}
/**
 * @public
 *
 * The output of {@link EnableAccessControlCommand}.
 */
export interface EnableAccessControlCommandOutput extends EnableAccessControlResponse, __MetadataBearer {}

/**
 * Enables access control for an environment of a Gen 3 app so that only authorized users can access it.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, EnableAccessControlCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, EnableAccessControlCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // EnableAccessControlRequest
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
 * const command = new EnableAccessControlCommand(input);
 * const response = await client.send(command);
 * // { // EnableAccessControlResponse
 * //   Status: "ENABLING" || "ENABLED" || "ENABLE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DISABLING" || "DISABLED" || "DISABLE_FAILED", // required
 * //   StatusReason: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param EnableAccessControlCommandInput - {@link EnableAccessControlCommandInput}
 * @returns {@link EnableAccessControlCommandOutput}
 * @see {@link EnableAccessControlCommandInput} for command's `input` shape.
 * @see {@link EnableAccessControlCommandOutput} for command's `response` shape.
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
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota for your account.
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
export class EnableAccessControlCommand extends command<EnableAccessControlCommandInput, EnableAccessControlCommandOutput>(
  _ep0,
  _mw0,
  "EnableAccessControl",
  EnableAccessControl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: EnableAccessControlRequest;
      output: EnableAccessControlResponse;
    };
    sdk: {
      input: EnableAccessControlCommandInput;
      output: EnableAccessControlCommandOutput;
    };
  };
}
