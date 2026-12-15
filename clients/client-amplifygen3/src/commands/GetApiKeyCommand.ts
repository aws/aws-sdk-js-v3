// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetApiKeyRequest, GetApiKeyResponse } from "../models/models_0";
import { GetApiKey$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetApiKeyCommand}.
 */
export interface GetApiKeyCommandInput extends GetApiKeyRequest {}
/**
 * @public
 *
 * The output of {@link GetApiKeyCommand}.
 */
export interface GetApiKeyCommandOutput extends GetApiKeyResponse, __MetadataBearer {}

/**
 * Returns an API key for a branch, including the key value. The key value is a credential. Store it securely and don't log it.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetApiKeyCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetApiKeyCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetApiKeyRequest
 *   BranchArn: "STRING_VALUE", // required
 *   ApiKeyId: "STRING_VALUE", // required
 * };
 * const command = new GetApiKeyCommand(input);
 * const response = await client.send(command);
 * // { // GetApiKeyResponse
 * //   ApiKey: "STRING_VALUE", // required
 * //   ApiKeyId: "STRING_VALUE", // required
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   Status: "ACTIVE" || "INACTIVE", // required
 * //   UpdatedAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetApiKeyCommandInput - {@link GetApiKeyCommandInput}
 * @returns {@link GetApiKeyCommandOutput}
 * @see {@link GetApiKeyCommandInput} for command's `input` shape.
 * @see {@link GetApiKeyCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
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
export class GetApiKeyCommand extends command<GetApiKeyCommandInput, GetApiKeyCommandOutput>(
  _ep0,
  _mw0,
  "GetApiKey",
  GetApiKey$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetApiKeyRequest;
      output: GetApiKeyResponse;
    };
    sdk: {
      input: GetApiKeyCommandInput;
      output: GetApiKeyCommandOutput;
    };
  };
}
