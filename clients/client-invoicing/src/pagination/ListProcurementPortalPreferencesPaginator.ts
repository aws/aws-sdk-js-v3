// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProcurementPortalPreferencesCommand,
  ListProcurementPortalPreferencesCommandInput,
  ListProcurementPortalPreferencesCommandOutput,
} from "../commands/ListProcurementPortalPreferencesCommand";
import { InvoicingClient } from "../InvoicingClient";
import type { InvoicingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProcurementPortalPreferences: (
  config: InvoicingPaginationConfiguration,
  input: ListProcurementPortalPreferencesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProcurementPortalPreferencesCommandOutput, NonNullable<ListProcurementPortalPreferencesCommandOutput["ProcurementPortalPreferences"]>[number]> = createPaginator<
  InvoicingPaginationConfiguration,
  ListProcurementPortalPreferencesCommandInput,
  ListProcurementPortalPreferencesCommandOutput,
  NonNullable<ListProcurementPortalPreferencesCommandOutput["ProcurementPortalPreferences"]>[number]
>(InvoicingClient, ListProcurementPortalPreferencesCommand, "NextToken", "NextToken", "MaxResults", "ProcurementPortalPreferences");
