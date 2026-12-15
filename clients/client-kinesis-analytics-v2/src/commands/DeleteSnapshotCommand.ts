// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteSnapshotRequest, DeleteSnapshotResponse } from "../models/models_0";
import { DeleteSnapshot$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteSnapshotCommand}.
 */
export interface DeleteSnapshotCommandInput extends DeleteSnapshotRequest {}
/**
 * @public
 *
 * The output of {@link DeleteSnapshotCommand}.
 */
export interface DeleteSnapshotCommandOutput extends DeleteSnapshotResponse, __MetadataBearer {}

/**
 * Deletes an enhanced snapshot. Snapshots are not scoped to an application, so you can delete a snapshot independently of the application
 * that it was created from.
 *
 * This operation is asynchronous. The response returns the snapshot ARN with the `DELETING` status. To track the progress of the
 * operation, use `DescribeSnapshotOperation`.
 *
 * You can delete a snapshot in the `READY` or `FAILED` status. If a snapshot operation, such as an export, uses the snapshot, Managed
 * Service for Apache Flink waits for that operation to finish before it deletes the snapshot. For a snapshot in any other status,
 * `ResourceInUseException` is returned.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KinesisAnalyticsV2Client, DeleteSnapshotCommand } from "@aws-sdk/client-kinesis-analytics-v2"; // ES Modules import
 * // const { KinesisAnalyticsV2Client, DeleteSnapshotCommand } = require("@aws-sdk/client-kinesis-analytics-v2"); // CommonJS import
 * // import type { KinesisAnalyticsV2ClientConfig } from "@aws-sdk/client-kinesis-analytics-v2";
 * const config = {}; // type is KinesisAnalyticsV2ClientConfig
 * const client = new KinesisAnalyticsV2Client(config);
 * const input = { // DeleteSnapshotRequest
 *   SnapshotName: "STRING_VALUE", // required
 *   SnapshotCreationTimestamp: new Date("TIMESTAMP"), // required
 * };
 * const command = new DeleteSnapshotCommand(input);
 * const response = await client.send(command);
 * // { // DeleteSnapshotResponse
 * //   SnapshotArn: "STRING_VALUE", // required
 * //   SnapshotStatus: "CREATING" || "READY" || "DELETING" || "FAILED", // required
 * //   SnapshotOperationId: "STRING_VALUE", // required
 * //   SnapshotOperationStatus: "IN_PROGRESS" || "SUCCESSFUL" || "FAILED" || "CANCELLED", // required
 * // };
 *
 * ```
 *
 * @param DeleteSnapshotCommandInput - {@link DeleteSnapshotCommandInput}
 * @returns {@link DeleteSnapshotCommandOutput}
 * @see {@link DeleteSnapshotCommandInput} for command's `input` shape.
 * @see {@link DeleteSnapshotCommandOutput} for command's `response` shape.
 * @see {@link KinesisAnalyticsV2ClientResolvedConfig | config} for KinesisAnalyticsV2Client's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *
 * Exception thrown as a result of concurrent modifications to an application or snapshot. This error can be the result of attempting to
 * modify an application without using the current application ID.
 *
 * @throws {@link InvalidArgumentException} (client fault)
 *
 * The specified input parameter value is not valid.
 *
 * @throws {@link ResourceInUseException} (client fault)
 *
 * The application or snapshot is not available for this operation.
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
export class DeleteSnapshotCommand extends command<DeleteSnapshotCommandInput, DeleteSnapshotCommandOutput>(
  _ep0,
  _mw0,
  "DeleteSnapshot",
  DeleteSnapshot$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteSnapshotRequest;
      output: DeleteSnapshotResponse;
    };
    sdk: {
      input: DeleteSnapshotCommandInput;
      output: DeleteSnapshotCommandOutput;
    };
  };
}
