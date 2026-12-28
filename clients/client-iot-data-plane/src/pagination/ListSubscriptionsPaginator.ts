// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubscriptionsCommand,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
} from "../commands/ListSubscriptionsCommand";
import { IoTDataPlaneClient } from "../IoTDataPlaneClient";
import type { IoTDataPlanePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubscriptions: (
  config: IoTDataPlanePaginationConfiguration,
  input: ListSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubscriptionsCommandOutput, NonNullable<ListSubscriptionsCommandOutput["subscriptions"]>[number]> = createPaginator<
  IoTDataPlanePaginationConfiguration,
  ListSubscriptionsCommandInput,
  ListSubscriptionsCommandOutput,
  NonNullable<ListSubscriptionsCommandOutput["subscriptions"]>[number]
>(IoTDataPlaneClient, ListSubscriptionsCommand, "nextToken", "nextToken", "maxResults", "subscriptions");
