// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateResourceTargetInput, UpdateResourceTargetOutput } from "../models/models_0";
import { UpdateResourceTarget$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateResourceTargetCommand}.
 */
export interface UpdateResourceTargetCommandInput extends UpdateResourceTargetInput {}
/**
 * @public
 *
 * The output of {@link UpdateResourceTargetCommand}.
 */
export interface UpdateResourceTargetCommandOutput extends UpdateResourceTargetOutput, __MetadataBearer {}

/**
 * Updates the name or backup configuration of the specified resource target.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, UpdateResourceTargetCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, UpdateResourceTargetCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // UpdateResourceTargetInput
 *   Arn: "STRING_VALUE", // required
 *   Name: "STRING_VALUE",
 *   TargetConfiguration: { // ResourceTargetConfiguration Union: only one key present
 *     MssqlDatabase: { // ResourceTargetConfigurationForMssqlDatabase
 *       FullBackupAfterDays: Number("int"), // required
 *       FullBackupAfterScheduleExpression: "STRING_VALUE",
 *       BackupStreamCount: Number("int"),
 *       IsCopyOnlyFull: true || false, // required
 *       LogBackupFrequencyInMinutes: Number("int"),
 *     },
 *     NasFilesystem: { // ResourceTargetConfigurationForNasFilesystem
 *       AllowUnencryptedDataTransfer: true || false, // required
 *     },
 *     OracledbDatabase: { // ResourceTargetConfigurationForOracledbDatabase
 *       FullBackupAfterDays: Number("int"), // required
 *       FullBackupAfterScheduleExpression: "STRING_VALUE",
 *       BackupChannelCount: Number("int"),
 *       BackupNodeHostName: "STRING_VALUE",
 *       LogBackupFrequencyInMinutes: Number("int"),
 *       LogRetentionOnHostInHours: Number("int"),
 *     },
 *     ServerFilesystem: { // ResourceTargetConfigurationForServerFilesystem
 *       BackupConsistency: "NON_CONSISTENT" || "CRASH_CONSISTENT" || "CRASH_CONSISTENT_FALLBACK_TO_NON_CONSISTENT",
 *       PostBackupScript: { // ServerFilesystemPostBackupScript
 *         ScriptParams: "STRING_VALUE",
 *         ScriptPath: "STRING_VALUE", // required
 *         TimeoutInMinutes: Number("int"),
 *       },
 *       PreBackupScript: { // ServerFilesystemPreBackupScript
 *         ContinueBackupOnScriptFailure: true || false, // required
 *         ScriptParams: "STRING_VALUE",
 *         ScriptPath: "STRING_VALUE", // required
 *         TimeoutInMinutes: Number("int"),
 *       },
 *     },
 *     VmwareVm: { // ResourceTargetConfigurationForVmwareVm
 *       BackupConsistency: "APP_CONSISTENT_FALLBACK_TO_CRASH_CONSISTENT" || "APP_CONSISTENT" || "CRASH_CONSISTENT",
 *     },
 *   },
 *   TargetConfigurationSource: "PROVIDER" || "TARGET",
 * };
 * const command = new UpdateResourceTargetCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param UpdateResourceTargetCommandInput - {@link UpdateResourceTargetCommandInput}
 * @returns {@link UpdateResourceTargetCommandOutput}
 * @see {@link UpdateResourceTargetCommandInput} for command's `input` shape.
 * @see {@link UpdateResourceTargetCommandOutput} for command's `response` shape.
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
export class UpdateResourceTargetCommand extends command<UpdateResourceTargetCommandInput, UpdateResourceTargetCommandOutput>(
  _ep0,
  _mw0,
  "UpdateResourceTarget",
  UpdateResourceTarget$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateResourceTargetInput;
      output: {};
    };
    sdk: {
      input: UpdateResourceTargetCommandInput;
      output: UpdateResourceTargetCommandOutput;
    };
  };
}
