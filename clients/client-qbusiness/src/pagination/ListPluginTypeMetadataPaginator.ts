// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPluginTypeMetadataCommand,
  ListPluginTypeMetadataCommandInput,
  ListPluginTypeMetadataCommandOutput,
} from "../commands/ListPluginTypeMetadataCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPluginTypeMetadata: (
  config: QBusinessPaginationConfiguration,
  input: ListPluginTypeMetadataCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPluginTypeMetadataCommandOutput, NonNullable<ListPluginTypeMetadataCommandOutput["items"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListPluginTypeMetadataCommandInput,
  ListPluginTypeMetadataCommandOutput,
  NonNullable<ListPluginTypeMetadataCommandOutput["items"]>[number]
>(QBusinessClient, ListPluginTypeMetadataCommand, "nextToken", "nextToken", "maxResults", "items");
