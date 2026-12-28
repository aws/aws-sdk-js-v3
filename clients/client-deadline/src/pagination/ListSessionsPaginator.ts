// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSessionsCommand,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
} from "../commands/ListSessionsCommand";
import { DeadlineClient } from "../DeadlineClient";
import type { DeadlinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSessions: (
  config: DeadlinePaginationConfiguration,
  input: ListSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSessionsCommandOutput, NonNullable<ListSessionsCommandOutput["sessions"]>[number]> = createPaginator<
  DeadlinePaginationConfiguration,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
  NonNullable<ListSessionsCommandOutput["sessions"]>[number]
>(DeadlineClient, ListSessionsCommand, "nextToken", "nextToken", "maxResults", "sessions");
