// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAppRequest, GetAppResponse } from "../models/models_0";
import { GetApp$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAppCommand}.
 */
export interface GetAppCommandInput extends GetAppRequest {}
/**
 * @public
 *
 * The output of {@link GetAppCommand}.
 */
export interface GetAppCommandOutput extends GetAppResponse, __MetadataBearer {}

/**
 * <p>Retrieves a Gen 3 app.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetAppCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetAppCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetAppRequest
 *   AppName: "STRING_VALUE", // required
 * };
 * const command = new GetAppCommand(input);
 * const response = await client.send(command);
 * // { // GetAppResponse
 * //   AppName: "STRING_VALUE", // required
 * //   AppArn: "STRING_VALUE", // required
 * //   SourceConfig: { // AppSourceConfig Union: only one key present
 * //     GitHubSource: { // AppGitHubSource
 * //       RepositoryUrl: "STRING_VALUE", // required
 * //     },
 * //     GitLabSource: { // AppGitLabSource
 * //       RepositoryUrl: "STRING_VALUE", // required
 * //       Owner: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   Web: { // AppWebConfig
 * //     BuildConfig: { // AppBuildConfig
 * //       InstallCommand: "STRING_VALUE", // required
 * //       BuildCommand: "STRING_VALUE", // required
 * //       RootDirectory: "STRING_VALUE",
 * //       OutputDirectory: "STRING_VALUE", // required
 * //     },
 * //   },
 * //   Backend: { // AppBackend
 * //     MigrationsDirectory: "STRING_VALUE",
 * //     Status: "READY" || "CREATING" || "DELETING" || "PAUSING" || "PAUSED" || "RESUMING",
 * //     DatabaseUsage: { // BackendDatabaseUsage
 * //       LastUsedAt: new Date("TIMESTAMP"),
 * //       MonthlyBackendCapacityUnitHours: Number("double"),
 * //     },
 * //   },
 * //   WafConfigs: [ // WafConfigList
 * //     { // WafConfig
 * //       WebAclArn: "STRING_VALUE",
 * //       WafStatus: "ASSOCIATING" || "ASSOCIATED" || "ASSOCIATION_FAILED" || "DISASSOCIATING" || "DISASSOCIATION_FAILED",
 * //       StatusReason: "STRING_VALUE",
 * //       StatusReasonCode: "WEBACL_NOT_FOUND" || "ASSOCIATION_LIMIT_EXCEEDED" || "FIREWALL_UPDATE_TIMEOUT" || "FIREWALL_UPDATE_FAILED" || "INTERNAL_ERROR",
 * //     },
 * //   ],
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetAppCommandInput - {@link GetAppCommandInput}
 * @returns {@link GetAppCommandOutput}
 * @see {@link GetAppCommandInput} for command's `input` shape.
 * @see {@link GetAppCommandOutput} for command's `response` shape.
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
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class GetAppCommand extends command<GetAppCommandInput, GetAppCommandOutput>(
  _ep0,
  _mw0,
  "GetApp",
  GetApp$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAppRequest;
      output: GetAppResponse;
    };
    sdk: {
      input: GetAppCommandInput;
      output: GetAppCommandOutput;
    };
  };
}
