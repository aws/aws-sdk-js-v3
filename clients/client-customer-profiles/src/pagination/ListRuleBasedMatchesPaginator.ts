// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRuleBasedMatchesCommand,
  ListRuleBasedMatchesCommandInput,
  ListRuleBasedMatchesCommandOutput,
} from "../commands/ListRuleBasedMatchesCommand";
import { CustomerProfilesClient } from "../CustomerProfilesClient";
import type { CustomerProfilesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuleBasedMatches: (
  config: CustomerProfilesPaginationConfiguration,
  input: ListRuleBasedMatchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRuleBasedMatchesCommandOutput, NonNullable<ListRuleBasedMatchesCommandOutput["MatchIds"]>[number]> = createPaginator<
  CustomerProfilesPaginationConfiguration,
  ListRuleBasedMatchesCommandInput,
  ListRuleBasedMatchesCommandOutput,
  NonNullable<ListRuleBasedMatchesCommandOutput["MatchIds"]>[number]
>(CustomerProfilesClient, ListRuleBasedMatchesCommand, "NextToken", "NextToken", "MaxResults", "MatchIds");
