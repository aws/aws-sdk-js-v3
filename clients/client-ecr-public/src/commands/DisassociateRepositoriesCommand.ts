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
 * Removes the association between two repositories in a public registry. One repository must be `FREE` and the other must be `PREMIUM`.
 *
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
 *
 * The specified repositories aren't associated. Check the repository names and types, and use `DescribePremiumRepositories` or
 * `DescribeRepositories` to check the current association.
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
