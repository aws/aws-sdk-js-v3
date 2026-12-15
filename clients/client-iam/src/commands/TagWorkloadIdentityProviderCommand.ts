// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { TagWorkloadIdentityProviderRequest } from "../models/models_1";
import { TagWorkloadIdentityProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link TagWorkloadIdentityProviderCommand}.
 */
export interface TagWorkloadIdentityProviderCommandInput extends TagWorkloadIdentityProviderRequest {}
/**
 * @public
 *
 * The output of {@link TagWorkloadIdentityProviderCommand}.
 */
export interface TagWorkloadIdentityProviderCommandOutput extends __MetadataBearer {}

/**
 * <p>Adds tags to the specified workload identity provider. A supplied key replaces the
 *             value of an existing tag with that key, and tags with other keys are unchanged. Tag keys
 *             are case sensitive. A request that would leave the provider with two tag keys that
 *             differ only in case is rejected with <code>InvalidInputException</code>, whether both
 *             keys are in the request or one is already attached. For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the
 *       <i>IAM User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, TagWorkloadIdentityProviderCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, TagWorkloadIdentityProviderCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // TagWorkloadIdentityProviderRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   Tags: [ // tagListType // required
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 * };
 * const command = new TagWorkloadIdentityProviderCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param TagWorkloadIdentityProviderCommandInput - {@link TagWorkloadIdentityProviderCommandInput}
 * @returns {@link TagWorkloadIdentityProviderCommandOutput}
 * @see {@link TagWorkloadIdentityProviderCommandInput} for command's `input` shape.
 * @see {@link TagWorkloadIdentityProviderCommandOutput} for command's `response` shape.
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
export class TagWorkloadIdentityProviderCommand extends command<TagWorkloadIdentityProviderCommandInput, TagWorkloadIdentityProviderCommandOutput>(
  _ep0,
  _mw0,
  "TagWorkloadIdentityProvider",
  TagWorkloadIdentityProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: TagWorkloadIdentityProviderRequest;
      output: {};
    };
    sdk: {
      input: TagWorkloadIdentityProviderCommandInput;
      output: TagWorkloadIdentityProviderCommandOutput;
    };
  };
}
