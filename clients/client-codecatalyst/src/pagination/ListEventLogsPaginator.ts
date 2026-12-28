// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeCatalystClient } from "../CodeCatalystClient";
import {
  ListEventLogsCommand,
  ListEventLogsCommandInput,
  ListEventLogsCommandOutput,
} from "../commands/ListEventLogsCommand";
import type { CodeCatalystPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventLogs: (
  config: CodeCatalystPaginationConfiguration,
  input: ListEventLogsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventLogsCommandOutput, NonNullable<ListEventLogsCommandOutput["items"]>[number]> = createPaginator<
  CodeCatalystPaginationConfiguration,
  ListEventLogsCommandInput,
  ListEventLogsCommandOutput,
  NonNullable<ListEventLogsCommandOutput["items"]>[number]
>(CodeCatalystClient, ListEventLogsCommand, "nextToken", "nextToken", "maxResults", "items");
