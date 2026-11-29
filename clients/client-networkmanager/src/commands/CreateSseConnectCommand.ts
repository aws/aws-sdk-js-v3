// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateSseConnectRequest, CreateSseConnectResponse } from "../models/models_0";
import { CreateSseConnect$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateSseConnectCommand}.
 */
export interface CreateSseConnectCommandInput extends CreateSseConnectRequest {}
/**
 * @public
 *
 * The output of {@link CreateSseConnectCommand}.
 */
export interface CreateSseConnectCommandOutput extends CreateSseConnectResponse, __MetadataBearer {}

/**
 * <p>Creates an Amazon VPC SSE connect (SSE connect). An SSE connect sends traffic from your Amazon Web Services Transit Gateway or Amazon Web Services Cloud WAN network through a third-party Security Service Edge (SSE) provider for inspection, policy enforcement, and internet egress.</p>
 *          <p>You can create one SSE connect for each SSE provider in your account. The SSE provider must be available in each Amazon Web Services Region that you specify. To find these Regions, use <a>ListSSERegions</a>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { NetworkManagerClient, CreateSseConnectCommand } from "@aws-sdk/client-networkmanager"; // ES Modules import
 * // const { NetworkManagerClient, CreateSseConnectCommand } = require("@aws-sdk/client-networkmanager"); // CommonJS import
 * // import type { NetworkManagerClientConfig } from "@aws-sdk/client-networkmanager";
 * const config = {}; // type is NetworkManagerClientConfig
 * const client = new NetworkManagerClient(config);
 * const input = { // CreateSseConnectRequest
 *   Description: "STRING_VALUE",
 *   SseRegions: [ // SseRegionNameList // required
 *     "STRING_VALUE",
 *   ],
 *   SseVendor: "STRING_VALUE", // required
 *   SseLicenseModel: "BRING_YOUR_OWN_LICENSE" || "AWS_MARKETPLACE",
 *   DryRun: true || false,
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 *   ClientToken: "STRING_VALUE",
 * };
 * const command = new CreateSseConnectCommand(input);
 * const response = await client.send(command);
 * // { // CreateSseConnectResponse
 * //   SseConnect: { // SseConnect
 * //     SseConnectId: "STRING_VALUE",
 * //     SseConnectArn: "STRING_VALUE",
 * //     Description: "STRING_VALUE",
 * //     SseRegions: [ // SseRegionList
 * //       { // SseConnectSseRegion
 * //         RegionName: "STRING_VALUE",
 * //         PeerHealthStatus: "HEALTHY" || "UNHEALTHY",
 * //       },
 * //     ],
 * //     AttachmentRegions: [ // SseConnectAttachmentRegionList
 * //       { // SseConnectAttachmentRegion
 * //         RegionName: "STRING_VALUE",
 * //       },
 * //     ],
 * //     SseVendor: "STRING_VALUE",
 * //     State: "CREATING" || "AVAILABLE" || "UPDATING" || "FAILED" || "DELETING" || "DELETED",
 * //     PartnerLinkStatus: "PENDING" || "LINKED" || "NOT_LINKED",
 * //     CreatedAt: new Date("TIMESTAMP"),
 * //     UpdatedAt: new Date("TIMESTAMP"),
 * //     Tags: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateSseConnectCommandInput - {@link CreateSseConnectCommandInput}
 * @returns {@link CreateSseConnectCommandOutput}
 * @see {@link CreateSseConnectCommandInput} for command's `input` shape.
 * @see {@link CreateSseConnectCommandOutput} for command's `response` shape.
 * @see {@link NetworkManagerClientResolvedConfig | config} for NetworkManagerClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>There was a conflict processing the request. Updating or deleting the resource can
 *             cause an inconsistent state.</p>
 *
 * @throws {@link DryRunOperation} (client fault)
 *  <p>You have the required permissions. You specified the <code>DryRun</code> parameter, so the request didn't run.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request has failed due to an internal error.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>A service limit was exceeded.</p>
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
 * @example To create an SSE connect
 * ```javascript
 * // The following example creates an SSE connect to an SSE provider in aa-example-1 and aa-example-2.
 * const input = {
 *   Description: "Branch internet egress",
 *   SseLicenseModel: "BRING_YOUR_OWN_LICENSE",
 *   SseRegions: [
 *     "aa-example-1",
 *     "aa-example-2"
 *   ],
 *   SseVendor: "PALO_ALTO",
 *   Tags: [
 *     {
 *       Key: "Name",
 *       Value: "branch-egress"
 *     }
 *   ]
 * };
 * const command = new CreateSseConnectCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   SseConnect: {
 *     Description: "Branch internet egress",
 *     PartnerLinkStatus: "PENDING",
 *     SseConnectArn: "arn:aws:networkmanager::111122223333:sse-connect/sse-connect-1234567890abcdef0",
 *     SseConnectId: "sse-connect-1234567890abcdef0",
 *     SseRegions: [
 *       {
 *         RegionName: "aa-example-1"
 *       },
 *       {
 *         RegionName: "aa-example-2"
 *       }
 *     ],
 *     SseVendor: "PALO_ALTO",
 *     State: "CREATING",
 *     Tags: [
 *       {
 *         Key: "Name",
 *         Value: "branch-egress"
 *       }
 *     ]
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateSseConnectCommand extends command<CreateSseConnectCommandInput, CreateSseConnectCommandOutput>(
  _ep0,
  _mw0,
  "CreateSseConnect",
  CreateSseConnect$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateSseConnectRequest;
      output: CreateSseConnectResponse;
    };
    sdk: {
      input: CreateSseConnectCommandInput;
      output: CreateSseConnectCommandOutput;
    };
  };
}
