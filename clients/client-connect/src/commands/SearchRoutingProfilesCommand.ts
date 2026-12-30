// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SearchRoutingProfilesResponse } from "../models/models_3";
import type { SearchRoutingProfilesRequest } from "../models/models_4";
import { SearchRoutingProfiles$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SearchRoutingProfilesCommand}.
 */
export interface SearchRoutingProfilesCommandInput extends SearchRoutingProfilesRequest {}
/**
 * @public
 *
 * The output of {@link SearchRoutingProfilesCommand}.
 */
export interface SearchRoutingProfilesCommandOutput extends SearchRoutingProfilesResponse, __MetadataBearer {}

/**
 * Searches routing profiles in a Connect Customer instance, with optional filtering.
 *
 * > **Note:** `SearchRoutingProfiles` does not populate LastModifiedRegion, LastModifiedTime, MediaConcurrencies.CrossChannelBehavior,
 * > and AgentAvailabilityTimer in its response, but
 * > [DescribeRoutingProfile](https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribeRoutingProfile.html) does.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, SearchRoutingProfilesCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, SearchRoutingProfilesCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // SearchRoutingProfilesRequest
 *   InstanceId: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   SearchFilter: { // RoutingProfileSearchFilter
 *     TagFilter: { // ControlPlaneTagFilter
 *       OrConditions: [ // TagOrConditionList
 *         [ // TagAndConditionList
 *           { // TagCondition
 *             TagKey: "STRING_VALUE",
 *             TagValue: "STRING_VALUE",
 *           },
 *         ],
 *       ],
 *       AndConditions: [
 *         {
 *           TagKey: "STRING_VALUE",
 *           TagValue: "STRING_VALUE",
 *         },
 *       ],
 *       TagCondition: "<TagCondition>",
 *     },
 *   },
 *   SearchCriteria: { // RoutingProfileSearchCriteria
 *     OrConditions: [ // RoutingProfileSearchConditionList
 *       {
 *         OrConditions: [
 *           "<RoutingProfileSearchCriteria>",
 *         ],
 *         AndConditions: [
 *           "<RoutingProfileSearchCriteria>",
 *         ],
 *         StringCondition: { // StringCondition
 *           FieldName: "STRING_VALUE",
 *           Value: "STRING_VALUE",
 *           ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *         },
 *       },
 *     ],
 *     AndConditions: [
 *       "<RoutingProfileSearchCriteria>",
 *     ],
 *     StringCondition: {
 *       FieldName: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *       ComparisonType: "STARTS_WITH" || "CONTAINS" || "EXACT" || "RELEVANCE",
 *     },
 *   },
 * };
 * const command = new SearchRoutingProfilesCommand(input);
 * const response = await client.send(command);
 * // { // SearchRoutingProfilesResponse
 * //   RoutingProfiles: [ // RoutingProfileList
 * //     { // RoutingProfile
 * //       InstanceId: "STRING_VALUE",
 * //       Name: "STRING_VALUE",
 * //       RoutingProfileArn: "STRING_VALUE",
 * //       RoutingProfileId: "STRING_VALUE",
 * //       Description: "STRING_VALUE",
 * //       MediaConcurrencies: [ // MediaConcurrencies
 * //         { // MediaConcurrency
 * //           Channel: "VOICE" || "CHAT" || "TASK" || "EMAIL", // required
 * //           Concurrency: Number("int"),
 * //           CrossChannelBehavior: { // CrossChannelBehavior
 * //             BehaviorType: "ROUTE_CURRENT_CHANNEL_ONLY" || "ROUTE_ANY_CHANNEL", // required
 * //           },
 * //           WorkloadTypeConcurrencies: [ // WorkloadTypeConcurrencies
 * //             { // WorkloadTypeConcurrency
 * //               WorkloadType: "STRING_VALUE", // required
 * //               Concurrency: Number("int"), // required
 * //               CrossChannelWorkloadBehavior: { // CrossChannelWorkloadBehavior
 * //                 ChannelWorkloadBehaviorType: "ROUTE_CURRENT_CHANNEL_CURRENT_WORKLOADTYPE_ONLY" || "ROUTE_CURRENT_CHANNEL_ANY_WORKLOADTYPE_ONLY" || "ROUTE_ANY_CHANNEL_ANY_WORKLOAD_TYPE",
 * //               },
 * //             },
 * //           ],
 * //         },
 * //       ],
 * //       DefaultOutboundQueueId: "STRING_VALUE",
 * //       Tags: { // TagMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //       NumberOfAssociatedQueues: Number("long"),
 * //       NumberOfAssociatedManualAssignmentQueues: Number("long"),
 * //       NumberOfAssociatedUsers: Number("long"),
 * //       AgentAvailabilityTimer: "TIME_SINCE_LAST_ACTIVITY" || "TIME_SINCE_LAST_INBOUND",
 * //       LastModifiedTime: new Date("TIMESTAMP"),
 * //       LastModifiedRegion: "STRING_VALUE",
 * //       IsDefault: true || false,
 * //       AssociatedQueueIds: [ // AssociatedQueueIdList
 * //         "STRING_VALUE",
 * //       ],
 * //       AssociatedManualAssignmentQueueIds: [
 * //         "STRING_VALUE",
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * //   ApproximateTotalCount: Number("long"),
 * // };
 *
 * ```
 *
 * @param SearchRoutingProfilesCommandInput - {@link SearchRoutingProfilesCommandInput}
 * @returns {@link SearchRoutingProfilesCommandOutput}
 * @see {@link SearchRoutingProfilesCommandInput} for command's `input` shape.
 * @see {@link SearchRoutingProfilesCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * Request processing failed because of an error or failure with the service.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * One or more of the specified parameters are not valid.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The throttling limit has been exceeded.
 *
 * @throws {@link ConnectServiceException}
 *
 * Base exception class for all service exceptions from Connect service.
 *
 * @public
 */
export class SearchRoutingProfilesCommand extends command<SearchRoutingProfilesCommandInput, SearchRoutingProfilesCommandOutput>(
  _ep0,
  _mw0,
  "SearchRoutingProfiles",
  SearchRoutingProfiles$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SearchRoutingProfilesRequest;
      output: SearchRoutingProfilesResponse;
    };
    sdk: {
      input: SearchRoutingProfilesCommandInput;
      output: SearchRoutingProfilesCommandOutput;
    };
  };
}
