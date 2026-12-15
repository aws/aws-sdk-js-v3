// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SetRepositoryStateRequest, SetRepositoryStateResponse } from "../models/models_0";
import { SetRepositoryState$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SetRepositoryStateCommand}.
 */
export interface SetRepositoryStateCommandInput extends SetRepositoryStateRequest {}
/**
 * @public
 *
 * The output of {@link SetRepositoryStateCommand}.
 */
export interface SetRepositoryStateCommandOutput extends SetRepositoryStateResponse, __MetadataBearer {}

/**
 * Sets the state of a premium repository. Use the state to control whether the repository is shown in the Amazon ECR Public Gallery. A
 * premium repository is listed in the Amazon ECR Public Gallery when it's `AVAILABLE` and at least one of its Amazon Web Services
 * Marketplace products is public.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, SetRepositoryStateCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, SetRepositoryStateCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // SetRepositoryStateRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 *   repositoryType: "FREE" || "PREMIUM", // required
 *   state: "DRAFT" || "AVAILABLE" || "HIDDEN", // required
 * };
 * const command = new SetRepositoryStateCommand(input);
 * const response = await client.send(command);
 * // { // SetRepositoryStateResponse
 * //   registryId: "STRING_VALUE",
 * //   repositoryName: "STRING_VALUE",
 * //   repositoryType: "FREE" || "PREMIUM",
 * //   state: "DRAFT" || "AVAILABLE" || "HIDDEN",
 * // };
 *
 * ```
 *
 * @param SetRepositoryStateCommandInput - {@link SetRepositoryStateCommandInput}
 * @returns {@link SetRepositoryStateCommandOutput}
 * @see {@link SetRepositoryStateCommandInput} for command's `input` shape.
 * @see {@link SetRepositoryStateCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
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
 * @example To make a premium repository available
 * ```javascript
 * // This example moves the premium repository my-premium-repository from the DRAFT state to the AVAILABLE state.
 * const input = {
 *   repositoryName: "my-premium-repository",
 *   repositoryType: "PREMIUM",
 *   state: "AVAILABLE"
 * };
 * const command = new SetRepositoryStateCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   registryId: "123456789012",
 *   repositoryName: "my-premium-repository",
 *   repositoryType: "PREMIUM",
 *   state: "AVAILABLE"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class SetRepositoryStateCommand extends command<SetRepositoryStateCommandInput, SetRepositoryStateCommandOutput>(
  _ep0,
  _mw0,
  "SetRepositoryState",
  SetRepositoryState$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SetRepositoryStateRequest;
      output: SetRepositoryStateResponse;
    };
    sdk: {
      input: SetRepositoryStateCommandInput;
      output: SetRepositoryStateCommandOutput;
    };
  };
}
