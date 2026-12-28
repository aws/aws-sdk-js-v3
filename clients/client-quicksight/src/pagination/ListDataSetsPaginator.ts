// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSetsCommand,
  ListDataSetsCommandInput,
  ListDataSetsCommandOutput,
} from "../commands/ListDataSetsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSets: (
  config: QuickSightPaginationConfiguration,
  input: ListDataSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSetsCommandOutput, NonNullable<ListDataSetsCommandOutput["DataSetSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListDataSetsCommandInput,
  ListDataSetsCommandOutput,
  NonNullable<ListDataSetsCommandOutput["DataSetSummaries"]>[number]
>(QuickSightClient, ListDataSetsCommand, "NextToken", "NextToken", "MaxResults", "DataSetSummaries");
