// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListResourceTargetsInput, ListResourceTargetsOutput } from "../models/models_0";
import { ListResourceTargets$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListResourceTargetsCommand}.
 */
export interface ListResourceTargetsCommandInput extends ListResourceTargetsInput {}
/**
 * @public
 *
 * The output of {@link ListResourceTargetsCommand}.
 */
export interface ListResourceTargetsCommandOutput extends ListResourceTargetsOutput, __MetadataBearer {}

/**
 * Returns a list of resource targets, optionally filtered by resource provider or target type. Use the pagination
 * token to retrieve additional results.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, ListResourceTargetsCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, ListResourceTargetsCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // ListResourceTargetsInput
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   ResourceProviderArn: "STRING_VALUE",
 *   ResourceTargetType: "MSSQL_DATABASE" || "NAS_FILESYSTEM" || "ORACLEDB_DATABASE" || "SERVER_FILESYSTEM" || "VMWARE_VM",
 * };
 * const command = new ListResourceTargetsCommand(input);
 * const response = await client.send(command);
 * // { // ListResourceTargetsOutput
 * //   Items: [ // ResourceTargetList // required
 * //     { // ResourceTargetListItem
 * //       Arn: "STRING_VALUE", // required
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       ExternalIdentifier: "STRING_VALUE",
 * //       ExternalName: "STRING_VALUE",
 * //       LastSyncedAt: new Date("TIMESTAMP"),
 * //       Name: "STRING_VALUE",
 * //       ProviderArn: "STRING_VALUE", // required
 * //       ProviderType: "MSSQL_SERVER" || "NAS_SHARE" || "ORACLEDB_SERVER" || "ORACLEDB_CLUSTER" || "SERVER_HOST" || "VMWARE_ESXI" || "VMWARE_VCENTER", // required
 * //       Status: "AVAILABLE" || "UNAVAILABLE" || "NOT_FOUND" || "DELETING" || "MIGRATING", // required
 * //       StatusMessage: "STRING_VALUE",
 * //       TargetType: "MSSQL_DATABASE" || "NAS_FILESYSTEM" || "ORACLEDB_DATABASE" || "SERVER_FILESYSTEM" || "VMWARE_VM", // required
 * //       UpdatedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListResourceTargetsCommandInput - {@link ListResourceTargetsCommandInput}
 * @returns {@link ListResourceTargetsCommandOutput}
 * @see {@link ListResourceTargetsCommandInput} for command's `input` shape.
 * @see {@link ListResourceTargetsCommandOutput} for command's `response` shape.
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
export class ListResourceTargetsCommand extends command<ListResourceTargetsCommandInput, ListResourceTargetsCommandOutput>(
  _ep0,
  _mw0,
  "ListResourceTargets",
  ListResourceTargets$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListResourceTargetsInput;
      output: ListResourceTargetsOutput;
    };
    sdk: {
      input: ListResourceTargetsCommandInput;
      output: ListResourceTargetsCommandOutput;
    };
  };
}
