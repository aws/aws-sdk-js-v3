// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomPluginsCommand,
  ListCustomPluginsCommandInput,
  ListCustomPluginsCommandOutput,
} from "../commands/ListCustomPluginsCommand";
import { KafkaConnectClient } from "../KafkaConnectClient";
import type { KafkaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomPlugins: (
  config: KafkaConnectPaginationConfiguration,
  input: ListCustomPluginsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomPluginsCommandOutput, NonNullable<ListCustomPluginsCommandOutput["customPlugins"]>[number]> = createPaginator<
  KafkaConnectPaginationConfiguration,
  ListCustomPluginsCommandInput,
  ListCustomPluginsCommandOutput,
  NonNullable<ListCustomPluginsCommandOutput["customPlugins"]>[number]
>(KafkaConnectClient, ListCustomPluginsCommand, "nextToken", "nextToken", "maxResults", "customPlugins");
