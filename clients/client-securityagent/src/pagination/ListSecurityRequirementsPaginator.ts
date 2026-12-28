// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityRequirementsCommand,
  ListSecurityRequirementsCommandInput,
  ListSecurityRequirementsCommandOutput,
} from "../commands/ListSecurityRequirementsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityRequirements: (
  config: SecurityAgentPaginationConfiguration,
  input: ListSecurityRequirementsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityRequirementsCommandOutput, NonNullable<ListSecurityRequirementsCommandOutput["securityRequirementSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListSecurityRequirementsCommandInput,
  ListSecurityRequirementsCommandOutput,
  NonNullable<ListSecurityRequirementsCommandOutput["securityRequirementSummaries"]>[number]
>(SecurityAgentClient, ListSecurityRequirementsCommand, "nextToken", "nextToken", "maxResults", "securityRequirementSummaries");
