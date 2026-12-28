// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSessionsCommand,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
} from "../commands/ListSessionsCommand";
import { WorkSpacesWebClient } from "../WorkSpacesWebClient";
import type { WorkSpacesWebPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSessions: (
  config: WorkSpacesWebPaginationConfiguration,
  input: ListSessionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSessionsCommandOutput, NonNullable<ListSessionsCommandOutput["sessions"]>[number]> = createPaginator<
  WorkSpacesWebPaginationConfiguration,
  ListSessionsCommandInput,
  ListSessionsCommandOutput,
  NonNullable<ListSessionsCommandOutput["sessions"]>[number]
>(WorkSpacesWebClient, ListSessionsCommand, "nextToken", "nextToken", "maxResults", "sessions");
