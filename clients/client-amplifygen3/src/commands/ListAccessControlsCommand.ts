// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAccessControlsRequest, ListAccessControlsResponse } from "../models/models_0";
import { ListAccessControls$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAccessControlsCommand}.
 */
export interface ListAccessControlsCommandInput extends ListAccessControlsRequest {}
/**
 * @public
 *
 * The output of {@link ListAccessControlsCommand}.
 */
export interface ListAccessControlsCommandOutput extends ListAccessControlsResponse, __MetadataBearer {}

/**
 * <p>Returns a list of the access control configurations for a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListAccessControlsCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListAccessControlsCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListAccessControlsRequest
 *   AppName: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListAccessControlsCommand(input);
 * const response = await client.send(command);
 * // { // ListAccessControlsResponse
 * //   AccessControls: [ // AccessControlSummaryList // required
 * //     { // AccessControlSummary
 * //       EnvironmentName: "STRING_VALUE", // required
 * //       ProviderType: "OIDC" || "IAM_IDENTITY_CENTER",
 * //       Scope: "ALL_DEPLOYMENTS" || "NON_ACTIVE_DEPLOYMENTS",
 * //       Rule: { // AccessControlRule Union: only one key present
 * //         AnyAuthenticatedUser: {},
 * //         UserClaims: [ // AccessRuleConditionList
 * //           { // AccessRuleCondition
 * //             Key: "STRING_VALUE", // required
 * //             Operator: "EQUALS" || "CONTAINS" || "BEGINS_WITH" || "ENDS_WITH",
 * //             Value: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //       },
 * //       Status: "ENABLING" || "ENABLED" || "ENABLE_FAILED" || "UPDATING" || "UPDATE_FAILED" || "DISABLING" || "DISABLED" || "DISABLE_FAILED", // required
 * //       EnabledAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAccessControlsCommandInput - {@link ListAccessControlsCommandInput}
 * @returns {@link ListAccessControlsCommandOutput}
 * @see {@link ListAccessControlsCommandInput} for command's `input` shape.
 * @see {@link ListAccessControlsCommandOutput} for command's `response` shape.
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
export class ListAccessControlsCommand extends command<ListAccessControlsCommandInput, ListAccessControlsCommandOutput>(
  _ep0,
  _mw0,
  "ListAccessControls",
  ListAccessControls$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAccessControlsRequest;
      output: ListAccessControlsResponse;
    };
    sdk: {
      input: ListAccessControlsCommandInput;
      output: ListAccessControlsCommandOutput;
    };
  };
}
