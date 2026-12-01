// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDeploymentsForAppRequest, ListDeploymentsForAppResponse } from "../models/models_0";
import { ListDeploymentsForApp$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDeploymentsForAppCommand}.
 */
export interface ListDeploymentsForAppCommandInput extends ListDeploymentsForAppRequest {}
/**
 * @public
 *
 * The output of {@link ListDeploymentsForAppCommand}.
 */
export interface ListDeploymentsForAppCommandOutput extends ListDeploymentsForAppResponse, __MetadataBearer {}

/**
 * <p>Returns a list of the deployments for a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListDeploymentsForAppCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListDeploymentsForAppCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListDeploymentsForAppRequest
 *   AppName: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListDeploymentsForAppCommand(input);
 * const response = await client.send(command);
 * // { // ListDeploymentsForAppResponse
 * //   Deployments: [ // DeploymentSummaryList // required
 * //     { // DeploymentSummary
 * //       AppName: "STRING_VALUE",
 * //       DeploymentId: "STRING_VALUE", // required
 * //       DeploymentArn: "STRING_VALUE", // required
 * //       EnvironmentName: "STRING_VALUE", // required
 * //       Status: "QUEUED" || "IN_PROGRESS" || "SUCCEEDED" || "FAILED" || "EXPIRED" || "CANCELLED", // required
 * //       SourceConfig: { // DeploymentSourceConfig Union: only one key present
 * //         GitSource: { // DeploymentGitSource
 * //           GitRef: "STRING_VALUE", // required
 * //           RepositoryUrl: "STRING_VALUE", // required
 * //           CommitId: "STRING_VALUE",
 * //           CommitMessage: "STRING_VALUE",
 * //           Author: "STRING_VALUE",
 * //         },
 * //         ManualUploadSource: { // DeploymentManualUploadSource
 * //           SourceUploadId: "STRING_VALUE", // required
 * //           SourceType: "SOURCE_CODE" || "PREBUILT_ARTIFACT", // required
 * //         },
 * //       },
 * //       Description: "STRING_VALUE",
 * //       DomainName: "STRING_VALUE",
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       StartedAt: new Date("TIMESTAMP"),
 * //       EndedAt: new Date("TIMESTAMP"),
 * //       ExpiredAt: new Date("TIMESTAMP"),
 * //       StatusReason: "STRING_VALUE",
 * //       StatusReasonCode: "INTERNAL_SERVICE_ERROR" || "BUILD_FAILED" || "BUILD_TIMEOUT" || "OUTPUT_DIRECTORY_NOT_FOUND" || "GIT_CLONE_FAILED" || "SOURCE_DOWNLOAD_FAILED" || "CONFIG_RETRIEVAL_FAILED" || "BINDING_RESOLUTION_FAILED" || "RESOURCE_DELETED" || "COLLAPSED" || "AT_ACCOUNT_CONCURRENCY_LIMIT" || "OTHER_DEPLOYMENT_IN_PROGRESS" || "MIGRATION_FAILED" || "BRANCH_LIMIT_EXCEEDED" || "PUBLISHABLE_KEY_LIMIT_EXCEEDED" || "ROLE_NOT_ASSUMABLE",
 * //       BranchName: "STRING_VALUE",
 * //       BranchArn: "STRING_VALUE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDeploymentsForAppCommandInput - {@link ListDeploymentsForAppCommandInput}
 * @returns {@link ListDeploymentsForAppCommandOutput}
 * @see {@link ListDeploymentsForAppCommandInput} for command's `input` shape.
 * @see {@link ListDeploymentsForAppCommandOutput} for command's `response` shape.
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
export class ListDeploymentsForAppCommand extends command<ListDeploymentsForAppCommandInput, ListDeploymentsForAppCommandOutput>(
  _ep0,
  _mw0,
  "ListDeploymentsForApp",
  ListDeploymentsForApp$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDeploymentsForAppRequest;
      output: ListDeploymentsForAppResponse;
    };
    sdk: {
      input: ListDeploymentsForAppCommandInput;
      output: ListDeploymentsForAppCommandOutput;
    };
  };
}
