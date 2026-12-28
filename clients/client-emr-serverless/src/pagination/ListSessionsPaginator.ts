// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSessionsCommand,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
} from "../commands/ListSessionsCommand";
import { EMRServerlessClient } from "../EMRServerlessClient";
import type { EMRServerlessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSessions: (
  config: EMRServerlessPaginationConfiguration,
  input: ListSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSessionsCommandOutput, NonNullable<ListSessionsCommandOutput["sessions"]>[number]> = createPaginator<
  EMRServerlessPaginationConfiguration,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
  NonNullable<ListSessionsCommandOutput["sessions"]>[number]
>(EMRServerlessClient, ListSessionsCommand, "nextToken", "nextToken", "maxResults", "sessions");
