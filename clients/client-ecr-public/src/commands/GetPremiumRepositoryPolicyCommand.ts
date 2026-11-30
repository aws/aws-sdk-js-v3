// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetPremiumRepositoryPolicyRequest, GetPremiumRepositoryPolicyResponse } from "../models/models_0";
import { GetPremiumRepositoryPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPremiumRepositoryPolicyCommand}.
 */
export interface GetPremiumRepositoryPolicyCommandInput extends GetPremiumRepositoryPolicyRequest {}
/**
 * @public
 *
 * The output of {@link GetPremiumRepositoryPolicyCommand}.
 */
export interface GetPremiumRepositoryPolicyCommandOutput extends GetPremiumRepositoryPolicyResponse, __MetadataBearer {}

/**
 * <p>Retrieves the repository policy for the specified premium repository.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, GetPremiumRepositoryPolicyCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, GetPremiumRepositoryPolicyCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // GetPremiumRepositoryPolicyRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 * };
 * const command = new GetPremiumRepositoryPolicyCommand(input);
 * const response = await client.send(command);
 * // { // GetPremiumRepositoryPolicyResponse
 * //   registryId: "STRING_VALUE",
 * //   repositoryName: "STRING_VALUE",
 * //   policyText: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetPremiumRepositoryPolicyCommandInput - {@link GetPremiumRepositoryPolicyCommandInput}
 * @returns {@link GetPremiumRepositoryPolicyCommandOutput}
 * @see {@link GetPremiumRepositoryPolicyCommandInput} for command's `input` shape.
 * @see {@link GetPremiumRepositoryPolicyCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>The specified parameter is invalid. Review the available parameters for the API
 *          request.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>The operation didn't succeed because it would have exceeded a service limit for your
 *          account. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/public/public-service-quotas.html">Amazon ECR Public service
 *             quotas</a> in the Amazon Elastic Container Registry Public User Guide.</p>
 *
 * @throws {@link RepositoryNotFoundException} (client fault)
 *  <p>The specified repository can't be found. Check the spelling of the specified repository
 *          and ensure that you're performing operations on the correct registry.</p>
 *
 * @throws {@link RepositoryPolicyNotFoundException} (client fault)
 *  <p>The specified repository and registry combination doesn't have an associated repository
 *          policy. Use <code>SetRepositoryPolicy</code> or <code>SetPremiumRepositoryPolicy</code> to
 *          set a policy on the repository.</p>
 *
 * @throws {@link ServerException} (server fault)
 *  <p>These errors are usually caused by a server-side issue. Retry the request. If it
 *          continues to fail, contact Amazon Web Services Support.</p>
 *
 * @throws {@link UnsupportedCommandException} (client fault)
 *  <p>The action isn't supported in this Region. Check that the action is available in the
 *          Amazon Web Services Region that you're using, and try again in a supported Region.</p>
 *
 * @throws {@link ECRPUBLICServiceException}
 * <p>Base exception class for all service exceptions from ECRPUBLIC service.</p>
 *
 *
 * @example To get the policy of a premium repository
 * ```javascript
 * // This example gets the repository policy of the premium repository my-premium-repository.
 * const input = {
 *   repositoryName: "my-premium-repository"
 * };
 * const command = new GetPremiumRepositoryPolicyCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   policyText: `{"Version":"2012-10-17","Statement":[{"Sid":"AllowDescribe","Effect":"Allow","Principal":{"AWS":"arn:aws:iam::123456789012:role/ExampleRole"},"Action":["ecr-public:DescribePremiumRepositories"]}]}`,
 *   registryId: "123456789012",
 *   repositoryName: "my-premium-repository"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetPremiumRepositoryPolicyCommand extends command<GetPremiumRepositoryPolicyCommandInput, GetPremiumRepositoryPolicyCommandOutput>(
  _ep0,
  _mw0,
  "GetPremiumRepositoryPolicy",
  GetPremiumRepositoryPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetPremiumRepositoryPolicyRequest;
      output: GetPremiumRepositoryPolicyResponse;
    };
    sdk: {
      input: GetPremiumRepositoryPolicyCommandInput;
      output: GetPremiumRepositoryPolicyCommandOutput;
    };
  };
}
