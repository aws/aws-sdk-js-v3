// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ApplicationDiscoveryServiceClient } from "../ApplicationDiscoveryServiceClient";
import {
  ListConfigurationsCommand,
  ListConfigurationsCommandInput,
  ListConfigurationsCommandOutput,
} from "../commands/ListConfigurationsCommand";
import type { ApplicationDiscoveryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurations: (
  config: ApplicationDiscoveryServicePaginationConfiguration,
  input: ListConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationsCommandOutput, NonNullable<ListConfigurationsCommandOutput["configurations"]>[number]> = createPaginator<
  ApplicationDiscoveryServicePaginationConfiguration,
  ListConfigurationsCommandInput,
  ListConfigurationsCommandOutput,
  NonNullable<ListConfigurationsCommandOutput["configurations"]>[number]
>(ApplicationDiscoveryServiceClient, ListConfigurationsCommand, "nextToken", "nextToken", "maxResults", "configurations");
