// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeDataGroupsMessage, DescribeDataGroupsResponse } from "../models/models_0";
import { DescribeDataGroups$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeDataGroupsCommand}.
 */
export interface DescribeDataGroupsCommandInput extends DescribeDataGroupsMessage {}
/**
 * @public
 *
 * The output of {@link DescribeDataGroupsCommand}.
 */
export interface DescribeDataGroupsCommandOutput extends DescribeDataGroupsResponse, __MetadataBearer {}

/**
 * <p>Returns information about data groups.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DescribeDataGroupsCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DescribeDataGroupsCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DescribeDataGroupsMessage
 *   DataGroupIdentifier: "STRING_VALUE",
 *   DBClusterIdentifier: "STRING_VALUE",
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
 * const command = new DescribeDataGroupsCommand(input);
 * const response = await client.send(command);
 * // { // DescribeDataGroupsResponse
 * //   DataGroups: [ // DataGroupList
 * //     { // DataGroup
 * //       DBClusterIdentifier: "STRING_VALUE",
 * //       TargetDBClusterIdentifier: "STRING_VALUE",
 * //       DataGroupName: "STRING_VALUE",
 * //       DataGroupIdentifier: "STRING_VALUE",
 * //       DataGroupArn: "STRING_VALUE",
 * //       KmsKeyId: "STRING_VALUE",
 * //       AdditionalEncryptionContext: { // EncryptionContextMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       Status: "creating" || "create-failed" || "active" || "inaccessible-encryption-credentials" || "preparing-for-move" || "cancelling-move" || "ready-to-move" || "move-in-progress" || "deleting" || "restoring" || "modifying",
 * //       Endpoint: "STRING_VALUE",
 * //       ReaderEndpoint: "STRING_VALUE",
 * //       HostedZoneId: "STRING_VALUE",
 * //       TagList: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE",
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //       DataGroupCreateTime: new Date("TIMESTAMP"),
 * //       StorageEncryptionType: "none" || "sse-kms" || "sse-rds",
 * //     },
 * //   ],
 * //   Marker: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeDataGroupsCommandInput - {@link DescribeDataGroupsCommandInput}
 * @returns {@link DescribeDataGroupsCommandOutput}
 * @see {@link DescribeDataGroupsCommandInput} for command's `input` shape.
 * @see {@link DescribeDataGroupsCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DataGroupNotFoundFault} (client fault)
 *  <p>Amazon RDS couldn't find the specified data group. Verify that the data group identifier is correct.</p>
 *
 * @throws {@link DBClusterNotFoundFault} (client fault)
 *  <p> <code>DBClusterIdentifier</code> doesn't refer to an existing DB cluster.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @public
 */
export class DescribeDataGroupsCommand extends command<DescribeDataGroupsCommandInput, DescribeDataGroupsCommandOutput>(
  _ep0,
  _mw0,
  "DescribeDataGroups",
  DescribeDataGroups$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeDataGroupsMessage;
      output: DescribeDataGroupsResponse;
    };
    sdk: {
      input: DescribeDataGroupsCommandInput;
      output: DescribeDataGroupsCommandOutput;
    };
  };
}
