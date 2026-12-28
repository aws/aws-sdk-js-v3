// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetIntegrationsCommand,
  ListDatasetIntegrationsCommandInput,
  ListDatasetIntegrationsCommandOutput,
} from "../commands/ListDatasetIntegrationsCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetIntegrations: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListDatasetIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetIntegrationsCommandOutput, NonNullable<ListDatasetIntegrationsCommandOutput["DatasetIntegrationSummaries"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListDatasetIntegrationsCommandInput,
  ListDatasetIntegrationsCommandOutput,
  NonNullable<ListDatasetIntegrationsCommandOutput["DatasetIntegrationSummaries"]>[number]
>(ObservabilityAdminClient, ListDatasetIntegrationsCommand, "NextToken", "NextToken", "MaxResults", "DatasetIntegrationSummaries");
