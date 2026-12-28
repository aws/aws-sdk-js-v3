// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFindingsCommand,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
} from "../commands/ListFindingsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindings: (
  config: SecurityAgentPaginationConfiguration,
  input: ListFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingsCommandOutput, NonNullable<ListFindingsCommandOutput["findingsSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
  NonNullable<ListFindingsCommandOutput["findingsSummaries"]>[number]
>(SecurityAgentClient, ListFindingsCommand, "nextToken", "nextToken", "maxResults", "findingsSummaries");
