// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeSubscriptionFiltersRequest, DescribeSubscriptionFiltersResponse } from "../models/models_0";
import { DescribeSubscriptionFilters$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeSubscriptionFiltersCommand}.
 */
export interface DescribeSubscriptionFiltersCommandInput extends DescribeSubscriptionFiltersRequest {}
/**
 * @public
 *
 * The output of {@link DescribeSubscriptionFiltersCommand}.
 */
export interface DescribeSubscriptionFiltersCommandOutput extends DescribeSubscriptionFiltersResponse, __MetadataBearer {}

/**
 * Lists the subscription filters for the specified log group. You can list all the subscription filters or filter the results by prefix.
 * The results are ASCII-sorted by filter name.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchLogsClient, DescribeSubscriptionFiltersCommand } from "@aws-sdk/client-cloudwatch-logs"; // ES Modules import
 * // const { CloudWatchLogsClient, DescribeSubscriptionFiltersCommand } = require("@aws-sdk/client-cloudwatch-logs"); // CommonJS import
 * // import type { CloudWatchLogsClientConfig } from "@aws-sdk/client-cloudwatch-logs";
 * const config = {}; // type is CloudWatchLogsClientConfig
 * const client = new CloudWatchLogsClient(config);
 * const input = { // DescribeSubscriptionFiltersRequest
 *   logGroupName: "STRING_VALUE", // required
 *   filterNamePrefix: "STRING_VALUE",
 *   nextToken: "STRING_VALUE",
 *   limit: Number("int"),
 * };
 * const command = new DescribeSubscriptionFiltersCommand(input);
 * const response = await client.send(command);
 * // { // DescribeSubscriptionFiltersResponse
 * //   subscriptionFilters: [ // SubscriptionFilters
 * //     { // SubscriptionFilter
 * //       filterName: "STRING_VALUE",
 * //       logGroupName: "STRING_VALUE",
 * //       filterPattern: "STRING_VALUE",
 * //       destinationArn: "STRING_VALUE",
 * //       roleArn: "STRING_VALUE",
 * //       distribution: "Random" || "ByLogStream",
 * //       applyOnTransformedLogs: true || false,
 * //       creationTime: Number("long"),
 * //       fieldSelectionCriteria: "STRING_VALUE",
 * //       emitSystemFields: [ // EmitSystemFields
 * //         "STRING_VALUE",
 * //       ],
 * //       otlpDestination: { // OtlpDestinationConfiguration
 * //         endpoint: "STRING_VALUE",
 * //         logsEndpoint: "STRING_VALUE",
 * //         tracesEndpoint: "STRING_VALUE",
 * //         maxPayloadSizeInBytes: Number("int"),
 * //         headers: { // HttpHeaders
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //         authentication: { // HttpAuthentication Union: only one key present
 * //           apiKey: { // ApiKeyAuthentication
 * //             headerName: "STRING_VALUE", // required
 * //             secretArn: "STRING_VALUE", // required
 * //           },
 * //           bearerToken: { // BearerTokenAuthentication
 * //             secretArn: "STRING_VALUE", // required
 * //           },
 * //           httpBasic: { // HttpBasicAuthentication
 * //             username: "STRING_VALUE", // required
 * //             secretArn: "STRING_VALUE", // required
 * //           },
 * //         },
 * //       },
 * //     },
 * //   ],
 * //   nextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param DescribeSubscriptionFiltersCommandInput - {@link DescribeSubscriptionFiltersCommandInput}
 * @returns {@link DescribeSubscriptionFiltersCommandOutput}
 * @see {@link DescribeSubscriptionFiltersCommandInput} for command's `input` shape.
 * @see {@link DescribeSubscriptionFiltersCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchLogsClientResolvedConfig | config} for CloudWatchLogsClient's `config` shape.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * A parameter is specified incorrectly.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource does not exist.
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *
 * The service cannot complete the request.
 *
 * @throws {@link CloudWatchLogsServiceException}
 *
 * Base exception class for all service exceptions from CloudWatchLogs service.
 *
 * @public
 */
export class DescribeSubscriptionFiltersCommand extends command<DescribeSubscriptionFiltersCommandInput, DescribeSubscriptionFiltersCommandOutput>(
  _ep0,
  _mw0,
  "DescribeSubscriptionFilters",
  DescribeSubscriptionFilters$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeSubscriptionFiltersRequest;
      output: DescribeSubscriptionFiltersResponse;
    };
    sdk: {
      input: DescribeSubscriptionFiltersCommandInput;
      output: DescribeSubscriptionFiltersCommandOutput;
    };
  };
}
