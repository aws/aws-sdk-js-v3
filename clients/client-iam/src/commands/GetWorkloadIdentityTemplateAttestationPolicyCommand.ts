// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetWorkloadIdentityTemplateAttestationPolicyRequest,
  GetWorkloadIdentityTemplateAttestationPolicyResponse,
} from "../models/models_0";
import { GetWorkloadIdentityTemplateAttestationPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetWorkloadIdentityTemplateAttestationPolicyCommand}.
 */
export interface GetWorkloadIdentityTemplateAttestationPolicyCommandInput extends GetWorkloadIdentityTemplateAttestationPolicyRequest {}
/**
 * @public
 *
 * The output of {@link GetWorkloadIdentityTemplateAttestationPolicyCommand}.
 */
export interface GetWorkloadIdentityTemplateAttestationPolicyCommandOutput extends GetWorkloadIdentityTemplateAttestationPolicyResponse, __MetadataBearer {}

/**
 * <p>Retrieves a workload identity template's attestation policy.</p>
 *          <p>
 *             <code>NoSuchEntityException</code> covers both a template that does not exist and a
 *             template that holds no policy.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, GetWorkloadIdentityTemplateAttestationPolicyCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, GetWorkloadIdentityTemplateAttestationPolicyCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // GetWorkloadIdentityTemplateAttestationPolicyRequest
 *   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 * };
 * const command = new GetWorkloadIdentityTemplateAttestationPolicyCommand(input);
 * const response = await client.send(command);
 * // { // GetWorkloadIdentityTemplateAttestationPolicyResponse
 * //   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 * //   AttestationPolicy: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetWorkloadIdentityTemplateAttestationPolicyCommandInput - {@link GetWorkloadIdentityTemplateAttestationPolicyCommandInput}
 * @returns {@link GetWorkloadIdentityTemplateAttestationPolicyCommandOutput}
 * @see {@link GetWorkloadIdentityTemplateAttestationPolicyCommandInput} for command's `input` shape.
 * @see {@link GetWorkloadIdentityTemplateAttestationPolicyCommandOutput} for command's `response` shape.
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
export class GetWorkloadIdentityTemplateAttestationPolicyCommand extends command<GetWorkloadIdentityTemplateAttestationPolicyCommandInput, GetWorkloadIdentityTemplateAttestationPolicyCommandOutput>(
  _ep0,
  _mw0,
  "GetWorkloadIdentityTemplateAttestationPolicy",
  GetWorkloadIdentityTemplateAttestationPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetWorkloadIdentityTemplateAttestationPolicyRequest;
      output: GetWorkloadIdentityTemplateAttestationPolicyResponse;
    };
    sdk: {
      input: GetWorkloadIdentityTemplateAttestationPolicyCommandInput;
      output: GetWorkloadIdentityTemplateAttestationPolicyCommandOutput;
    };
  };
}
