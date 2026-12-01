// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { TagWorkloadIdentityTemplateRequest } from "../models/models_1";
import { TagWorkloadIdentityTemplate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link TagWorkloadIdentityTemplateCommand}.
 */
export interface TagWorkloadIdentityTemplateCommandInput extends TagWorkloadIdentityTemplateRequest {}
/**
 * @public
 *
 * The output of {@link TagWorkloadIdentityTemplateCommand}.
 */
export interface TagWorkloadIdentityTemplateCommandOutput extends __MetadataBearer {}

/**
 * <p>Adds tags to the specified workload identity template. A supplied key replaces the
 *             value of an existing tag with that key, and tags with other keys are unchanged. Tag keys
 *             are case sensitive. A request that would leave the template with two tag keys that
 *             differ only in case is rejected with <code>InvalidInputException</code>, whether both
 *             keys are in the request or one is already attached. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the
 *       <i>IAM User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, TagWorkloadIdentityTemplateCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, TagWorkloadIdentityTemplateCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // TagWorkloadIdentityTemplateRequest
 *   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 *   Tags: [ // tagListType // required
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new TagWorkloadIdentityTemplateCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param TagWorkloadIdentityTemplateCommandInput - {@link TagWorkloadIdentityTemplateCommandInput}
 * @returns {@link TagWorkloadIdentityTemplateCommandOutput}
 * @see {@link TagWorkloadIdentityTemplateCommandInput} for command's `input` shape.
 * @see {@link TagWorkloadIdentityTemplateCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *  <p>The request was rejected because multiple requests to change this object were submitted
 *       simultaneously. Wait a few minutes and submit your request again.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>The request was rejected because it attempted to create resources beyond the current
 *       Amazon Web Services account limits. The error message describes the limit exceeded.</p>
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
export class TagWorkloadIdentityTemplateCommand extends command<TagWorkloadIdentityTemplateCommandInput, TagWorkloadIdentityTemplateCommandOutput>(
  _ep0,
  _mw0,
  "TagWorkloadIdentityTemplate",
  TagWorkloadIdentityTemplate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: TagWorkloadIdentityTemplateRequest;
      output: {};
    };
    sdk: {
      input: TagWorkloadIdentityTemplateCommandInput;
      output: TagWorkloadIdentityTemplateCommandOutput;
    };
  };
}
