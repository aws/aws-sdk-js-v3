// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartResourceProviderSyncInput, StartResourceProviderSyncOutput } from "../models/models_0";
import { StartResourceProviderSync$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartResourceProviderSyncCommand}.
 */
export interface StartResourceProviderSyncCommandInput extends StartResourceProviderSyncInput {}
/**
 * @public
 *
 * The output of {@link StartResourceProviderSyncCommand}.
 */
export interface StartResourceProviderSyncCommandOutput extends StartResourceProviderSyncOutput, __MetadataBearer {}

/**
 * Starts synchronization of the resource targets for the specified resource provider. Returns the date and time
 * that synchronization started.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, StartResourceProviderSyncCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, StartResourceProviderSyncCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // StartResourceProviderSyncInput
 *   Arn: "STRING_VALUE", // required
 * };
 * const command = new StartResourceProviderSyncCommand(input);
 * const response = await client.send(command);
 * // { // StartResourceProviderSyncOutput
 * //   SyncStartedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param StartResourceProviderSyncCommandInput - {@link StartResourceProviderSyncCommandInput}
 * @returns {@link StartResourceProviderSyncCommandOutput}
 * @see {@link StartResourceProviderSyncCommandInput} for command's `input` shape.
 * @see {@link StartResourceProviderSyncCommandOutput} for command's `response` shape.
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
export class StartResourceProviderSyncCommand extends command<StartResourceProviderSyncCommandInput, StartResourceProviderSyncCommandOutput>(
  _ep0,
  _mw0,
  "StartResourceProviderSync",
  StartResourceProviderSync$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartResourceProviderSyncInput;
      output: StartResourceProviderSyncOutput;
    };
    sdk: {
      input: StartResourceProviderSyncCommandInput;
      output: StartResourceProviderSyncCommandOutput;
    };
  };
}
