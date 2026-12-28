// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchSystemInstancesCommand,
  SearchSystemInstancesCommandInput,
  SearchSystemInstancesCommandOutput,
} from "../commands/SearchSystemInstancesCommand";
import { IoTThingsGraphClient } from "../IoTThingsGraphClient";
import type { IoTThingsGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchSystemInstances: (
  config: IoTThingsGraphPaginationConfiguration,
  input: SearchSystemInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchSystemInstancesCommandOutput, NonNullable<SearchSystemInstancesCommandOutput["summaries"]>[number]> = createPaginator<
  IoTThingsGraphPaginationConfiguration,
  SearchSystemInstancesCommandInput,
  SearchSystemInstancesCommandOutput,
  NonNullable<SearchSystemInstancesCommandOutput["summaries"]>[number]
>(IoTThingsGraphClient, SearchSystemInstancesCommand, "nextToken", "nextToken", "maxResults", "summaries");
