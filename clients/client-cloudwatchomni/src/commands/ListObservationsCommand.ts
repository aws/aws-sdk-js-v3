// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListObservationsInput, ListObservationsOutput } from "../models/models_0";
import { ListObservations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListObservationsCommand}.
 */
export interface ListObservationsCommandInput extends ListObservationsInput {}
/**
 * @public
 *
 * The output of {@link ListObservationsCommand}.
 */
export interface ListObservationsCommandOutput extends ListObservationsOutput, __MetadataBearer {}

/**
 * This operation is part of Observations, which is in preview release for Amazon CloudWatch
 * Omni and is subject to change.
 *
 * Lists observations matching the given filters.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, ListObservationsCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, ListObservationsCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // ListObservationsInput
 *   filters: { // ObservationFilters
 *     status: [ // ObservationStatusList
 *       "ACTIVE" || "INACTIVE",
 *     ],
 *     severity: [ // ObservationSeverityList
 *       "LOW" || "MEDIUM" || "HIGH",
 *     ],
 *     services: [ // IntelligenceServiceNameList
 *       "STRING_VALUE",
 *     ],
 *     timeRange: { // IntelligenceTimeRange
 *       start: new Date("TIMESTAMP"),
 *       end: new Date("TIMESTAMP"),
 *     },
 *   },
 *   maxResults: Number("int"),
 *   nextToken: "STRING_VALUE",
 *   observationIds: [ // ObservationIdList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new ListObservationsCommand(input);
 * const response = await client.send(command);
 * // { // ListObservationsOutput
 * //   items: [ // ObservationList // required
 * //     { // Observation
 * //       observationId: "STRING_VALUE", // required
 * //       accountId: "STRING_VALUE", // required
 * //       title: "STRING_VALUE", // required
 * //       summary: "STRING_VALUE", // required
 * //       severity: "LOW" || "MEDIUM" || "HIGH", // required
 * //       status: "ACTIVE" || "INACTIVE", // required
 * //       reasoning: "STRING_VALUE", // required
 * //       anomalies: [ // ObservationAnomalyList // required
 * //         "STRING_VALUE",
 * //       ],
 * //       affectedNodes: [ // ObservationNodeList
 * //         { // ObservationNode
 * //           name: "STRING_VALUE", // required
 * //           nodeType: "SERVICE" || "RESOURCE" || "REMOTE_SERVICE", // required
 * //           accountId: "STRING_VALUE", // required
 * //           sourceAccountId: "STRING_VALUE",
 * //           region: "STRING_VALUE", // required
 * //           cloudProvider: "STRING_VALUE", // required
 * //           nodeId: "STRING_VALUE",
 * //         },
 * //       ],
 * //       relatedChanges: [ // RelatedChangeList
 * //         { // RelatedChange
 * //           changeId: "STRING_VALUE", // required
 * //           changedAt: new Date("TIMESTAMP"), // required
 * //           type: "DEPLOY" || "CONFIG_CHANGE", // required
 * //           source: "STRING_VALUE", // required
 * //           summary: "STRING_VALUE", // required
 * //           node: {
 * //             name: "STRING_VALUE", // required
 * //             nodeType: "SERVICE" || "RESOURCE" || "REMOTE_SERVICE", // required
 * //             accountId: "STRING_VALUE", // required
 * //             sourceAccountId: "STRING_VALUE",
 * //             region: "STRING_VALUE", // required
 * //             cloudProvider: "STRING_VALUE", // required
 * //             nodeId: "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //       createdAt: new Date("TIMESTAMP"), // required
 * //       updatedAt: new Date("TIMESTAMP"), // required
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListObservationsCommandInput - {@link ListObservationsCommandInput}
 * @returns {@link ListObservationsCommandOutput}
 * @see {@link ListObservationsCommandInput} for command's `input` shape.
 * @see {@link ListObservationsCommandOutput} for command's `response` shape.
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
 * @example List the most severe open observations
 * ```javascript
 * // The following example lists observations, filtered to the HIGH severity in the ACTIVE status, most recently updated first. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   filters: {
 *     severity: [
 *       "HIGH"
 *     ],
 *     status: [
 *       "ACTIVE"
 *     ]
 *   },
 *   maxResults: 50
 * };
 * const command = new ListObservationsCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   items: [
 *     {
 *       accountId: "123456789012",
 *       affectedNodes: [
 *         {
 *           accountId: "123456789012",
 *           cloudProvider: "aws",
 *           name: "checkout-service",
 *           nodeType: "SERVICE",
 *           region: "us-east-1"
 *         },
 *         {
 *           accountId: "123456789012",
 *           cloudProvider: "aws",
 *           name: "payments-service",
 *           nodeType: "SERVICE",
 *           region: "us-east-1"
 *         }
 *       ],
 *       anomalies: [
 *         "3f6c1a4b8e0d2f5a7c9e1b3d5f7a9c0e2b4d6f8a0c2e4a6b8d0f2a4c6e8b0d2f",
 *         "7b2e4d6f8a0c1e3a5c7e9b1d3f5a7c9e0b2d4f6a8c0e2a4c6e8b0d2f4a6c8e0b"
 *       ],
 *       createdAt: "2026-09-16T00:05:00Z",
 *       observationId: "6f2c1a4b8e0d3f5a7c91",
 *       reasoning: "1. Checkout p99 latency increased sharply. 2. The rise aligns with slower responses from the payments dependency. 3. Both signals localize to the same Region.",
 *       severity: "HIGH",
 *       status: "ACTIVE",
 *       summary: "Checkout latency rose after its payments dependency began responding slowly. The slowdown is concentrated in one Region.",
 *       title: "Elevated checkout latency from a payments dependency",
 *       updatedAt: "2026-09-16T00:42:00Z"
 *     }
 *   ],
 *   nextToken: "eyJvZmZzZXQiOjUwfQ=="
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListObservationsCommand extends command<ListObservationsCommandInput, ListObservationsCommandOutput>(
  _ep0,
  _mw0,
  "ListObservations",
  ListObservations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListObservationsInput;
      output: ListObservationsOutput;
    };
    sdk: {
      input: ListObservationsCommandInput;
      output: ListObservationsCommandOutput;
    };
  };
}
