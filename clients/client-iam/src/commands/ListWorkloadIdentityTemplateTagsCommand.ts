// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  ListWorkloadIdentityTemplateTagsRequest,
  ListWorkloadIdentityTemplateTagsResponse,
} from "../models/models_1";
import { ListWorkloadIdentityTemplateTags$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListWorkloadIdentityTemplateTagsCommand}.
 */
export interface ListWorkloadIdentityTemplateTagsCommandInput extends ListWorkloadIdentityTemplateTagsRequest {}
/**
 * @public
 *
 * The output of {@link ListWorkloadIdentityTemplateTagsCommand}.
 */
export interface ListWorkloadIdentityTemplateTagsCommandOutput extends ListWorkloadIdentityTemplateTagsResponse, __MetadataBearer {}

/**
 * Lists the tags that are attached to the specified workload identity template. If no tags are attached to the specified resource, the
 * response contains an empty list. For more information about tagging, see [Tagging IAM
 * resources](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html) in the *IAM User Guide*.
 *
 * You can paginate the results using the `MaxItems` and `Marker` parameters. If `IsTruncated` is `true`, pass the returned `Marker` in
 * the next request to retrieve the next page.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, ListWorkloadIdentityTemplateTagsCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, ListWorkloadIdentityTemplateTagsCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // ListWorkloadIdentityTemplateTagsRequest
 *   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 *   Marker: "STRING_VALUE",
 *   MaxItems: Number("int"),
 * };
 * const command = new ListWorkloadIdentityTemplateTagsCommand(input);
 * const response = await client.send(command);
 * // { // ListWorkloadIdentityTemplateTagsResponse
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
 * @param ListWorkloadIdentityTemplateTagsCommandInput - {@link ListWorkloadIdentityTemplateTagsCommandInput}
 * @returns {@link ListWorkloadIdentityTemplateTagsCommandOutput}
 * @see {@link ListWorkloadIdentityTemplateTagsCommandInput} for command's `input` shape.
 * @see {@link ListWorkloadIdentityTemplateTagsCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link InvalidInputException} (client fault)
 *
 * The request was rejected because an invalid or out-of-range value was supplied for an input parameter.
 *
 * @throws {@link NoSuchEntityException} (client fault)
 *
 * The request was rejected because it referenced a resource entity that does not exist. The error message describes the resource.
 *
 * @throws {@link ServiceFailureException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception or failure.
 *
 * @throws {@link IAMServiceException}
 *
 * Base exception class for all service exceptions from IAM service.
 *
 * @public
 */
export class ListWorkloadIdentityTemplateTagsCommand extends command<ListWorkloadIdentityTemplateTagsCommandInput, ListWorkloadIdentityTemplateTagsCommandOutput>(
  _ep0,
  _mw0,
  "ListWorkloadIdentityTemplateTags",
  ListWorkloadIdentityTemplateTags$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListWorkloadIdentityTemplateTagsRequest;
      output: ListWorkloadIdentityTemplateTagsResponse;
    };
    sdk: {
      input: ListWorkloadIdentityTemplateTagsCommandInput;
      output: ListWorkloadIdentityTemplateTagsCommandOutput;
    };
  };
}
