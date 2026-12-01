// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  AcceptForkPullRequestDeploymentRequest,
  AcceptForkPullRequestDeploymentResponse,
} from "../models/models_0";
import { AcceptForkPullRequestDeployment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AcceptForkPullRequestDeploymentCommand}.
 */
export interface AcceptForkPullRequestDeploymentCommandInput extends AcceptForkPullRequestDeploymentRequest {}
/**
 * @public
 *
 * The output of {@link AcceptForkPullRequestDeploymentCommand}.
 */
export interface AcceptForkPullRequestDeploymentCommandOutput extends AcceptForkPullRequestDeploymentResponse, __MetadataBearer {}

/**
 * <p>Accepts a deployment for a specific commit from a forked-repository pull request. Each commit must be accepted before it can be deployed to a preview environment.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, AcceptForkPullRequestDeploymentCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, AcceptForkPullRequestDeploymentCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // AcceptForkPullRequestDeploymentRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   CommitSha: "STRING_VALUE", // required
 *   PullRequestNumber: "STRING_VALUE",
 * };
 * const command = new AcceptForkPullRequestDeploymentCommand(input);
 * const response = await client.send(command);
 * // { // AcceptForkPullRequestDeploymentResponse
 * //   Outcome: "ACCEPTED" || "ALREADY_ACCEPTED", // required
 * // };
 *
 * ```
 *
 * @param AcceptForkPullRequestDeploymentCommandInput - {@link AcceptForkPullRequestDeploymentCommandInput}
 * @returns {@link AcceptForkPullRequestDeploymentCommandOutput}
 * @see {@link AcceptForkPullRequestDeploymentCommandInput} for command's `input` shape.
 * @see {@link AcceptForkPullRequestDeploymentCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class AcceptForkPullRequestDeploymentCommand extends command<AcceptForkPullRequestDeploymentCommandInput, AcceptForkPullRequestDeploymentCommandOutput>(
  _ep0,
  _mw0,
  "AcceptForkPullRequestDeployment",
  AcceptForkPullRequestDeployment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AcceptForkPullRequestDeploymentRequest;
      output: AcceptForkPullRequestDeploymentResponse;
    };
    sdk: {
      input: AcceptForkPullRequestDeploymentCommandInput;
      output: AcceptForkPullRequestDeploymentCommandOutput;
    };
  };
}
