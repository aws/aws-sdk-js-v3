// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListTargetDomainsCommandOutput> = createPaginator<
  ContinuumPaginationConfiguration,
  ListTargetDomainsCommandInput,
  ListTargetDomainsCommandOutput
>(ContinuumClient, ListTargetDomainsCommand, "nextToken", "nextToken", "maxResults");
