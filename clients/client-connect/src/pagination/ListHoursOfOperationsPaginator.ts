// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHoursOfOperationsCommand,
  ListHoursOfOperationsCommandInput,
  ListHoursOfOperationsCommandOutput,
} from "../commands/ListHoursOfOperationsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHoursOfOperations: (
  config: ConnectPaginationConfiguration,
  input: ListHoursOfOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHoursOfOperationsCommandOutput, NonNullable<ListHoursOfOperationsCommandOutput["HoursOfOperationSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListHoursOfOperationsCommandInput,
  ListHoursOfOperationsCommandOutput,
  NonNullable<ListHoursOfOperationsCommandOutput["HoursOfOperationSummaryList"]>[number]
>(ConnectClient, ListHoursOfOperationsCommand, "NextToken", "NextToken", "MaxResults", "HoursOfOperationSummaryList");
