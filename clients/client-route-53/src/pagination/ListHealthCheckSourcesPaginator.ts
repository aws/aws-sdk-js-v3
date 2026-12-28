// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHealthCheckSourcesCommand,
  ListHealthCheckSourcesCommandInput,
  ListHealthCheckSourcesCommandOutput,
} from "../commands/ListHealthCheckSourcesCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHealthCheckSources: (
  config: Route53PaginationConfiguration,
  input: ListHealthCheckSourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHealthCheckSourcesCommandOutput, NonNullable<ListHealthCheckSourcesCommandOutput["HealthCheckSources"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListHealthCheckSourcesCommandInput,
  ListHealthCheckSourcesCommandOutput,
  NonNullable<ListHealthCheckSourcesCommandOutput["HealthCheckSources"]>[number]
>(Route53Client, ListHealthCheckSourcesCommand, "NextToken", "NextToken", "MaxResults", "HealthCheckSources");
