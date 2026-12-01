// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteWorkloadIdentityTemplateAttestationPolicyRequest,
  DeleteWorkloadIdentityTemplateAttestationPolicyResponse,
} from "../models/models_0";
import { DeleteWorkloadIdentityTemplateAttestationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteWorkloadIdentityTemplateAttestationPolicyCommand}.
 */
export interface DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput extends DeleteWorkloadIdentityTemplateAttestationPolicyRequest {}
/**
 * @public
 *
 * The output of {@link DeleteWorkloadIdentityTemplateAttestationPolicyCommand}.
 */
export interface DeleteWorkloadIdentityTemplateAttestationPolicyCommandOutput extends DeleteWorkloadIdentityTemplateAttestationPolicyResponse, __MetadataBearer {}

/**
 * <p>Removes a workload identity template's attestation policy and leaves the template
 *             itself in place. The template admits nothing until a policy is set again.</p>
 *          <p>A template that holds no policy returns <code>NoSuchEntityException</code> rather
 *             than success.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, DeleteWorkloadIdentityTemplateAttestationPolicyCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, DeleteWorkloadIdentityTemplateAttestationPolicyCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // DeleteWorkloadIdentityTemplateAttestationPolicyRequest
 *   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 * };
 * const command = new DeleteWorkloadIdentityTemplateAttestationPolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput - {@link DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput}
 * @returns {@link DeleteWorkloadIdentityTemplateAttestationPolicyCommandOutput}
 * @see {@link DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput} for command's `input` shape.
 * @see {@link DeleteWorkloadIdentityTemplateAttestationPolicyCommandOutput} for command's `response` shape.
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
export class DeleteWorkloadIdentityTemplateAttestationPolicyCommand extends command<DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput, DeleteWorkloadIdentityTemplateAttestationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "DeleteWorkloadIdentityTemplateAttestationPolicy",
  DeleteWorkloadIdentityTemplateAttestationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteWorkloadIdentityTemplateAttestationPolicyRequest;
      output: {};
    };
    sdk: {
      input: DeleteWorkloadIdentityTemplateAttestationPolicyCommandInput;
      output: DeleteWorkloadIdentityTemplateAttestationPolicyCommandOutput;
    };
  };
}
