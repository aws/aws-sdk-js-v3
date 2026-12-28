// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListRegistryRecordsCommand,
  ListRegistryRecordsCommandInput,
  ListRegistryRecordsCommandOutput,
} from "../commands/ListRegistryRecordsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegistryRecords: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListRegistryRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegistryRecordsCommandOutput, NonNullable<ListRegistryRecordsCommandOutput["registryRecords"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListRegistryRecordsCommandInput,
  ListRegistryRecordsCommandOutput,
  NonNullable<ListRegistryRecordsCommandOutput["registryRecords"]>[number]
>(BedrockAgentCoreControlClient, ListRegistryRecordsCommand, "nextToken", "nextToken", "maxResults", "registryRecords");
