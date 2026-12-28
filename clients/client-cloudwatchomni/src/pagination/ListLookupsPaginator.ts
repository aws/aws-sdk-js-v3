// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import { ListLookupsCommand, ListLookupsCommandInput, ListLookupsCommandOutput } from "../commands/ListLookupsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLookups: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListLookupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLookupsCommandOutput, NonNullable<ListLookupsCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListLookupsCommandInput,
  ListLookupsCommandOutput,
  NonNullable<ListLookupsCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListLookupsCommand, "nextToken", "nextToken", "maxResults", "items");
