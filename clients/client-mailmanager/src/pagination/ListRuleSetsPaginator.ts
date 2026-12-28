// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRuleSetsCommand,
  ListRuleSetsCommandInput,
  ListRuleSetsCommandOutput,
} from "../commands/ListRuleSetsCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRuleSets: (
  config: MailManagerPaginationConfiguration,
  input: ListRuleSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRuleSetsCommandOutput, NonNullable<ListRuleSetsCommandOutput["RuleSets"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListRuleSetsCommandInput,
  ListRuleSetsCommandOutput,
  NonNullable<ListRuleSetsCommandOutput["RuleSets"]>[number]
>(MailManagerClient, ListRuleSetsCommand, "NextToken", "NextToken", "PageSize", "RuleSets");
