// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRulesetsCommand,
  ListRulesetsCommandInput,
  ListRulesetsCommandOutput,
} from "../commands/ListRulesetsCommand";
import { DataBrewClient } from "../DataBrewClient";
import type { DataBrewPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRulesets: (
  config: DataBrewPaginationConfiguration,
  input: ListRulesetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRulesetsCommandOutput, NonNullable<ListRulesetsCommandOutput["Rulesets"]>[number]> = createPaginator<
  DataBrewPaginationConfiguration,
  ListRulesetsCommandInput,
  ListRulesetsCommandOutput,
  NonNullable<ListRulesetsCommandOutput["Rulesets"]>[number]
>(DataBrewClient, ListRulesetsCommand, "NextToken", "NextToken", "MaxResults", "Rulesets");
