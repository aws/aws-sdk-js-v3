// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSessionsCommand,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
} from "../commands/ListSessionsCommand";
import { NovaActClient } from "../NovaActClient";
import type { NovaActPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSessions: (
  config: NovaActPaginationConfiguration,
  input: ListSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSessionsCommandOutput, NonNullable<ListSessionsCommandOutput["sessionSummaries"]>[number]> = createPaginator<
  NovaActPaginationConfiguration,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
  NonNullable<ListSessionsCommandOutput["sessionSummaries"]>[number]
>(NovaActClient, ListSessionsCommand, "nextToken", "nextToken", "maxResults", "sessionSummaries");
