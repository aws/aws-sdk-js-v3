// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUsageLimitsCommand,
  ListUsageLimitsCommandInput,
  ListUsageLimitsCommandOutput,
} from "../commands/ListUsageLimitsCommand";
import { RedshiftServerlessClient } from "../RedshiftServerlessClient";
import type { RedshiftServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUsageLimits: (
  config: RedshiftServerlessPaginationConfiguration,
  input: ListUsageLimitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUsageLimitsCommandOutput, NonNullable<ListUsageLimitsCommandOutput["usageLimits"]>[number]> = createPaginator<
  RedshiftServerlessPaginationConfiguration,
  ListUsageLimitsCommandInput,
  ListUsageLimitsCommandOutput,
  NonNullable<ListUsageLimitsCommandOutput["usageLimits"]>[number]
>(RedshiftServerlessClient, ListUsageLimitsCommand, "nextToken", "nextToken", "maxResults", "usageLimits");
