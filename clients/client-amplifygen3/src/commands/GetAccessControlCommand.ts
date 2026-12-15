// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAccessControlRequest, GetAccessControlResponse } from "../models/models_0";
import { GetAccessControl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAccessControlCommand}.
 */
export interface GetAccessControlCommandInput extends GetAccessControlRequest {}
/**
 * @public
 *
 * The output of {@link GetAccessControlCommand}.
 */
export interface GetAccessControlCommandOutput extends GetAccessControlResponse, __MetadataBearer {}

/**
 * <p>Retrieves the access control configuration for an environment of a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetAccessControlCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetAccessControlCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetAccessControlRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 * };
 * const command = new GetAccessControlCommand(input);
 * const response = await client.send(command);
 * // { // GetAccessControlResponse
 * //   AppName: "STRING_VALUE", // required
 * //   EnvironmentName: "STRING_VALUE", // required
 * //   ProviderType: "OIDC" || "IAM_IDENTITY_CENTER",
 * //   Scope: "ALL_DEPLOYMENTS" || "NON_ACTIVE_DEPLOYMENTS",
 * //   Rule: { // AccessControlRule Union: only one key present
 * //     AnyAuthenticatedUser: {},
 * //     UserClaims: [ // AccessRuleConditionList
 * //       { // AccessRuleCondition
 * //         Key: "STRING_VALUE", // required
 * //         Operator: "EQUALS" || "CONTAINS" || "BEGINS_WITH" || "ENDS_WITH",
 * //         Value: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //   },
 * //   Status: "ENABLING" || "ENABLED" || "ENABLE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DISABLING" || "DISABLED" || "DISABLE_FAILED", // required
 * //   StatusReason: "STRING_VALUE",
 * //   EnabledAt: new Date("TIMESTAMP"),
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetAccessControlCommandInput - {@link GetAccessControlCommandInput}
 * @returns {@link GetAccessControlCommandOutput}
 * @see {@link GetAccessControlCommandInput} for command's `input` shape.
 * @see {@link GetAccessControlCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class GetAccessControlCommand extends command<GetAccessControlCommandInput, GetAccessControlCommandOutput>(
  _ep0,
  _mw0,
  "GetAccessControl",
  GetAccessControl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAccessControlRequest;
      output: GetAccessControlResponse;
    };
    sdk: {
      input: GetAccessControlCommandInput;
      output: GetAccessControlCommandOutput;
    };
  };
}
