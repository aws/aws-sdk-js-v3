// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThingsInThingGroupCommand,
  ListThingsInThingGroupCommandInput,
  ListThingsInThingGroupCommandOutput,
} from "../commands/ListThingsInThingGroupCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThingsInThingGroup: (
  config: IoTPaginationConfiguration,
  input: ListThingsInThingGroupCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingsInThingGroupCommandOutput, NonNullable<ListThingsInThingGroupCommandOutput["things"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingsInThingGroupCommandInput,
  ListThingsInThingGroupCommandOutput,
  NonNullable<ListThingsInThingGroupCommandOutput["things"]>[number]
>(IoTClient, ListThingsInThingGroupCommand, "nextToken", "nextToken", "maxResults", "things");
