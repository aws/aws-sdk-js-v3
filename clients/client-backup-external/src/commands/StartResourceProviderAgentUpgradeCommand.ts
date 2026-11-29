// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  StartResourceProviderAgentUpgradeInput,
  StartResourceProviderAgentUpgradeOutput,
} from "../models/models_0";
import { StartResourceProviderAgentUpgrade$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartResourceProviderAgentUpgradeCommand}.
 */
export interface StartResourceProviderAgentUpgradeCommandInput extends StartResourceProviderAgentUpgradeInput {}
/**
 * @public
 *
 * The output of {@link StartResourceProviderAgentUpgradeCommand}.
 */
export interface StartResourceProviderAgentUpgradeCommandOutput extends StartResourceProviderAgentUpgradeOutput, __MetadataBearer {}

/**
 * Starts an agent upgrade for the specified resource provider. Returns the date and time that the upgrade
 * started.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, StartResourceProviderAgentUpgradeCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, StartResourceProviderAgentUpgradeCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // StartResourceProviderAgentUpgradeInput
 *   Arn: "STRING_VALUE", // required
 * };
 * const command = new StartResourceProviderAgentUpgradeCommand(input);
 * const response = await client.send(command);
 * // { // StartResourceProviderAgentUpgradeOutput
 * //   UpgradeStartedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param StartResourceProviderAgentUpgradeCommandInput - {@link StartResourceProviderAgentUpgradeCommandInput}
 * @returns {@link StartResourceProviderAgentUpgradeCommandOutput}
 * @see {@link StartResourceProviderAgentUpgradeCommandInput} for command's `input` shape.
 * @see {@link StartResourceProviderAgentUpgradeCommandOutput} for command's `response` shape.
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
export class StartResourceProviderAgentUpgradeCommand extends command<StartResourceProviderAgentUpgradeCommandInput, StartResourceProviderAgentUpgradeCommandOutput>(
  _ep0,
  _mw0,
  "StartResourceProviderAgentUpgrade",
  StartResourceProviderAgentUpgrade$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartResourceProviderAgentUpgradeInput;
      output: StartResourceProviderAgentUpgradeOutput;
    };
    sdk: {
      input: StartResourceProviderAgentUpgradeCommandInput;
      output: StartResourceProviderAgentUpgradeCommandOutput;
    };
  };
}
