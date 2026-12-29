// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListRoutingProfileManualAssignmentQueuesRequest } from "../models/models_2";
import type { ListRoutingProfileManualAssignmentQueuesResponse } from "../models/models_3";
import { ListRoutingProfileManualAssignmentQueues$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListRoutingProfileManualAssignmentQueuesCommand}.
 */
export interface ListRoutingProfileManualAssignmentQueuesCommandInput extends ListRoutingProfileManualAssignmentQueuesRequest {}
/**
 * @public
 *
 * The output of {@link ListRoutingProfileManualAssignmentQueuesCommand}.
 */
export interface ListRoutingProfileManualAssignmentQueuesCommandOutput extends ListRoutingProfileManualAssignmentQueuesResponse, __MetadataBearer {}

/**
 * Lists the manual assignment queues associated with a routing profile.
 *
 * **Use cases**
 *
 * Following are common uses cases for this API:
 *
 * - This API returns list of queues where contacts can be manually assigned or picked by an agent who has access to the Worklist app. The
 *   user can additionally filter on queues, if they have access to those queues (otherwise a invalid request exception will be thrown).
 *
 *   For information about how manual contact assignment works in the agent workspace, see the [Access the Worklist app in the Connect
 *   Customer agent workspace](https://docs.aws.amazon.com/connect/latest/adminguide/worklist-app.html) in the *Connect Customer
 *   Administrator Guide*.
 *
 * **Important things to know**
 *
 * - This API only returns the manual assignment queues associated with a routing profile. Use the ListRoutingProfileQueues API to list
 *   the auto assignment queues for the routing profile.
 *
 * **Endpoints**: See [Connect Customer endpoints and quotas](https://docs.aws.amazon.com/general/latest/gr/connect_region.html).
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, ListRoutingProfileManualAssignmentQueuesCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, ListRoutingProfileManualAssignmentQueuesCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // ListRoutingProfileManualAssignmentQueuesRequest
 *   InstanceId: "STRING_VALUE", // required
 *   RoutingProfileId: "STRING_VALUE", // required
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 * };
 * const command = new ListRoutingProfileManualAssignmentQueuesCommand(input);
 * const response = await client.send(command);
 * // { // ListRoutingProfileManualAssignmentQueuesResponse
 * //   NextToken: "STRING_VALUE",
 * //   RoutingProfileManualAssignmentQueueConfigSummaryList: [ // RoutingProfileManualAssignmentQueueConfigSummaryList
 * //     { // RoutingProfileManualAssignmentQueueConfigSummary
 * //       QueueId: "STRING_VALUE", // required
 * //       QueueArn: "STRING_VALUE", // required
 * //       QueueName: "STRING_VALUE", // required
 * //       Channel: "VOICE" || "CHAT" || "TASK" || "EMAIL", // required
 * //     },
 * //   ],
 * //   LastModifiedTime: new Date("TIMESTAMP"),
 * //   LastModifiedRegion: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListRoutingProfileManualAssignmentQueuesCommandInput - {@link ListRoutingProfileManualAssignmentQueuesCommandInput}
 * @returns {@link ListRoutingProfileManualAssignmentQueuesCommandOutput}
 * @see {@link ListRoutingProfileManualAssignmentQueuesCommandInput} for command's `input` shape.
 * @see {@link ListRoutingProfileManualAssignmentQueuesCommandOutput} for command's `response` shape.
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
export class ListRoutingProfileManualAssignmentQueuesCommand extends command<ListRoutingProfileManualAssignmentQueuesCommandInput, ListRoutingProfileManualAssignmentQueuesCommandOutput>(
  _ep0,
  _mw0,
  "ListRoutingProfileManualAssignmentQueues",
  ListRoutingProfileManualAssignmentQueues$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListRoutingProfileManualAssignmentQueuesRequest;
      output: ListRoutingProfileManualAssignmentQueuesResponse;
    };
    sdk: {
      input: ListRoutingProfileManualAssignmentQueuesCommandInput;
      output: ListRoutingProfileManualAssignmentQueuesCommandOutput;
    };
  };
}
