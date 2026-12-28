// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFindingsCommand,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
} from "../commands/ListFindingsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindings: (
  config: GuardDutyPaginationConfiguration,
  input: ListFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingsCommandOutput, NonNullable<ListFindingsCommandOutput["FindingIds"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
  NonNullable<ListFindingsCommandOutput["FindingIds"]>[number]
>(GuardDutyClient, ListFindingsCommand, "NextToken", "NextToken", "MaxResults", "FindingIds");
