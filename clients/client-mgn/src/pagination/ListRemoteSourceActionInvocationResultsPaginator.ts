// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRemoteSourceActionInvocationResultsCommand,
  ListRemoteSourceActionInvocationResultsCommandInput,
  ListRemoteSourceActionInvocationResultsCommandOutput,
} from "../commands/ListRemoteSourceActionInvocationResultsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRemoteSourceActionInvocationResults: (
  config: MgnPaginationConfiguration,
  input: ListRemoteSourceActionInvocationResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRemoteSourceActionInvocationResultsCommandOutput, NonNullable<ListRemoteSourceActionInvocationResultsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListRemoteSourceActionInvocationResultsCommandInput,
  ListRemoteSourceActionInvocationResultsCommandOutput,
  NonNullable<ListRemoteSourceActionInvocationResultsCommandOutput["items"]>[number]
>(MgnClient, ListRemoteSourceActionInvocationResultsCommand, "nextToken", "nextToken", "maxResults", "items");
