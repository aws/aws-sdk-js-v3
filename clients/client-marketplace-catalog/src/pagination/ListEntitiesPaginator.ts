// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEntitiesCommand,
  ListEntitiesCommandInput,
  ListEntitiesCommandOutput,
} from "../commands/ListEntitiesCommand";
import { MarketplaceCatalogClient } from "../MarketplaceCatalogClient";
import type { MarketplaceCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEntities: (
  config: MarketplaceCatalogPaginationConfiguration,
  input: ListEntitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEntitiesCommandOutput, NonNullable<ListEntitiesCommandOutput["EntitySummaryList"]>[number]> = createPaginator<
  MarketplaceCatalogPaginationConfiguration,
  ListEntitiesCommandInput,
  ListEntitiesCommandOutput,
  NonNullable<ListEntitiesCommandOutput["EntitySummaryList"]>[number]
>(MarketplaceCatalogClient, ListEntitiesCommand, "NextToken", "NextToken", "MaxResults", "EntitySummaryList");
