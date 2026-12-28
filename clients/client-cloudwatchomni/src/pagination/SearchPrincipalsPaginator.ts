// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  SearchPrincipalsCommand,
  SearchPrincipalsCommandInput,
  SearchPrincipalsCommandOutput,
} from "../commands/SearchPrincipalsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchPrincipals: (
  config: CloudWatchOmniPaginationConfiguration,
  input: SearchPrincipalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchPrincipalsCommandOutput, NonNullable<SearchPrincipalsCommandOutput["results"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  SearchPrincipalsCommandInput,
  SearchPrincipalsCommandOutput,
  NonNullable<SearchPrincipalsCommandOutput["results"]>[number]
>(CloudWatchOmniClient, SearchPrincipalsCommand, "nextToken", "nextToken", "maxResults", "results");
