// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThingGroupsCommand,
  ListThingGroupsCommandInput,
  ListThingGroupsCommandOutput,
} from "../commands/ListThingGroupsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThingGroups: (
  config: IoTPaginationConfiguration,
  input: ListThingGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingGroupsCommandOutput, NonNullable<ListThingGroupsCommandOutput["thingGroups"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingGroupsCommandInput,
  ListThingGroupsCommandOutput,
  NonNullable<ListThingGroupsCommandOutput["thingGroups"]>[number]
>(IoTClient, ListThingGroupsCommand, "nextToken", "nextToken", "maxResults", "thingGroups");
