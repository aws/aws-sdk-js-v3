// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAnomaliesInput, ListAnomaliesOutput } from "../models/models_0";
import { ListAnomalies$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAnomaliesCommand}.
 */
export interface ListAnomaliesCommandInput extends ListAnomaliesInput {}
/**
 * @public
 *
 * The output of {@link ListAnomaliesCommand}.
 */
export interface ListAnomaliesCommandOutput extends ListAnomaliesOutput, __MetadataBearer {}

/**
 * This operation is part of Observations, which is in preview release for Amazon CloudWatch
 * Omni and is subject to change.
 *
 * Retrieves the anomalies matching the given filters.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, ListAnomaliesCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, ListAnomaliesCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // ListAnomaliesInput
 *   timeRange: { // IntelligenceTimeRange
 *     start: new Date("TIMESTAMP"),
 *     end: new Date("TIMESTAMP"),
 *   },
 *   services: [ // IntelligenceServiceNameList
 *     "STRING_VALUE",
 *   ],
 *   signalTypes: [ // AnomalySignalTypeList
 *     "logs" || "metrics" || "traces",
 *   ],
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   severity: "info" || "low" || "medium" || "high" || "critical",
 *   sourceAccountId: [ // SourceAccountIdList
 *     "STRING_VALUE",
 *   ],
 *   anomalyIds: [ // AnomalyIdList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new ListAnomaliesCommand(input);
 * const response = await client.send(command);
 * // { // ListAnomaliesOutput
 * //   items: [ // AnomalyList // required
 * //     { // Anomaly
 * //       anomalyId: "STRING_VALUE", // required
 * //       service: "STRING_VALUE", // required
 * //       signalType: "logs" || "metrics" || "traces", // required
 * //       anomalyType: "STRING_VALUE",
 * //       severity: "info" || "low" || "medium" || "high" || "critical",
 * //       description: "STRING_VALUE",
 * //       lastSeenAt: new Date("TIMESTAMP"),
 * //       firstSeenAt: new Date("TIMESTAMP"),
 * //       details: { // AnomalyDetails
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       title: "STRING_VALUE",
 * //       occurrenceCount: Number("int"),
 * //       sourceAccountId: "STRING_VALUE",
 * //       sourceRegion: "STRING_VALUE",
 * //       nodeId: "STRING_VALUE",
 * //       nodeType: "SERVICE" || "RESOURCE" || "REMOTE_SERVICE",
 * //       cloudProvider: "STRING_VALUE",
 * //       evidenceSamples: [ // EvidenceList
 * //         { // Evidence
 * //           startedAt: new Date("TIMESTAMP"),
 * //           endedAt: new Date("TIMESTAMP"),
 * //           measurement: { // EvidenceMeasurement
 * //             quantity: "STRING_VALUE",
 * //             statistic: "STRING_VALUE",
 * //             unit: "STRING_VALUE",
 * //             transform: "STRING_VALUE",
 * //             currentValue: Number("double"),
 * //             expectedValue: Number("double"),
 * //             expectedLower: Number("double"),
 * //             expectedUpper: Number("double"),
 * //             threshold: Number("double"),
 * //             sampleCount: Number("int"),
 * //             periodMinutes: Number("int"),
 * //             baselineIsNew: true || false,
 * //           },
 * //           detector: "STRING_VALUE",
 * //           source: "STRING_VALUE",
 * //           sampledFraction: Number("double"),
 * //           topContributors: [ // TopContributorList
 * //             { // TopContributor
 * //               dimension: "STRING_VALUE",
 * //               name: "STRING_VALUE",
 * //               share: Number("double"),
 * //             },
 * //           ],
 * //           omittedContributors: Number("int"),
 * //           telemetrySamples: [ // TelemetrySampleList
 * //             { // TelemetrySample
 * //               recordedAt: new Date("TIMESTAMP"),
 * //               message: "STRING_VALUE", // required
 * //             },
 * //           ],
 * //           signalDetails: { // EvidenceDetails Union: only one key present
 * //             log: { // LogEvidenceDetails
 * //               statusClass: "STRING_VALUE",
 * //               statusCodeField: "STRING_VALUE",
 * //             },
 * //             metric: { // MetricEvidenceDetails
 * //               signalLoss: { // MetricSignalLoss
 * //                 lastReportedAt: new Date("TIMESTAMP"),
 * //                 missingMinutes: Number("int"),
 * //                 lastValue: Number("double"),
 * //               },
 * //               signalOnset: { // MetricSignalOnset
 * //                 firstValue: Number("double"),
 * //                 absentMinutes: Number("int"),
 * //               },
 * //               countDrop: { // MetricCountDrop
 * //                 zeroCount: Number("int"),
 * //                 tailProbability: Number("double"),
 * //               },
 * //             },
 * //             trace: { // TraceEvidenceDetails
 * //               errorCount: Number("int"),
 * //               alarmedTools: [ // ToolNameList
 * //                 "STRING_VALUE",
 * //               ],
 * //               alarmedToolsOmitted: Number("int"),
 * //             },
 * //           },
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAnomaliesCommandInput - {@link ListAnomaliesCommandInput}
 * @returns {@link ListAnomaliesCommandOutput}
 * @see {@link ListAnomaliesCommandInput} for command's `input` shape.
 * @see {@link ListAnomaliesCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled due to exceeding the allowed request rate.
 *
 * @throws {@link ValidationException} (client fault)
 *  A parameter is specified incorrectly.
 *
 * @throws {@link CloudWatchOmniServiceException}
 * <p>Base exception class for all service exceptions from CloudWatchOmni service.</p>
 *
 *
 * @example List high-severity log anomalies for a service
 * ```javascript
 * // The following example lists the high-severity anomalies detected in the logs of one service over a one-hour window. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   maxResults: 25,
 *   services: [
 *     "checkout-service"
 *   ],
 *   severity: "high",
 *   signalTypes: [
 *     "logs"
 *   ],
 *   timeRange: {
 *     end: "2026-09-16T01:00:00Z",
 *     start: "2026-09-16T00:00:00Z"
 *   }
 * };
 * const command = new ListAnomaliesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       anomalyId: "3f6c1a4b8e0d2f5a7c9e1b3d5f7a9c0e2b4d6f8a0c2e4a6b8d0f2a4c6e8b0d2f",
 *       cloudProvider: "aws",
 *       description: "The rate of payment authorization errors in the checkout-service logs rose well above its usual level.",
 *       evidenceSamples: [
 *         {
 *           endedAt: "2026-09-16T00:10:00Z",
 *           measurement: {
 *             currentValue: 142,
 *             expectedValue: 4,
 *             periodMinutes: 5,
 *             quantity: "logEventCount",
 *             statistic: "Sum",
 *             unit: "Count"
 *           },
 *           startedAt: "2026-09-16T00:05:00Z",
 *           telemetrySamples: [
 *             {
 *               message: "Payment authorization failed: upstream timeout"
 *             }
 *           ]
 *         }
 *       ],
 *       firstSeenAt: "2026-09-16T00:05:00Z",
 *       lastSeenAt: "2026-09-16T00:41:00Z",
 *       occurrenceCount: 14,
 *       service: "checkout-service",
 *       severity: "high",
 *       signalType: "logs",
 *       sourceAccountId: "123456789012",
 *       sourceRegion: "us-east-1",
 *       title: "Payment authorization errors increased"
 *     }
 *   ],
 *   nextToken: "eyJvZmZzZXQiOjI1fQ=="
 * }
 * *\/
 * ```
 *
 * @example Retrieve anomalies by ID
 * ```javascript
 * // The following example retrieves two anomalies by their IDs, for example the anomalies an observation correlates. An ID that does not exist or that the caller cannot read is left out of the response. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   anomalyIds: [
 *     "3f6c1a4b8e0d2f5a7c9e1b3d5f7a9c0e2b4d6f8a0c2e4a6b8d0f2a4c6e8b0d2f",
 *     "7b2e4d6f8a0c1e3a5c7e9b1d3f5a7c9e0b2d4f6a8c0e2a4c6e8b0d2f4a6c8e0b"
 *   ]
 * };
 * const command = new ListAnomaliesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       anomalyId: "3f6c1a4b8e0d2f5a7c9e1b3d5f7a9c0e2b4d6f8a0c2e4a6b8d0f2a4c6e8b0d2f",
 *       firstSeenAt: "2026-09-16T00:05:00Z",
 *       lastSeenAt: "2026-09-16T00:41:00Z",
 *       service: "checkout-service",
 *       severity: "high",
 *       signalType: "logs"
 *     },
 *     {
 *       anomalyId: "7b2e4d6f8a0c1e3a5c7e9b1d3f5a7c9e0b2d4f6a8c0e2a4c6e8b0d2f4a6c8e0b",
 *       firstSeenAt: "2026-09-16T00:03:00Z",
 *       lastSeenAt: "2026-09-16T00:39:00Z",
 *       service: "payments-service",
 *       severity: "medium",
 *       signalType: "metrics"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example Read what accounted for a trace anomaly
 * ```javascript
 * // The following example lists trace anomalies for a service. Each occurrence states what it measured and what accounted for the anomalous excess. The error rate carries no statistic because nothing aggregated it in CloudWatch's sense — it is a ratio the detector derived from counts. The shares have different bases and must not be summed across dimensions: a tool share is a share of the anomalous excess, while an error-class share is a share of the total failures. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   maxResults: 25,
 *   services: [
 *     "payments-service"
 *   ],
 *   signalTypes: [
 *     "traces"
 *   ],
 *   timeRange: {
 *     end: "2026-09-16T01:00:00Z",
 *     start: "2026-09-16T00:00:00Z"
 *   }
 * };
 * const command = new ListAnomaliesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       anomalyId: "9d4f2b6a8c0e1f3a5b7d9f1c3e5a7b9d0f2c4e6a8b0d2f4c6e8a0b2d4f6c8e0a",
 *       description: "The error rate of the Authorize operation rose well above its usual level, concentrated in one tool.",
 *       evidenceSamples: [
 *         {
 *           detector: "sequential",
 *           endedAt: "2026-09-16T00:47:00Z",
 *           measurement: {
 *             currentValue: 0.42,
 *             expectedValue: 0.01,
 *             periodMinutes: 5,
 *             quantity: "errorRate",
 *             sampleCount: 200,
 *             threshold: 0.25,
 *             unit: "Ratio"
 *           },
 *           omittedContributors: 2,
 *           sampledFraction: 0.05,
 *           signalDetails: {
 *             trace: {
 *               alarmedTools: [
 *                 "chargeCard",
 *                 "lookupPolicy"
 *               ],
 *               alarmedToolsOmitted: 1,
 *               errorCount: 84
 *             }
 *           },
 *           source: "span_metrics_xray",
 *           startedAt: "2026-09-16T00:42:00Z",
 *           topContributors: [
 *             {
 *               dimension: "tool",
 *               name: "chargeCard",
 *               share: 0.68
 *             },
 *             {
 *               dimension: "errorClass",
 *               name: "PaymentTimeoutException",
 *               share: 0.42
 *             }
 *           ]
 *         }
 *       ],
 *       firstSeenAt: "2026-09-16T00:12:00Z",
 *       lastSeenAt: "2026-09-16T00:47:00Z",
 *       occurrenceCount: 8,
 *       service: "payments-service",
 *       severity: "high",
 *       signalType: "traces",
 *       title: "Authorize: error rate increased"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @example Read a metric anomaly, including one that measures no figure
 * ```javascript
 * // The following example lists metric anomalies. The first states the figure it compared, in the unit CloudWatch published the metric as; a metric occurrence carries no quantity, because the anomaly already names the metric. The second is a presence anomaly: it measures nothing, so it carries no measurement at all, and what it found is in signalDetails instead. Both still state the window their findings cover. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   maxResults: 25,
 *   signalTypes: [
 *     "metrics"
 *   ],
 *   timeRange: {
 *     end: "2026-09-16T01:00:00Z",
 *     start: "2026-09-16T00:00:00Z"
 *   }
 * };
 * const command = new ListAnomaliesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       anomalyId: "2c8e0a4f6b8d1e3a5c7f9b1d3e5a7c9f0b2d4e6a8c0f2b4d6e8a0c2f4b6d8e0a",
 *       evidenceSamples: [
 *         {
 *           detector: "mas_conformal_ks",
 *           endedAt: "2026-09-16T00:31:00Z",
 *           measurement: {
 *             baselineIsNew: true,
 *             currentValue: 1.44,
 *             expectedLower: 1.45,
 *             expectedUpper: 1.46,
 *             periodMinutes: 5,
 *             statistic: "Average",
 *             transform: "stddev_30m",
 *             unit: "Percent"
 *           },
 *           startedAt: "2026-09-16T00:26:00Z"
 *         }
 *       ],
 *       firstSeenAt: "2026-09-16T00:09:00Z",
 *       lastSeenAt: "2026-09-16T00:31:00Z",
 *       occurrenceCount: 5,
 *       service: "checkout-service",
 *       severity: "medium",
 *       signalType: "metrics",
 *       title: "AllocatorFragmentationRatio moved outside its expected range"
 *     },
 *     {
 *       anomalyId: "4a6c8e0b2d4f6a8c0e2b4d6f8a0c2e4b6d8f0a2c4e6b8d0f2a4c6e8b0d2f4a6c",
 *       evidenceSamples: [
 *         {
 *           detector: "presence",
 *           endedAt: "2026-09-16T00:24:00Z",
 *           signalDetails: {
 *             metric: {
 *               signalLoss: {
 *                 lastReportedAt: "2026-09-16T00:17:00Z",
 *                 lastValue: 5021,
 *                 missingMinutes: 7
 *               }
 *             }
 *           },
 *           startedAt: "2026-09-16T00:23:00Z"
 *         }
 *       ],
 *       firstSeenAt: "2026-09-16T00:24:00Z",
 *       lastSeenAt: "2026-09-16T00:24:00Z",
 *       occurrenceCount: 1,
 *       service: "payments-service",
 *       severity: "high",
 *       signalType: "metrics",
 *       title: "SystemErrors stopped reporting"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListAnomaliesCommand extends command<ListAnomaliesCommandInput, ListAnomaliesCommandOutput>(
  _ep0,
  _mw0,
  "ListAnomalies",
  ListAnomalies$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAnomaliesInput;
      output: ListAnomaliesOutput;
    };
    sdk: {
      input: ListAnomaliesCommandInput;
      output: ListAnomaliesCommandOutput;
    };
  };
}
