// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeletePremiumRepositoryRequest, DeletePremiumRepositoryResponse } from "../models/models_0";
import { DeletePremiumRepository$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeletePremiumRepositoryCommand}.
 */
export interface DeletePremiumRepositoryCommandInput extends DeletePremiumRepositoryRequest {}
/**
 * @public
 *
 * The output of {@link DeletePremiumRepositoryCommand}.
 */
export interface DeletePremiumRepositoryCommandOutput extends DeletePremiumRepositoryResponse, __MetadataBearer {}

/**
 * Deletes a premium repository in a public registry. The repository must be empty before you can delete it. While the repository is in
 * the `DRAFT` state, you can remove images with `BatchDeleteImage`; after it leaves the `DRAFT` state, deprecate images with
 * `SetImageStatus`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, DeletePremiumRepositoryCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, DeletePremiumRepositoryCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // DeletePremiumRepositoryRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 * };
 * const command = new DeletePremiumRepositoryCommand(input);
 * const response = await client.send(command);
 * // { // DeletePremiumRepositoryResponse
 * //   premiumRepository: { // PremiumRepository
 * //     repositoryArn: "STRING_VALUE",
 * //     registryId: "STRING_VALUE",
 * //     repositoryName: "STRING_VALUE",
 * //     repositoryUri: "STRING_VALUE",
 * //     createdAt: new Date("TIMESTAMP"),
 * //     marketplaceProducts: [ // MarketplaceProductIdList
 * //       "STRING_VALUE",
 * //     ],
 * //     associatedRepositories: [ // AssociatedRepositoryList
 * //       { // AssociatedRepository
 * //         repositoryName: "STRING_VALUE",
 * //         repositoryType: "FREE" || "PREMIUM",
 * //       },
 * //     ],
 * //     state: "DRAFT" || "AVAILABLE" || "HIDDEN",
 * //   },
 * // };
 *
 * ```
 *
 * @param DeletePremiumRepositoryCommandInput - {@link DeletePremiumRepositoryCommandInput}
 * @returns {@link DeletePremiumRepositoryCommandOutput}
 * @see {@link DeletePremiumRepositoryCommandInput} for command's `input` shape.
 * @see {@link DeletePremiumRepositoryCommandOutput} for command's `response` shape.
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
 * @throws {@link RepositoryNotEmptyException} (client fault)
 *
 * The specified repository contains images. Remove the images from the repository, then try again. For a free repository, you can also
 * delete the repository and its images with the `force` parameter of `DeleteRepository`. `DeletePremiumRepository` doesn't support
 * `force`.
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
 * @example To delete an empty premium repository
 * ```javascript
 * // This example deletes the empty premium repository my-premium-repository in your default registry.
 * const input = {
 *   repositoryName: "my-premium-repository"
 * };
 * const command = new DeletePremiumRepositoryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   premiumRepository: {
 *     createdAt: "2026-11-03T00:00:00Z",
 *     registryId: "123456789012",
 *     repositoryArn: "arn:aws:ecr-public::123456789012:premium-repository/my-premium-repository",
 *     repositoryName: "my-premium-repository",
 *     repositoryUri: "ecr-premium.aws.com/example-alias/my-premium-repository"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeletePremiumRepositoryCommand extends command<DeletePremiumRepositoryCommandInput, DeletePremiumRepositoryCommandOutput>(
  _ep0,
  _mw0,
  "DeletePremiumRepository",
  DeletePremiumRepository$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeletePremiumRepositoryRequest;
      output: DeletePremiumRepositoryResponse;
    };
    sdk: {
      input: DeletePremiumRepositoryCommandInput;
      output: DeletePremiumRepositoryCommandOutput;
    };
  };
}
