// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetCellReadinessSummaryCommand,
  GetCellReadinessSummaryCommandInput,
  GetCellReadinessSummaryCommandOutput,
} from "../commands/GetCellReadinessSummaryCommand";
import { Route53RecoveryReadinessClient } from "../Route53RecoveryReadinessClient";
import type { Route53RecoveryReadinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetCellReadinessSummary: (
  config: Route53RecoveryReadinessPaginationConfiguration,
  input: GetCellReadinessSummaryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetCellReadinessSummaryCommandOutput, NonNullable<GetCellReadinessSummaryCommandOutput["ReadinessChecks"]>[number]> = createPaginator<
  Route53RecoveryReadinessPaginationConfiguration,
  GetCellReadinessSummaryCommandInput,
  GetCellReadinessSummaryCommandOutput,
  NonNullable<GetCellReadinessSummaryCommandOutput["ReadinessChecks"]>[number]
>(Route53RecoveryReadinessClient, GetCellReadinessSummaryCommand, "NextToken", "NextToken", "MaxResults", "ReadinessChecks");
