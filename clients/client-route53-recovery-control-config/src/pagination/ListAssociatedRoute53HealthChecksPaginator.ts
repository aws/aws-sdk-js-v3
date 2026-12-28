// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssociatedRoute53HealthChecksCommand,
  ListAssociatedRoute53HealthChecksCommandInput,
  ListAssociatedRoute53HealthChecksCommandOutput,
} from "../commands/ListAssociatedRoute53HealthChecksCommand";
import { Route53RecoveryControlConfigClient } from "../Route53RecoveryControlConfigClient";
import type { Route53RecoveryControlConfigPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssociatedRoute53HealthChecks: (
  config: Route53RecoveryControlConfigPaginationConfiguration,
  input: ListAssociatedRoute53HealthChecksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssociatedRoute53HealthChecksCommandOutput, NonNullable<ListAssociatedRoute53HealthChecksCommandOutput["HealthCheckIds"]>[number]> = createPaginator<
  Route53RecoveryControlConfigPaginationConfiguration,
  ListAssociatedRoute53HealthChecksCommandInput,
  ListAssociatedRoute53HealthChecksCommandOutput,
  NonNullable<ListAssociatedRoute53HealthChecksCommandOutput["HealthCheckIds"]>[number]
>(Route53RecoveryControlConfigClient, ListAssociatedRoute53HealthChecksCommand, "NextToken", "NextToken", "MaxResults", "HealthCheckIds");
