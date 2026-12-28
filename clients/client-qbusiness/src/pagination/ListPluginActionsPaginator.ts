// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPluginActionsCommand,
  ListPluginActionsCommandInput,
  ListPluginActionsCommandOutput,
} from "../commands/ListPluginActionsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPluginActions: (
  config: QBusinessPaginationConfiguration,
  input: ListPluginActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPluginActionsCommandOutput, NonNullable<ListPluginActionsCommandOutput["items"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListPluginActionsCommandInput,
  ListPluginActionsCommandOutput,
  NonNullable<ListPluginActionsCommandOutput["items"]>[number]
>(QBusinessClient, ListPluginActionsCommand, "nextToken", "nextToken", "maxResults", "items");
