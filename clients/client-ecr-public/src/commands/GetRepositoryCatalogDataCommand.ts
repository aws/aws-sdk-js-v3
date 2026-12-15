// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetRepositoryCatalogDataRequest, GetRepositoryCatalogDataResponse } from "../models/models_0";
import { GetRepositoryCatalogData$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetRepositoryCatalogDataCommand}.
 */
export interface GetRepositoryCatalogDataCommandInput extends GetRepositoryCatalogDataRequest {}
/**
 * @public
 *
 * The output of {@link GetRepositoryCatalogDataCommand}.
 */
export interface GetRepositoryCatalogDataCommandOutput extends GetRepositoryCatalogDataResponse, __MetadataBearer {}

/**
 * <p>Retrieve catalog metadata for a repository in a public registry. This metadata is
 *          displayed publicly in the Amazon ECR Public Gallery.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, GetRepositoryCatalogDataCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, GetRepositoryCatalogDataCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // GetRepositoryCatalogDataRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 * };
 * const command = new GetRepositoryCatalogDataCommand(input);
 * const response = await client.send(command);
 * // { // GetRepositoryCatalogDataResponse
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
 * @param GetRepositoryCatalogDataCommandInput - {@link GetRepositoryCatalogDataCommandInput}
 * @returns {@link GetRepositoryCatalogDataCommandOutput}
 * @see {@link GetRepositoryCatalogDataCommandInput} for command's `input` shape.
 * @see {@link GetRepositoryCatalogDataCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>The specified parameter is invalid. Review the available parameters for the API
 *          request.</p>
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
 * @public
 */
export class GetRepositoryCatalogDataCommand extends command<GetRepositoryCatalogDataCommandInput, GetRepositoryCatalogDataCommandOutput>(
  _ep0,
  _mw0,
  "GetRepositoryCatalogData",
  GetRepositoryCatalogData$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetRepositoryCatalogDataRequest;
      output: GetRepositoryCatalogDataResponse;
    };
    sdk: {
      input: GetRepositoryCatalogDataCommandInput;
      output: GetRepositoryCatalogDataCommandOutput;
    };
  };
}
