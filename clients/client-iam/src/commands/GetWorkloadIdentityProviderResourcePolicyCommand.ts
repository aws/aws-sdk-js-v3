// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetWorkloadIdentityProviderResourcePolicyRequest,
  GetWorkloadIdentityProviderResourcePolicyResponse,
} from "../models/models_0";
import { GetWorkloadIdentityProviderResourcePolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetWorkloadIdentityProviderResourcePolicyCommand}.
 */
export interface GetWorkloadIdentityProviderResourcePolicyCommandInput extends GetWorkloadIdentityProviderResourcePolicyRequest {}
/**
 * @public
 *
 * The output of {@link GetWorkloadIdentityProviderResourcePolicyCommand}.
 */
export interface GetWorkloadIdentityProviderResourcePolicyCommandOutput extends GetWorkloadIdentityProviderResourcePolicyResponse, __MetadataBearer {}

/**
 * <p>Reads the resource policy on a workload identity provider.</p>
 *          <p>
 *             <code>NoSuchEntityException</code> covers both a provider that does not exist and a
 *             provider that has no resource policy.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, GetWorkloadIdentityProviderResourcePolicyCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, GetWorkloadIdentityProviderResourcePolicyCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // GetWorkloadIdentityProviderResourcePolicyRequest
 *   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 * };
 * const command = new GetWorkloadIdentityProviderResourcePolicyCommand(input);
 * const response = await client.send(command);
 * // { // GetWorkloadIdentityProviderResourcePolicyResponse
 * //   Arn: "STRING_VALUE", // required
 * //   PolicyDocument: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetWorkloadIdentityProviderResourcePolicyCommandInput - {@link GetWorkloadIdentityProviderResourcePolicyCommandInput}
 * @returns {@link GetWorkloadIdentityProviderResourcePolicyCommandOutput}
 * @see {@link GetWorkloadIdentityProviderResourcePolicyCommandInput} for command's `input` shape.
 * @see {@link GetWorkloadIdentityProviderResourcePolicyCommandOutput} for command's `response` shape.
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
export class GetWorkloadIdentityProviderResourcePolicyCommand extends command<GetWorkloadIdentityProviderResourcePolicyCommandInput, GetWorkloadIdentityProviderResourcePolicyCommandOutput>(
  _ep0,
  _mw0,
  "GetWorkloadIdentityProviderResourcePolicy",
  GetWorkloadIdentityProviderResourcePolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetWorkloadIdentityProviderResourcePolicyRequest;
      output: GetWorkloadIdentityProviderResourcePolicyResponse;
    };
    sdk: {
      input: GetWorkloadIdentityProviderResourcePolicyCommandInput;
      output: GetWorkloadIdentityProviderResourcePolicyCommandOutput;
    };
  };
}
