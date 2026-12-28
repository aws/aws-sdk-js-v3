// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListAccessGrantsCommand,
  ListAccessGrantsCommandInput,
  ListAccessGrantsCommandOutput,
} from "../commands/ListAccessGrantsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessGrants: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListAccessGrantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessGrantsCommandOutput, NonNullable<ListAccessGrantsCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListAccessGrantsCommandInput,
  ListAccessGrantsCommandOutput,
  NonNullable<ListAccessGrantsCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListAccessGrantsCommand, "nextToken", "nextToken", "maxResults", "items");
