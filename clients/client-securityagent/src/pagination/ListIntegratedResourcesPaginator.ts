// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIntegratedResourcesCommand,
  ListIntegratedResourcesCommandInput,
  ListIntegratedResourcesCommandOutput,
} from "../commands/ListIntegratedResourcesCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntegratedResources: (
  config: SecurityAgentPaginationConfiguration,
  input: ListIntegratedResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntegratedResourcesCommandOutput, NonNullable<ListIntegratedResourcesCommandOutput["integratedResourceSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListIntegratedResourcesCommandInput,
  ListIntegratedResourcesCommandOutput,
  NonNullable<ListIntegratedResourcesCommandOutput["integratedResourceSummaries"]>[number]
>(SecurityAgentClient, ListIntegratedResourcesCommand, "nextToken", "nextToken", "maxResults", "integratedResourceSummaries");
