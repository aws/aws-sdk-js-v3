// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQueryLoggingConfigsCommand,
  ListQueryLoggingConfigsCommandInput,
  ListQueryLoggingConfigsCommandOutput,
} from "../commands/ListQueryLoggingConfigsCommand";
import { Route53Client } from "../Route53Client";
import type { Route53PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQueryLoggingConfigs: (
  config: Route53PaginationConfiguration,
  input: ListQueryLoggingConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQueryLoggingConfigsCommandOutput, NonNullable<ListQueryLoggingConfigsCommandOutput["QueryLoggingConfigs"]>[number]> = createPaginator<
  Route53PaginationConfiguration,
  ListQueryLoggingConfigsCommandInput,
  ListQueryLoggingConfigsCommandOutput,
  NonNullable<ListQueryLoggingConfigsCommandOutput["QueryLoggingConfigs"]>[number]
>(Route53Client, ListQueryLoggingConfigsCommand, "NextToken", "NextToken", "MaxResults", "QueryLoggingConfigs");
