// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePendingMaintenanceActionsCommand,
  DescribePendingMaintenanceActionsCommandInput,
  DescribePendingMaintenanceActionsCommandOutput,
} from "../commands/DescribePendingMaintenanceActionsCommand";
import { DocDBClient } from "../DocDBClient";
import type { DocDBPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePendingMaintenanceActions: (
  config: DocDBPaginationConfiguration,
  input: DescribePendingMaintenanceActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePendingMaintenanceActionsCommandOutput, NonNullable<DescribePendingMaintenanceActionsCommandOutput["PendingMaintenanceActions"]>[number]> = createPaginator<
  DocDBPaginationConfiguration,
  DescribePendingMaintenanceActionsCommandInput,
  DescribePendingMaintenanceActionsCommandOutput,
  NonNullable<DescribePendingMaintenanceActionsCommandOutput["PendingMaintenanceActions"]>[number]
>(DocDBClient, DescribePendingMaintenanceActionsCommand, "Marker", "Marker", "MaxRecords", "PendingMaintenanceActions");
