// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInvoiceUnitsCommand,
  ListInvoiceUnitsCommandInput,
  ListInvoiceUnitsCommandOutput,
} from "../commands/ListInvoiceUnitsCommand";
import { InvoicingClient } from "../InvoicingClient";
import type { InvoicingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvoiceUnits: (
  config: InvoicingPaginationConfiguration,
  input: ListInvoiceUnitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvoiceUnitsCommandOutput, NonNullable<ListInvoiceUnitsCommandOutput["InvoiceUnits"]>[number]> = createPaginator<
  InvoicingPaginationConfiguration,
  ListInvoiceUnitsCommandInput,
  ListInvoiceUnitsCommandOutput,
  NonNullable<ListInvoiceUnitsCommandOutput["InvoiceUnits"]>[number]
>(InvoicingClient, ListInvoiceUnitsCommand, "NextToken", "NextToken", "MaxResults", "InvoiceUnits");
