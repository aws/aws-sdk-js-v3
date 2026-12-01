// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateEnvironmentRequest, CreateEnvironmentResponse } from "../models/models_0";
import { CreateEnvironment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateEnvironmentCommand}.
 */
export interface CreateEnvironmentCommandInput extends CreateEnvironmentRequest {}
/**
 * @public
 *
 * The output of {@link CreateEnvironmentCommand}.
 */
export interface CreateEnvironmentCommandOutput extends CreateEnvironmentResponse, __MetadataBearer {}

/**
 * <p>Creates an environment for a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, CreateEnvironmentCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, CreateEnvironmentCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // CreateEnvironmentRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   EnvironmentRoleArn: "STRING_VALUE", // required
 *   EnvironmentRolePermissionMode: "SCOPED" || "FULL",
 *   SourceConfig: { // EnvironmentSourceConfigRequest Union: only one key present
 *     GitSource: { // EnvironmentGitSourceRequest
 *       BranchMatchPatterns: [ // BranchMatchPatterns // required
 *         "STRING_VALUE",
 *       ],
 *       DeploymentTriggerEvents: [ // DeploymentTriggerEvents
 *         "PUSH" || "PULL_REQUEST" || "FORK_PULL_REQUEST",
 *       ],
 *     },
 *   },
 *   GradualRolloutConfig: { // GradualRolloutConfig Union: only one key present
 *     PresetConfig: { // PresetConfig
 *       Preset: "ALL_AT_ONCE" || "CANARY_10_PERCENT_5_MINUTES" || "CANARY_10_PERCENT_15_MINUTES" || "CANARY_10_PERCENT_30_MINUTES" || "LINEAR_10_PERCENT_EVERY_1_MINUTE" || "LINEAR_10_PERCENT_EVERY_3_MINUTES" || "LINEAR_10_PERCENT_EVERY_10_MINUTES", // required
 *     },
 *   },
 *   Tags: { // TagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   Web: { // EnvironmentWebConfigRequest
 *     EnvironmentAliasConfig: { // EnvironmentAliasConfig
 *       RoutingMode: "AUTO_ROUTE_TO_LATEST" || "MANUAL",
 *     },
 *     SkewProtectionConfig: { // SkewProtectionConfig
 *       Status: "ENABLED" || "DISABLED",
 *       CookieMaxAgeSeconds: Number("int"),
 *     },
 *   },
 *   NetworkConfig: { // EnvironmentNetworkConfigRequest
 *     BuildNetworkConnectorArn: "STRING_VALUE",
 *     ComputeNetworkConnectorArn: "STRING_VALUE",
 *   },
 *   Backend: { // EnvironmentBackendConfigRequest
 *     Auth: "STRING_VALUE",
 *     Database: { // DatabaseConfigRequest
 *       MaxBackendCapacityUnits: Number("int"),
 *       BackupRetentionDays: Number("int"),
 *     },
 *   },
 * };
 * const command = new CreateEnvironmentCommand(input);
 * const response = await client.send(command);
 * // { // CreateEnvironmentResponse
 * //   EnvironmentArn: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateEnvironmentCommandInput - {@link CreateEnvironmentCommandInput}
 * @returns {@link CreateEnvironmentCommandOutput}
 * @see {@link CreateEnvironmentCommandInput} for command's `input` shape.
 * @see {@link CreateEnvironmentCommandOutput} for command's `response` shape.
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
export class CreateEnvironmentCommand extends command<CreateEnvironmentCommandInput, CreateEnvironmentCommandOutput>(
  _ep0,
  _mw0,
  "CreateEnvironment",
  CreateEnvironment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateEnvironmentRequest;
      output: CreateEnvironmentResponse;
    };
    sdk: {
      input: CreateEnvironmentCommandInput;
      output: CreateEnvironmentCommandOutput;
    };
  };
}
