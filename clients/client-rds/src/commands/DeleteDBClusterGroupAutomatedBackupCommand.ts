// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DeleteDBClusterGroupAutomatedBackupMessage,
  DeleteDBClusterGroupAutomatedBackupResult,
} from "../models/models_0";
import { DeleteDBClusterGroupAutomatedBackup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteDBClusterGroupAutomatedBackupCommand}.
 */
export interface DeleteDBClusterGroupAutomatedBackupCommandInput extends DeleteDBClusterGroupAutomatedBackupMessage {}
/**
 * @public
 *
 * The output of {@link DeleteDBClusterGroupAutomatedBackupCommand}.
 */
export interface DeleteDBClusterGroupAutomatedBackupCommandOutput extends DeleteDBClusterGroupAutomatedBackupResult, __MetadataBearer {}

/**
 * <p>Deletes the automated backups of a DB cluster group.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DeleteDBClusterGroupAutomatedBackupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DeleteDBClusterGroupAutomatedBackupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DeleteDBClusterGroupAutomatedBackupMessage
 *   DBClusterGroupResourceId: "STRING_VALUE", // required
 * };
 * const command = new DeleteDBClusterGroupAutomatedBackupCommand(input);
 * const response = await client.send(command);
 * // { // DeleteDBClusterGroupAutomatedBackupResult
 * //   DBClusterGroupAutomatedBackup: { // DBClusterGroupAutomatedBackup
 * //     Engine: "aurora-postgresql" || "aurora-mysql",
 * //     DBClusterGroupAutomatedBackupArn: "STRING_VALUE",
 * //     DBClusterGroupArn: "STRING_VALUE",
 * //     DBClusterGroupIdentifier: "STRING_VALUE",
 * //     DBClusterGroupResourceId: "STRING_VALUE",
 * //     RestoreWindow: { // RestoreWindow
 * //       EarliestTime: new Date("TIMESTAMP"),
 * //       LatestTime: new Date("TIMESTAMP"),
 * //     },
 * //     Region: "STRING_VALUE",
 * //     Status: "active" || "retained" || "deleting" || "creating",
 * //     BackupRetentionPeriod: Number("int"),
 * //     PreferredBackupWindow: "STRING_VALUE",
 * //     DBClusterGroupCreateTime: new Date("TIMESTAMP"),
 * //     TagList: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param DeleteDBClusterGroupAutomatedBackupCommandInput - {@link DeleteDBClusterGroupAutomatedBackupCommandInput}
 * @returns {@link DeleteDBClusterGroupAutomatedBackupCommandOutput}
 * @see {@link DeleteDBClusterGroupAutomatedBackupCommandInput} for command's `input` shape.
 * @see {@link DeleteDBClusterGroupAutomatedBackupCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupAutomatedBackupNotFoundFault} (client fault)
 *  <p>The specified automated backup of the DB cluster group wasn't found. Verify that the DB cluster group identifier or resource ID is correct.</p>
 *
 * @throws {@link InvalidDBClusterGroupAutomatedBackupStateFault} (client fault)
 *  <p>The automated backup of the DB cluster group isn't in a valid state.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To delete the retained automated backups of a deleted DB cluster group
 * ```javascript
 * // The following example deletes the automated backups that Amazon RDS kept after you deleted their DB cluster group.
 * const input = {
 *   DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef"
 * };
 * const command = new DeleteDBClusterGroupAutomatedBackupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroupAutomatedBackup: {
 *     DBClusterGroupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group:clustergroup-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupAutomatedBackupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group-auto-backup:cgab-0123456789abcdef0123456789abcdef",
 *     DBClusterGroupIdentifier: "mydbclustergroup",
 *     DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *     Engine: "aurora-mysql",
 *     Region: "aa-example-1",
 *     RestoreWindow: {
 *       EarliestTime: "2026-11-30T18:19:40.926Z",
 *       LatestTime: "2026-12-01T09:05:12.000Z"
 *     },
 *     Status: "deleting",
 *     TagList:     []
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteDBClusterGroupAutomatedBackupCommand extends command<DeleteDBClusterGroupAutomatedBackupCommandInput, DeleteDBClusterGroupAutomatedBackupCommandOutput>(
  _ep0,
  _mw0,
  "DeleteDBClusterGroupAutomatedBackup",
  DeleteDBClusterGroupAutomatedBackup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteDBClusterGroupAutomatedBackupMessage;
      output: DeleteDBClusterGroupAutomatedBackupResult;
    };
    sdk: {
      input: DeleteDBClusterGroupAutomatedBackupCommandInput;
      output: DeleteDBClusterGroupAutomatedBackupCommandOutput;
    };
  };
}
