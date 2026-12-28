// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListIntegrationConfigurationsCommand,
  ListIntegrationConfigurationsCommandInput,
  ListIntegrationConfigurationsCommandOutput,
} from "../commands/ListIntegrationConfigurationsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntegrationConfigurations: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListIntegrationConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntegrationConfigurationsCommandOutput, NonNullable<ListIntegrationConfigurationsCommandOutput["IntegrationConfigurations"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListIntegrationConfigurationsCommandInput,
  ListIntegrationConfigurationsCommandOutput,
  NonNullable<ListIntegrationConfigurationsCommandOutput["IntegrationConfigurations"]>[number]
>(AmplifyGen3Client, ListIntegrationConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "IntegrationConfigurations");
