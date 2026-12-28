// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListChildHoursOfOperationsCommand,
  ListChildHoursOfOperationsCommandInput,
  ListChildHoursOfOperationsCommandOutput,
} from "../commands/ListChildHoursOfOperationsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListChildHoursOfOperations: (
  config: ConnectPaginationConfiguration,
  input: ListChildHoursOfOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListChildHoursOfOperationsCommandOutput, NonNullable<ListChildHoursOfOperationsCommandOutput["ChildHoursOfOperationsSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListChildHoursOfOperationsCommandInput,
  ListChildHoursOfOperationsCommandOutput,
  NonNullable<ListChildHoursOfOperationsCommandOutput["ChildHoursOfOperationsSummaryList"]>[number]
>(ConnectClient, ListChildHoursOfOperationsCommand, "NextToken", "NextToken", "MaxResults", "ChildHoursOfOperationsSummaryList");
