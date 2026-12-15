// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UntagWorkloadIdentityProviderRequest } from "../models/models_1";
import { UntagWorkloadIdentityProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UntagWorkloadIdentityProviderCommand}.
 */
export interface UntagWorkloadIdentityProviderCommandInput extends UntagWorkloadIdentityProviderRequest {}
/**
 * @public
 *
 * The output of {@link UntagWorkloadIdentityProviderCommand}.
 */
export interface UntagWorkloadIdentityProviderCommandOutput extends __MetadataBearer {}

/**
 * <p>Removes the specified tag keys from the workload identity provider. In a valid
 *             request, IAM ignores keys that are not attached to the resource.
 *             For more information about tagging, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_tags.html">Tagging IAM resources</a> in the
 *       <i>IAM User Guide</i>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, UntagWorkloadIdentityProviderCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, UntagWorkloadIdentityProviderCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // UntagWorkloadIdentityProviderRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 *   TagKeys: [ // tagKeyListType // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new UntagWorkloadIdentityProviderCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UntagWorkloadIdentityProviderCommandInput - {@link UntagWorkloadIdentityProviderCommandInput}
 * @returns {@link UntagWorkloadIdentityProviderCommandOutput}
 * @see {@link UntagWorkloadIdentityProviderCommandInput} for command's `input` shape.
 * @see {@link UntagWorkloadIdentityProviderCommandOutput} for command's `response` shape.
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
export class UntagWorkloadIdentityProviderCommand extends command<UntagWorkloadIdentityProviderCommandInput, UntagWorkloadIdentityProviderCommandOutput>(
  _ep0,
  _mw0,
  "UntagWorkloadIdentityProvider",
  UntagWorkloadIdentityProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UntagWorkloadIdentityProviderRequest;
      output: {};
    };
    sdk: {
      input: UntagWorkloadIdentityProviderCommandInput;
      output: UntagWorkloadIdentityProviderCommandOutput;
    };
  };
}
