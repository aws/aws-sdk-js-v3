// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchHoursOfOperationsCommand,
  SearchHoursOfOperationsCommandInput,
  SearchHoursOfOperationsCommandOutput,
} from "../commands/SearchHoursOfOperationsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchHoursOfOperations: (
  config: ConnectPaginationConfiguration,
  input: SearchHoursOfOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchHoursOfOperationsCommandOutput, NonNullable<SearchHoursOfOperationsCommandOutput["HoursOfOperations"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchHoursOfOperationsCommandInput,
  SearchHoursOfOperationsCommandOutput,
  NonNullable<SearchHoursOfOperationsCommandOutput["HoursOfOperations"]>[number]
>(ConnectClient, SearchHoursOfOperationsCommand, "NextToken", "NextToken", "MaxResults", "HoursOfOperations");
