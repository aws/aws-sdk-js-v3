// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMonitorsCommand,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
} from "../commands/ListMonitorsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMonitors: (
  config: DeadlinePaginationConfiguration,
  input: ListMonitorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMonitorsCommandOutput, NonNullable<ListMonitorsCommandOutput["monitors"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListMonitorsCommandInput,
  ListMonitorsCommandOutput,
  NonNullable<ListMonitorsCommandOutput["monitors"]>[number]
>(DeadlineClient, ListMonitorsCommand, "nextToken", "nextToken", "maxResults", "monitors");
