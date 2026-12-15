// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAgentDownloadInput, GetAgentDownloadOutput } from "../models/models_0";
import { GetAgentDownload$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAgentDownloadCommand}.
 */
export interface GetAgentDownloadCommandInput extends GetAgentDownloadInput {}
/**
 * @public
 *
 * The output of {@link GetAgentDownloadCommand}.
 */
export interface GetAgentDownloadCommandOutput extends GetAgentDownloadOutput, __MetadataBearer {}

/**
 * Returns the agent installer download URL and version for the specified appliance and platform.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, GetAgentDownloadCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, GetAgentDownloadCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // GetAgentDownloadInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   Platform: "WINDOWS" || "LINUX_RPM" || "LINUX_SUSE_RPM" || "LINUX_DEB" || "LINUX_SCRIPT", // required
 * };
 * const command = new GetAgentDownloadCommand(input);
 * const response = await client.send(command);
 * // { // GetAgentDownloadOutput
 * //   AgentDownloadUrl: "STRING_VALUE", // required
 * //   AgentVersion: "STRING_VALUE", // required
 * //   SigningCertificateDownloadUrl: "STRING_VALUE",
 * //   AgentCertificateBundleDownloadUrl: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetAgentDownloadCommandInput - {@link GetAgentDownloadCommandInput}
 * @returns {@link GetAgentDownloadCommandOutput}
 * @see {@link GetAgentDownloadCommandInput} for command's `input` shape.
 * @see {@link GetAgentDownloadCommandOutput} for command's `response` shape.
 * @see {@link BackupExternalClientResolvedConfig | config} for BackupExternalClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The request was denied because you do not have permission to perform the requested operation.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the specified resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  The request failed because of an internal server error.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because the request rate is too high.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request contains invalid parameters.
 *
 * @throws {@link BackupExternalServiceException}
 * <p>Base exception class for all service exceptions from BackupExternal service.</p>
 *
 *
 * @public
 */
export class GetAgentDownloadCommand extends command<GetAgentDownloadCommandInput, GetAgentDownloadCommandOutput>(
  _ep0,
  _mw0,
  "GetAgentDownload",
  GetAgentDownload$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAgentDownloadInput;
      output: GetAgentDownloadOutput;
    };
    sdk: {
      input: GetAgentDownloadCommandInput;
      output: GetAgentDownloadCommandOutput;
    };
  };
}
