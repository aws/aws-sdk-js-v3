// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQuickResponsesCommand,
  ListQuickResponsesCommandInput,
  ListQuickResponsesCommandOutput,
} from "../commands/ListQuickResponsesCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQuickResponses: (
  config: WisdomPaginationConfiguration,
  input: ListQuickResponsesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQuickResponsesCommandOutput, NonNullable<ListQuickResponsesCommandOutput["quickResponseSummaries"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  ListQuickResponsesCommandInput,
  ListQuickResponsesCommandOutput,
  NonNullable<ListQuickResponsesCommandOutput["quickResponseSummaries"]>[number]
>(WisdomClient, ListQuickResponsesCommand, "nextToken", "nextToken", "maxResults", "quickResponseSummaries");
