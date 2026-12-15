// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetDeploymentRequest, GetDeploymentResponse } from "../models/models_0";
import { GetDeployment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDeploymentCommand}.
 */
export interface GetDeploymentCommandInput extends GetDeploymentRequest {}
/**
 * @public
 *
 * The output of {@link GetDeploymentCommand}.
 */
export interface GetDeploymentCommandOutput extends GetDeploymentResponse, __MetadataBearer {}

/**
 * <p>Retrieves a deployment for an environment of a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetDeploymentCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetDeploymentCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetDeploymentRequest
 *   AppName: "STRING_VALUE", // required
 *   EnvironmentName: "STRING_VALUE", // required
 *   DeploymentId: "STRING_VALUE", // required
 * };
 * const command = new GetDeploymentCommand(input);
 * const response = await client.send(command);
 * // { // GetDeploymentResponse
 * //   AppName: "STRING_VALUE", // required
 * //   DeploymentId: "STRING_VALUE", // required
 * //   DeploymentArn: "STRING_VALUE", // required
 * //   EnvironmentName: "STRING_VALUE", // required
 * //   SourceConfig: { // DeploymentSourceConfig Union: only one key present
 * //     GitSource: { // DeploymentGitSource
 * //       GitRef: "STRING_VALUE", // required
 * //       RepositoryUrl: "STRING_VALUE", // required
 * //       CommitId: "STRING_VALUE",
 * //       CommitMessage: "STRING_VALUE",
 * //       Author: "STRING_VALUE",
 * //     },
 * //     ManualUploadSource: { // DeploymentManualUploadSource
 * //       SourceUploadId: "STRING_VALUE", // required
 * //       SourceType: "SOURCE_CODE" || "PREBUILT_ARTIFACT", // required
 * //     },
 * //   },
 * //   Description: "STRING_VALUE",
 * //   Status: "QUEUED" || "IN_PROGRESS" || "SUCCEEDED" || "FAILED" || "EXPIRED" || "CANCELLED", // required
 * //   DomainName: "STRING_VALUE",
 * //   Aliases: [ // AliasSummaryList
 * //     { // AliasSummary
 * //       AliasName: "STRING_VALUE", // required
 * //       AliasArn: "STRING_VALUE", // required
 * //       Type: "ENVIRONMENT" || "BRANCH" || "PULL_REQUEST", // required
 * //       Url: "STRING_VALUE",
 * //       RoutingConfig: [ // RoutingConfig
 * //         { // RoutingConfigEntry
 * //           DeploymentId: "STRING_VALUE", // required
 * //           Weight: Number("int"), // required
 * //         },
 * //       ],
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   EnvironmentVariables: [ // EnvironmentVariableOutputList
 * //     { // EnvironmentVariableOutput
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE",
 * //       Type: "PLAINTEXT" || "SENSITIVE", // required
 * //       Comment: "STRING_VALUE",
 * //       SourceIntegrationArn: "STRING_VALUE",
 * //       Scope: "BUILD" || "RUNTIME" || "ALL" || "BACKEND",
 * //     },
 * //   ],
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   StartedAt: new Date("TIMESTAMP"),
 * //   EndedAt: new Date("TIMESTAMP"),
 * //   ExpiredAt: new Date("TIMESTAMP"),
 * //   StatusReason: "STRING_VALUE",
 * //   StatusReasonCode: "INTERNAL_SERVICE_ERROR" || "BUILD_FAILED" || "BUILD_TIMEOUT" || "OUTPUT_DIRECTORY_NOT_FOUND" || "GIT_CLONE_FAILED" || "SOURCE_DOWNLOAD_FAILED" || "CONFIG_RETRIEVAL_FAILED" || "BINDING_RESOLUTION_FAILED" || "RESOURCE_DELETED" || "COLLAPSED" || "AT_ACCOUNT_CONCURRENCY_LIMIT" || "OTHER_DEPLOYMENT_IN_PROGRESS" || "MIGRATION_FAILED" || "BRANCH_LIMIT_EXCEEDED" || "PUBLISHABLE_KEY_LIMIT_EXCEEDED" || "ROLE_NOT_ASSUMABLE",
 * //   SessionPolicy: "STRING_VALUE",
 * //   Branch: { // DeploymentBranch
 * //     BranchName: "STRING_VALUE", // required
 * //     BranchArn: "STRING_VALUE", // required
 * //     Backend: { // DeploymentBranchBackend
 * //       Url: "STRING_VALUE",
 * //       PublishableKeyId: "STRING_VALUE",
 * //     },
 * //   },
 * //   Backend: { // DeploymentBackend
 * //     MigrationsDirectory: "STRING_VALUE",
 * //     Auth: "STRING_VALUE",
 * //     Database: { // DatabaseConfig
 * //       MaxBackendCapacityUnits: Number("int"),
 * //       BackupRetentionDays: Number("int"),
 * //     },
 * //   },
 * //   Steps: { // DeploymentSteps
 * //     Build: { // BuildStep
 * //       Status: "NOT_STARTED" || "IN_PROGRESS" || "SUCCEEDED" || "FAILED", // required
 * //       StartedAt: new Date("TIMESTAMP"),
 * //       EndedAt: new Date("TIMESTAMP"),
 * //     },
 * //     Migration: { // MigrationStep
 * //       Status: "NOT_STARTED" || "IN_PROGRESS" || "SUCCEEDED" || "FAILED", // required
 * //       StartedAt: new Date("TIMESTAMP"),
 * //       EndedAt: new Date("TIMESTAMP"),
 * //       AppliedMigrationNames: [ // MigrationNameList
 * //         "STRING_VALUE",
 * //       ],
 * //       SkippedMigrationNames: [
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //     Deploy: { // DeployStep
 * //       Status: "NOT_STARTED" || "IN_PROGRESS" || "SUCCEEDED" || "FAILED", // required
 * //       StartedAt: new Date("TIMESTAMP"),
 * //       EndedAt: new Date("TIMESTAMP"),
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param GetDeploymentCommandInput - {@link GetDeploymentCommandInput}
 * @returns {@link GetDeploymentCommandOutput}
 * @see {@link GetDeploymentCommandInput} for command's `input` shape.
 * @see {@link GetDeploymentCommandOutput} for command's `response` shape.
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
export class GetDeploymentCommand extends command<GetDeploymentCommandInput, GetDeploymentCommandOutput>(
  _ep0,
  _mw0,
  "GetDeployment",
  GetDeployment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDeploymentRequest;
      output: GetDeploymentResponse;
    };
    sdk: {
      input: GetDeploymentCommandInput;
      output: GetDeploymentCommandOutput;
    };
  };
}
