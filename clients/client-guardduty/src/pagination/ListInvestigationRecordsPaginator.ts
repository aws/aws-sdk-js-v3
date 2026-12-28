// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInvestigationRecordsCommand,
  ListInvestigationRecordsCommandInput,
  ListInvestigationRecordsCommandOutput,
} from "../commands/ListInvestigationRecordsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvestigationRecords: (
  config: GuardDutyPaginationConfiguration,
  input: ListInvestigationRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvestigationRecordsCommandOutput, NonNullable<ListInvestigationRecordsCommandOutput["Records"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListInvestigationRecordsCommandInput,
  ListInvestigationRecordsCommandOutput,
  NonNullable<ListInvestigationRecordsCommandOutput["Records"]>[number]
>(GuardDutyClient, ListInvestigationRecordsCommand, "NextToken", "NextToken", "MaxResults", "Records");
