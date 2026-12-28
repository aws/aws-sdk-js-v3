// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectorOperationsCommand,
  ListConnectorOperationsCommandInput,
  ListConnectorOperationsCommandOutput,
} from "../commands/ListConnectorOperationsCommand";
import { KafkaConnectClient } from "../KafkaConnectClient";
import type { KafkaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectorOperations: (
  config: KafkaConnectPaginationConfiguration,
  input: ListConnectorOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectorOperationsCommandOutput, NonNullable<ListConnectorOperationsCommandOutput["connectorOperations"]>[number]> = createPaginator<
  KafkaConnectPaginationConfiguration,
  ListConnectorOperationsCommandInput,
  ListConnectorOperationsCommandOutput,
  NonNullable<ListConnectorOperationsCommandOutput["connectorOperations"]>[number]
>(KafkaConnectClient, ListConnectorOperationsCommand, "nextToken", "nextToken", "maxResults", "connectorOperations");
