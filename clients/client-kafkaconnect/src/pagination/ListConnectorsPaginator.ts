// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectorsCommand,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
} from "../commands/ListConnectorsCommand";
import { KafkaConnectClient } from "../KafkaConnectClient";
import type { KafkaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectors: (
  config: KafkaConnectPaginationConfiguration,
  input: ListConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectorsCommandOutput, NonNullable<ListConnectorsCommandOutput["connectors"]>[number]> = createPaginator<
  KafkaConnectPaginationConfiguration,
  ListConnectorsCommandInput,
  ListConnectorsCommandOutput,
  NonNullable<ListConnectorsCommandOutput["connectors"]>[number]
>(KafkaConnectClient, ListConnectorsCommand, "nextToken", "nextToken", "maxResults", "connectors");
