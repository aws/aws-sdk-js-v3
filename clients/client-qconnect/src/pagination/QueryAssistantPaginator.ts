// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  QueryAssistantCommand,
  QueryAssistantCommandInput,
  QueryAssistantCommandOutput,
} from "../commands/QueryAssistantCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateQueryAssistant: (
  config: QConnectPaginationConfiguration,
  input: QueryAssistantCommandInput,
  ...rest: any[]
) => ItemsPaginator<QueryAssistantCommandOutput, NonNullable<QueryAssistantCommandOutput["results"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  QueryAssistantCommandInput,
  QueryAssistantCommandOutput,
  NonNullable<QueryAssistantCommandOutput["results"]>[number]
>(QConnectClient, QueryAssistantCommand, "nextToken", "nextToken", "maxResults", "results");
