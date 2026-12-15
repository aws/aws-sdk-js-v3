// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutAgentUpgradeSettingsInput, PutAgentUpgradeSettingsOutput } from "../models/models_0";
import { PutAgentUpgradeSettings$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutAgentUpgradeSettingsCommand}.
 */
export interface PutAgentUpgradeSettingsCommandInput extends PutAgentUpgradeSettingsInput {}
/**
 * @public
 *
 * The output of {@link PutAgentUpgradeSettingsCommand}.
 */
export interface PutAgentUpgradeSettingsCommandOutput extends PutAgentUpgradeSettingsOutput, __MetadataBearer {}

/**
 * Configures per-appliance daily auto-upgrade settings.
 *
 * When `EnableAutoUpgrade` is true, `StartHourUtc` and `EndHourUtc` are required and define
 * the daily UTC window during which the appliance may be upgraded automatically.
 * The upgrade fires once daily at a random time within the configured window.
 *
 * Validation rules:
 * - If EnableAutoUpgrade=true, StartHourUtc and EndHourUtc MUST both be provided.
 * - If EnableAutoUpgrade=false, StartHourUtc and EndHourUtc are ignored.
 * - Wrap-around is supported (e.g., StartHourUtc=22, EndHourUtc=4 means 10pm-4am UTC).
 * - Window must be ≥1 hour (StartHourUtc != EndHourUtc).
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, PutAgentUpgradeSettingsCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, PutAgentUpgradeSettingsCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // PutAgentUpgradeSettingsInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   EnableAutoUpgrade: true || false, // required
 *   StartHourUtc: Number("int"),
 *   EndHourUtc: Number("int"),
 * };
 * const command = new PutAgentUpgradeSettingsCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutAgentUpgradeSettingsCommandInput - {@link PutAgentUpgradeSettingsCommandInput}
 * @returns {@link PutAgentUpgradeSettingsCommandOutput}
 * @see {@link PutAgentUpgradeSettingsCommandInput} for command's `input` shape.
 * @see {@link PutAgentUpgradeSettingsCommandOutput} for command's `response` shape.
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
export class PutAgentUpgradeSettingsCommand extends command<PutAgentUpgradeSettingsCommandInput, PutAgentUpgradeSettingsCommandOutput>(
  _ep0,
  _mw0,
  "PutAgentUpgradeSettings",
  PutAgentUpgradeSettings$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutAgentUpgradeSettingsInput;
      output: {};
    };
    sdk: {
      input: PutAgentUpgradeSettingsCommandInput;
      output: PutAgentUpgradeSettingsCommandOutput;
    };
  };
}
