// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJobExecutionsForThingCommand,
  ListJobExecutionsForThingCommandInput,
  ListJobExecutionsForThingCommandOutput,
} from "../commands/ListJobExecutionsForThingCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobExecutionsForThing: (
  config: IoTPaginationConfiguration,
  input: ListJobExecutionsForThingCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobExecutionsForThingCommandOutput, NonNullable<ListJobExecutionsForThingCommandOutput["executionSummaries"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListJobExecutionsForThingCommandInput,
  ListJobExecutionsForThingCommandOutput,
  NonNullable<ListJobExecutionsForThingCommandOutput["executionSummaries"]>[number]
>(IoTClient, ListJobExecutionsForThingCommand, "nextToken", "nextToken", "maxResults", "executionSummaries");
