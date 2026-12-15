// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeDBClusterGroupAutomatedBackupsMessage,
  DescribeDBClusterGroupAutomatedBackupsResponse,
} from "../models/models_0";
import { DescribeDBClusterGroupAutomatedBackups$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeDBClusterGroupAutomatedBackupsCommand}.
 */
export interface DescribeDBClusterGroupAutomatedBackupsCommandInput extends DescribeDBClusterGroupAutomatedBackupsMessage {}
/**
 * @public
 *
 * The output of {@link DescribeDBClusterGroupAutomatedBackupsCommand}.
 */
export interface DescribeDBClusterGroupAutomatedBackupsCommandOutput extends DescribeDBClusterGroupAutomatedBackupsResponse, __MetadataBearer {}

/**
 * <p>Returns the automated backups of DB cluster groups, including retained automated backups of deleted DB cluster groups.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DescribeDBClusterGroupAutomatedBackupsCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DescribeDBClusterGroupAutomatedBackupsCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DescribeDBClusterGroupAutomatedBackupsMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE",
 *   DBClusterGroupResourceId: "STRING_VALUE",
 *   Filters: [ // FilterList
 *     { // Filter
 *       Name: "STRING_VALUE", // required
 *       Values: [ // FilterValueList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   ],
 *   MaxRecords: Number("int"),
 *   Marker: "STRING_VALUE",
 * };
 * const command = new DescribeDBClusterGroupAutomatedBackupsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeDBClusterGroupAutomatedBackupsResponse
 * //   DBClusterGroupAutomatedBackups: [ // DBClusterGroupAutomatedBackupList
 * //     { // DBClusterGroupAutomatedBackup
 * //       Engine: "aurora-postgresql" || "aurora-mysql",
 * //       DBClusterGroupAutomatedBackupArn: "STRING_VALUE",
 * //       DBClusterGroupArn: "STRING_VALUE",
 * //       DBClusterGroupIdentifier: "STRING_VALUE",
 * //       DBClusterGroupResourceId: "STRING_VALUE",
 * //       RestoreWindow: { // RestoreWindow
 * //         EarliestTime: new Date("TIMESTAMP"),
 * //         LatestTime: new Date("TIMESTAMP"),
 * //       },
 * //       Region: "STRING_VALUE",
 * //       Status: "active" || "retained" || "deleting" || "creating",
 * //       BackupRetentionPeriod: Number("int"),
 * //       PreferredBackupWindow: "STRING_VALUE",
 * //       DBClusterGroupCreateTime: new Date("TIMESTAMP"),
 * //       TagList: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeDBClusterGroupAutomatedBackupsCommandInput - {@link DescribeDBClusterGroupAutomatedBackupsCommandInput}
 * @returns {@link DescribeDBClusterGroupAutomatedBackupsCommandOutput}
 * @see {@link DescribeDBClusterGroupAutomatedBackupsCommandInput} for command's `input` shape.
 * @see {@link DescribeDBClusterGroupAutomatedBackupsCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupAutomatedBackupNotFoundFault} (client fault)
 *  <p>The specified automated backup of the DB cluster group wasn't found. Verify that the DB cluster group identifier or resource ID is correct.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To describe the automated backups of a DB cluster group
 * ```javascript
 * // The following example retrieves the automated backups of a DB cluster group, including the time range you can restore to.
 * const input = {
 *   DBClusterGroupIdentifier: "mydbclustergroup"
 * };
 * const command = new DescribeDBClusterGroupAutomatedBackupsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DBClusterGroupAutomatedBackups: [
 *     {
 *       DBClusterGroupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group:clustergroup-0123456789abcdef0123456789abcdef",
 *       DBClusterGroupAutomatedBackupArn: "arn:aws:rds:aa-example-1:111122223333:cluster-group-auto-backup:cgab-0123456789abcdef0123456789abcdef",
 *       DBClusterGroupIdentifier: "mydbclustergroup",
 *       DBClusterGroupResourceId: "clustergroup-0123456789abcdef0123456789abcdef",
 *       Engine: "aurora-mysql",
 *       Region: "aa-example-1",
 *       RestoreWindow: {
 *         EarliestTime: "2026-11-30T18:19:40.926Z",
 *         LatestTime: "2026-12-01T09:05:12.000Z"
 *       },
 *       Status: "active",
 *       TagList:       []
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeDBClusterGroupAutomatedBackupsCommand extends command<DescribeDBClusterGroupAutomatedBackupsCommandInput, DescribeDBClusterGroupAutomatedBackupsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeDBClusterGroupAutomatedBackups",
  DescribeDBClusterGroupAutomatedBackups$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeDBClusterGroupAutomatedBackupsMessage;
      output: DescribeDBClusterGroupAutomatedBackupsResponse;
    };
    sdk: {
      input: DescribeDBClusterGroupAutomatedBackupsCommandInput;
      output: DescribeDBClusterGroupAutomatedBackupsCommandOutput;
    };
  };
}
