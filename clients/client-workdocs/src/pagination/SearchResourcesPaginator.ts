// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchResourcesCommand,
  SearchResourcesCommandInput,
  SearchResourcesCommandOutput,
} from "../commands/SearchResourcesCommand";
import { WorkDocsClient } from "../WorkDocsClient";
import type { WorkDocsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchResources: (
  config: WorkDocsPaginationConfiguration,
  input: SearchResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchResourcesCommandOutput, NonNullable<SearchResourcesCommandOutput["Items"]>[number]> = createPaginator<
  WorkDocsPaginationConfiguration,
  SearchResourcesCommandInput,
  SearchResourcesCommandOutput,
  NonNullable<SearchResourcesCommandOutput["Items"]>[number]
>(WorkDocsClient, SearchResourcesCommand, "Marker", "Marker", "Limit", "Items");
