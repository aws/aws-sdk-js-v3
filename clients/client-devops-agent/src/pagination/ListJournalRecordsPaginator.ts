// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJournalRecordsCommand,
  ListJournalRecordsCommandInput,
  ListJournalRecordsCommandOutput,
} from "../commands/ListJournalRecordsCommand";
import { DevOpsAgentClient } from "../DevOpsAgentClient";
import type { DevOpsAgentPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJournalRecords: (
  config: DevOpsAgentPaginationConfiguration,
  input: ListJournalRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJournalRecordsCommandOutput, NonNullable<ListJournalRecordsCommandOutput["records"]>[number]> = createPaginator<
  DevOpsAgentPaginationConfiguration,
  ListJournalRecordsCommandInput,
  ListJournalRecordsCommandOutput,
  NonNullable<ListJournalRecordsCommandOutput["records"]>[number]
>(DevOpsAgentClient, ListJournalRecordsCommand, "nextToken", "nextToken", "limit", "records");
