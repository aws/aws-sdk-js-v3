// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPluginTypeActionsCommand,
  ListPluginTypeActionsCommandInput,
  ListPluginTypeActionsCommandOutput,
} from "../commands/ListPluginTypeActionsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPluginTypeActions: (
  config: QBusinessPaginationConfiguration,
  input: ListPluginTypeActionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPluginTypeActionsCommandOutput, NonNullable<ListPluginTypeActionsCommandOutput["items"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListPluginTypeActionsCommandInput,
  ListPluginTypeActionsCommandOutput,
  NonNullable<ListPluginTypeActionsCommandOutput["items"]>[number]
>(QBusinessClient, ListPluginTypeActionsCommand, "nextToken", "nextToken", "maxResults", "items");
