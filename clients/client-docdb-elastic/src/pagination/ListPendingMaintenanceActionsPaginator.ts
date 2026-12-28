// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPendingMaintenanceActionsCommand,
  ListPendingMaintenanceActionsCommandInput,
  ListPendingMaintenanceActionsCommandOutput,
} from "../commands/ListPendingMaintenanceActionsCommand";
import { DocDBElasticClient } from "../DocDBElasticClient";
import type { DocDBElasticPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPendingMaintenanceActions: (
  config: DocDBElasticPaginationConfiguration,
  input: ListPendingMaintenanceActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPendingMaintenanceActionsCommandOutput, NonNullable<ListPendingMaintenanceActionsCommandOutput["resourcePendingMaintenanceActions"]>[number]> = createPaginator<
  DocDBElasticPaginationConfiguration,
  ListPendingMaintenanceActionsCommandInput,
  ListPendingMaintenanceActionsCommandOutput,
  NonNullable<ListPendingMaintenanceActionsCommandOutput["resourcePendingMaintenanceActions"]>[number]
>(DocDBElasticClient, ListPendingMaintenanceActionsCommand, "nextToken", "nextToken", "maxResults", "resourcePendingMaintenanceActions");
