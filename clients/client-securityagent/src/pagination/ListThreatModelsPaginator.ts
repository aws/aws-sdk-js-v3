// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThreatModelsCommand,
  ListThreatModelsCommandInput,
  ListThreatModelsCommandOutput,
} from "../commands/ListThreatModelsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThreatModels: (
  config: SecurityAgentPaginationConfiguration,
  input: ListThreatModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThreatModelsCommandOutput, NonNullable<ListThreatModelsCommandOutput["threatModelSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListThreatModelsCommandInput,
  ListThreatModelsCommandOutput,
  NonNullable<ListThreatModelsCommandOutput["threatModelSummaries"]>[number]
>(SecurityAgentClient, ListThreatModelsCommand, "nextToken", "nextToken", "maxResults", "threatModelSummaries");
