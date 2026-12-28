// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRulesCommand, ListRulesCommandInput, ListRulesCommandOutput } from "../commands/ListRulesCommand";
import { VPCLatticeClient } from "../VPCLatticeClient";
import type { VPCLatticePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRules: (
  config: VPCLatticePaginationConfiguration,
  input: ListRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRulesCommandOutput, NonNullable<ListRulesCommandOutput["items"]>[number]> = createPaginator<
  VPCLatticePaginationConfiguration,
  ListRulesCommandInput,
  ListRulesCommandOutput,
  NonNullable<ListRulesCommandOutput["items"]>[number]
>(VPCLatticeClient, ListRulesCommand, "nextToken", "nextToken", "maxResults", "items");
