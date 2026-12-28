// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListS3TableIntegrationsCommand,
  ListS3TableIntegrationsCommandInput,
  ListS3TableIntegrationsCommandOutput,
} from "../commands/ListS3TableIntegrationsCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListS3TableIntegrations: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListS3TableIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListS3TableIntegrationsCommandOutput, NonNullable<ListS3TableIntegrationsCommandOutput["IntegrationSummaries"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListS3TableIntegrationsCommandInput,
  ListS3TableIntegrationsCommandOutput,
  NonNullable<ListS3TableIntegrationsCommandOutput["IntegrationSummaries"]>[number]
>(ObservabilityAdminClient, ListS3TableIntegrationsCommand, "NextToken", "NextToken", "MaxResults", "IntegrationSummaries");
