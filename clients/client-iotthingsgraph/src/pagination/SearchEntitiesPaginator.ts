// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchEntitiesCommand,
  SearchEntitiesCommandInput,
  SearchEntitiesCommandOutput,
} from "../commands/SearchEntitiesCommand";
import { IoTThingsGraphClient } from "../IoTThingsGraphClient";
import type { IoTThingsGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchEntities: (
  config: IoTThingsGraphPaginationConfiguration,
  input: SearchEntitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchEntitiesCommandOutput, NonNullable<SearchEntitiesCommandOutput["descriptions"]>[number]> = createPaginator<
  IoTThingsGraphPaginationConfiguration,
  SearchEntitiesCommandInput,
  SearchEntitiesCommandOutput,
  NonNullable<SearchEntitiesCommandOutput["descriptions"]>[number]
>(IoTThingsGraphClient, SearchEntitiesCommand, "nextToken", "nextToken", "maxResults", "descriptions");
