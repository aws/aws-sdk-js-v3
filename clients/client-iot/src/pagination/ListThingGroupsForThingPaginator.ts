// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThingGroupsForThingCommand,
  ListThingGroupsForThingCommandInput,
  ListThingGroupsForThingCommandOutput,
} from "../commands/ListThingGroupsForThingCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThingGroupsForThing: (
  config: IoTPaginationConfiguration,
  input: ListThingGroupsForThingCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingGroupsForThingCommandOutput, NonNullable<ListThingGroupsForThingCommandOutput["thingGroups"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingGroupsForThingCommandInput,
  ListThingGroupsForThingCommandOutput,
  NonNullable<ListThingGroupsForThingCommandOutput["thingGroups"]>[number]
>(IoTClient, ListThingGroupsForThingCommand, "nextToken", "nextToken", "maxResults", "thingGroups");
