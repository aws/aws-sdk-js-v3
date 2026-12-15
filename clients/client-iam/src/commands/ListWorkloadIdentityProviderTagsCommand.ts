// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListWorkloadIdentityProviderTagsRequest,
  ListWorkloadIdentityProviderTagsResponse,
} from "../models/models_1";
import { ListWorkloadIdentityProviderTags$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListWorkloadIdentityProviderTagsCommand}.
 */
export interface ListWorkloadIdentityProviderTagsCommandInput extends ListWorkloadIdentityProviderTagsRequest {}
/**
 * @public
 *
 * The output of {@link ListWorkloadIdentityProviderTagsCommand}.
 */
export interface ListWorkloadIdentityProviderTagsCommandOutput extends ListWorkloadIdentityProviderTagsResponse, __MetadataBearer {}

/**
 * <p>Lists the tags that are attached to the specified workload identity provider.
 *             If no tags are attached to the specified resource, the response contains an empty list. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the
 *       <i>IAM User Guide</i>.</p>
 *          <p>You can paginate the results using the <code>MaxItems</code> and <code>Marker</code>
 *             parameters. If <code>IsTruncated</code> is <code>true</code>, pass the returned
 *             <code>Marker</code> in the next request to retrieve the next page.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, ListWorkloadIdentityProviderTagsCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, ListWorkloadIdentityProviderTagsCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // ListWorkloadIdentityProviderTagsRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   Marker: "STRING_VALUE",
 *   MaxItems: Number("int"),
 * };
 * const command = new ListWorkloadIdentityProviderTagsCommand(input);
 * const response = await client.send(command);
 * // { // ListWorkloadIdentityProviderTagsResponse
 * //   Tags: [ // tagListType // required
 * //     { // Tag
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   IsTruncated: true || false,
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListWorkloadIdentityProviderTagsCommandInput - {@link ListWorkloadIdentityProviderTagsCommandInput}
 * @returns {@link ListWorkloadIdentityProviderTagsCommandOutput}
 * @see {@link ListWorkloadIdentityProviderTagsCommandInput} for command's `input` shape.
 * @see {@link ListWorkloadIdentityProviderTagsCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link NoSuchEntityException} (client fault)
 *  <p>The request was rejected because it referenced a resource entity that does not exist. The
 *       error message describes the resource.</p>
 *
 * @throws {@link ServiceFailureException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or
 *       failure.</p>
 *
 * @throws {@link IAMServiceException}
 * <p>Base exception class for all service exceptions from IAM service.</p>
 *
 *
 * @public
 */
export class ListWorkloadIdentityProviderTagsCommand extends command<ListWorkloadIdentityProviderTagsCommandInput, ListWorkloadIdentityProviderTagsCommandOutput>(
  _ep0,
  _mw0,
  "ListWorkloadIdentityProviderTags",
  ListWorkloadIdentityProviderTags$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListWorkloadIdentityProviderTagsRequest;
      output: ListWorkloadIdentityProviderTagsResponse;
    };
    sdk: {
      input: ListWorkloadIdentityProviderTagsCommandInput;
      output: ListWorkloadIdentityProviderTagsCommandOutput;
    };
  };
}
