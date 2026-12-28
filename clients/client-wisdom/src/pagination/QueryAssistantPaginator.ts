// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  QueryAssistantCommand,
  QueryAssistantCommandInput,
  QueryAssistantCommandOutput,
} from "../commands/QueryAssistantCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateQueryAssistant: (
  config: WisdomPaginationConfiguration,
  input: QueryAssistantCommandInput,
  ...rest: any[]
) => ItemsPaginator<QueryAssistantCommandOutput, NonNullable<QueryAssistantCommandOutput["results"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  QueryAssistantCommandInput,
  QueryAssistantCommandOutput,
  NonNullable<QueryAssistantCommandOutput["results"]>[number]
>(WisdomClient, QueryAssistantCommand, "nextToken", "nextToken", "maxResults", "results");
