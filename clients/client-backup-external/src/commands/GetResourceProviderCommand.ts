// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetResourceProviderInput, GetResourceProviderOutput } from "../models/models_0";
import { GetResourceProvider$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetResourceProviderCommand}.
 */
export interface GetResourceProviderCommandInput extends GetResourceProviderInput {}
/**
 * @public
 *
 * The output of {@link GetResourceProviderCommand}.
 */
export interface GetResourceProviderCommandOutput extends GetResourceProviderOutput, __MetadataBearer {}

/**
 * Returns configuration, metadata, and status information for the specified resource provider.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, GetResourceProviderCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, GetResourceProviderCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // GetResourceProviderInput
 *   Arn: "STRING_VALUE", // required
 * };
 * const command = new GetResourceProviderCommand(input);
 * const response = await client.send(command);
 * // { // GetResourceProviderOutput
 * //   AgentComplianceStatus: "NON_COMPLIANT" || "UP_TO_DATE" || "UPGRADE_AVAILABLE",
 * //   AgentUpgradeStatus: "PENDING" || "RUNNING" || "COMPLETED" || "FAILED",
 * //   AgentUpgradeStatusMessage: "STRING_VALUE",
 * //   AgentVersionCurrent: "STRING_VALUE",
 * //   AgentVersionLatest: "STRING_VALUE",
 * //   ApplianceArn: "STRING_VALUE", // required
 * //   Arn: "STRING_VALUE", // required
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   LastSyncStartedAt: new Date("TIMESTAMP"),
 * //   LastSyncCompletedAt: new Date("TIMESTAMP"),
 * //   Name: "STRING_VALUE",
 * //   ProviderConfiguration: { // ResourceProviderConfiguration Union: only one key present
 * //     MssqlServer: { // ResourceProviderConfigurationForMssqlServer
 * //       Endpoint: "STRING_VALUE", // required
 * //     },
 * //     NasShare: { // ResourceProviderConfigurationForNasShare
 * //       SharePath: "STRING_VALUE", // required
 * //       Protocol: "NFS_3" || "NFS_4_1" || "SMB", // required
 * //     },
 * //     OracledbServer: { // ResourceProviderConfigurationForOracledbServer
 * //       Endpoint: "STRING_VALUE", // required
 * //     },
 * //     OracledbCluster: { // ResourceProviderConfigurationForOracledbCluster
 * //       AlternativeEndpoint: "STRING_VALUE",
 * //       Endpoint: "STRING_VALUE", // required
 * //     },
 * //     ServerHost: { // ResourceProviderConfigurationForServerHost
 * //       Endpoint: "STRING_VALUE", // required
 * //     },
 * //     VmwareEsxi: { // ResourceProviderConfigurationForVmwareEsxi
 * //       Endpoint: "STRING_VALUE", // required
 * //       MaxConcurrentStreamsPerDatastore: Number("int"),
 * //       MinFreeDatastoreSpaceForBackupPercentage: Number("double"),
 * //       MinFreeDatastoreSpaceForBackupGB: Number("double"),
 * //     },
 * //     VmwareVcenter: { // ResourceProviderConfigurationForVmwareVcenter
 * //       Endpoint: "STRING_VALUE", // required
 * //       MaxConcurrentStreamsPerDatastore: Number("int"),
 * //       MinFreeDatastoreSpaceForBackupPercentage: Number("double"),
 * //       MinFreeDatastoreSpaceForBackupGB: Number("double"),
 * //       MaxConcurrentVmBackups: Number("int"),
 * //     },
 * //   },
 * //   ProviderMetadata: { // ResourceProviderMetadata Union: only one key present
 * //     MssqlServer: { // ResourceProviderMetadataForMssqlServer
 * //       DatabaseCount: Number("int"),
 * //       InstanceCount: Number("int"),
 * //       OsName: "STRING_VALUE",
 * //       OsType: "STRING_VALUE",
 * //     },
 * //     NasShare: {},
 * //     OracledbServer: { // ResourceProviderMetadataForOracledbServer
 * //       DatabaseCount: Number("int"),
 * //       OsName: "STRING_VALUE",
 * //       SoftwareVersion: "STRING_VALUE",
 * //     },
 * //     OracledbCluster: { // ResourceProviderMetadataForOracledbCluster
 * //       ClusterNodeCount: Number("int"),
 * //       DatabaseCount: Number("int"),
 * //     },
 * //     ServerHost: { // ResourceProviderMetadataForServerHost
 * //       LogicalSizeInBytes: Number("long"),
 * //       OsName: "STRING_VALUE",
 * //       OsType: "STRING_VALUE",
 * //     },
 * //     VmwareEsxi: {},
 * //     VmwareVcenter: {},
 * //   },
 * //   ProviderType: "MSSQL_SERVER" || "NAS_SHARE" || "ORACLEDB_SERVER" || "ORACLEDB_CLUSTER" || "SERVER_HOST" || "VMWARE_ESXI" || "VMWARE_VCENTER", // required
 * //   SecretConfigurationArn: "STRING_VALUE",
 * //   Status: "DELETING" || "DELETION_FAILED" || "MIGRATING" || "MIGRATION_FAILED" || "SYNCING" || "SYNC_COMPLETED" || "SYNC_FAILED", // required
 * //   StatusMessage: "STRING_VALUE",
 * //   TargetConfiguration: { // ResourceTargetConfigurations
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
 * //   TargetTagsOnCreate: { // ResourceTargetTagsOnCreate
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * //   TargetTagKeysToSync: [ // ResourceTargetTagKeyToSyncList
 * //     "STRING_VALUE",
 * //   ],
 * //   AutoDeleteNotFoundTargetsAfterDays: Number("int"),
 * //   UpdatedAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param GetResourceProviderCommandInput - {@link GetResourceProviderCommandInput}
 * @returns {@link GetResourceProviderCommandOutput}
 * @see {@link GetResourceProviderCommandInput} for command's `input` shape.
 * @see {@link GetResourceProviderCommandOutput} for command's `response` shape.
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
export class GetResourceProviderCommand extends command<GetResourceProviderCommandInput, GetResourceProviderCommandOutput>(
  _ep0,
  _mw0,
  "GetResourceProvider",
  GetResourceProvider$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetResourceProviderInput;
      output: GetResourceProviderOutput;
    };
    sdk: {
      input: GetResourceProviderCommandInput;
      output: GetResourceProviderCommandOutput;
    };
  };
}
