// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListResourceProvidersInput, ListResourceProvidersOutput } from "../models/models_0";
import { ListResourceProviders$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListResourceProvidersCommand}.
 */
export interface ListResourceProvidersCommandInput extends ListResourceProvidersInput {}
/**
 * @public
 *
 * The output of {@link ListResourceProvidersCommand}.
 */
export interface ListResourceProvidersCommandOutput extends ListResourceProvidersOutput, __MetadataBearer {}

/**
 * Returns a list of resource providers, optionally filtered by appliance or provider type. Use the pagination
 * token to retrieve additional results.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, ListResourceProvidersCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, ListResourceProvidersCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // ListResourceProvidersInput
 *   ApplianceArn: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   ResourceProviderType: "MSSQL_SERVER" || "NAS_SHARE" || "ORACLEDB_SERVER" || "ORACLEDB_CLUSTER" || "SERVER_HOST" || "VMWARE_ESXI" || "VMWARE_VCENTER",
 * };
 * const command = new ListResourceProvidersCommand(input);
 * const response = await client.send(command);
 * // { // ListResourceProvidersOutput
 * //   NextToken: "STRING_VALUE",
 * //   Items: [ // ResourceProviderList // required
 * //     { // ResourceProviderListItem
 * //       AgentComplianceStatus: "NON_COMPLIANT" || "UP_TO_DATE" || "UPGRADE_AVAILABLE",
 * //       AgentUpgradeStatus: "PENDING" || "RUNNING" || "COMPLETED" || "FAILED",
 * //       AgentUpgradeStatusMessage: "STRING_VALUE",
 * //       AgentVersionCurrent: "STRING_VALUE",
 * //       AgentVersionLatest: "STRING_VALUE",
 * //       ApplianceArn: "STRING_VALUE", // required
 * //       Arn: "STRING_VALUE", // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       LastSyncStartedAt: new Date("TIMESTAMP"),
 * //       LastSyncCompletedAt: new Date("TIMESTAMP"),
 * //       Name: "STRING_VALUE",
 * //       ProviderType: "MSSQL_SERVER" || "NAS_SHARE" || "ORACLEDB_SERVER" || "ORACLEDB_CLUSTER" || "SERVER_HOST" || "VMWARE_ESXI" || "VMWARE_VCENTER", // required
 * //       SecretConfigurationArn: "STRING_VALUE",
 * //       Status: "DELETING" || "DELETION_FAILED" || "MIGRATING" || "MIGRATION_FAILED" || "SYNCING" || "SYNC_COMPLETED" || "SYNC_FAILED", // required
 * //       StatusMessage: "STRING_VALUE",
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ListResourceProvidersCommandInput - {@link ListResourceProvidersCommandInput}
 * @returns {@link ListResourceProvidersCommandOutput}
 * @see {@link ListResourceProvidersCommandInput} for command's `input` shape.
 * @see {@link ListResourceProvidersCommandOutput} for command's `response` shape.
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
export class ListResourceProvidersCommand extends command<ListResourceProvidersCommandInput, ListResourceProvidersCommandOutput>(
  _ep0,
  _mw0,
  "ListResourceProviders",
  ListResourceProviders$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListResourceProvidersInput;
      output: ListResourceProvidersOutput;
    };
    sdk: {
      input: ListResourceProvidersCommandInput;
      output: ListResourceProvidersCommandOutput;
    };
  };
}
