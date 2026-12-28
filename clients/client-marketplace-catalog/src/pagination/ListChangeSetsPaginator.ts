// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChangeSetsCommand,
  ListChangeSetsCommandInput,
  ListChangeSetsCommandOutput,
} from "../commands/ListChangeSetsCommand";
import { MarketplaceCatalogClient } from "../MarketplaceCatalogClient";
import type { MarketplaceCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChangeSets: (
  config: MarketplaceCatalogPaginationConfiguration,
  input: ListChangeSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChangeSetsCommandOutput, NonNullable<ListChangeSetsCommandOutput["ChangeSetSummaryList"]>[number]> = createPaginator<
  MarketplaceCatalogPaginationConfiguration,
  ListChangeSetsCommandInput,
  ListChangeSetsCommandOutput,
  NonNullable<ListChangeSetsCommandOutput["ChangeSetSummaryList"]>[number]
>(MarketplaceCatalogClient, ListChangeSetsCommand, "NextToken", "NextToken", "MaxResults", "ChangeSetSummaryList");
