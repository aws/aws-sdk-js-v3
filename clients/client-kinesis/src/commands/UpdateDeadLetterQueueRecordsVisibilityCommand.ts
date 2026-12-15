// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type {
  UpdateDeadLetterQueueRecordsVisibilityInput,
  UpdateDeadLetterQueueRecordsVisibilityOutput,
} from "../models/models_0";
import { UpdateDeadLetterQueueRecordsVisibility$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateDeadLetterQueueRecordsVisibilityCommand}.
 */
export interface UpdateDeadLetterQueueRecordsVisibilityCommandInput extends UpdateDeadLetterQueueRecordsVisibilityInput {}
/**
 * @public
 *
 * The output of {@link UpdateDeadLetterQueueRecordsVisibilityCommand}.
 */
export interface UpdateDeadLetterQueueRecordsVisibilityCommandOutput extends UpdateDeadLetterQueueRecordsVisibilityOutput, __MetadataBearer {}

/**
 * Changes the visibility timeout of up to 10 dead-letter records that you have received from the specified queue but not yet
 * acknowledged. The result for each entry is reported individually in the response.
 *
 * Because the request can result in a combination of successful and unsuccessful entries, check the `Failed` list even when the call
 * returns an HTTP status code of `200`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { KinesisClient, UpdateDeadLetterQueueRecordsVisibilityCommand } from "@aws-sdk/client-kinesis"; // ES Modules import
 * // const { KinesisClient, UpdateDeadLetterQueueRecordsVisibilityCommand } = require("@aws-sdk/client-kinesis"); // CommonJS import
 * // import type { KinesisClientConfig } from "@aws-sdk/client-kinesis";
 * const config = {}; // type is KinesisClientConfig
 * const client = new KinesisClient(config);
 * const input = { // UpdateDeadLetterQueueRecordsVisibilityInput
 *   QueueARN: "STRING_VALUE", // required
 *   Entries: [ // UpdateDeadLetterQueueRecordsVisibilityRequestEntryList // required
 *     { // UpdateDeadLetterQueueRecordsVisibilityRequestEntry
 *       ReceiptHandle: "STRING_VALUE", // required
 *       VisibilityTimeoutSeconds: Number("int"), // required
 *     },
 *   ],
 * };
 * const command = new UpdateDeadLetterQueueRecordsVisibilityCommand(input);
 * const response = await client.send(command);
 * // { // UpdateDeadLetterQueueRecordsVisibilityOutput
 * //   Successful: [ // UpdateDeadLetterQueueRecordsVisibilityResultEntryList // required
 * //     { // UpdateDeadLetterQueueRecordsVisibilityResultEntry
 * //       ReceiptHandle: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   Failed: [ // UpdateDeadLetterQueueRecordsVisibilityErrorEntryList // required
 * //     { // UpdateDeadLetterQueueRecordsVisibilityErrorEntry
 * //       ReceiptHandle: "STRING_VALUE", // required
 * //       ErrorCode: "STRING_VALUE", // required
 * //       ErrorMessage: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param UpdateDeadLetterQueueRecordsVisibilityCommandInput - {@link UpdateDeadLetterQueueRecordsVisibilityCommandInput}
 * @returns {@link UpdateDeadLetterQueueRecordsVisibilityCommandOutput}
 * @see {@link UpdateDeadLetterQueueRecordsVisibilityCommandInput} for command's `input` shape.
 * @see {@link UpdateDeadLetterQueueRecordsVisibilityCommandOutput} for command's `response` shape.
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
export class UpdateDeadLetterQueueRecordsVisibilityCommand extends command<UpdateDeadLetterQueueRecordsVisibilityCommandInput, UpdateDeadLetterQueueRecordsVisibilityCommandOutput>(
  _ep0,
  _mw0,
  "UpdateDeadLetterQueueRecordsVisibility",
  UpdateDeadLetterQueueRecordsVisibility$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateDeadLetterQueueRecordsVisibilityInput;
      output: UpdateDeadLetterQueueRecordsVisibilityOutput;
    };
    sdk: {
      input: UpdateDeadLetterQueueRecordsVisibilityCommandInput;
      output: UpdateDeadLetterQueueRecordsVisibilityCommandOutput;
    };
  };
}
