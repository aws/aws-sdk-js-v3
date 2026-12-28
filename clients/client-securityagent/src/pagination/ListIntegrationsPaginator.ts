// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIntegrationsCommand,
  ListIntegrationsCommandInput,
  ListIntegrationsCommandOutput,
} from "../commands/ListIntegrationsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntegrations: (
  config: SecurityAgentPaginationConfiguration,
  input: ListIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntegrationsCommandOutput, NonNullable<ListIntegrationsCommandOutput["integrationSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListIntegrationsCommandInput,
  ListIntegrationsCommandOutput,
  NonNullable<ListIntegrationsCommandOutput["integrationSummaries"]>[number]
>(SecurityAgentClient, ListIntegrationsCommand, "nextToken", "nextToken", "maxResults", "integrationSummaries");
