// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  GetPremiumRepositoryCatalogDataRequest,
  GetPremiumRepositoryCatalogDataResponse,
} from "../models/models_0";
import { GetPremiumRepositoryCatalogData$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetPremiumRepositoryCatalogDataCommand}.
 */
export interface GetPremiumRepositoryCatalogDataCommandInput extends GetPremiumRepositoryCatalogDataRequest {}
/**
 * @public
 *
 * The output of {@link GetPremiumRepositoryCatalogDataCommand}.
 */
export interface GetPremiumRepositoryCatalogDataCommandOutput extends GetPremiumRepositoryCatalogDataResponse, __MetadataBearer {}

/**
 * <p>Retrieves the catalog data that's associated with a premium repository.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, GetPremiumRepositoryCatalogDataCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, GetPremiumRepositoryCatalogDataCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // GetPremiumRepositoryCatalogDataRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 * };
 * const command = new GetPremiumRepositoryCatalogDataCommand(input);
 * const response = await client.send(command);
 * // { // GetPremiumRepositoryCatalogDataResponse
 * //   registryId: "STRING_VALUE",
 * //   repositoryName: "STRING_VALUE",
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
 * @param GetPremiumRepositoryCatalogDataCommandInput - {@link GetPremiumRepositoryCatalogDataCommandInput}
 * @returns {@link GetPremiumRepositoryCatalogDataCommandOutput}
 * @see {@link GetPremiumRepositoryCatalogDataCommandInput} for command's `input` shape.
 * @see {@link GetPremiumRepositoryCatalogDataCommandOutput} for command's `response` shape.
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
 * @throws {@link RepositoryCatalogDataNotFoundException} (client fault)
 *  <p>The repository catalog data doesn't exist. Use <code>PutRepositoryCatalogData</code> or
 *          <code>PutPremiumRepositoryCatalogData</code> to set the catalog data for the
 *          repository.</p>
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
 * @example To get the catalog data for a premium repository
 * ```javascript
 * // This example gets the catalog data for the premium repository my-premium-repository.
 * const input = {
 *   repositoryName: "my-premium-repository"
 * };
 * const command = new GetPremiumRepositoryCatalogDataCommand(input);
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
 *   registryId: "123456789012",
 *   repositoryName: "my-premium-repository"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetPremiumRepositoryCatalogDataCommand extends command<GetPremiumRepositoryCatalogDataCommandInput, GetPremiumRepositoryCatalogDataCommandOutput>(
  _ep0,
  _mw0,
  "GetPremiumRepositoryCatalogData",
  GetPremiumRepositoryCatalogData$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetPremiumRepositoryCatalogDataRequest;
      output: GetPremiumRepositoryCatalogDataResponse;
    };
    sdk: {
      input: GetPremiumRepositoryCatalogDataCommandInput;
      output: GetPremiumRepositoryCatalogDataCommandOutput;
    };
  };
}
