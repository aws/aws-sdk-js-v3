// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrackerConsumersCommand,
  ListTrackerConsumersCommandInput,
  ListTrackerConsumersCommandOutput,
} from "../commands/ListTrackerConsumersCommand";
import { LocationClient } from "../LocationClient";
import type { LocationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrackerConsumers: (
  config: LocationPaginationConfiguration,
  input: ListTrackerConsumersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrackerConsumersCommandOutput, NonNullable<ListTrackerConsumersCommandOutput["ConsumerArns"]>[number]> = createPaginator<
  LocationPaginationConfiguration,
  ListTrackerConsumersCommandInput,
  ListTrackerConsumersCommandOutput,
  NonNullable<ListTrackerConsumersCommandOutput["ConsumerArns"]>[number]
>(LocationClient, ListTrackerConsumersCommand, "NextToken", "NextToken", "MaxResults", "ConsumerArns");
