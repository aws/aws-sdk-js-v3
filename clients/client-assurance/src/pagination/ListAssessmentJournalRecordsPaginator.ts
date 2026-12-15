// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListAssessmentJournalRecordsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListAssessmentJournalRecordsCommandInput,
  ListAssessmentJournalRecordsCommandOutput
>(AssuranceClient, ListAssessmentJournalRecordsCommand, "nextToken", "nextToken", "maxResults");
