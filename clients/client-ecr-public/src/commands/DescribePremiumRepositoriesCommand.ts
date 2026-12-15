// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribePremiumRepositoriesRequest, DescribePremiumRepositoriesResponse } from "../models/models_0";
import { DescribePremiumRepositories$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribePremiumRepositoriesCommand}.
 */
export interface DescribePremiumRepositoriesCommandInput extends DescribePremiumRepositoriesRequest {}
/**
 * @public
 *
 * The output of {@link DescribePremiumRepositoriesCommand}.
 */
export interface DescribePremiumRepositoriesCommandOutput extends DescribePremiumRepositoriesResponse, __MetadataBearer {}

/**
 * <p>Describes the premium repositories in a public registry, including their Amazon Web Services Marketplace products,
 *          associated repositories, and state. Repositories in the <code>DRAFT</code>,
 *          <code>AVAILABLE</code>, and <code>HIDDEN</code> states are returned.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, DescribePremiumRepositoriesCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, DescribePremiumRepositoriesCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // DescribePremiumRepositoriesRequest
 *   registryId: "STRING_VALUE",
 *   repositoryNames: [ // RepositoryNameList
 *     "STRING_VALUE",
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 * };
 * const command = new DescribePremiumRepositoriesCommand(input);
 * const response = await client.send(command);
 * // { // DescribePremiumRepositoriesResponse
 * //   repositories: [ // PremiumRepositoryList // required
 * //     { // PremiumRepository
 * //       repositoryArn: "STRING_VALUE",
 * //       registryId: "STRING_VALUE",
 * //       repositoryName: "STRING_VALUE",
 * //       repositoryUri: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       marketplaceProducts: [ // MarketplaceProductIdList
 * //         "STRING_VALUE",
 * //       ],
 * //       associatedRepositories: [ // AssociatedRepositoryList
 * //         { // AssociatedRepository
 * //           repositoryName: "STRING_VALUE",
 * //           repositoryType: "FREE" || "PREMIUM",
 * //         },
 * //       ],
 * //       state: "DRAFT" || "AVAILABLE" || "HIDDEN",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribePremiumRepositoriesCommandInput - {@link DescribePremiumRepositoriesCommandInput}
 * @returns {@link DescribePremiumRepositoriesCommandOutput}
 * @see {@link DescribePremiumRepositoriesCommandInput} for command's `input` shape.
 * @see {@link DescribePremiumRepositoriesCommandOutput} for command's `response` shape.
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
 * @example To describe the premium repositories in a registry
 * ```javascript
 * // This example describes all of the premium repositories in your default registry.
 * const input = { /* empty *\/ };
 * const command = new DescribePremiumRepositoriesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   repositories: [
 *     {
 *       associatedRepositories: [
 *         {
 *           repositoryName: "my-free-repository",
 *           repositoryType: "FREE"
 *         }
 *       ],
 *       createdAt: "2026-11-03T00:00:00Z",
 *       marketplaceProducts: [
 *         "prod-ad8EXAMPLE651",
 *         "prod-9f2EXAMPLE108"
 *       ],
 *       registryId: "123456789012",
 *       repositoryArn: "arn:aws:ecr-public::123456789012:premium-repository/my-premium-repository",
 *       repositoryName: "my-premium-repository",
 *       repositoryUri: "ecr-premium.aws.com/example-alias/my-premium-repository",
 *       state: "AVAILABLE"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribePremiumRepositoriesCommand extends command<DescribePremiumRepositoriesCommandInput, DescribePremiumRepositoriesCommandOutput>(
  _ep0,
  _mw0,
  "DescribePremiumRepositories",
  DescribePremiumRepositories$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribePremiumRepositoriesRequest;
      output: DescribePremiumRepositoriesResponse;
    };
    sdk: {
      input: DescribePremiumRepositoriesCommandInput;
      output: DescribePremiumRepositoriesCommandOutput;
    };
  };
}
