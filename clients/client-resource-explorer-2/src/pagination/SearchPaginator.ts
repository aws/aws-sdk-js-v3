// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchCommand, SearchCommandInput, SearchCommandOutput } from "../commands/SearchCommand";
import { ResourceExplorer2Client } from "../ResourceExplorer2Client";
import type { ResourceExplorer2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearch: (
  config: ResourceExplorer2PaginationConfiguration,
  input: SearchCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchCommandOutput, NonNullable<SearchCommandOutput["Resources"]>[number]> = createPaginator<
  ResourceExplorer2PaginationConfiguration,
  SearchCommandInput,
  SearchCommandOutput,
  NonNullable<SearchCommandOutput["Resources"]>[number]
>(ResourceExplorer2Client, SearchCommand, "NextToken", "NextToken", "MaxResults", "Resources");
