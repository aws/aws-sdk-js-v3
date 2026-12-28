// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProcurementPortalsCommand,
  ListProcurementPortalsCommandInput,
  ListProcurementPortalsCommandOutput,
} from "../commands/ListProcurementPortalsCommand";
import { InvoicingClient } from "../InvoicingClient";
import type { InvoicingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProcurementPortals: (
  config: InvoicingPaginationConfiguration,
  input: ListProcurementPortalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProcurementPortalsCommandOutput, NonNullable<ListProcurementPortalsCommandOutput["ProcurementPortals"]>[number]> = createPaginator<
  InvoicingPaginationConfiguration,
  ListProcurementPortalsCommandInput,
  ListProcurementPortalsCommandOutput,
  NonNullable<ListProcurementPortalsCommandOutput["ProcurementPortals"]>[number]
>(InvoicingClient, ListProcurementPortalsCommand, "NextToken", "NextToken", "MaxResults", "ProcurementPortals");
