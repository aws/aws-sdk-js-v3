// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListApplicationOperationsRequest, ListApplicationOperationsResponse } from "../models/models_0";
import { ListApplicationOperations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListApplicationOperationsCommand}.
 */
export interface ListApplicationOperationsCommandInput extends ListApplicationOperationsRequest {}
/**
 * @public
 *
 * The output of {@link ListApplicationOperationsCommand}.
 */
export interface ListApplicationOperationsCommandOutput extends ListApplicationOperationsResponse, __MetadataBearer {}

/**
 * Lists all the operations performed for the specified application such as UpdateApplication, StartApplication etc. The response also
 * includes a summary of the operation.
 *
 * To get the complete description of a specific operation, invoke the DescribeApplicationOperation operation.
 *
 * > **Note:** This operation is supported only for Managed Service for Apache Flink.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KinesisAnalyticsV2Client, ListApplicationOperationsCommand } from "@aws-sdk/client-kinesis-analytics-v2"; // ES Modules import
 * // const { KinesisAnalyticsV2Client, ListApplicationOperationsCommand } = require("@aws-sdk/client-kinesis-analytics-v2"); // CommonJS import
 * // import type { KinesisAnalyticsV2ClientConfig } from "@aws-sdk/client-kinesis-analytics-v2";
 * const config = {}; // type is KinesisAnalyticsV2ClientConfig
 * const client = new KinesisAnalyticsV2Client(config);
 * const input = { // ListApplicationOperationsRequest
 *   ApplicationName: "STRING_VALUE", // required
 *   Limit: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   Operation: "STRING_VALUE",
 *   OperationStatus: "IN_PROGRESS" || "CANCELLED" || "SUCCESSFUL" || "FAILED",
 * };
 * const command = new ListApplicationOperationsCommand(input);
 * const response = await client.send(command);
 * // { // ListApplicationOperationsResponse
 * //   ApplicationOperationInfoList: [ // ApplicationOperationInfoList
 * //     { // ApplicationOperationInfo
 * //       Operation: "STRING_VALUE",
 * //       OperationId: "STRING_VALUE",
 * //       StartTime: new Date("TIMESTAMP"),
 * //       EndTime: new Date("TIMESTAMP"),
 * //       OperationStatus: "IN_PROGRESS" || "CANCELLED" || "SUCCESSFUL" || "FAILED",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListApplicationOperationsCommandInput - {@link ListApplicationOperationsCommandInput}
 * @returns {@link ListApplicationOperationsCommandOutput}
 * @see {@link ListApplicationOperationsCommandInput} for command's `input` shape.
 * @see {@link ListApplicationOperationsCommandOutput} for command's `response` shape.
 * @see {@link KinesisAnalyticsV2ClientResolvedConfig | config} for KinesisAnalyticsV2Client's `config` shape.
 *
 * @throws {@link InvalidArgumentException} (client fault)
 *
 * The specified input parameter value is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified application, snapshot, or snapshot operation can't be found.
 *
 * @throws {@link UnsupportedOperationException} (client fault)
 *
 * The request was rejected because a specified parameter is not supported or a specified resource is not valid for this operation.
 *
 * @throws {@link KinesisAnalyticsV2ServiceException}
 *
 * Base exception class for all service exceptions from KinesisAnalyticsV2 service.
 *
 * @public
 */
export class ListApplicationOperationsCommand extends command<ListApplicationOperationsCommandInput, ListApplicationOperationsCommandOutput>(
  _ep0,
  _mw0,
  "ListApplicationOperations",
  ListApplicationOperations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListApplicationOperationsRequest;
      output: ListApplicationOperationsResponse;
    };
    sdk: {
      input: ListApplicationOperationsCommandInput;
      output: ListApplicationOperationsCommandOutput;
    };
  };
}
