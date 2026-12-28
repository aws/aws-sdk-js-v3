// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkerConfigurationsCommand,
  ListWorkerConfigurationsCommandInput,
  ListWorkerConfigurationsCommandOutput,
} from "../commands/ListWorkerConfigurationsCommand";
import { KafkaConnectClient } from "../KafkaConnectClient";
import type { KafkaConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkerConfigurations: (
  config: KafkaConnectPaginationConfiguration,
  input: ListWorkerConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkerConfigurationsCommandOutput, NonNullable<ListWorkerConfigurationsCommandOutput["workerConfigurations"]>[number]> = createPaginator<
  KafkaConnectPaginationConfiguration,
  ListWorkerConfigurationsCommandInput,
  ListWorkerConfigurationsCommandOutput,
  NonNullable<ListWorkerConfigurationsCommandOutput["workerConfigurations"]>[number]
>(KafkaConnectClient, ListWorkerConfigurationsCommand, "nextToken", "nextToken", "maxResults", "workerConfigurations");
