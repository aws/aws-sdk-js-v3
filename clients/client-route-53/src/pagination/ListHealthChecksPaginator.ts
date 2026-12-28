// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHealthChecksCommand,
  ListHealthChecksCommandInput,
  ListHealthChecksCommandOutput,
} from "../commands/ListHealthChecksCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHealthChecks: (
  config: Route53PaginationConfiguration,
  input: ListHealthChecksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHealthChecksCommandOutput, NonNullable<ListHealthChecksCommandOutput["HealthChecks"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListHealthChecksCommandInput,
  ListHealthChecksCommandOutput,
  NonNullable<ListHealthChecksCommandOutput["HealthChecks"]>[number]
>(Route53Client, ListHealthChecksCommand, "Marker", "NextMarker", "MaxItems", "HealthChecks");
