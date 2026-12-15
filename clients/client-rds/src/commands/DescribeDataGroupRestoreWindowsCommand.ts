// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  DescribeDataGroupRestoreWindowsMessage,
  DescribeDataGroupRestoreWindowsResponse,
} from "../models/models_0";
import { DescribeDataGroupRestoreWindows$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeDataGroupRestoreWindowsCommand}.
 */
export interface DescribeDataGroupRestoreWindowsCommandInput extends DescribeDataGroupRestoreWindowsMessage {}
/**
 * @public
 *
 * The output of {@link DescribeDataGroupRestoreWindowsCommand}.
 */
export interface DescribeDataGroupRestoreWindowsCommandOutput extends DescribeDataGroupRestoreWindowsResponse, __MetadataBearer {}

/**
 * <p>Returns the times to which you can restore a data group.</p> <p>Specify <code>DataGroupIdentifier</code> to return the restore windows of a data group. To return only the restore window that contains a specific time, also specify <code>RestoreToTime</code>. Or specify <code>DBClusterAutomatedBackupsArn</code> and <code>RestoreToTime</code> to return the data groups that an automated backup contains at that time.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DescribeDataGroupRestoreWindowsCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DescribeDataGroupRestoreWindowsCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DescribeDataGroupRestoreWindowsMessage
 *   DataGroupIdentifier: "STRING_VALUE",
 *   DBClusterAutomatedBackupsArn: "STRING_VALUE",
 *   RestoreToTime: new Date("TIMESTAMP"),
 *   MaxRecords: Number("int"),
 *   Marker: "STRING_VALUE",
 * };
 * const command = new DescribeDataGroupRestoreWindowsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeDataGroupRestoreWindowsResponse
 * //   DataGroupRestoreWindows: [ // DataGroupRestoreWindowList
 * //     { // DataGroupRestoreWindow
 * //       DataGroupIdentifier: "STRING_VALUE",
 * //       DBClusterAutomatedBackupsArn: "STRING_VALUE",
 * //       KmsKeyId: "STRING_VALUE",
 * //       StorageEncryptionType: "none" || "sse-kms" || "sse-rds",
 * //       AdditionalEncryptionContext: { // EncryptionContextMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       RestoreWindow: { // RestoreWindow
 * //         EarliestTime: new Date("TIMESTAMP"),
 * //         LatestTime: new Date("TIMESTAMP"),
 * //       },
 * //     },
 * //   ],
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeDataGroupRestoreWindowsCommandInput - {@link DescribeDataGroupRestoreWindowsCommandInput}
 * @returns {@link DescribeDataGroupRestoreWindowsCommandOutput}
 * @see {@link DescribeDataGroupRestoreWindowsCommandInput} for command's `input` shape.
 * @see {@link DescribeDataGroupRestoreWindowsCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DataGroupRestoreWindowNotFoundFault} (client fault)
 *  <p>Amazon RDS didn't find a restore window for the specified data group or automated backup. If you specified <code>RestoreToTime</code>, no restore window contains that time.</p>
 *
 * @throws {@link DBClusterAutomatedBackupNotFoundFault} (client fault)
 *  <p>No automated backup for this DB cluster was found.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To describe the restore window of a data group
 * ```javascript
 * // The following AWS CLI example describes the times that the data group dg-a1b2c3d4-5678-90ab-cdef-0123456789ab can be restored to.
 * const input = {
 *   DataGroupIdentifier: "dg-a1b2c3d4-5678-90ab-cdef-0123456789ab"
 * };
 * const command = new DescribeDataGroupRestoreWindowsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DataGroupRestoreWindows: [
 *     {
 *       AdditionalEncryptionContext: {
 *         team: "dev"
 *       },
 *       DBClusterAutomatedBackupsArn: "arn:aws:rds:aa-example-1:111122223333:cluster-auto-backup:cluster-backup-EXAMPLEa1b2c3d4e5f6a7b8c9d0",
 *       DataGroupIdentifier: "dg-a1b2c3d4-5678-90ab-cdef-0123456789ab",
 *       KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *       RestoreWindow: {
 *         EarliestTime: "2026-12-02T17:20:20.629Z",
 *         LatestTime: "2026-12-03T09:45:00.000Z"
 *       },
 *       StorageEncryptionType: "sse-kms"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DescribeDataGroupRestoreWindowsCommand extends command<DescribeDataGroupRestoreWindowsCommandInput, DescribeDataGroupRestoreWindowsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeDataGroupRestoreWindows",
  DescribeDataGroupRestoreWindows$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeDataGroupRestoreWindowsMessage;
      output: DescribeDataGroupRestoreWindowsResponse;
    };
    sdk: {
      input: DescribeDataGroupRestoreWindowsCommandInput;
      output: DescribeDataGroupRestoreWindowsCommandOutput;
    };
  };
}
