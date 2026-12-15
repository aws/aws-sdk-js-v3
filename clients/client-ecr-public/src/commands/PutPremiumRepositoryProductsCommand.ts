// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutPremiumRepositoryProductsRequest, PutPremiumRepositoryProductsResponse } from "../models/models_0";
import { PutPremiumRepositoryProducts$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutPremiumRepositoryProductsCommand}.
 */
export interface PutPremiumRepositoryProductsCommandInput extends PutPremiumRepositoryProductsRequest {}
/**
 * @public
 *
 * The output of {@link PutPremiumRepositoryProductsCommand}.
 */
export interface PutPremiumRepositoryProductsCommandOutput extends PutPremiumRepositoryProductsResponse, __MetadataBearer {}

/**
 * Replaces the list of Amazon Web Services Marketplace products for a premium repository. You must specify the full list of products,
 * from one to five. To add a product, include it with the existing products.
 *
 * You can remove a product only while the repository is in the `DRAFT` state. After the repository leaves the `DRAFT` state, you can only
 * add products. A request that leaves out an existing product fails with `InvalidParameterException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, PutPremiumRepositoryProductsCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, PutPremiumRepositoryProductsCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // PutPremiumRepositoryProductsRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 *   marketplaceProducts: [ // MarketplaceProductIdList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new PutPremiumRepositoryProductsCommand(input);
 * const response = await client.send(command);
 * // { // PutPremiumRepositoryProductsResponse
 * //   registryId: "STRING_VALUE",
 * //   repositoryName: "STRING_VALUE",
 * //   marketplaceProducts: [ // MarketplaceProductIdList
 * //     "STRING_VALUE",
 * //   ],
 * // };
 *
 * ```
 *
 * @param PutPremiumRepositoryProductsCommandInput - {@link PutPremiumRepositoryProductsCommandInput}
 * @returns {@link PutPremiumRepositoryProductsCommandOutput}
 * @see {@link PutPremiumRepositoryProductsCommandInput} for command's `input` shape.
 * @see {@link PutPremiumRepositoryProductsCommandOutput} for command's `response` shape.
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
 * @example To add a product to a premium repository
 * ```javascript
 * // This example adds the AWS Marketplace product prod-9f2EXAMPLE108 to the premium repository my-premium-repository. You must provide the full list of products, so the request also includes the existing product prod-ad8EXAMPLE651.
 * const input = {
 *   marketplaceProducts: [
 *     "prod-ad8EXAMPLE651",
 *     "prod-9f2EXAMPLE108"
 *   ],
 *   repositoryName: "my-premium-repository"
 * };
 * const command = new PutPremiumRepositoryProductsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   marketplaceProducts: [
 *     "prod-ad8EXAMPLE651",
 *     "prod-9f2EXAMPLE108"
 *   ],
 *   registryId: "123456789012",
 *   repositoryName: "my-premium-repository"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class PutPremiumRepositoryProductsCommand extends command<PutPremiumRepositoryProductsCommandInput, PutPremiumRepositoryProductsCommandOutput>(
  _ep0,
  _mw0,
  "PutPremiumRepositoryProducts",
  PutPremiumRepositoryProducts$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutPremiumRepositoryProductsRequest;
      output: PutPremiumRepositoryProductsResponse;
    };
    sdk: {
      input: PutPremiumRepositoryProductsCommandInput;
      output: PutPremiumRepositoryProductsCommandOutput;
    };
  };
}
