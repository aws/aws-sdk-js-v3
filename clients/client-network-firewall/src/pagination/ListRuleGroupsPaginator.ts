// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRuleGroupsCommand,
  ListRuleGroupsCommandInput,
  ListRuleGroupsCommandOutput,
} from "../commands/ListRuleGroupsCommand";
import { NetworkFirewallClient } from "../NetworkFirewallClient";
import type { NetworkFirewallPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuleGroups: (
  config: NetworkFirewallPaginationConfiguration,
  input: ListRuleGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRuleGroupsCommandOutput, NonNullable<ListRuleGroupsCommandOutput["RuleGroups"]>[number]> = createPaginator<
  NetworkFirewallPaginationConfiguration,
  ListRuleGroupsCommandInput,
  ListRuleGroupsCommandOutput,
  NonNullable<ListRuleGroupsCommandOutput["RuleGroups"]>[number]
>(NetworkFirewallClient, ListRuleGroupsCommand, "NextToken", "NextToken", "MaxResults", "RuleGroups");
