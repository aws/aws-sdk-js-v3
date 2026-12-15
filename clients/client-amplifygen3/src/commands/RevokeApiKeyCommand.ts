// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RevokeApiKeyRequest, RevokeApiKeyResponse } from "../models/models_0";
import { RevokeApiKey$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RevokeApiKeyCommand}.
 */
export interface RevokeApiKeyCommandInput extends RevokeApiKeyRequest {}
/**
 * @public
 *
 * The output of {@link RevokeApiKeyCommand}.
 */
export interface RevokeApiKeyCommandOutput extends RevokeApiKeyResponse, __MetadataBearer {}

/**
 * <p>Revokes an API key for a branch. A revoked key has a status of INACTIVE and is rejected. You can't reactivate a revoked key, and Amplify doesn't create a replacement key. Revoking a key that is already revoked succeeds and leaves the key INACTIVE.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, RevokeApiKeyCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, RevokeApiKeyCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // RevokeApiKeyRequest
 *   BranchArn: "STRING_VALUE", // required
 *   ApiKeyId: "STRING_VALUE", // required
 * };
 * const command = new RevokeApiKeyCommand(input);
 * const response = await client.send(command);
 * // { // RevokeApiKeyResponse
 * //   ApiKeyId: "STRING_VALUE", // required
 * //   Status: "ACTIVE" || "INACTIVE", // required
 * // };
 *
 * ```
 *
 * @param RevokeApiKeyCommandInput - {@link RevokeApiKeyCommandInput}
 * @returns {@link RevokeApiKeyCommandOutput}
 * @see {@link RevokeApiKeyCommandInput} for command's `input` shape.
 * @see {@link RevokeApiKeyCommandOutput} for command's `response` shape.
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
export class RevokeApiKeyCommand extends command<RevokeApiKeyCommandInput, RevokeApiKeyCommandOutput>(
  _ep0,
  _mw0,
  "RevokeApiKey",
  RevokeApiKey$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RevokeApiKeyRequest;
      output: RevokeApiKeyResponse;
    };
    sdk: {
      input: RevokeApiKeyCommandInput;
      output: RevokeApiKeyCommandOutput;
    };
  };
}
