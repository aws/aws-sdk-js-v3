// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSourcesCommand,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
} from "../commands/ListDataSourcesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSources: (
  config: QuickSightPaginationConfiguration,
  input: ListDataSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSourcesCommandOutput, NonNullable<ListDataSourcesCommandOutput["DataSources"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListDataSourcesCommandInput,
  ListDataSourcesCommandOutput,
  NonNullable<ListDataSourcesCommandOutput["DataSources"]>[number]
>(QuickSightClient, ListDataSourcesCommand, "NextToken", "NextToken", "MaxResults", "DataSources");
