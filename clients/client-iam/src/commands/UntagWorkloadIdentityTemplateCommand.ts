// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UntagWorkloadIdentityTemplateRequest } from "../models/models_1";
import { UntagWorkloadIdentityTemplate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UntagWorkloadIdentityTemplateCommand}.
 */
export interface UntagWorkloadIdentityTemplateCommandInput extends UntagWorkloadIdentityTemplateRequest {}
/**
 * @public
 *
 * The output of {@link UntagWorkloadIdentityTemplateCommand}.
 */
export interface UntagWorkloadIdentityTemplateCommandOutput extends __MetadataBearer {}

/**
 * <p>Removes the specified tag keys from the workload identity template. In a valid
 *             request, IAM ignores keys that are not attached to the resource.
 *             For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the
 *       <i>IAM User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, UntagWorkloadIdentityTemplateCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, UntagWorkloadIdentityTemplateCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // UntagWorkloadIdentityTemplateRequest
 *   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 *   TagKeys: [ // tagKeyListType // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new UntagWorkloadIdentityTemplateCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UntagWorkloadIdentityTemplateCommandInput - {@link UntagWorkloadIdentityTemplateCommandInput}
 * @returns {@link UntagWorkloadIdentityTemplateCommandOutput}
 * @see {@link UntagWorkloadIdentityTemplateCommandInput} for command's `input` shape.
 * @see {@link UntagWorkloadIdentityTemplateCommandOutput} for command's `response` shape.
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
export class UntagWorkloadIdentityTemplateCommand extends command<UntagWorkloadIdentityTemplateCommandInput, UntagWorkloadIdentityTemplateCommandOutput>(
  _ep0,
  _mw0,
  "UntagWorkloadIdentityTemplate",
  UntagWorkloadIdentityTemplate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UntagWorkloadIdentityTemplateRequest;
      output: {};
    };
    sdk: {
      input: UntagWorkloadIdentityTemplateCommandInput;
      output: UntagWorkloadIdentityTemplateCommandOutput;
    };
  };
}
