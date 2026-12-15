// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RotateIdentityProviderSecretRequest, RotateIdentityProviderSecretResponse } from "../models/models_0";
import { RotateIdentityProviderSecret$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RotateIdentityProviderSecretCommand}.
 */
export interface RotateIdentityProviderSecretCommandInput extends RotateIdentityProviderSecretRequest {}
/**
 * @public
 *
 * The output of {@link RotateIdentityProviderSecretCommand}.
 */
export interface RotateIdentityProviderSecretCommandOutput extends RotateIdentityProviderSecretResponse, __MetadataBearer {}

/**
 * <p>Rotates the client secret for the identity provider configuration of a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, RotateIdentityProviderSecretCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, RotateIdentityProviderSecretCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // RotateIdentityProviderSecretRequest
 *   AppName: "STRING_VALUE", // required
 *   ClientSecret: "STRING_VALUE", // required
 * };
 * const command = new RotateIdentityProviderSecretCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param RotateIdentityProviderSecretCommandInput - {@link RotateIdentityProviderSecretCommandInput}
 * @returns {@link RotateIdentityProviderSecretCommandOutput}
 * @see {@link RotateIdentityProviderSecretCommandInput} for command's `input` shape.
 * @see {@link RotateIdentityProviderSecretCommandOutput} for command's `response` shape.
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
export class RotateIdentityProviderSecretCommand extends command<RotateIdentityProviderSecretCommandInput, RotateIdentityProviderSecretCommandOutput>(
  _ep0,
  _mw0,
  "RotateIdentityProviderSecret",
  RotateIdentityProviderSecret$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RotateIdentityProviderSecretRequest;
      output: {};
    };
    sdk: {
      input: RotateIdentityProviderSecretCommandInput;
      output: RotateIdentityProviderSecretCommandOutput;
    };
  };
}
