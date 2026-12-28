// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRulesCommand, ListRulesCommandInput, ListRulesCommandOutput } from "../commands/ListRulesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRules: (
  config: ConnectPaginationConfiguration,
  input: ListRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRulesCommandOutput, NonNullable<ListRulesCommandOutput["RuleSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListRulesCommandInput,
  ListRulesCommandOutput,
  NonNullable<ListRulesCommandOutput["RuleSummaryList"]>[number]
>(ConnectClient, ListRulesCommand, "NextToken", "NextToken", "MaxResults", "RuleSummaryList");
