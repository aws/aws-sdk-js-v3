// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreatePremiumRepositoryRequest, CreatePremiumRepositoryResponse } from "../models/models_0";
import { CreatePremiumRepository$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreatePremiumRepositoryCommand}.
 */
export interface CreatePremiumRepositoryCommandInput extends CreatePremiumRepositoryRequest {}
/**
 * @public
 *
 * The output of {@link CreatePremiumRepositoryCommand}.
 */
export interface CreatePremiumRepositoryCommandOutput extends CreatePremiumRepositoryResponse, __MetadataBearer {}

/**
 * <p>Creates a premium repository in a public registry for paid content that's sold through
 *          Amazon Web Services Marketplace. Your registry must be verified and have an approved custom registry alias;
 *          otherwise, the request fails with <code>ValidationException</code>. The repository starts
 *          in the <code>DRAFT</code> state, and you make it available with
 *          <code>SetRepositoryState</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, CreatePremiumRepositoryCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, CreatePremiumRepositoryCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // CreatePremiumRepositoryRequest
 *   repositoryName: "STRING_VALUE", // required
 *   catalogData: { // RepositoryCatalogDataInput
 *     description: "STRING_VALUE",
 *     architectures: [ // ArchitectureList
 *       "STRING_VALUE",
 *     ],
 *     operatingSystems: [ // OperatingSystemList
 *       "STRING_VALUE",
 *     ],
 *     logoImageBlob: new Uint8Array(), // e.g. Buffer.from("") or new TextEncoder().encode("")
 *     aboutText: "STRING_VALUE",
 *     usageText: "STRING_VALUE",
 *     categories: [ // CategoryList
 *       "BASE_IMAGES" || "APPLICATION_RUNTIMES" || "DATABASES" || "AI_ML" || "NETWORKING" || "SECURITY" || "MONITORING" || "CI_CD_TOOLS" || "KUBERNETES_EXTENSIONS" || "WEB_SERVERS" || "STREAMING",
 *     ],
 *   },
 *   marketplaceProducts: [ // MarketplaceProductIdList // required
 *     "STRING_VALUE",
 *   ],
 *   tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new CreatePremiumRepositoryCommand(input);
 * const response = await client.send(command);
 * // { // CreatePremiumRepositoryResponse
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
 * //   catalogData: { // RepositoryCatalogData
 * //     description: "STRING_VALUE",
 * //     architectures: [ // ArchitectureList
 * //       "STRING_VALUE",
 * //     ],
 * //     operatingSystems: [ // OperatingSystemList
 * //       "STRING_VALUE",
 * //     ],
 * //     logoUrl: "STRING_VALUE",
 * //     aboutText: "STRING_VALUE",
 * //     usageText: "STRING_VALUE",
 * //     marketplaceCertified: true || false,
 * //     categories: [ // CategoryList
 * //       "BASE_IMAGES" || "APPLICATION_RUNTIMES" || "DATABASES" || "AI_ML" || "NETWORKING" || "SECURITY" || "MONITORING" || "CI_CD_TOOLS" || "KUBERNETES_EXTENSIONS" || "WEB_SERVERS" || "STREAMING",
 * //     ],
 * //     badges: [ // BadgeList
 * //       "FIPS" || "STIG" || "SIGNED" || "SBOM" || "CIS",
 * //     ],
 * //     artifactTypes: [ // RepositoryArtifactTypeList
 * //       "IMAGE" || "HELM",
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param CreatePremiumRepositoryCommandInput - {@link CreatePremiumRepositoryCommandInput}
 * @returns {@link CreatePremiumRepositoryCommandOutput}
 * @see {@link CreatePremiumRepositoryCommandInput} for command's `input` shape.
 * @see {@link CreatePremiumRepositoryCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>The specified parameter is invalid. Review the available parameters for the API
 *          request.</p>
 *
 * @throws {@link InvalidTagParameterException} (client fault)
 *  <p>An invalid parameter has been specified. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>The operation didn't succeed because it would have exceeded a service limit for your
 *          account. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/public/public-service-quotas.html">Amazon ECR Public service
 *             quotas</a> in the Amazon Elastic Container Registry Public User Guide.</p>
 *
 * @throws {@link RepositoryAlreadyExistsException} (client fault)
 *  <p>The specified repository already exists in the specified registry. Choose a different
 *          repository name, or use the existing repository.</p>
 *
 * @throws {@link ServerException} (server fault)
 *  <p>These errors are usually caused by a server-side issue. Retry the request. If it
 *          continues to fail, contact Amazon Web Services Support.</p>
 *
 * @throws {@link TooManyTagsException} (client fault)
 *  <p>The list of tags on the repository is over the limit. A repository can have up to
 *          50 tags. Remove tags with <code>UntagResource</code>, or specify fewer tags, then
 *          try again.</p>
 *
 * @throws {@link UnsupportedCommandException} (client fault)
 *  <p>The action isn't supported in this Region. Check that the action is available in the
 *          Amazon Web Services Region that you're using, and try again in a supported Region.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>There was an error validating the request. Check the request parameters and try
 *          again.</p>
 *
 * @throws {@link ECRPUBLICServiceException}
 * <p>Base exception class for all service exceptions from ECRPUBLIC service.</p>
 *
 *
 * @example To create a premium repository
 * ```javascript
 * // This example creates a premium repository called my-premium-repository and links it to one AWS Marketplace product. The new repository starts in the DRAFT state.
 * const input = {
 *   catalogData: {
 *     architectures: [
 *       "x86-64",
 *       "ARM 64"
 *     ],
 *     categories: [
 *       "BASE_IMAGES",
 *       "SECURITY"
 *     ],
 *     description: "Hardened base image with premium support",
 *     operatingSystems: [
 *       "Linux"
 *     ]
 *   },
 *   marketplaceProducts: [
 *     "prod-ad8EXAMPLE651"
 *   ],
 *   repositoryName: "my-premium-repository"
 * };
 * const command = new CreatePremiumRepositoryCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   catalogData: {
 *     architectures: [
 *       "x86-64",
 *       "ARM 64"
 *     ],
 *     categories: [
 *       "BASE_IMAGES",
 *       "SECURITY"
 *     ],
 *     description: "Hardened base image with premium support",
 *     operatingSystems: [
 *       "Linux"
 *     ]
 *   },
 *   premiumRepository: {
 *     createdAt: "2026-11-03T00:00:00Z",
 *     marketplaceProducts: [
 *       "prod-ad8EXAMPLE651"
 *     ],
 *     registryId: "123456789012",
 *     repositoryArn: "arn:aws:ecr-public::123456789012:premium-repository/my-premium-repository",
 *     repositoryName: "my-premium-repository",
 *     repositoryUri: "ecr-premium.aws.com/example-alias/my-premium-repository",
 *     state: "DRAFT"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreatePremiumRepositoryCommand extends command<CreatePremiumRepositoryCommandInput, CreatePremiumRepositoryCommandOutput>(
  _ep0,
  _mw0,
  "CreatePremiumRepository",
  CreatePremiumRepository$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreatePremiumRepositoryRequest;
      output: CreatePremiumRepositoryResponse;
    };
    sdk: {
      input: CreatePremiumRepositoryCommandInput;
      output: CreatePremiumRepositoryCommandOutput;
    };
  };
}
