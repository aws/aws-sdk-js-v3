// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSourceServerActionsCommand,
  ListSourceServerActionsCommandInput,
  ListSourceServerActionsCommandOutput,
} from "../commands/ListSourceServerActionsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSourceServerActions: (
  config: MgnPaginationConfiguration,
  input: ListSourceServerActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSourceServerActionsCommandOutput, NonNullable<ListSourceServerActionsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListSourceServerActionsCommandInput,
  ListSourceServerActionsCommandOutput,
  NonNullable<ListSourceServerActionsCommandOutput["items"]>[number]
>(MgnClient, ListSourceServerActionsCommand, "nextToken", "nextToken", "maxResults", "items");
