// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListAssessmentJournalRecordsCommand,
  ListAssessmentJournalRecordsCommandInput,
  ListAssessmentJournalRecordsCommandOutput,
} from "../commands/ListAssessmentJournalRecordsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssessmentJournalRecords: (
  config: AssurancePaginationConfiguration,
  input: ListAssessmentJournalRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssessmentJournalRecordsCommandOutput, NonNullable<ListAssessmentJournalRecordsCommandOutput["records"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListAssessmentJournalRecordsCommandInput,
  ListAssessmentJournalRecordsCommandOutput,
  NonNullable<ListAssessmentJournalRecordsCommandOutput["records"]>[number]
>(AssuranceClient, ListAssessmentJournalRecordsCommand, "nextToken", "nextToken", "maxResults", "records");
