// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLaunchActionsCommand,
  ListLaunchActionsCommandInput,
  ListLaunchActionsCommandOutput,
} from "../commands/ListLaunchActionsCommand";
import { DrsClient } from "../DrsClient";
import type { DrsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLaunchActions: (
  config: DrsPaginationConfiguration,
  input: ListLaunchActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLaunchActionsCommandOutput, NonNullable<ListLaunchActionsCommandOutput["items"]>[number]> = createPaginator<
  DrsPaginationConfiguration,
  ListLaunchActionsCommandInput,
  ListLaunchActionsCommandOutput,
  NonNullable<ListLaunchActionsCommandOutput["items"]>[number]
>(DrsClient, ListLaunchActionsCommand, "nextToken", "nextToken", "maxResults", "items");
