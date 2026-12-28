// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDistributionConfigurationsCommand,
  ListDistributionConfigurationsCommandInput,
  ListDistributionConfigurationsCommandOutput,
} from "../commands/ListDistributionConfigurationsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDistributionConfigurations: (
  config: ImagebuilderPaginationConfiguration,
  input: ListDistributionConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDistributionConfigurationsCommandOutput, NonNullable<ListDistributionConfigurationsCommandOutput["distributionConfigurationSummaryList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListDistributionConfigurationsCommandInput,
  ListDistributionConfigurationsCommandOutput,
  NonNullable<ListDistributionConfigurationsCommandOutput["distributionConfigurationSummaryList"]>[number]
>(ImagebuilderClient, ListDistributionConfigurationsCommand, "nextToken", "nextToken", "maxResults", "distributionConfigurationSummaryList");
