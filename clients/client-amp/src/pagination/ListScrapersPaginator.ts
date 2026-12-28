// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmpClient } from "../AmpClient";
import {
  ListScrapersCommand,
  ListScrapersCommandInput,
  ListScrapersCommandOutput,
} from "../commands/ListScrapersCommand";
import type { AmpPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScrapers: (
  config: AmpPaginationConfiguration,
  input: ListScrapersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScrapersCommandOutput, NonNullable<ListScrapersCommandOutput["scrapers"]>[number]> = createPaginator<
  AmpPaginationConfiguration,
  ListScrapersCommandInput,
  ListScrapersCommandOutput,
  NonNullable<ListScrapersCommandOutput["scrapers"]>[number]
>(AmpClient, ListScrapersCommand, "nextToken", "nextToken", "maxResults", "scrapers");
