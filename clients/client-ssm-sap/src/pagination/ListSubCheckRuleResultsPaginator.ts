// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSubCheckRuleResultsCommand,
  ListSubCheckRuleResultsCommandInput,
  ListSubCheckRuleResultsCommandOutput,
} from "../commands/ListSubCheckRuleResultsCommand";
import { SsmSapClient } from "../SsmSapClient";
import type { SsmSapPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSubCheckRuleResults: (
  config: SsmSapPaginationConfiguration,
  input: ListSubCheckRuleResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSubCheckRuleResultsCommandOutput, NonNullable<ListSubCheckRuleResultsCommandOutput["RuleResults"]>[number]> = createPaginator<
  SsmSapPaginationConfiguration,
  ListSubCheckRuleResultsCommandInput,
  ListSubCheckRuleResultsCommandOutput,
  NonNullable<ListSubCheckRuleResultsCommandOutput["RuleResults"]>[number]
>(SsmSapClient, ListSubCheckRuleResultsCommand, "NextToken", "NextToken", "MaxResults", "RuleResults");
