// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchResourcesCommand,
  SearchResourcesCommandInput,
  SearchResourcesCommandOutput,
} from "../commands/SearchResourcesCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchResources: (
  config: Macie2PaginationConfiguration,
  input: SearchResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchResourcesCommandOutput, NonNullable<SearchResourcesCommandOutput["matchingResources"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  SearchResourcesCommandInput,
  SearchResourcesCommandOutput,
  NonNullable<SearchResourcesCommandOutput["matchingResources"]>[number]
>(Macie2Client, SearchResourcesCommand, "nextToken", "nextToken", "maxResults", "matchingResources");
