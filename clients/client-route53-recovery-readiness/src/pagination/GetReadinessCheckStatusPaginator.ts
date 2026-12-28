// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetReadinessCheckStatusCommand,
  GetReadinessCheckStatusCommandInput,
  GetReadinessCheckStatusCommandOutput,
} from "../commands/GetReadinessCheckStatusCommand";
import { Route53RecoveryReadinessClient } from "../Route53RecoveryReadinessClient";
import type { Route53RecoveryReadinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetReadinessCheckStatus: (
  config: Route53RecoveryReadinessPaginationConfiguration,
  input: GetReadinessCheckStatusCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetReadinessCheckStatusCommandOutput, NonNullable<GetReadinessCheckStatusCommandOutput["Resources"]>[number]> = createPaginator<
  Route53RecoveryReadinessPaginationConfiguration,
  GetReadinessCheckStatusCommandInput,
  GetReadinessCheckStatusCommandOutput,
  NonNullable<GetReadinessCheckStatusCommandOutput["Resources"]>[number]
>(Route53RecoveryReadinessClient, GetReadinessCheckStatusCommand, "NextToken", "NextToken", "MaxResults", "Resources");
