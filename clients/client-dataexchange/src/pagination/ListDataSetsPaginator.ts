// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataSetsCommand,
  ListDataSetsCommandInput,
  ListDataSetsCommandOutput,
} from "../commands/ListDataSetsCommand";
import { DataExchangeClient } from "../DataExchangeClient";
import type { DataExchangePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataSets: (
  config: DataExchangePaginationConfiguration,
  input: ListDataSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataSetsCommandOutput, NonNullable<ListDataSetsCommandOutput["DataSets"]>[number]> = createPaginator<
  DataExchangePaginationConfiguration,
  ListDataSetsCommandInput,
  ListDataSetsCommandOutput,
  NonNullable<ListDataSetsCommandOutput["DataSets"]>[number]
>(DataExchangeClient, ListDataSetsCommand, "NextToken", "NextToken", "MaxResults", "DataSets");
