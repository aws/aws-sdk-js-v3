// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutIdentityProviderConfigRequest, PutIdentityProviderConfigResponse } from "../models/models_0";
import { PutIdentityProviderConfig$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutIdentityProviderConfigCommand}.
 */
export interface PutIdentityProviderConfigCommandInput extends PutIdentityProviderConfigRequest {}
/**
 * @public
 *
 * The output of {@link PutIdentityProviderConfigCommand}.
 */
export interface PutIdentityProviderConfigCommandOutput extends PutIdentityProviderConfigResponse, __MetadataBearer {}

/**
 * <p>Updates the identity provider configuration for a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, PutIdentityProviderConfigCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, PutIdentityProviderConfigCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // PutIdentityProviderConfigRequest
 *   AppName: "STRING_VALUE", // required
 *   IdentityProviderName: "STRING_VALUE", // required
 *   IdentityProviderConfig: { // IdentityProviderConfigRequest Union: only one key present
 *     Oidc: { // OidcConfig
 *       IssuerUrl: "STRING_VALUE", // required
 *       ClientId: "STRING_VALUE", // required
 *       ClientSecret: "STRING_VALUE", // required
 *       TokenType: "ID" || "ACCESS",
 *       TokenValidations: [ // TokenValidationList
 *         "STRING_VALUE",
 *       ],
 *       AuthorizationEndpoint: "STRING_VALUE",
 *       TokenEndpoint: "STRING_VALUE",
 *       GrantType: "CODE" || "CODE_WITH_PKCE",
 *       RefreshTokenStrategy: "OFFLINE_ACCESS_SCOPE" || "NO_SCOPE",
 *       AuthorizeRequestParams: { // RequestParamsMap
 *         "<keys>": "STRING_VALUE",
 *       },
 *       TokenRequestParams: {
 *         "<keys>": "STRING_VALUE",
 *       },
 *     },
 *     IamIdentityCenter: { // IamIdentityCenterConfig
 *       InstanceArn: "STRING_VALUE",
 *       GroupId: "STRING_VALUE",
 *     },
 *   },
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new PutIdentityProviderConfigCommand(input);
 * const response = await client.send(command);
 * // { // PutIdentityProviderConfigResponse
 * //   Status: "ACTIVE" || "UPDATING" || "ROLLED_BACK", // required
 * //   StatusReason: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param PutIdentityProviderConfigCommandInput - {@link PutIdentityProviderConfigCommandInput}
 * @returns {@link PutIdentityProviderConfigCommandOutput}
 * @see {@link PutIdentityProviderConfigCommandInput} for command's `input` shape.
 * @see {@link PutIdentityProviderConfigCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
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
export class PutIdentityProviderConfigCommand extends command<PutIdentityProviderConfigCommandInput, PutIdentityProviderConfigCommandOutput>(
  _ep0,
  _mw0,
  "PutIdentityProviderConfig",
  PutIdentityProviderConfig$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutIdentityProviderConfigRequest;
      output: PutIdentityProviderConfigResponse;
    };
    sdk: {
      input: PutIdentityProviderConfigCommandInput;
      output: PutIdentityProviderConfigCommandOutput;
    };
  };
}
