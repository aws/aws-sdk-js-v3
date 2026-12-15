// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteWorkloadIdentityProviderResourcePolicyRequest,
  DeleteWorkloadIdentityProviderResourcePolicyResponse,
} from "../models/models_0";
import { DeleteWorkloadIdentityProviderResourcePolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteWorkloadIdentityProviderResourcePolicyCommand}.
 */
export interface DeleteWorkloadIdentityProviderResourcePolicyCommandInput extends DeleteWorkloadIdentityProviderResourcePolicyRequest {}
/**
 * @public
 *
 * The output of {@link DeleteWorkloadIdentityProviderResourcePolicyCommand}.
 */
export interface DeleteWorkloadIdentityProviderResourcePolicyCommandOutput extends DeleteWorkloadIdentityProviderResourcePolicyResponse, __MetadataBearer {}

/**
 * <p>Removes the resource policy from a workload identity provider and leaves the provider
 *             in place.</p>
 *          <important>
 *             <p>Removing the policy while member accounts hold records bound to this provider
 *                 leaves those members unable to delete their own records, because <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_DeleteWorkloadIdentityTemplate.html">DeleteWorkloadIdentityTemplate</a> requires
 *                 <code>iam:DisassociateWorkloadIdentityTemplate</code> permission on the
 *                 provider.</p>
 *          </important>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, DeleteWorkloadIdentityProviderResourcePolicyCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, DeleteWorkloadIdentityProviderResourcePolicyCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // DeleteWorkloadIdentityProviderResourcePolicyRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteWorkloadIdentityProviderResourcePolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteWorkloadIdentityProviderResourcePolicyCommandInput - {@link DeleteWorkloadIdentityProviderResourcePolicyCommandInput}
 * @returns {@link DeleteWorkloadIdentityProviderResourcePolicyCommandOutput}
 * @see {@link DeleteWorkloadIdentityProviderResourcePolicyCommandInput} for command's `input` shape.
 * @see {@link DeleteWorkloadIdentityProviderResourcePolicyCommandOutput} for command's `response` shape.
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
export class DeleteWorkloadIdentityProviderResourcePolicyCommand extends command<DeleteWorkloadIdentityProviderResourcePolicyCommandInput, DeleteWorkloadIdentityProviderResourcePolicyCommandOutput>(
  _ep0,
  _mw0,
  "DeleteWorkloadIdentityProviderResourcePolicy",
  DeleteWorkloadIdentityProviderResourcePolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteWorkloadIdentityProviderResourcePolicyRequest;
      output: {};
    };
    sdk: {
      input: DeleteWorkloadIdentityProviderResourcePolicyCommandInput;
      output: DeleteWorkloadIdentityProviderResourcePolicyCommandOutput;
    };
  };
}
