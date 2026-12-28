// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationVersionsCommand,
  ListApplicationVersionsCommandInput,
  ListApplicationVersionsCommandOutput,
} from "../commands/ListApplicationVersionsCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationVersions: (
  config: M2PaginationConfiguration,
  input: ListApplicationVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationVersionsCommandOutput, NonNullable<ListApplicationVersionsCommandOutput["applicationVersions"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListApplicationVersionsCommandInput,
  ListApplicationVersionsCommandOutput,
  NonNullable<ListApplicationVersionsCommandOutput["applicationVersions"]>[number]
>(M2Client, ListApplicationVersionsCommand, "nextToken", "nextToken", "maxResults", "applicationVersions");
