// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCredentialProvidersRequest, ListCredentialProvidersResponse } from "../models/models_0";
import { ListCredentialProviders$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCredentialProvidersCommand}.
 */
export interface ListCredentialProvidersCommandInput extends ListCredentialProvidersRequest {}
/**
 * @public
 *
 * The output of {@link ListCredentialProvidersCommand}.
 */
export interface ListCredentialProvidersCommandOutput extends ListCredentialProvidersResponse, __MetadataBearer {}

/**
 * <p>Lists the CredentialProviders in a pool, optionally filtered by name substring and provider type. Each entry is a summary that omits the provider's type-specific configuration; call <code>GetCredentialProvider</code> for a single provider's full detail.</p> <p>Results are returned in no particular order, and the order may change between calls. Do not rely on it.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerControlClient, ListCredentialProvidersCommand } from "@aws-sdk/client-credentialbroker-control"; // ES Modules import
 * // const { CredentialBrokerControlClient, ListCredentialProvidersCommand } = require("@aws-sdk/client-credentialbroker-control"); // CommonJS import
 * // import type { CredentialBrokerControlClientConfig } from "@aws-sdk/client-credentialbroker-control";
 * const config = {}; // type is CredentialBrokerControlClientConfig
 * const client = new CredentialBrokerControlClient(config);
 * const input = { // ListCredentialProvidersRequest
 *   credentialProviderPoolIdentifier: "STRING_VALUE", // required
 *   nameContains: "STRING_VALUE",
 *   providerTypes: [ // ProviderTypeFilter
 *     "OAUTH" || "API_KEY",
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new ListCredentialProvidersCommand(input);
 * const response = await client.send(command);
 * // { // ListCredentialProvidersResponse
 * //   items: [ // CredentialProviderSummaries // required
 * //     { // CredentialProviderSummary
 * //       credentialProviderArn: "STRING_VALUE", // required
 * //       credentialProviderId: "STRING_VALUE", // required
 * //       credentialProviderPoolId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       providerType: "OAUTH" || "API_KEY", // required
 * //       status: "CREATING" || "UPDATING" || "DELETING" || "READY" || "FAILED", // required
 * //       statusReason: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListCredentialProvidersCommandInput - {@link ListCredentialProvidersCommandInput}
 * @returns {@link ListCredentialProvidersCommandOutput}
 * @see {@link ListCredentialProvidersCommandInput} for command's `input` shape.
 * @see {@link ListCredentialProvidersCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerControlClientResolvedConfig | config} for CredentialBrokerControlClient's `config` shape.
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
 * @throws {@link CredentialBrokerControlServiceException}
 * <p>Base exception class for all service exceptions from CredentialBrokerControl service.</p>
 *
 *
 * @public
 */
export class ListCredentialProvidersCommand extends command<ListCredentialProvidersCommandInput, ListCredentialProvidersCommandOutput>(
  _ep0,
  _mw0,
  "ListCredentialProviders",
  ListCredentialProviders$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCredentialProvidersRequest;
      output: ListCredentialProvidersResponse;
    };
    sdk: {
      input: ListCredentialProvidersCommandInput;
      output: ListCredentialProvidersCommandOutput;
    };
  };
}
