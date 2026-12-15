// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateAppRequest, UpdateAppResponse } from "../models/models_0";
import { UpdateApp$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateAppCommand}.
 */
export interface UpdateAppCommandInput extends UpdateAppRequest {}
/**
 * @public
 *
 * The output of {@link UpdateAppCommand}.
 */
export interface UpdateAppCommandOutput extends UpdateAppResponse, __MetadataBearer {}

/**
 * <p>Updates a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, UpdateAppCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, UpdateAppCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // UpdateAppRequest
 *   AppName: "STRING_VALUE", // required
 *   SourceConfig: { // AppUpdateSourceConfigRequest Union: only one key present
 *     GitHubSource: { // AppUpdateGitHubSourceRequest
 *       RepositoryUrl: "STRING_VALUE", // required
 *     },
 *     GitLabSource: { // AppUpdateGitLabSourceRequest
 *       RepositoryUrl: "STRING_VALUE", // required
 *       Owner: "STRING_VALUE", // required
 *     },
 *     NoSource: {},
 *   },
 *   Web: { // AppUpdateWebConfigRequest
 *     BuildConfig: { // AppUpdateBuildConfigRequest
 *       InstallCommand: "STRING_VALUE",
 *       BuildCommand: "STRING_VALUE",
 *       RootDirectory: "STRING_VALUE",
 *       OutputDirectory: "STRING_VALUE",
 *     },
 *   },
 *   Backend: { // AppBackendRequest
 *     MigrationsDirectory: "STRING_VALUE",
 *   },
 * };
 * const command = new UpdateAppCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateAppCommandInput - {@link UpdateAppCommandInput}
 * @returns {@link UpdateAppCommandOutput}
 * @see {@link UpdateAppCommandInput} for command's `input` shape.
 * @see {@link UpdateAppCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota for your account.</p>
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
export class UpdateAppCommand extends command<UpdateAppCommandInput, UpdateAppCommandOutput>(
  _ep0,
  _mw0,
  "UpdateApp",
  UpdateApp$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateAppRequest;
      output: {};
    };
    sdk: {
      input: UpdateAppCommandInput;
      output: UpdateAppCommandOutput;
    };
  };
}
