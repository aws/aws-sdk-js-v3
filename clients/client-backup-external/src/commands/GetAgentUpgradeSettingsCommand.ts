// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetAgentUpgradeSettingsInput, GetAgentUpgradeSettingsOutput } from "../models/models_0";
import { GetAgentUpgradeSettings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetAgentUpgradeSettingsCommand}.
 */
export interface GetAgentUpgradeSettingsCommandInput extends GetAgentUpgradeSettingsInput {}
/**
 * @public
 *
 * The output of {@link GetAgentUpgradeSettingsCommand}.
 */
export interface GetAgentUpgradeSettingsCommandOutput extends GetAgentUpgradeSettingsOutput, __MetadataBearer {}

/**
 * Retrieves the current auto-upgrade settings for an appliance.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, GetAgentUpgradeSettingsCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, GetAgentUpgradeSettingsCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // GetAgentUpgradeSettingsInput
 *   ApplianceArn: "STRING_VALUE", // required
 * };
 * const command = new GetAgentUpgradeSettingsCommand(input);
 * const response = await client.send(command);
 * // { // GetAgentUpgradeSettingsOutput
 * //   EnableAutoUpgrade: true || false, // required
 * //   StartHourUtc: Number("int"),
 * //   EndHourUtc: Number("int"),
 * // };
 *
 * ```
 *
 * @param GetAgentUpgradeSettingsCommandInput - {@link GetAgentUpgradeSettingsCommandInput}
 * @returns {@link GetAgentUpgradeSettingsCommandOutput}
 * @see {@link GetAgentUpgradeSettingsCommandInput} for command's `input` shape.
 * @see {@link GetAgentUpgradeSettingsCommandOutput} for command's `response` shape.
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
export class GetAgentUpgradeSettingsCommand extends command<GetAgentUpgradeSettingsCommandInput, GetAgentUpgradeSettingsCommandOutput>(
  _ep0,
  _mw0,
  "GetAgentUpgradeSettings",
  GetAgentUpgradeSettings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetAgentUpgradeSettingsInput;
      output: GetAgentUpgradeSettingsOutput;
    };
    sdk: {
      input: GetAgentUpgradeSettingsCommandInput;
      output: GetAgentUpgradeSettingsCommandOutput;
    };
  };
}
