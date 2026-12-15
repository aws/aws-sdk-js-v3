// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AssociateRepositoriesRequest, AssociateRepositoriesResponse } from "../models/models_0";
import { AssociateRepositories$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AssociateRepositoriesCommand}.
 */
export interface AssociateRepositoriesCommandInput extends AssociateRepositoriesRequest {}
/**
 * @public
 *
 * The output of {@link AssociateRepositoriesCommand}.
 */
export interface AssociateRepositoriesCommandOutput extends AssociateRepositoriesResponse, __MetadataBearer {}

/**
 * <p>Associates a repository with another repository of a different type in the same public
 *          registry, so that the Amazon ECR Public Gallery shows them side by side. One repository must be
 *          <code>FREE</code> and the other must be <code>PREMIUM</code>. Both repositories must
 *          already exist, and each repository can have at most one associated repository.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, AssociateRepositoriesCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, AssociateRepositoriesCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // AssociateRepositoriesRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 *   repositoryType: "FREE" || "PREMIUM", // required
 *   associatedRepositoryName: "STRING_VALUE", // required
 *   associatedRepositoryType: "FREE" || "PREMIUM", // required
 * };
 * const command = new AssociateRepositoriesCommand(input);
 * const response = await client.send(command);
 * // { // AssociateRepositoriesResponse
 * //   registryId: "STRING_VALUE",
 * //   repositoryName: "STRING_VALUE",
 * //   repositoryType: "FREE" || "PREMIUM",
 * //   associatedRepositoryName: "STRING_VALUE",
 * //   associatedRepositoryType: "FREE" || "PREMIUM",
 * // };
 *
 * ```
 *
 * @param AssociateRepositoriesCommandInput - {@link AssociateRepositoriesCommandInput}
 * @returns {@link AssociateRepositoriesCommandOutput}
 * @see {@link AssociateRepositoriesCommandInput} for command's `input` shape.
 * @see {@link AssociateRepositoriesCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link AssociationAlreadyExistsException} (client fault)
 *  <p>One of the specified repositories is already associated with another repository. A
 *          repository can have only one associated repository. Use
 *          <code>DisassociateRepositories</code> to remove the existing association, then try
 *          again.</p>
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
 * @example To associate a free repository with a premium repository
 * ```javascript
 * // This example associates the free repository my-free-repository with the premium repository my-premium-repository in your default registry.
 * const input = {
 *   associatedRepositoryName: "my-free-repository",
 *   associatedRepositoryType: "FREE",
 *   repositoryName: "my-premium-repository",
 *   repositoryType: "PREMIUM"
 * };
 * const command = new AssociateRepositoriesCommand(input);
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
export class AssociateRepositoriesCommand extends command<AssociateRepositoriesCommandInput, AssociateRepositoriesCommandOutput>(
  _ep0,
  _mw0,
  "AssociateRepositories",
  AssociateRepositories$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AssociateRepositoriesRequest;
      output: AssociateRepositoriesResponse;
    };
    sdk: {
      input: AssociateRepositoriesCommandInput;
      output: AssociateRepositoriesCommandOutput;
    };
  };
}
