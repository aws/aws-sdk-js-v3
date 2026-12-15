// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  PutWorkloadIdentityTemplateAttestationPolicyRequest,
  PutWorkloadIdentityTemplateAttestationPolicyResponse,
} from "../models/models_1";
import { PutWorkloadIdentityTemplateAttestationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutWorkloadIdentityTemplateAttestationPolicyCommand}.
 */
export interface PutWorkloadIdentityTemplateAttestationPolicyCommandInput extends PutWorkloadIdentityTemplateAttestationPolicyRequest {}
/**
 * @public
 *
 * The output of {@link PutWorkloadIdentityTemplateAttestationPolicyCommand}.
 */
export interface PutWorkloadIdentityTemplateAttestationPolicyCommandOutput extends PutWorkloadIdentityTemplateAttestationPolicyResponse, __MetadataBearer {}

/**
 * <p>Sets a workload identity template's attestation policy. The operation is an upsert, so
 *             any previous policy is superseded.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, PutWorkloadIdentityTemplateAttestationPolicyCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, PutWorkloadIdentityTemplateAttestationPolicyCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // PutWorkloadIdentityTemplateAttestationPolicyRequest
 *   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 *   AttestationPolicy: "STRING_VALUE", // required
 * };
 * const command = new PutWorkloadIdentityTemplateAttestationPolicyCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutWorkloadIdentityTemplateAttestationPolicyCommandInput - {@link PutWorkloadIdentityTemplateAttestationPolicyCommandInput}
 * @returns {@link PutWorkloadIdentityTemplateAttestationPolicyCommandOutput}
 * @see {@link PutWorkloadIdentityTemplateAttestationPolicyCommandInput} for command's `input` shape.
 * @see {@link PutWorkloadIdentityTemplateAttestationPolicyCommandOutput} for command's `response` shape.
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
 * @throws {@link MalformedPolicyDocumentException} (client fault)
 *  <p>The request was rejected because the policy document was malformed. The error message
 *       describes the specific error.</p>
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
export class PutWorkloadIdentityTemplateAttestationPolicyCommand extends command<PutWorkloadIdentityTemplateAttestationPolicyCommandInput, PutWorkloadIdentityTemplateAttestationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "PutWorkloadIdentityTemplateAttestationPolicy",
  PutWorkloadIdentityTemplateAttestationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutWorkloadIdentityTemplateAttestationPolicyRequest;
      output: {};
    };
    sdk: {
      input: PutWorkloadIdentityTemplateAttestationPolicyCommandInput;
      output: PutWorkloadIdentityTemplateAttestationPolicyCommandOutput;
    };
  };
}
