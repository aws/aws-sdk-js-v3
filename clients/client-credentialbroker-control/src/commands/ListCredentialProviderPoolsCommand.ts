// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCredentialProviderPoolsRequest, ListCredentialProviderPoolsResponse } from "../models/models_0";
import { ListCredentialProviderPools$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCredentialProviderPoolsCommand}.
 */
export interface ListCredentialProviderPoolsCommandInput extends ListCredentialProviderPoolsRequest {}
/**
 * @public
 *
 * The output of {@link ListCredentialProviderPoolsCommand}.
 */
export interface ListCredentialProviderPoolsCommandOutput extends ListCredentialProviderPoolsResponse, __MetadataBearer {}

/**
 * <p>Lists the CredentialProviderPools in your account, optionally filtered by name substring. Each entry is a summary that omits the pool's encryption and IAM Identity Center configuration; call <code>GetCredentialProviderPool</code> for a single pool's full detail.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CredentialBrokerControlClient, ListCredentialProviderPoolsCommand } from "@aws-sdk/client-credentialbroker-control"; // ES Modules import
 * // const { CredentialBrokerControlClient, ListCredentialProviderPoolsCommand } = require("@aws-sdk/client-credentialbroker-control"); // CommonJS import
 * // import type { CredentialBrokerControlClientConfig } from "@aws-sdk/client-credentialbroker-control";
 * const config = {}; // type is CredentialBrokerControlClientConfig
 * const client = new CredentialBrokerControlClient(config);
 * const input = { // ListCredentialProviderPoolsRequest
 *   nameContains: "STRING_VALUE",
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new ListCredentialProviderPoolsCommand(input);
 * const response = await client.send(command);
 * // { // ListCredentialProviderPoolsResponse
 * //   items: [ // CredentialProviderPoolSummaries // required
 * //     { // CredentialProviderPoolSummary
 * //       credentialProviderPoolArn: "STRING_VALUE", // required
 * //       credentialProviderPoolId: "STRING_VALUE", // required
 * //       name: "STRING_VALUE", // required
 * //       status: "CREATING" || "UPDATING" || "DELETING" || "READY" || "FAILED", // required
 * //       createdAt: new Date("TIMESTAMP"),
 * //       updatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListCredentialProviderPoolsCommandInput - {@link ListCredentialProviderPoolsCommandInput}
 * @returns {@link ListCredentialProviderPoolsCommandOutput}
 * @see {@link ListCredentialProviderPoolsCommandInput} for command's `input` shape.
 * @see {@link ListCredentialProviderPoolsCommandOutput} for command's `response` shape.
 * @see {@link CredentialBrokerControlClientResolvedConfig | config} for CredentialBrokerControlClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The caller is not authorized to perform the request, or a resource the request depends on refused access. <code>reason</code> distinguishes a denial by this service from a denial reported by a dependency the caller configured, such as a customer-owned secret, KMS key, or external identity provider, which usually points at a permission or configuration fix outside this API.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request failed because of an unexpected error in the service. Whether the request took effect is undefined, so for a create or update, read the resource back before retrying. Retryable: the same request may succeed later.</p>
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
export class ListCredentialProviderPoolsCommand extends command<ListCredentialProviderPoolsCommandInput, ListCredentialProviderPoolsCommandOutput>(
  _ep0,
  _mw0,
  "ListCredentialProviderPools",
  ListCredentialProviderPools$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCredentialProviderPoolsRequest;
      output: ListCredentialProviderPoolsResponse;
    };
    sdk: {
      input: ListCredentialProviderPoolsCommandInput;
      output: ListCredentialProviderPoolsCommandOutput;
    };
  };
}
