// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchThingsCommand,
  SearchThingsCommandInput,
  SearchThingsCommandOutput,
} from "../commands/SearchThingsCommand";
import { IoTThingsGraphClient } from "../IoTThingsGraphClient";
import type { IoTThingsGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchThings: (
  config: IoTThingsGraphPaginationConfiguration,
  input: SearchThingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchThingsCommandOutput, NonNullable<SearchThingsCommandOutput["things"]>[number]> = createPaginator<
  IoTThingsGraphPaginationConfiguration,
  SearchThingsCommandInput,
  SearchThingsCommandOutput,
  NonNullable<SearchThingsCommandOutput["things"]>[number]
>(IoTThingsGraphClient, SearchThingsCommand, "nextToken", "nextToken", "maxResults", "things");
