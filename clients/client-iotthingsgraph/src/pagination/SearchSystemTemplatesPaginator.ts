// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchSystemTemplatesCommand,
  SearchSystemTemplatesCommandInput,
  SearchSystemTemplatesCommandOutput,
} from "../commands/SearchSystemTemplatesCommand";
import { IoTThingsGraphClient } from "../IoTThingsGraphClient";
import type { IoTThingsGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchSystemTemplates: (
  config: IoTThingsGraphPaginationConfiguration,
  input: SearchSystemTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchSystemTemplatesCommandOutput, NonNullable<SearchSystemTemplatesCommandOutput["summaries"]>[number]> = createPaginator<
  IoTThingsGraphPaginationConfiguration,
  SearchSystemTemplatesCommandInput,
  SearchSystemTemplatesCommandOutput,
  NonNullable<SearchSystemTemplatesCommandOutput["summaries"]>[number]
>(IoTThingsGraphClient, SearchSystemTemplatesCommand, "nextToken", "nextToken", "maxResults", "summaries");
