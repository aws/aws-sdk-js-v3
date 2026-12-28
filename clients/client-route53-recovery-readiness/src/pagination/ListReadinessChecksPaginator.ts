// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReadinessChecksCommand,
  ListReadinessChecksCommandInput,
  ListReadinessChecksCommandOutput,
} from "../commands/ListReadinessChecksCommand";
import { Route53RecoveryReadinessClient } from "../Route53RecoveryReadinessClient";
import type { Route53RecoveryReadinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReadinessChecks: (
  config: Route53RecoveryReadinessPaginationConfiguration,
  input: ListReadinessChecksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReadinessChecksCommandOutput, NonNullable<ListReadinessChecksCommandOutput["ReadinessChecks"]>[number]> = createPaginator<
  Route53RecoveryReadinessPaginationConfiguration,
  ListReadinessChecksCommandInput,
  ListReadinessChecksCommandOutput,
  NonNullable<ListReadinessChecksCommandOutput["ReadinessChecks"]>[number]
>(Route53RecoveryReadinessClient, ListReadinessChecksCommand, "NextToken", "NextToken", "MaxResults", "ReadinessChecks");
