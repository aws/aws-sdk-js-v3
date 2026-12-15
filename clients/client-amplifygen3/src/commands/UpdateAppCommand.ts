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
 * Updates a Gen 3 app.
 *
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
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * The request conflicts with the current state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * An internal error occurred. Retry the request.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource was not found.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The request would exceed a service quota for your account.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate exceeds the allowed limit.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The request contains invalid parameters or is otherwise malformed.
 *
 * @throws {@link AmplifyGen3ServiceException}
 *
 * Base exception class for all service exceptions from AmplifyGen3 service.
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
