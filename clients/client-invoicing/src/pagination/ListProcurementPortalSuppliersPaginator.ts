// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProcurementPortalSuppliersCommand,
  ListProcurementPortalSuppliersCommandInput,
  ListProcurementPortalSuppliersCommandOutput,
} from "../commands/ListProcurementPortalSuppliersCommand";
import { InvoicingClient } from "../InvoicingClient";
import type { InvoicingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProcurementPortalSuppliers: (
  config: InvoicingPaginationConfiguration,
  input: ListProcurementPortalSuppliersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProcurementPortalSuppliersCommandOutput, NonNullable<ListProcurementPortalSuppliersCommandOutput["ProcurementPortalSuppliers"]>[number]> = createPaginator<
  InvoicingPaginationConfiguration,
  ListProcurementPortalSuppliersCommandInput,
  ListProcurementPortalSuppliersCommandOutput,
  NonNullable<ListProcurementPortalSuppliersCommandOutput["ProcurementPortalSuppliers"]>[number]
>(InvoicingClient, ListProcurementPortalSuppliersCommand, "NextToken", "NextToken", "MaxResults", "ProcurementPortalSuppliers");
