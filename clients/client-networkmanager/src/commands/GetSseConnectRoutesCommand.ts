// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetSseConnectRoutesRequest, GetSseConnectRoutesResponse } from "../models/models_0";
import { GetSseConnectRoutes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetSseConnectRoutesCommand}.
 */
export interface GetSseConnectRoutesCommandInput extends GetSseConnectRoutesRequest {}
/**
 * @public
 *
 * The output of {@link GetSseConnectRoutesCommand}.
 */
export interface GetSseConnectRoutesCommandOutput extends GetSseConnectRoutesResponse, __MetadataBearer {}

/**
 * <p>Lists the routes of an SSE connect in a Region. You can filter the routes by destination CIDR block or by route destination. Results are paginated. Use the <code>NextToken</code> parameter to retrieve additional results.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, GetSseConnectRoutesCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, GetSseConnectRoutesCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // GetSseConnectRoutesRequest
 *   SseConnectId: "STRING_VALUE", // required
 *   RegionName: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 *   DestinationFilters: { // SseConnectRouteDestinationFilterMap
 *     "<keys>": [ // SseConnectRouteFilterValues
 *       "STRING_VALUE",
 *     ],
 *   },
 *   ExactCidrMatches: [ // SseConnectRouteCidrMatchList
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new GetSseConnectRoutesCommand(input);
 * const response = await client.send(command);
 * // { // GetSseConnectRoutesResponse
 * //   Routes: [ // SseConnectRouteList // required
 * //     { // SseConnectRoute
 * //       DestinationCidrBlock: "STRING_VALUE",
 * //       Destinations: [ // SseConnectRouteDestinationList
 * //         { // SseConnectRouteDestination
 * //           SseDestination: { // SseRouteSseDestination
 * //             SseRegion: "STRING_VALUE",
 * //             SseVendor: "STRING_VALUE",
 * //             SseRouteType: "SNAT" || "DEFAULT",
 * //           },
 * //           TransitGatewayDestination: { // SseRouteTransitGatewayDestination
 * //             SseConnectTransitGatewayAttachmentId: "STRING_VALUE",
 * //           },
 * //           CoreNetworkDestination: { // SseRouteCoreNetworkDestination
 * //             SseConnectCoreNetworkAttachmentId: "STRING_VALUE",
 * //           },
 * //         },
 * //       ],
 * //       Source: "SSE" || "ATTACHED_NETWORK",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetSseConnectRoutesCommandInput - {@link GetSseConnectRoutesCommandInput}
 * @returns {@link GetSseConnectRoutesCommandOutput}
 * @see {@link GetSseConnectRoutesCommandInput} for command's `input` shape.
 * @see {@link GetSseConnectRoutesCommandOutput} for command's `response` shape.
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
 * @example To get the routes of an SSE connect
 * ```javascript
 * // The following example returns the routes of an SSE connect in aa-example-1. Traffic from the attached network uses the default route to reach the SSE provider. Traffic from the SSE provider uses the 10.0.0.0/16 route to reach the attached transit gateway.
 * const input = {
 *   RegionName: "aa-example-1",
 *   SseConnectId: "sse-connect-1234567890abcdef0"
 * };
 * const command = new GetSseConnectRoutesCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Routes: [
 *     {
 *       DestinationCidrBlock: "0.0.0.0/0",
 *       Destinations: [
 *         {
 *           SseDestination: {
 *             SseRegion: "aa-example-1",
 *             SseRouteType: "DEFAULT",
 *             SseVendor: "PALO_ALTO"
 *           }
 *         }
 *       ],
 *       Source: "ATTACHED_NETWORK"
 *     },
 *     {
 *       DestinationCidrBlock: "10.0.0.0/16",
 *       Destinations: [
 *         {
 *           TransitGatewayDestination: {
 *             SseConnectTransitGatewayAttachmentId: "sse-connect-tgw-attach-1234567890abcdef0"
 *           }
 *         }
 *       ],
 *       Source: "SSE"
 *     }
 *   ]
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetSseConnectRoutesCommand extends command<GetSseConnectRoutesCommandInput, GetSseConnectRoutesCommandOutput>(
  _ep0,
  _mw0,
  "GetSseConnectRoutes",
  GetSseConnectRoutes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetSseConnectRoutesRequest;
      output: GetSseConnectRoutesResponse;
    };
    sdk: {
      input: GetSseConnectRoutesCommandInput;
      output: GetSseConnectRoutesCommandOutput;
    };
  };
}
