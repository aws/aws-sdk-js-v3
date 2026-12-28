// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePendingMaintenanceActionsCommand,
  DescribePendingMaintenanceActionsCommandInput,
  DescribePendingMaintenanceActionsCommandOutput,
} from "../commands/DescribePendingMaintenanceActionsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePendingMaintenanceActions: (
  config: RDSPaginationConfiguration,
  input: DescribePendingMaintenanceActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePendingMaintenanceActionsCommandOutput, NonNullable<DescribePendingMaintenanceActionsCommandOutput["PendingMaintenanceActions"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribePendingMaintenanceActionsCommandInput,
  DescribePendingMaintenanceActionsCommandOutput,
  NonNullable<DescribePendingMaintenanceActionsCommandOutput["PendingMaintenanceActions"]>[number]
>(RDSClient, DescribePendingMaintenanceActionsCommand, "Marker", "Marker", "MaxRecords", "PendingMaintenanceActions");
