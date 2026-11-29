// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetResourceTargetInput, GetResourceTargetOutput } from "../models/models_0";
import { GetResourceTarget$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetResourceTargetCommand}.
 */
export interface GetResourceTargetCommandInput extends GetResourceTargetInput {}
/**
 * @public
 *
 * The output of {@link GetResourceTargetCommand}.
 */
export interface GetResourceTargetCommandOutput extends GetResourceTargetOutput, __MetadataBearer {}

/**
 * Returns configuration, metadata, and status information for the specified resource target.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, GetResourceTargetCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, GetResourceTargetCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // GetResourceTargetInput
 *   Arn: "STRING_VALUE", // required
 * };
 * const command = new GetResourceTargetCommand(input);
 * const response = await client.send(command);
 * // { // GetResourceTargetOutput
 * //   Arn: "STRING_VALUE", // required
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   ExternalIdentifier: "STRING_VALUE",
 * //   ExternalName: "STRING_VALUE",
 * //   LastSyncedAt: new Date("TIMESTAMP"),
 * //   Name: "STRING_VALUE",
 * //   ProviderArn: "STRING_VALUE", // required
 * //   ProviderType: "MSSQL_SERVER" || "NAS_SHARE" || "ORACLEDB_SERVER" || "ORACLEDB_CLUSTER" || "SERVER_HOST" || "VMWARE_ESXI" || "VMWARE_VCENTER", // required
 * //   Status: "AVAILABLE" || "UNAVAILABLE" || "NOT_FOUND" || "DELETING" || "MIGRATING", // required
 * //   StatusMessage: "STRING_VALUE",
 * //   TargetConfiguration: { // ResourceTargetConfiguration Union: only one key present
 * //     MssqlDatabase: { // ResourceTargetConfigurationForMssqlDatabase
 * //       FullBackupAfterDays: Number("int"), // required
 * //       FullBackupAfterScheduleExpression: "STRING_VALUE",
 * //       BackupStreamCount: Number("int"),
 * //       IsCopyOnlyFull: true || false, // required
 * //       LogBackupFrequencyInMinutes: Number("int"),
 * //     },
 * //     NasFilesystem: { // ResourceTargetConfigurationForNasFilesystem
 * //       AllowUnencryptedDataTransfer: true || false, // required
 * //     },
 * //     OracledbDatabase: { // ResourceTargetConfigurationForOracledbDatabase
 * //       FullBackupAfterDays: Number("int"), // required
 * //       FullBackupAfterScheduleExpression: "STRING_VALUE",
 * //       BackupChannelCount: Number("int"),
 * //       BackupNodeHostName: "STRING_VALUE",
 * //       LogBackupFrequencyInMinutes: Number("int"),
 * //       LogRetentionOnHostInHours: Number("int"),
 * //     },
 * //     ServerFilesystem: { // ResourceTargetConfigurationForServerFilesystem
 * //       BackupConsistency: "NON_CONSISTENT" || "CRASH_CONSISTENT" || "CRASH_CONSISTENT_FALLBACK_TO_NON_CONSISTENT",
 * //       PostBackupScript: { // ServerFilesystemPostBackupScript
 * //         ScriptParams: "STRING_VALUE",
 * //         ScriptPath: "STRING_VALUE", // required
 * //         TimeoutInMinutes: Number("int"),
 * //       },
 * //       PreBackupScript: { // ServerFilesystemPreBackupScript
 * //         ContinueBackupOnScriptFailure: true || false, // required
 * //         ScriptParams: "STRING_VALUE",
 * //         ScriptPath: "STRING_VALUE", // required
 * //         TimeoutInMinutes: Number("int"),
 * //       },
 * //     },
 * //     VmwareVm: { // ResourceTargetConfigurationForVmwareVm
 * //       BackupConsistency: "APP_CONSISTENT_FALLBACK_TO_CRASH_CONSISTENT" || "APP_CONSISTENT" || "CRASH_CONSISTENT",
 * //     },
 * //   },
 * //   TargetConfigurationSource: "PROVIDER" || "TARGET", // required
 * //   TargetMetadata: { // ResourceTargetMetadata Union: only one key present
 * //     MssqlDatabase: { // ResourceTargetMetadataForMssqlDatabase
 * //       CompatibilityLevel: "STRING_VALUE",
 * //       DatabaseName: "STRING_VALUE",
 * //       DatabaseIdentifier: "STRING_VALUE",
 * //       FilestreamStatus: "STRING_VALUE",
 * //       InstanceName: "STRING_VALUE",
 * //       IsSystemDb: true || false,
 * //       LogicalSizeInBytes: Number("long"),
 * //       RecoveryModel: "SIMPLE" || "FULL" || "BULK_LOGGED",
 * //       SoftwareVersion: "STRING_VALUE",
 * //       TransparentDataEncryptionEnabled: true || false,
 * //     },
 * //     NasFilesystem: {},
 * //     OracledbDatabase: { // ResourceTargetMetadataForOracledbDatabase
 * //       DatabaseName: "STRING_VALUE",
 * //       DatabaseIdentifier: "STRING_VALUE",
 * //       LogicalSizeInBytes: Number("long"),
 * //       SoftwareVersion: "STRING_VALUE",
 * //       TransparentDataEncryptionEnabled: true || false,
 * //     },
 * //     ServerFilesystem: {},
 * //     VmwareVm: { // ResourceTargetMetadataForVmwareVm
 * //       GuestOsType: "STRING_VALUE",
 * //       IpAddress: "STRING_VALUE",
 * //       LogicalSizeInBytes: Number("long"),
 * //       ResourcePoolPath: "STRING_VALUE",
 * //       VirtualHardwareVersion: "STRING_VALUE",
 * //       VmFolderPath: "STRING_VALUE",
 * //       VmName: "STRING_VALUE",
 * //       VmMoId: "STRING_VALUE",
 * //       VmwareToolsStatus: "STRING_VALUE",
 * //     },
 * //   },
 * //   TargetType: "MSSQL_DATABASE" || "NAS_FILESYSTEM" || "ORACLEDB_DATABASE" || "SERVER_FILESYSTEM" || "VMWARE_VM", // required
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetResourceTargetCommandInput - {@link GetResourceTargetCommandInput}
 * @returns {@link GetResourceTargetCommandOutput}
 * @see {@link GetResourceTargetCommandInput} for command's `input` shape.
 * @see {@link GetResourceTargetCommandOutput} for command's `response` shape.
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
export class GetResourceTargetCommand extends command<GetResourceTargetCommandInput, GetResourceTargetCommandOutput>(
  _ep0,
  _mw0,
  "GetResourceTarget",
  GetResourceTarget$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetResourceTargetInput;
      output: GetResourceTargetOutput;
    };
    sdk: {
      input: GetResourceTargetCommandInput;
      output: GetResourceTargetCommandOutput;
    };
  };
}
