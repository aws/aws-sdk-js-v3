// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTargetDomainsCommand,
  ListTargetDomainsCommandInput,
  ListTargetDomainsCommandOutput,
} from "../commands/ListTargetDomainsCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTargetDomains: (
  config: ContinuumPaginationConfiguration,
  input: ListTargetDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTargetDomainsCommandOutput, NonNullable<ListTargetDomainsCommandOutput["targetDomainSummaries"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListTargetDomainsCommandInput,
  ListTargetDomainsCommandOutput,
  NonNullable<ListTargetDomainsCommandOutput["targetDomainSummaries"]>[number]
>(ContinuumClient, ListTargetDomainsCommand, "nextToken", "nextToken", "maxResults", "targetDomainSummaries");
