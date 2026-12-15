// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ProfileDetailResponse, ScalarProfileRequest } from "../models/models_0";
import { EnableProfile$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link EnableProfileCommand}.
 */
export interface EnableProfileCommandInput extends ScalarProfileRequest {}
/**
 * @public
 *
 * The output of {@link EnableProfileCommand}.
 */
export interface EnableProfileCommandOutput extends ProfileDetailResponse, __MetadataBearer {}

/**
 * Enables temporary credential requests for a profile.
 *
 * **Required permissions:** `rolesanywhere:EnableProfile`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RolesAnywhereClient, EnableProfileCommand } from "@aws-sdk/client-rolesanywhere"; // ES Modules import
 * // const { RolesAnywhereClient, EnableProfileCommand } = require("@aws-sdk/client-rolesanywhere"); // CommonJS import
 * // import type { RolesAnywhereClientConfig } from "@aws-sdk/client-rolesanywhere";
 * const config = {}; // type is RolesAnywhereClientConfig
 * const client = new RolesAnywhereClient(config);
 * const input = { // ScalarProfileRequest
 *   profileId: "STRING_VALUE", // required
 * };
 * const command = new EnableProfileCommand(input);
 * const response = await client.send(command);
 * // { // ProfileDetailResponse
 * //   profile: { // ProfileDetail
 * //     profileId: "STRING_VALUE",
 * //     profileArn: "STRING_VALUE",
 * //     name: "STRING_VALUE",
 * //     requireInstanceProperties: true || false,
 * //     enabled: true || false,
 * //     createdBy: "STRING_VALUE",
 * //     sessionPolicy: "STRING_VALUE",
 * //     roleArns: [ // RoleArnList
 * //       "STRING_VALUE",
 * //     ],
 * //     managedPolicyArns: [ // ManagedPolicyList
 * //       "STRING_VALUE",
 * //     ],
 * //     createdAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"),
 * //     durationSeconds: Number("int"),
 * //     acceptRoleSessionName: true || false,
 * //     attributeMappings: [ // AttributeMappings
 * //       { // AttributeMapping
 * //         certificateField: "STRING_VALUE",
 * //         mappingRules: [ // MappingRules
 * //           { // MappingRule
 * //             specifier: "STRING_VALUE", // required
 * //           },
 * //         ],
 * //       },
 * //     ],
 * //     aliasName: "STRING_VALUE",
 * //     aliasArn: "STRING_VALUE",
 * //     tipConfiguration: { // TipConfiguration
 * //       status: "STRING_VALUE", // required
 * //       subjectType: "STRING_VALUE",
 * //       subjectSource: "STRING_VALUE",
 * //     },
 * //     previousAliasName: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param EnableProfileCommandInput - {@link EnableProfileCommandInput}
 * @returns {@link EnableProfileCommandOutput}
 * @see {@link EnableProfileCommandInput} for command's `input` shape.
 * @see {@link EnableProfileCommandOutput} for command's `response` shape.
 * @see {@link RolesAnywhereClientResolvedConfig | config} for RolesAnywhereClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient access to perform this action.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The resource could not be found.
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *
 * The request has failed due to a temporary failure of the service.
 *
 * @throws {@link RolesAnywhereServiceException}
 *
 * Base exception class for all service exceptions from RolesAnywhere service.
 *
 * @public
 */
export class EnableProfileCommand extends command<EnableProfileCommandInput, EnableProfileCommandOutput>(
  _ep0,
  _mw0,
  "EnableProfile",
  EnableProfile$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ScalarProfileRequest;
      output: ProfileDetailResponse;
    };
    sdk: {
      input: EnableProfileCommandInput;
      output: EnableProfileCommandOutput;
    };
  };
}
