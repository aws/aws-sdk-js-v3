// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { StartResourceProviderMigrationInput, StartResourceProviderMigrationOutput } from "../models/models_0";
import { StartResourceProviderMigration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link StartResourceProviderMigrationCommand}.
 */
export interface StartResourceProviderMigrationCommandInput extends StartResourceProviderMigrationInput {}
/**
 * @public
 *
 * The output of {@link StartResourceProviderMigrationCommand}.
 */
export interface StartResourceProviderMigrationCommandOutput extends StartResourceProviderMigrationOutput, __MetadataBearer {}

/**
 * Starts migration of the specified resource provider to another appliance. Returns the date and time that
 * migration started.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, StartResourceProviderMigrationCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, StartResourceProviderMigrationCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // StartResourceProviderMigrationInput
 *   Arn: "STRING_VALUE", // required
 *   DestinationApplianceArn: "STRING_VALUE", // required
 * };
 * const command = new StartResourceProviderMigrationCommand(input);
 * const response = await client.send(command);
 * // { // StartResourceProviderMigrationOutput
 * //   MigrationStartedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param StartResourceProviderMigrationCommandInput - {@link StartResourceProviderMigrationCommandInput}
 * @returns {@link StartResourceProviderMigrationCommandOutput}
 * @see {@link StartResourceProviderMigrationCommandInput} for command's `input` shape.
 * @see {@link StartResourceProviderMigrationCommandOutput} for command's `response` shape.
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
export class StartResourceProviderMigrationCommand extends command<StartResourceProviderMigrationCommandInput, StartResourceProviderMigrationCommandOutput>(
  _ep0,
  _mw0,
  "StartResourceProviderMigration",
  StartResourceProviderMigration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: StartResourceProviderMigrationInput;
      output: StartResourceProviderMigrationOutput;
    };
    sdk: {
      input: StartResourceProviderMigrationCommandInput;
      output: StartResourceProviderMigrationCommandOutput;
    };
  };
}
