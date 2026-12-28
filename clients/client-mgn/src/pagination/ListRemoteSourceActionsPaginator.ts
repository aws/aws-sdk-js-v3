// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRemoteSourceActionsCommand,
  ListRemoteSourceActionsCommandInput,
  ListRemoteSourceActionsCommandOutput,
} from "../commands/ListRemoteSourceActionsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRemoteSourceActions: (
  config: MgnPaginationConfiguration,
  input: ListRemoteSourceActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRemoteSourceActionsCommandOutput, NonNullable<ListRemoteSourceActionsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListRemoteSourceActionsCommandInput,
  ListRemoteSourceActionsCommandOutput,
  NonNullable<ListRemoteSourceActionsCommandOutput["items"]>[number]
>(MgnClient, ListRemoteSourceActionsCommand, "nextToken", "nextToken", "maxResults", "items");
