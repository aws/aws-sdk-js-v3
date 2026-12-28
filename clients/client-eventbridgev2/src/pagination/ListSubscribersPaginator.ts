// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscribersCommand,
  ListSubscribersCommandInput,
  ListSubscribersCommandOutput,
} from "../commands/ListSubscribersCommand";
import { EventBridgeV2Client } from "../EventBridgeV2Client";
import type { EventBridgeV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscribers: (
  config: EventBridgeV2PaginationConfiguration,
  input: ListSubscribersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscribersCommandOutput, NonNullable<ListSubscribersCommandOutput["Subscribers"]>[number]> = createPaginator<
  EventBridgeV2PaginationConfiguration,
  ListSubscribersCommandInput,
  ListSubscribersCommandOutput,
  NonNullable<ListSubscribersCommandOutput["Subscribers"]>[number]
>(EventBridgeV2Client, ListSubscribersCommand, "NextToken", "NextToken", "MaxResults", "Subscribers");
