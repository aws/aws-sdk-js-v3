// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListCoreNetworkDryRunRoutesRequest, ListCoreNetworkDryRunRoutesResponse } from "../models/models_0";
import { ListCoreNetworkDryRunRoutes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListCoreNetworkDryRunRoutesCommand}.
 */
export interface ListCoreNetworkDryRunRoutesCommandInput extends ListCoreNetworkDryRunRoutesRequest {}
/**
 * @public
 *
 * The output of {@link ListCoreNetworkDryRunRoutesCommand}.
 */
export interface ListCoreNetworkDryRunRoutesCommandOutput extends ListCoreNetworkDryRunRoutesResponse, __MetadataBearer {}

/**
 * <p>Returns the routes that a core network policy version produces in a segment or network function group at an edge location. Each route shows how it changes compared to the current routes of the core network.</p>
 *          <p>Before you call this operation, use <code>StartCoreNetworkPolicyDryRun</code> to start a dry run of the policy version, and wait for the dry run to reach the <code>AVAILABLE</code> state.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, ListCoreNetworkDryRunRoutesCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, ListCoreNetworkDryRunRoutesCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // ListCoreNetworkDryRunRoutesRequest
 *   CoreNetworkId: "STRING_VALUE", // required
 *   EdgeLocation: "STRING_VALUE", // required
 *   SegmentName: "STRING_VALUE",
 *   NetworkFunctionGroupName: "STRING_VALUE",
 *   PolicyVersionId: Number("int"), // required
 *   ExactCidrMatches: [ // DryRunRouteFilterList
 *     "STRING_VALUE",
 *   ],
 *   LongestPrefixMatches: [
 *     "STRING_VALUE",
 *   ],
 *   SubnetOfMatches: [
 *     "STRING_VALUE",
 *   ],
 *   SupernetOfMatches: [
 *     "STRING_VALUE",
 *   ],
 *   PrefixListIds: [
 *     "STRING_VALUE",
 *   ],
 *   States: [ // DryRunRouteStateList
 *     "ACTIVE" || "BLACKHOLE" || "PENDING_DEPLOYMENT",
 *   ],
 *   Types: [ // DryRunRouteTypeList
 *     "PROPAGATED" || "STATIC" || "SYSTEM",
 *   ],
 *   DestinationFilters: { // DryRunFilterMap
 *     "<keys>": [ // DryRunFilterValues
 *       "STRING_VALUE",
 *     ],
 *   },
 *   DryRunChangeStates: [ // DryRunRouteChangeStateList
 *     "ADDED" || "REMOVED" || "UPDATED" || "NO_CHANGES",
 *   ],
 *   IsOverlappingRoute: true || false,
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListCoreNetworkDryRunRoutesCommand(input);
 * const response = await client.send(command);
 * // { // ListCoreNetworkDryRunRoutesResponse
 * //   NetworkRoutes: [ // NetworkRouteList
 * //     { // NetworkRoute
 * //       DestinationCidrBlock: "STRING_VALUE",
 * //       Destinations: [ // NetworkRouteDestinationList
 * //         { // NetworkRouteDestination
 * //           CoreNetworkAttachmentId: "STRING_VALUE",
 * //           TransitGatewayAttachmentId: "STRING_VALUE",
 * //           SegmentName: "STRING_VALUE",
 * //           NetworkFunctionGroupName: "STRING_VALUE",
 * //           EdgeLocation: "STRING_VALUE",
 * //           ResourceType: "STRING_VALUE",
 * //           ResourceId: "STRING_VALUE",
 * //         },
 * //       ],
 * //       PrefixListId: "STRING_VALUE",
 * //       State: "ACTIVE" || "BLACKHOLE" || "PENDING_DEPLOYMENT",
 * //       Type: "PROPAGATED" || "STATIC" || "SYSTEM",
 * //       IsOverlappingRoute: true || false,
 * //       DryRunChangeState: "ADDED" || "REMOVED" || "UPDATED" || "NO_CHANGES",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListCoreNetworkDryRunRoutesCommandInput - {@link ListCoreNetworkDryRunRoutesCommandInput}
 * @returns {@link ListCoreNetworkDryRunRoutesCommandOutput}
 * @see {@link ListCoreNetworkDryRunRoutesCommandInput} for command's `input` shape.
 * @see {@link ListCoreNetworkDryRunRoutesCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request has failed due to an internal error.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource could not be found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied due to request throttling.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input fails to satisfy the constraints.</p>
 *
 * @throws {@link NetworkManagerServiceException}
 * <p>Base exception class for all service exceptions from NetworkManager service.</p>
 *
 *
 * @example Example – Listing the routes that a dry run adds to a segment
 * ```javascript
 * //
 * const input = {
 *   CoreNetworkId: "core-network-0123456789abcdef0",
 *   DryRunChangeStates: [
 *     "ADDED"
 *   ],
 *   EdgeLocation: "aa-example-1",
 *   MaxResults: 10,
 *   PolicyVersionId: 2,
 *   SegmentName: "prod"
 * };
 * const command = new ListCoreNetworkDryRunRoutesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   NetworkRoutes: [
 *     {
 *       DestinationCidrBlock: "10.24.34.0/24",
 *       Destinations: [
 *         {
 *           CoreNetworkAttachmentId: "attachment-0123456789abcdef0",
 *           EdgeLocation: "aa-example-1",
 *           ResourceId: "vpc-0123456789abcdef0",
 *           ResourceType: "vpc",
 *           SegmentName: "prod"
 *         }
 *       ],
 *       DryRunChangeState: "ADDED",
 *       IsOverlappingRoute: false,
 *       State: "ACTIVE",
 *       Type: "PROPAGATED"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ListCoreNetworkDryRunRoutesCommand extends command<ListCoreNetworkDryRunRoutesCommandInput, ListCoreNetworkDryRunRoutesCommandOutput>(
  _ep0,
  _mw0,
  "ListCoreNetworkDryRunRoutes",
  ListCoreNetworkDryRunRoutes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListCoreNetworkDryRunRoutesRequest;
      output: ListCoreNetworkDryRunRoutesResponse;
    };
    sdk: {
      input: ListCoreNetworkDryRunRoutesCommandInput;
      output: ListCoreNetworkDryRunRoutesCommandOutput;
    };
  };
}
