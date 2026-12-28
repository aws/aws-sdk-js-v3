// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmpClient } from "../AmpClient";
import {
  ListRuleGroupsNamespacesCommand,
  ListRuleGroupsNamespacesCommandInput,
  ListRuleGroupsNamespacesCommandOutput,
} from "../commands/ListRuleGroupsNamespacesCommand";
import type { AmpPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuleGroupsNamespaces: (
  config: AmpPaginationConfiguration,
  input: ListRuleGroupsNamespacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRuleGroupsNamespacesCommandOutput, NonNullable<ListRuleGroupsNamespacesCommandOutput["ruleGroupsNamespaces"]>[number]> = createPaginator<
  AmpPaginationConfiguration,
  ListRuleGroupsNamespacesCommandInput,
  ListRuleGroupsNamespacesCommandOutput,
  NonNullable<ListRuleGroupsNamespacesCommandOutput["ruleGroupsNamespaces"]>[number]
>(AmpClient, ListRuleGroupsNamespacesCommand, "nextToken", "nextToken", "maxResults", "ruleGroupsNamespaces");
