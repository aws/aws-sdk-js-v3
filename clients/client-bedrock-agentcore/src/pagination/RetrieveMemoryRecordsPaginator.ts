// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreClient } from "../BedrockAgentCoreClient";
import {
  RetrieveMemoryRecordsCommand,
  RetrieveMemoryRecordsCommandInput,
  RetrieveMemoryRecordsCommandOutput,
} from "../commands/RetrieveMemoryRecordsCommand";
import type { BedrockAgentCorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateRetrieveMemoryRecords: (
  config: BedrockAgentCorePaginationConfiguration,
  input: RetrieveMemoryRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<RetrieveMemoryRecordsCommandOutput, NonNullable<RetrieveMemoryRecordsCommandOutput["memoryRecordSummaries"]>[number]> = createPaginator<
  BedrockAgentCorePaginationConfiguration,
  RetrieveMemoryRecordsCommandInput,
  RetrieveMemoryRecordsCommandOutput,
  NonNullable<RetrieveMemoryRecordsCommandOutput["memoryRecordSummaries"]>[number]
>(BedrockAgentCoreClient, RetrieveMemoryRecordsCommand, "nextToken", "nextToken", "maxResults", "memoryRecordSummaries");
