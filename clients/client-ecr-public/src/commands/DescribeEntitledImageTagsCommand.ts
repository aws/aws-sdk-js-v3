// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeEntitledImageTagsRequest, DescribeEntitledImageTagsResponse } from "../models/models_0";
import { DescribeEntitledImageTags$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeEntitledImageTagsCommand}.
 */
export interface DescribeEntitledImageTagsCommandInput extends DescribeEntitledImageTagsRequest {}
/**
 * @public
 *
 * The output of {@link DescribeEntitledImageTagsCommand}.
 */
export interface DescribeEntitledImageTagsCommandOutput extends DescribeEntitledImageTagsResponse, __MetadataBearer {}

/**
 * <p>Returns the image tag details for a premium repository that you're entitled to through
 *          an Amazon Web Services Marketplace purchase.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, DescribeEntitledImageTagsCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, DescribeEntitledImageTagsCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // DescribeEntitledImageTagsRequest
 *   repositoryName: "STRING_VALUE", // required
 *   registryAlias: "STRING_VALUE", // required
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new DescribeEntitledImageTagsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeEntitledImageTagsResponse
 * //   repositoryName: "STRING_VALUE",
 * //   registryAlias: "STRING_VALUE",
 * //   imageTagDetails: [ // EntitledImageTagDetailList // required
 * //     { // EntitledImageTagDetail
 * //       imageTag: "STRING_VALUE",
 * //       createdAt: new Date("TIMESTAMP"),
 * //       imageDetail: { // ReferencedImageDetail
 * //         imageDigest: "STRING_VALUE",
 * //         imageSizeInBytes: Number("long"),
 * //         imagePushedAt: new Date("TIMESTAMP"),
 * //         imageManifestMediaType: "STRING_VALUE",
 * //         artifactMediaType: "STRING_VALUE",
 * //         imageStatus: "ACTIVE" || "DEPRECATED",
 * //         scheduledDeletionAt: new Date("TIMESTAMP"),
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeEntitledImageTagsCommandInput - {@link DescribeEntitledImageTagsCommandInput}
 * @returns {@link DescribeEntitledImageTagsCommandOutput}
 * @see {@link DescribeEntitledImageTagsCommandInput} for command's `input` shape.
 * @see {@link DescribeEntitledImageTagsCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link EntitlementNotFoundException} (client fault)
 *  <p>You don't have an active Amazon Web Services Marketplace entitlement for the specified premium repository, the
 *          repository doesn't exist, or the repository isn't available yet. Check the registry alias
 *          and repository name, and use <code>DescribeEntitledRepositories</code> to list the premium
 *          repositories that you're entitled to.</p>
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
 * @example To describe the image tags in an entitled premium repository
 * ```javascript
 * // This example describes the image tags in the premium repository my-premium-repository, which you're entitled to through an AWS Marketplace purchase.
 * const input = {
 *   registryAlias: "example-alias",
 *   repositoryName: "my-premium-repository"
 * };
 * const command = new DescribeEntitledImageTagsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   imageTagDetails: [
 *     {
 *       createdAt: "2026-11-03T00:00:00Z",
 *       imageDetail: {
 *         artifactMediaType: "application/vnd.oci.image.config.v1+json",
 *         imageDigest: "sha256:f5c12bd3e4b8b1a2a3a5d5d0e6c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6",
 *         imageManifestMediaType: "application/vnd.oci.image.manifest.v1+json",
 *         imagePushedAt: "2026-11-03T00:00:00Z",
 *         imageSizeInBytes: 31637045,
 *         imageStatus: "ACTIVE"
 *       },
 *       imageTag: "1.0"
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
export class DescribeEntitledImageTagsCommand extends command<DescribeEntitledImageTagsCommandInput, DescribeEntitledImageTagsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeEntitledImageTags",
  DescribeEntitledImageTags$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeEntitledImageTagsRequest;
      output: DescribeEntitledImageTagsResponse;
    };
    sdk: {
      input: DescribeEntitledImageTagsCommandInput;
      output: DescribeEntitledImageTagsCommandOutput;
    };
  };
}
