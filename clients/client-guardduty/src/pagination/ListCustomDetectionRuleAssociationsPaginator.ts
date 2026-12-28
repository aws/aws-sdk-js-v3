// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCustomDetectionRuleAssociationsCommand,
  ListCustomDetectionRuleAssociationsCommandInput,
  ListCustomDetectionRuleAssociationsCommandOutput,
} from "../commands/ListCustomDetectionRuleAssociationsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomDetectionRuleAssociations: (
  config: GuardDutyPaginationConfiguration,
  input: ListCustomDetectionRuleAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomDetectionRuleAssociationsCommandOutput, NonNullable<ListCustomDetectionRuleAssociationsCommandOutput["RuleAssociations"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListCustomDetectionRuleAssociationsCommandInput,
  ListCustomDetectionRuleAssociationsCommandOutput,
  NonNullable<ListCustomDetectionRuleAssociationsCommandOutput["RuleAssociations"]>[number]
>(GuardDutyClient, ListCustomDetectionRuleAssociationsCommand, "NextToken", "NextToken", "MaxResults", "RuleAssociations");
