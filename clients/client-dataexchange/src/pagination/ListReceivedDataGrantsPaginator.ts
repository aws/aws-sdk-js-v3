// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReceivedDataGrantsCommand,
  ListReceivedDataGrantsCommandInput,
  ListReceivedDataGrantsCommandOutput,
} from "../commands/ListReceivedDataGrantsCommand";
import { DataExchangeClient } from "../DataExchangeClient";
import type { DataExchangePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReceivedDataGrants: (
  config: DataExchangePaginationConfiguration,
  input: ListReceivedDataGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReceivedDataGrantsCommandOutput, NonNullable<ListReceivedDataGrantsCommandOutput["DataGrantSummaries"]>[number]> = createPaginator<
  DataExchangePaginationConfiguration,
  ListReceivedDataGrantsCommandInput,
  ListReceivedDataGrantsCommandOutput,
  NonNullable<ListReceivedDataGrantsCommandOutput["DataGrantSummaries"]>[number]
>(DataExchangeClient, ListReceivedDataGrantsCommand, "NextToken", "NextToken", "MaxResults", "DataGrantSummaries");
