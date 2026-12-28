// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomDetectionRulesCommand,
  ListCustomDetectionRulesCommandInput,
  ListCustomDetectionRulesCommandOutput,
} from "../commands/ListCustomDetectionRulesCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomDetectionRules: (
  config: GuardDutyPaginationConfiguration,
  input: ListCustomDetectionRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomDetectionRulesCommandOutput, NonNullable<ListCustomDetectionRulesCommandOutput["Rules"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListCustomDetectionRulesCommandInput,
  ListCustomDetectionRulesCommandOutput,
  NonNullable<ListCustomDetectionRulesCommandOutput["Rules"]>[number]
>(GuardDutyClient, ListCustomDetectionRulesCommand, "NextToken", "NextToken", "MaxResults", "Rules");
