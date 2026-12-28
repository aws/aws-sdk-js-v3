// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AgentRegistryControlClient } from "../AgentRegistryControlClient";
import {
  ListRegistryRecordsCommand,
  ListRegistryRecordsCommandInput,
  ListRegistryRecordsCommandOutput,
} from "../commands/ListRegistryRecordsCommand";
import type { AgentRegistryControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegistryRecords: (
  config: AgentRegistryControlPaginationConfiguration,
  input: ListRegistryRecordsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegistryRecordsCommandOutput, NonNullable<ListRegistryRecordsCommandOutput["registryRecords"]>[number]> = createPaginator<
  AgentRegistryControlPaginationConfiguration,
  ListRegistryRecordsCommandInput,
  ListRegistryRecordsCommandOutput,
  NonNullable<ListRegistryRecordsCommandOutput["registryRecords"]>[number]
>(AgentRegistryControlClient, ListRegistryRecordsCommand, "nextToken", "nextToken", "maxResults", "registryRecords");
