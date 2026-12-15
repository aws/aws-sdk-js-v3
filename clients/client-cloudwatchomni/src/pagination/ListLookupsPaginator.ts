// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListLookupsCommandOutput> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListLookupsCommandInput,
  ListLookupsCommandOutput
>(CloudWatchOmniClient, ListLookupsCommand, "nextToken", "nextToken", "maxResults");
