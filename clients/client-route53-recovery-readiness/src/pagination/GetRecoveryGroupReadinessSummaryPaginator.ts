// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetRecoveryGroupReadinessSummaryCommand,
  GetRecoveryGroupReadinessSummaryCommandInput,
  GetRecoveryGroupReadinessSummaryCommandOutput,
} from "../commands/GetRecoveryGroupReadinessSummaryCommand";
import { Route53RecoveryReadinessClient } from "../Route53RecoveryReadinessClient";
import type { Route53RecoveryReadinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetRecoveryGroupReadinessSummary: (
  config: Route53RecoveryReadinessPaginationConfiguration,
  input: GetRecoveryGroupReadinessSummaryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetRecoveryGroupReadinessSummaryCommandOutput, NonNullable<GetRecoveryGroupReadinessSummaryCommandOutput["ReadinessChecks"]>[number]> = createPaginator<
  Route53RecoveryReadinessPaginationConfiguration,
  GetRecoveryGroupReadinessSummaryCommandInput,
  GetRecoveryGroupReadinessSummaryCommandOutput,
  NonNullable<GetRecoveryGroupReadinessSummaryCommandOutput["ReadinessChecks"]>[number]
>(Route53RecoveryReadinessClient, GetRecoveryGroupReadinessSummaryCommand, "NextToken", "NextToken", "MaxResults", "ReadinessChecks");
