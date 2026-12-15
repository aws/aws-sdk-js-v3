// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateAppRequest, CreateAppResponse } from "../models/models_0";
import { CreateApp$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateAppCommand}.
 */
export interface CreateAppCommandInput extends CreateAppRequest {}
/**
 * @public
 *
 * The output of {@link CreateAppCommand}.
 */
export interface CreateAppCommandOutput extends CreateAppResponse, __MetadataBearer {}

/**
 * <p>Creates a new Amplify Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, CreateAppCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, CreateAppCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // CreateAppRequest
 *   AppName: "STRING_VALUE", // required
 *   SourceConfig: { // AppSourceConfigRequest Union: only one key present
 *     GitHubSource: { // AppGitHubSourceRequest
 *       RepositoryUrl: "STRING_VALUE", // required
 *       ProductionBranch: "STRING_VALUE", // required
 *     },
 *     GitLabSource: { // AppGitLabSourceRequest
 *       RepositoryUrl: "STRING_VALUE", // required
 *       Owner: "STRING_VALUE", // required
 *       ProductionBranch: "STRING_VALUE", // required
 *     },
 *   },
 *   Web: { // AppWebConfigRequest
 *     BuildConfig: { // AppBuildConfigRequest
 *       InstallCommand: "STRING_VALUE",
 *       BuildCommand: "STRING_VALUE",
 *       RootDirectory: "STRING_VALUE",
 *       OutputDirectory: "STRING_VALUE",
 *     },
 *   },
 *   Backend: { // AppBackendRequest
 *     MigrationsDirectory: "STRING_VALUE",
 *   },
 *   DefaultEnvironmentsConfiguration: [ // DefaultEnvironmentsConfiguration // required
 *     { // DefaultEnvironmentConfiguration
 *       EnvironmentType: "PRODUCTION" || "PREVIEW", // required
 *       EnvironmentPermissionsConfig: { // EnvironmentPermissionsConfigRequest
 *         ExecutionRoleArn: "STRING_VALUE", // required
 *         PermissionMode: "SCOPED" || "FULL",
 *       },
 *       EnvironmentNetworkConfig: { // EnvironmentNetworkConfigRequest
 *         BuildNetworkConnectorArn: "STRING_VALUE",
 *         ComputeNetworkConnectorArn: "STRING_VALUE",
 *       },
 *       Backend: { // EnvironmentBackendConfigRequest
 *         Auth: "STRING_VALUE",
 *         Database: { // DatabaseConfigRequest
 *           MaxBackendCapacityUnits: Number("int"),
 *           BackupRetentionDays: Number("int"),
 *         },
 *       },
 *     },
 *   ],
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateAppCommand(input);
 * const response = await client.send(command);
 * // { // CreateAppResponse
 * //   AppArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateAppCommandInput - {@link CreateAppCommandInput}
 * @returns {@link CreateAppCommandOutput}
 * @see {@link CreateAppCommandInput} for command's `input` shape.
 * @see {@link CreateAppCommandOutput} for command's `response` shape.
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
export class CreateAppCommand extends command<CreateAppCommandInput, CreateAppCommandOutput>(
  _ep0,
  _mw0,
  "CreateApp",
  CreateApp$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateAppRequest;
      output: CreateAppResponse;
    };
    sdk: {
      input: CreateAppCommandInput;
      output: CreateAppCommandOutput;
    };
  };
}
