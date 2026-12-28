// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListSupplyChainPoliciesCommandOutput, NonNullable<ListSupplyChainPoliciesCommandOutput["policies"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListSupplyChainPoliciesCommandInput,
  ListSupplyChainPoliciesCommandOutput,
  NonNullable<ListSupplyChainPoliciesCommandOutput["policies"]>[number]
>(ContinuumClient, ListSupplyChainPoliciesCommand, "nextToken", "nextToken", "maxResults", "policies");
