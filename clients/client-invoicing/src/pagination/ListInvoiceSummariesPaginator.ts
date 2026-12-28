// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInvoiceSummariesCommand,
  ListInvoiceSummariesCommandInput,
  ListInvoiceSummariesCommandOutput,
} from "../commands/ListInvoiceSummariesCommand";
import { InvoicingClient } from "../InvoicingClient";
import type { InvoicingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvoiceSummaries: (
  config: InvoicingPaginationConfiguration,
  input: ListInvoiceSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvoiceSummariesCommandOutput, NonNullable<ListInvoiceSummariesCommandOutput["InvoiceSummaries"]>[number]> = createPaginator<
  InvoicingPaginationConfiguration,
  ListInvoiceSummariesCommandInput,
  ListInvoiceSummariesCommandOutput,
  NonNullable<ListInvoiceSummariesCommandOutput["InvoiceSummaries"]>[number]
>(InvoicingClient, ListInvoiceSummariesCommand, "NextToken", "NextToken", "MaxResults", "InvoiceSummaries");
