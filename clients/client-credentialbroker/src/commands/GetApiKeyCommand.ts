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
 * <p>Retrieves the API key held by an API key credential provider. The broker reads the key from the AWS Secrets Manager secret the provider was configured with and returns it, so your workload does not need its own access to that secret.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerClient, GetApiKeyCommand } from "@aws-sdk/client-credentialbroker"; // ES Modules import
 * // const { CredentialBrokerClient, GetApiKeyCommand } = require("@aws-sdk/client-credentialbroker"); // CommonJS import
 * // import type { CredentialBrokerClientConfig } from "@aws-sdk/client-credentialbroker";
 * const config = {}; // type is CredentialBrokerClientConfig
 * const client = new CredentialBrokerClient(config);
 * const input = { // GetApiKeyRequest
 *   credentialProviderArn: "STRING_VALUE", // required
 * };
 * const command = new GetApiKeyCommand(input);
 * const response = await client.send(command);
 * // { // GetApiKeyResponse
 * //   apiKey: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetApiKeyCommandInput - {@link GetApiKeyCommandInput}
 * @returns {@link GetApiKeyCommandOutput}
 * @see {@link GetApiKeyCommandInput} for command's `input` shape.
 * @see {@link GetApiKeyCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerClientResolvedConfig | config} for CredentialBrokerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The caller is not authorized to perform the request, or a resource the request depends on refused access. <code>reason</code> distinguishes a denial by this service from a denial reported by a dependency the caller configured, such as a customer-owned secret, KMS key, or external identity provider, which usually points at a permission or configuration fix outside this API.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected error in the service. Whether the request took effect is undefined, so for a create or update, read the resource back before retrying. Retryable: the same request may succeed later.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource does not exist, or the caller is not permitted to know that it exists. A resource that was deleted, or that is still being created, can also be reported this way.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the caller exceeded a request rate limit. Nothing was changed. Retry with exponential backoff, honoring <code>retryAfterSeconds</code> when it is present.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request is not valid. The request was rejected before any change was made, so it is safe to correct the input and retry. Use <code>reason</code> to branch in code and <code>message</code> for the human-readable detail of which field or combination of fields was at fault.</p>
 *
 * @throws {@link CredentialBrokerServiceException}
 * <p>Base exception class for all service exceptions from CredentialBroker service.</p>
 *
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
