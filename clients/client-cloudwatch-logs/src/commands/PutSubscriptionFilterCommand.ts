// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { PutSubscriptionFilterRequest } from "../models/models_0";
import { PutSubscriptionFilter$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link PutSubscriptionFilterCommand}.
 */
export interface PutSubscriptionFilterCommandInput extends PutSubscriptionFilterRequest {}
/**
 * @public
 *
 * The output of {@link PutSubscriptionFilterCommand}.
 */
export interface PutSubscriptionFilterCommandOutput extends __MetadataBearer {}

/**
 * Creates or updates a subscription filter and associates it with the specified log group. With subscription filters, you can subscribe
 * to a real-time stream of log events ingested through
 * [PutLogEvents](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutLogEvents.html) and have them delivered to a
 * specific destination. CloudWatch Logs Base64 encodes log events and compresses them with the GZIP format before it sends them to an
 * Amazon Web Services destination. For an OpenTelemetry Protocol (OTLP) endpoint, CloudWatch Logs sends OTLP protobuf payloads compressed
 * with the GZIP format.
 *
 * The following destinations are supported for subscription filters:
 *
 * - An Amazon Kinesis data stream belonging to the same account as the subscription filter, for same-account delivery.
 * - A logical destination created with
 *   [PutDestination](https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_PutDestination.html) that belongs to a
 *   different account, for cross-account delivery. We currently support Kinesis Data Streams and Firehose as logical destinations.
 * - An Amazon Kinesis Data Firehose delivery stream that belongs to the same account as the subscription filter, for same-account
 *   delivery.
 * - An Lambda function that belongs to the same account as the subscription filter, for same-account delivery.
 * - An HTTPS endpoint that accepts OpenTelemetry Protocol (OTLP) data, such as a third-party observability platform. Specify it with
 *   `otlpDestination` instead of `destinationArn`.
 *
 * Each log group can have up to five subscription filters associated with it. If you are updating an existing filter, you must specify
 * the correct name in `filterName`.
 *
 * Using regular expressions in filter patterns is supported. For these filters, there is a quota of two regular expression patterns
 * within a single filter pattern. There is also a quota of five regular expression patterns per log group. For more information about
 * using regular expressions in filter patterns, see [Filter pattern syntax for metric filters, subscription filters, filter log events,
 * and Live Tail](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/FilterAndPatternSyntax.html).
 *
 * To perform a `PutSubscriptionFilter` operation for any destination except a Lambda function or an OTLP endpoint, you must also have the
 * `iam:PassRole` permission. For an OTLP endpoint, you don't need `iam:PassRole`. Instead, you must also have permission to read the
 * secret referenced in `otlpDestination`: `secretsmanager:GetSecretValue` on the secret and `kms:Decrypt` on its key. If you can't read
 * the secret, the request fails with `AccessDeniedException`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchLogsClient, PutSubscriptionFilterCommand } from "@aws-sdk/client-cloudwatch-logs"; // ES Modules import
 * // const { CloudWatchLogsClient, PutSubscriptionFilterCommand } = require("@aws-sdk/client-cloudwatch-logs"); // CommonJS import
 * // import type { CloudWatchLogsClientConfig } from "@aws-sdk/client-cloudwatch-logs";
 * const config = {}; // type is CloudWatchLogsClientConfig
 * const client = new CloudWatchLogsClient(config);
 * const input = { // PutSubscriptionFilterRequest
 *   logGroupName: "STRING_VALUE", // required
 *   filterName: "STRING_VALUE", // required
 *   filterPattern: "STRING_VALUE", // required
 *   destinationArn: "STRING_VALUE",
 *   roleArn: "STRING_VALUE",
 *   distribution: "Random" || "ByLogStream",
 *   applyOnTransformedLogs: true || false,
 *   fieldSelectionCriteria: "STRING_VALUE",
 *   emitSystemFields: [ // EmitSystemFields
 *     "STRING_VALUE",
 *   ],
 *   otlpDestination: { // OtlpDestinationConfiguration
 *     endpoint: "STRING_VALUE",
 *     logsEndpoint: "STRING_VALUE",
 *     tracesEndpoint: "STRING_VALUE",
 *     maxPayloadSizeInBytes: Number("int"),
 *     headers: { // HttpHeaders
 *       "<keys>": "STRING_VALUE",
 *     },
 *     authentication: { // HttpAuthentication Union: only one key present
 *       apiKey: { // ApiKeyAuthentication
 *         headerName: "STRING_VALUE", // required
 *         secretArn: "STRING_VALUE", // required
 *       },
 *       bearerToken: { // BearerTokenAuthentication
 *         secretArn: "STRING_VALUE", // required
 *       },
 *       httpBasic: { // HttpBasicAuthentication
 *         username: "STRING_VALUE", // required
 *         secretArn: "STRING_VALUE", // required
 *       },
 *     },
 *   },
 * };
 * const command = new PutSubscriptionFilterCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param PutSubscriptionFilterCommandInput - {@link PutSubscriptionFilterCommandInput}
 * @returns {@link PutSubscriptionFilterCommandOutput}
 * @see {@link PutSubscriptionFilterCommandInput} for command's `input` shape.
 * @see {@link PutSubscriptionFilterCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchLogsClientResolvedConfig | config} for CloudWatchLogsClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You don't have sufficient permissions to perform this action.
 *
 * @throws {@link InvalidOperationException} (client fault)
 *
 * The operation is not valid on the specified resource.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * A parameter is specified incorrectly.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * You have reached the maximum number of resources that can be created.
 *
 * @throws {@link OperationAbortedException} (client fault)
 *
 * Multiple concurrent requests to update the same resource were in conflict.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource does not exist.
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *
 * The service cannot complete the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The request was throttled because of quota limits.
 *
 * @throws {@link CloudWatchLogsServiceException}
 *
 * Base exception class for all service exceptions from CloudWatchLogs service.
 *
 * @public
 */
export class PutSubscriptionFilterCommand extends command<PutSubscriptionFilterCommandInput, PutSubscriptionFilterCommandOutput>(
  _ep0,
  _mw0,
  "PutSubscriptionFilter",
  PutSubscriptionFilter$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: PutSubscriptionFilterRequest;
      output: {};
    };
    sdk: {
      input: PutSubscriptionFilterCommandInput;
      output: PutSubscriptionFilterCommandOutput;
    };
  };
}
