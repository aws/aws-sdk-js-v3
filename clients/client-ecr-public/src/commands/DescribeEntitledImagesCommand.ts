// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeEntitledImagesRequest, DescribeEntitledImagesResponse } from "../models/models_0";
import { DescribeEntitledImages$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeEntitledImagesCommand}.
 */
export interface DescribeEntitledImagesCommandInput extends DescribeEntitledImagesRequest {}
/**
 * @public
 *
 * The output of {@link DescribeEntitledImagesCommand}.
 */
export interface DescribeEntitledImagesCommandOutput extends DescribeEntitledImagesResponse, __MetadataBearer {}

/**
 * Returns metadata about the images in a premium repository that you're entitled to through an Amazon Web Services Marketplace purchase.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, DescribeEntitledImagesCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, DescribeEntitledImagesCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // DescribeEntitledImagesRequest
 *   repositoryName: "STRING_VALUE", // required
 *   registryAlias: "STRING_VALUE", // required
 *   imageIds: [ // ImageIdentifierList
 *     { // ImageIdentifier
 *       imageDigest: "STRING_VALUE",
 *       imageTag: "STRING_VALUE",
 *     },
 *   ],
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new DescribeEntitledImagesCommand(input);
 * const response = await client.send(command);
 * // { // DescribeEntitledImagesResponse
 * //   repositoryName: "STRING_VALUE",
 * //   registryAlias: "STRING_VALUE",
 * //   imageDetails: [ // EntitledImageDetailList // required
 * //     { // EntitledImageDetail
 * //       repositoryName: "STRING_VALUE",
 * //       imageDigest: "STRING_VALUE",
 * //       imageTags: [ // ImageTagList
 * //         "STRING_VALUE",
 * //       ],
 * //       imageSizeInBytes: Number("long"),
 * //       imagePushedAt: new Date("TIMESTAMP"),
 * //       imageManifestMediaType: "STRING_VALUE",
 * //       artifactMediaType: "STRING_VALUE",
 * //       imageStatus: "ACTIVE" || "DEPRECATED",
 * //       scheduledDeletionAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeEntitledImagesCommandInput - {@link DescribeEntitledImagesCommandInput}
 * @returns {@link DescribeEntitledImagesCommandOutput}
 * @see {@link DescribeEntitledImagesCommandInput} for command's `input` shape.
 * @see {@link DescribeEntitledImagesCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link EntitlementNotFoundException} (client fault)
 *
 * You don't have an active Amazon Web Services Marketplace entitlement for the specified premium repository, the repository doesn't
 * exist, or the repository isn't available yet. Check the registry alias and repository name, and use `DescribeEntitledRepositories` to
 * list the premium repositories that you're entitled to.
 *
 * @throws {@link ImageNotFoundException} (client fault)
 *
 * The image requested doesn't exist in the specified repository. Check the image tag or digest. To list the images in a repository, use
 * `DescribeImages` or `DescribeImageTags`, or for a premium repository that you're entitled to, `DescribeEntitledImages` or
 * `DescribeEntitledImageTags`.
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
 * @example To describe the images in an entitled premium repository
 * ```javascript
 * // This example describes the images in the premium repository my-premium-repository, which you're entitled to through an AWS Marketplace purchase.
 * const input = {
 *   registryAlias: "example-alias",
 *   repositoryName: "my-premium-repository"
 * };
 * const command = new DescribeEntitledImagesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   imageDetails: [
 *     {
 *       artifactMediaType: "application/vnd.oci.image.config.v1+json",
 *       imageDigest: "sha256:f5c12bd3e4b8b1a2a3a5d5d0e6c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6",
 *       imageManifestMediaType: "application/vnd.oci.image.manifest.v1+json",
 *       imagePushedAt: "2026-11-03T00:00:00Z",
 *       imageSizeInBytes: 31637045,
 *       imageStatus: "ACTIVE",
 *       imageTags: [
 *         "1.0",
 *         "latest"
 *       ],
 *       repositoryName: "my-premium-repository"
 *     }
 *   ],
 *   registryAlias: "example-alias",
 *   repositoryName: "my-premium-repository"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeEntitledImagesCommand extends command<DescribeEntitledImagesCommandInput, DescribeEntitledImagesCommandOutput>(
  _ep0,
  _mw0,
  "DescribeEntitledImages",
  DescribeEntitledImages$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeEntitledImagesRequest;
      output: DescribeEntitledImagesResponse;
    };
    sdk: {
      input: DescribeEntitledImagesCommandInput;
      output: DescribeEntitledImagesCommandOutput;
    };
  };
}
