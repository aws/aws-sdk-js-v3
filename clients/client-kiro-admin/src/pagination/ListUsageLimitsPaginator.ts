// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUsageLimitsCommand,
  ListUsageLimitsCommandInput,
  ListUsageLimitsCommandOutput,
} from "../commands/ListUsageLimitsCommand";
import { KiroAdminClient } from "../KiroAdminClient";
import type { KiroAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsageLimits: (
  config: KiroAdminPaginationConfiguration,
  input: ListUsageLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsageLimitsCommandOutput, NonNullable<ListUsageLimitsCommandOutput["usageLimits"]>[number]> = createPaginator<
  KiroAdminPaginationConfiguration,
  ListUsageLimitsCommandInput,
  ListUsageLimitsCommandOutput,
  NonNullable<ListUsageLimitsCommandOutput["usageLimits"]>[number]
>(KiroAdminClient, ListUsageLimitsCommand, "nextToken", "nextToken", "maxResults", "usageLimits");
