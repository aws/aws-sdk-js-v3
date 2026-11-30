// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DisassociateRepositoriesRequest, DisassociateRepositoriesResponse } from "../models/models_0";
import { DisassociateRepositories$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DisassociateRepositoriesCommand}.
 */
export interface DisassociateRepositoriesCommandInput extends DisassociateRepositoriesRequest {}
/**
 * @public
 *
 * The output of {@link DisassociateRepositoriesCommand}.
 */
export interface DisassociateRepositoriesCommandOutput extends DisassociateRepositoriesResponse, __MetadataBearer {}

/**
 * <p>Removes the association between two repositories in a public registry. One repository
 *          must be <code>FREE</code> and the other must be <code>PREMIUM</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, DisassociateRepositoriesCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, DisassociateRepositoriesCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // DisassociateRepositoriesRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 *   repositoryType: "FREE" || "PREMIUM", // required
 *   associatedRepositoryName: "STRING_VALUE", // required
 *   associatedRepositoryType: "FREE" || "PREMIUM", // required
 * };
 * const command = new DisassociateRepositoriesCommand(input);
 * const response = await client.send(command);
 * // { // DisassociateRepositoriesResponse
 * //   registryId: "STRING_VALUE",
 * //   repositoryName: "STRING_VALUE",
 * //   repositoryType: "FREE" || "PREMIUM",
 * //   associatedRepositoryName: "STRING_VALUE",
 * //   associatedRepositoryType: "FREE" || "PREMIUM",
 * // };
 *
 * ```
 *
 * @param DisassociateRepositoriesCommandInput - {@link DisassociateRepositoriesCommandInput}
 * @returns {@link DisassociateRepositoriesCommandOutput}
 * @see {@link DisassociateRepositoriesCommandInput} for command's `input` shape.
 * @see {@link DisassociateRepositoriesCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link AssociationNotFoundException} (client fault)
 *  <p>The specified repositories aren't associated. Check the repository names and types, and
 *          use <code>DescribePremiumRepositories</code> or <code>DescribeRepositories</code> to check
 *          the current association.</p>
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
 * @example To disassociate a free repository from a premium repository
 * ```javascript
 * // This example removes the association between the premium repository my-premium-repository and the free repository my-free-repository.
 * const input = {
 *   associatedRepositoryName: "my-free-repository",
 *   associatedRepositoryType: "FREE",
 *   repositoryName: "my-premium-repository",
 *   repositoryType: "PREMIUM"
 * };
 * const command = new DisassociateRepositoriesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   associatedRepositoryName: "my-free-repository",
 *   associatedRepositoryType: "FREE",
 *   registryId: "123456789012",
 *   repositoryName: "my-premium-repository",
 *   repositoryType: "PREMIUM"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DisassociateRepositoriesCommand extends command<DisassociateRepositoriesCommandInput, DisassociateRepositoriesCommandOutput>(
  _ep0,
  _mw0,
  "DisassociateRepositories",
  DisassociateRepositories$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DisassociateRepositoriesRequest;
      output: DisassociateRepositoriesResponse;
    };
    sdk: {
      input: DisassociateRepositoriesCommandInput;
      output: DisassociateRepositoriesCommandOutput;
    };
  };
}
