// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInvestigationsCommand,
  ListInvestigationsCommandInput,
  ListInvestigationsCommandOutput,
} from "../commands/ListInvestigationsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvestigations: (
  config: GuardDutyPaginationConfiguration,
  input: ListInvestigationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvestigationsCommandOutput, NonNullable<ListInvestigationsCommandOutput["Investigations"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListInvestigationsCommandInput,
  ListInvestigationsCommandOutput,
  NonNullable<ListInvestigationsCommandOutput["Investigations"]>[number]
>(GuardDutyClient, ListInvestigationsCommand, "NextToken", "NextToken", "MaxResults", "Investigations");
