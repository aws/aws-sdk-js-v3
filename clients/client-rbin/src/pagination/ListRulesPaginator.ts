// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRulesCommand, ListRulesCommandInput, ListRulesCommandOutput } from "../commands/ListRulesCommand";
import { RbinClient } from "../RbinClient";
import type { RbinPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRules: (
  config: RbinPaginationConfiguration,
  input: ListRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRulesCommandOutput, NonNullable<ListRulesCommandOutput["Rules"]>[number]> = createPaginator<
  RbinPaginationConfiguration,
  ListRulesCommandInput,
  ListRulesCommandOutput,
  NonNullable<ListRulesCommandOutput["Rules"]>[number]
>(RbinClient, ListRulesCommand, "NextToken", "NextToken", "MaxResults", "Rules");
