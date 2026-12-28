// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQuickResponsesCommand,
  ListQuickResponsesCommandInput,
  ListQuickResponsesCommandOutput,
} from "../commands/ListQuickResponsesCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQuickResponses: (
  config: QConnectPaginationConfiguration,
  input: ListQuickResponsesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQuickResponsesCommandOutput, NonNullable<ListQuickResponsesCommandOutput["quickResponseSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListQuickResponsesCommandInput,
  ListQuickResponsesCommandOutput,
  NonNullable<ListQuickResponsesCommandOutput["quickResponseSummaries"]>[number]
>(QConnectClient, ListQuickResponsesCommand, "nextToken", "nextToken", "maxResults", "quickResponseSummaries");
