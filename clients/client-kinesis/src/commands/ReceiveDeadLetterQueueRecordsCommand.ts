// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw1, command } from "../commandBuilder";
import type { ReceiveDeadLetterQueueRecordsInput, ReceiveDeadLetterQueueRecordsOutput } from "../models/models_0";
import { ReceiveDeadLetterQueueRecords$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ReceiveDeadLetterQueueRecordsCommand}.
 */
export interface ReceiveDeadLetterQueueRecordsCommandInput extends ReceiveDeadLetterQueueRecordsInput {}
/**
 * @public
 *
 * The output of {@link ReceiveDeadLetterQueueRecordsCommand}.
 */
export interface ReceiveDeadLetterQueueRecordsCommandOutput extends ReceiveDeadLetterQueueRecordsOutput, __MetadataBearer {}

/**
 * Receives up to 10 dead-letter records from the specified queue. Each queue has built-in dead-letter handling: when a record has been
 * received `MaxReceiveCount` times without being acknowledged, it becomes a dead-letter record, which usually means your queue consumer
 * could not process it. The dead-letter record stays in the same queue, and ReceiveQueueRecords no longer returns it.
 *
 * Dead-letter records carry the same data and partition key as when they were first delivered, and are returned with a receipt handle.
 * Use the receipt handle to acknowledge the record with AcknowledgeDeadLetterQueueRecords, which discards it, to change its visibility
 * with UpdateDeadLetterQueueRecordsVisibility, or to restore it with RestoreDeadLetterQueueRecords, which returns it to the normal
 * receive path so that ReceiveQueueRecords can return it again.
 *
 * Use this operation to inspect the records your queue consumer could not process, so you can correct the cause and then either
 * acknowledge or restore them.
 *
 * A queue delivers dead-letter records while it is in the `ACTIVE` state.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KinesisClient, ReceiveDeadLetterQueueRecordsCommand } from "@aws-sdk/client-kinesis"; // ES Modules import
 * // const { KinesisClient, ReceiveDeadLetterQueueRecordsCommand } = require("@aws-sdk/client-kinesis"); // CommonJS import
 * // import type { KinesisClientConfig } from "@aws-sdk/client-kinesis";
 * const config = {}; // type is KinesisClientConfig
 * const client = new KinesisClient(config);
 * const input = { // ReceiveDeadLetterQueueRecordsInput
 *   QueueARN: "STRING_VALUE", // required
 *   Limit: Number("int"),
 *   WaitTimeSeconds: Number("int"),
 *   VisibilityTimeoutSeconds: Number("int"),
 * };
 * const command = new ReceiveDeadLetterQueueRecordsCommand(input);
 * const response = await client.send(command);
 * // { // ReceiveDeadLetterQueueRecordsOutput
 * //   QueueRecords: [ // QueueRecordList // required
 * //     { // QueueRecord
 * //       ReceiptHandle: "STRING_VALUE", // required
 * //       RecordId: "STRING_VALUE", // required
 * //       PartitionKey: "STRING_VALUE",
 * //       Data: new Uint8Array(), // required
 * //       ApproximateArrivalTimestamp: new Date("TIMESTAMP"), // required
 * //       FirstReceiveTimestamp: new Date("TIMESTAMP"), // required
 * //       ReceiveCount: Number("int"), // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param ReceiveDeadLetterQueueRecordsCommandInput - {@link ReceiveDeadLetterQueueRecordsCommandInput}
 * @returns {@link ReceiveDeadLetterQueueRecordsCommandOutput}
 * @see {@link ReceiveDeadLetterQueueRecordsCommandInput} for command's `input` shape.
 * @see {@link ReceiveDeadLetterQueueRecordsCommandOutput} for command's `response` shape.
 * @see {@link KinesisClientResolvedConfig | config} for KinesisClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * Specifies that you do not have the permissions required to perform this operation.
 *
 * @throws {@link InternalFailureException} (server fault)
 *
 * The processing of the request failed because of an unknown error, exception, or failure.
 *
 * @throws {@link InvalidArgumentException} (client fault)
 *
 * A specified parameter exceeds its restrictions, is not supported, or can't be used. For more information, see the returned message.
 *
 * @throws {@link KMSAccessDeniedException} (client fault)
 *
 * The ciphertext references a key that doesn't exist or that you don't have access to.
 *
 * @throws {@link KMSDisabledException} (client fault)
 *
 * The request was rejected because the specified KMS key isn't enabled.
 *
 * @throws {@link KMSInvalidStateException} (client fault)
 *
 * The request was rejected because the state of the specified resource isn't valid for this request. For more information, see [How Key
 * State Affects Use of a Customer Master Key](https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html) in the *Amazon Web
 * Services Key Management Service Developer Guide*.
 *
 * @throws {@link KMSNotFoundException} (client fault)
 *
 * The request was rejected because the specified entity or resource can't be found.
 *
 * @throws {@link KMSOptInRequired} (client fault)
 *
 * The Amazon Web Services access key ID needs a subscription for the service.
 *
 * @throws {@link KMSThrottlingException} (client fault)
 *
 * The request was denied due to request throttling. For more information about throttling, see
 * [Limits](https://docs.aws.amazon.com/kms/latest/developerguide/limits.html#requests-per-second) in the *Amazon Web Services Key
 * Management Service Developer Guide*.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The requested resource could not be found. The stream might not be specified correctly.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was denied because the request rate is too high. Reduce the frequency of your requests, and retry them with exponential
 * backoff.
 *
 * @throws {@link KinesisServiceException}
 *
 * Base exception class for all service exceptions from Kinesis service.
 *
 * @public
 */
export class ReceiveDeadLetterQueueRecordsCommand extends command<ReceiveDeadLetterQueueRecordsCommandInput, ReceiveDeadLetterQueueRecordsCommandOutput>(
  _ep0,
  _mw1,
  "ReceiveDeadLetterQueueRecords",
  ReceiveDeadLetterQueueRecords$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ReceiveDeadLetterQueueRecordsInput;
      output: ReceiveDeadLetterQueueRecordsOutput;
    };
    sdk: {
      input: ReceiveDeadLetterQueueRecordsCommandInput;
      output: ReceiveDeadLetterQueueRecordsCommandOutput;
    };
  };
}
