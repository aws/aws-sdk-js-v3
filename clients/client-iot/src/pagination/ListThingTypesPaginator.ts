// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThingTypesCommand,
  ListThingTypesCommandInput,
  ListThingTypesCommandOutput,
} from "../commands/ListThingTypesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThingTypes: (
  config: IoTPaginationConfiguration,
  input: ListThingTypesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThingTypesCommandOutput, NonNullable<ListThingTypesCommandOutput["thingTypes"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListThingTypesCommandInput,
  ListThingTypesCommandOutput,
  NonNullable<ListThingTypesCommandOutput["thingTypes"]>[number]
>(IoTClient, ListThingTypesCommand, "nextToken", "nextToken", "maxResults", "thingTypes");
