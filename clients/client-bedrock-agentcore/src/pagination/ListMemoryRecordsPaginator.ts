// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  ListMemoryRecordsCommand,
  ListMemoryRecordsCommandInput,
  ListMemoryRecordsCommandOutput,
} from "../commands/ListMemoryRecordsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMemoryRecords: (
  config: BedrockAgentCorePaginationConfiguration,
  input: ListMemoryRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMemoryRecordsCommandOutput, NonNullable<ListMemoryRecordsCommandOutput["memoryRecordSummaries"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  ListMemoryRecordsCommandInput,
  ListMemoryRecordsCommandOutput,
  NonNullable<ListMemoryRecordsCommandOutput["memoryRecordSummaries"]>[number]
>(BedrockAgentCoreClient, ListMemoryRecordsCommand, "nextToken", "nextToken", "maxResults", "memoryRecordSummaries");
