// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeEntitledRepositoriesRequest, DescribeEntitledRepositoriesResponse } from "../models/models_0";
import { DescribeEntitledRepositories$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeEntitledRepositoriesCommand}.
 */
export interface DescribeEntitledRepositoriesCommandInput extends DescribeEntitledRepositoriesRequest {}
/**
 * @public
 *
 * The output of {@link DescribeEntitledRepositoriesCommand}.
 */
export interface DescribeEntitledRepositoriesCommandOutput extends DescribeEntitledRepositoriesResponse, __MetadataBearer {}

/**
 * <p>Returns the premium repositories that you're entitled to through your active Amazon Web Services Marketplace
 *          purchases. Amazon ECR looks up your purchases by calling the Amazon Web Services Marketplace <code>SearchAgreements</code>
 *          operation on your behalf, so you need permission for the
 *          <code>aws-marketplace:SearchAgreements</code> action in addition to
 *          <code>ecr-public:DescribeEntitledRepositories</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, DescribeEntitledRepositoriesCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, DescribeEntitledRepositoriesCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // DescribeEntitledRepositoriesRequest
 *   nextToken: "STRING_VALUE",
 *   maxResults: Number("int"),
 * };
 * const command = new DescribeEntitledRepositoriesCommand(input);
 * const response = await client.send(command);
 * // { // DescribeEntitledRepositoriesResponse
 * //   repositories: [ // EntitledRepositoryList // required
 * //     { // EntitledRepository
 * //       registryAlias: "STRING_VALUE",
 * //       repositoryName: "STRING_VALUE",
 * //       repositoryArn: "STRING_VALUE",
 * //       repositoryUri: "STRING_VALUE",
 * //       state: "DRAFT" || "AVAILABLE" || "HIDDEN",
 * //       entitledViaProductId: "STRING_VALUE",
 * //       registryDisplayName: "STRING_VALUE",
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeEntitledRepositoriesCommandInput - {@link DescribeEntitledRepositoriesCommandInput}
 * @returns {@link DescribeEntitledRepositoriesCommandOutput}
 * @see {@link DescribeEntitledRepositoriesCommandInput} for command's `input` shape.
 * @see {@link DescribeEntitledRepositoriesCommandOutput} for command's `response` shape.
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
 * @example To list the premium repositories you're entitled to
 * ```javascript
 * // This example lists the premium repositories that you're entitled to through active AWS Marketplace purchases.
 * const input = { /* empty *\/ };
 * const command = new DescribeEntitledRepositoriesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   repositories: [
 *     {
 *       entitledViaProductId: "prod-ad8EXAMPLE651",
 *       registryAlias: "example-alias",
 *       registryDisplayName: "Example Publisher",
 *       repositoryArn: "arn:aws:ecr-public:::entitled-repository/example-alias/my-premium-repository",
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
export class DescribeEntitledRepositoriesCommand extends command<DescribeEntitledRepositoriesCommandInput, DescribeEntitledRepositoriesCommandOutput>(
  _ep0,
  _mw0,
  "DescribeEntitledRepositories",
  DescribeEntitledRepositories$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeEntitledRepositoriesRequest;
      output: DescribeEntitledRepositoriesResponse;
    };
    sdk: {
      input: DescribeEntitledRepositoriesCommandInput;
      output: DescribeEntitledRepositoriesCommandOutput;
    };
  };
}
