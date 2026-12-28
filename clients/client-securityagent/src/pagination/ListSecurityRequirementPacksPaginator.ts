// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityRequirementPacksCommand,
  ListSecurityRequirementPacksCommandInput,
  ListSecurityRequirementPacksCommandOutput,
} from "../commands/ListSecurityRequirementPacksCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityRequirementPacks: (
  config: SecurityAgentPaginationConfiguration,
  input: ListSecurityRequirementPacksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityRequirementPacksCommandOutput, NonNullable<ListSecurityRequirementPacksCommandOutput["securityRequirementPackSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListSecurityRequirementPacksCommandInput,
  ListSecurityRequirementPacksCommandOutput,
  NonNullable<ListSecurityRequirementPacksCommandOutput["securityRequirementPackSummaries"]>[number]
>(SecurityAgentClient, ListSecurityRequirementPacksCommand, "nextToken", "nextToken", "maxResults", "securityRequirementPackSummaries");
