// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListSupplyChainPoliciesCommand,
  ListSupplyChainPoliciesCommandInput,
  ListSupplyChainPoliciesCommandOutput,
} from "../commands/ListSupplyChainPoliciesCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSupplyChainPolicies: (
  config: ContinuumPaginationConfiguration,
  input: ListSupplyChainPoliciesCommandInput,
  ...rest: any[]
) => Paginator<ListSupplyChainPoliciesCommandOutput> = createPaginator<
  ContinuumPaginationConfiguration,
  ListSupplyChainPoliciesCommandInput,
  ListSupplyChainPoliciesCommandOutput
>(ContinuumClient, ListSupplyChainPoliciesCommand, "nextToken", "nextToken", "maxResults");
