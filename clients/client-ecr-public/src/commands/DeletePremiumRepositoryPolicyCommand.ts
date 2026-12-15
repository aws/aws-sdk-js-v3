// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeletePremiumRepositoryPolicyRequest, DeletePremiumRepositoryPolicyResponse } from "../models/models_0";
import { DeletePremiumRepositoryPolicy$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeletePremiumRepositoryPolicyCommand}.
 */
export interface DeletePremiumRepositoryPolicyCommandInput extends DeletePremiumRepositoryPolicyRequest {}
/**
 * @public
 *
 * The output of {@link DeletePremiumRepositoryPolicyCommand}.
 */
export interface DeletePremiumRepositoryPolicyCommandOutput extends DeletePremiumRepositoryPolicyResponse, __MetadataBearer {}

/**
 * Deletes the repository policy that's associated with the specified premium repository.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, DeletePremiumRepositoryPolicyCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, DeletePremiumRepositoryPolicyCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // DeletePremiumRepositoryPolicyRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 * };
 * const command = new DeletePremiumRepositoryPolicyCommand(input);
 * const response = await client.send(command);
 * // { // DeletePremiumRepositoryPolicyResponse
 * //   registryId: "STRING_VALUE",
 * //   repositoryName: "STRING_VALUE",
 * //   policyText: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DeletePremiumRepositoryPolicyCommandInput - {@link DeletePremiumRepositoryPolicyCommandInput}
 * @returns {@link DeletePremiumRepositoryPolicyCommandOutput}
 * @see {@link DeletePremiumRepositoryPolicyCommandInput} for command's `input` shape.
 * @see {@link DeletePremiumRepositoryPolicyCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * The specified parameter is invalid. Review the available parameters for the API request.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * The operation didn't succeed because it would have exceeded a service limit for your account. For more information, see [Amazon ECR
 * Public service quotas](https://docs.aws.amazon.com/AmazonECR/latest/public/public-service-quotas.html) in the Amazon Elastic Container
 * Registry Public User Guide.
 *
 * @throws {@link RepositoryNotFoundException} (client fault)
 *
 * The specified repository can't be found. Check the spelling of the specified repository and ensure that you're performing operations on
 * the correct registry.
 *
 * @throws {@link RepositoryPolicyNotFoundException} (client fault)
 *
 * The specified repository and registry combination doesn't have an associated repository policy. Use `SetRepositoryPolicy` or
 * `SetPremiumRepositoryPolicy` to set a policy on the repository.
 *
 * @throws {@link ServerException} (server fault)
 *
 * These errors are usually caused by a server-side issue. Retry the request. If it continues to fail, contact Amazon Web Services
 * Support.
 *
 * @throws {@link UnsupportedCommandException} (client fault)
 *
 * The action isn't supported in this Region. Check that the action is available in the Amazon Web Services Region that you're using, and
 * try again in a supported Region.
 *
 * @throws {@link ECRPUBLICServiceException}
 *
 * Base exception class for all service exceptions from ECRPUBLIC service.
 *
 * @example To delete the policy of a premium repository
 * ```javascript
 * // This example deletes the repository policy of the premium repository my-premium-repository. The response returns the policy that was deleted.
 * const input = {
 *   repositoryName: "my-premium-repository"
 * };
 * const command = new DeletePremiumRepositoryPolicyCommand(input);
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
export class DeletePremiumRepositoryPolicyCommand extends command<DeletePremiumRepositoryPolicyCommandInput, DeletePremiumRepositoryPolicyCommandOutput>(
  _ep0,
  _mw0,
  "DeletePremiumRepositoryPolicy",
  DeletePremiumRepositoryPolicy$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeletePremiumRepositoryPolicyRequest;
      output: DeletePremiumRepositoryPolicyResponse;
    };
    sdk: {
      input: DeletePremiumRepositoryPolicyCommandInput;
      output: DeletePremiumRepositoryPolicyCommandOutput;
    };
  };
}
