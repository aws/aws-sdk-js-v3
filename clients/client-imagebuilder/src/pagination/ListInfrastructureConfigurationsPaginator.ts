// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInfrastructureConfigurationsCommand,
  ListInfrastructureConfigurationsCommandInput,
  ListInfrastructureConfigurationsCommandOutput,
} from "../commands/ListInfrastructureConfigurationsCommand";
import { ImagebuilderClient } from "../ImagebuilderClient";
import type { ImagebuilderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInfrastructureConfigurations: (
  config: ImagebuilderPaginationConfiguration,
  input: ListInfrastructureConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInfrastructureConfigurationsCommandOutput, NonNullable<ListInfrastructureConfigurationsCommandOutput["infrastructureConfigurationSummaryList"]>[number]> = createPaginator<
  ImagebuilderPaginationConfiguration,
  ListInfrastructureConfigurationsCommandInput,
  ListInfrastructureConfigurationsCommandOutput,
  NonNullable<ListInfrastructureConfigurationsCommandOutput["infrastructureConfigurationSummaryList"]>[number]
>(ImagebuilderClient, ListInfrastructureConfigurationsCommand, "nextToken", "nextToken", "maxResults", "infrastructureConfigurationSummaryList");
