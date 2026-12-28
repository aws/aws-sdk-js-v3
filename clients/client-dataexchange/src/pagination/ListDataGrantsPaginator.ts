// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataGrantsCommand,
  ListDataGrantsCommandInput,
  ListDataGrantsCommandOutput,
} from "../commands/ListDataGrantsCommand";
import { DataExchangeClient } from "../DataExchangeClient";
import type { DataExchangePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataGrants: (
  config: DataExchangePaginationConfiguration,
  input: ListDataGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataGrantsCommandOutput, NonNullable<ListDataGrantsCommandOutput["DataGrantSummaries"]>[number]> = createPaginator<
  DataExchangePaginationConfiguration,
  ListDataGrantsCommandInput,
  ListDataGrantsCommandOutput,
  NonNullable<ListDataGrantsCommandOutput["DataGrantSummaries"]>[number]
>(DataExchangeClient, ListDataGrantsCommand, "NextToken", "NextToken", "MaxResults", "DataGrantSummaries");
