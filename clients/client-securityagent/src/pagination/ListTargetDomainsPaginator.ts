// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTargetDomainsCommand,
  ListTargetDomainsCommandInput,
  ListTargetDomainsCommandOutput,
} from "../commands/ListTargetDomainsCommand";
import { SecurityAgentClient } from "../SecurityAgentClient";
import type { SecurityAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTargetDomains: (
  config: SecurityAgentPaginationConfiguration,
  input: ListTargetDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTargetDomainsCommandOutput, NonNullable<ListTargetDomainsCommandOutput["targetDomainSummaries"]>[number]> = createPaginator<
  SecurityAgentPaginationConfiguration,
  ListTargetDomainsCommandInput,
  ListTargetDomainsCommandOutput,
  NonNullable<ListTargetDomainsCommandOutput["targetDomainSummaries"]>[number]
>(SecurityAgentClient, ListTargetDomainsCommand, "nextToken", "nextToken", "maxResults", "targetDomainSummaries");
