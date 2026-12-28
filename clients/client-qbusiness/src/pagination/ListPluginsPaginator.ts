// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListPluginsCommand, ListPluginsCommandInput, ListPluginsCommandOutput } from "../commands/ListPluginsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlugins: (
  config: QBusinessPaginationConfiguration,
  input: ListPluginsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPluginsCommandOutput, NonNullable<ListPluginsCommandOutput["plugins"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListPluginsCommandInput,
  ListPluginsCommandOutput,
  NonNullable<ListPluginsCommandOutput["plugins"]>[number]
>(QBusinessClient, ListPluginsCommand, "nextToken", "nextToken", "maxResults", "plugins");
