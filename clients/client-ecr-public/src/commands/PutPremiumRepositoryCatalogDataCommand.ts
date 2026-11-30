// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  PutPremiumRepositoryCatalogDataRequest,
  PutPremiumRepositoryCatalogDataResponse,
} from "../models/models_0";
import { PutPremiumRepositoryCatalogData$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutPremiumRepositoryCatalogDataCommand}.
 */
export interface PutPremiumRepositoryCatalogDataCommandInput extends PutPremiumRepositoryCatalogDataRequest {}
/**
 * @public
 *
 * The output of {@link PutPremiumRepositoryCatalogDataCommand}.
 */
export interface PutPremiumRepositoryCatalogDataCommandOutput extends PutPremiumRepositoryCatalogDataResponse, __MetadataBearer {}

/**
 * <p>Updates the catalog data for a premium repository. Fields that you include replace the
 *          stored values, and fields that you leave out aren't changed. A premium repository is listed
 *          in the Amazon ECR Public Gallery when it's <code>AVAILABLE</code> and at least one of its Amazon Web Services Marketplace
 *          products is public.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, PutPremiumRepositoryCatalogDataCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, PutPremiumRepositoryCatalogDataCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // PutPremiumRepositoryCatalogDataRequest
 *   registryId: "STRING_VALUE",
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
 * };
 * const command = new PutPremiumRepositoryCatalogDataCommand(input);
 * const response = await client.send(command);
 * // { // PutPremiumRepositoryCatalogDataResponse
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
 * @param PutPremiumRepositoryCatalogDataCommandInput - {@link PutPremiumRepositoryCatalogDataCommandInput}
 * @returns {@link PutPremiumRepositoryCatalogDataCommandOutput}
 * @see {@link PutPremiumRepositoryCatalogDataCommandInput} for command's `input` shape.
 * @see {@link PutPremiumRepositoryCatalogDataCommandOutput} for command's `response` shape.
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
 * @example To set the catalog data for a premium repository
 * ```javascript
 * // This example sets the catalog data for the premium repository my-premium-repository. The new catalog data replaces the existing catalog data.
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
 *   repositoryName: "my-premium-repository"
 * };
 * const command = new PutPremiumRepositoryCatalogDataCommand(input);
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
export class PutPremiumRepositoryCatalogDataCommand extends command<PutPremiumRepositoryCatalogDataCommandInput, PutPremiumRepositoryCatalogDataCommandOutput>(
  _ep0,
  _mw0,
  "PutPremiumRepositoryCatalogData",
  PutPremiumRepositoryCatalogData$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutPremiumRepositoryCatalogDataRequest;
      output: PutPremiumRepositoryCatalogDataResponse;
    };
    sdk: {
      input: PutPremiumRepositoryCatalogDataCommandInput;
      output: PutPremiumRepositoryCatalogDataCommandOutput;
    };
  };
}
