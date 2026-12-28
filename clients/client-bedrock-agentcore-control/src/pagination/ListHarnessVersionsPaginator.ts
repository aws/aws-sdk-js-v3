// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListHarnessVersionsCommand,
  ListHarnessVersionsCommandInput,
  ListHarnessVersionsCommandOutput,
} from "../commands/ListHarnessVersionsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHarnessVersions: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListHarnessVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHarnessVersionsCommandOutput, NonNullable<ListHarnessVersionsCommandOutput["harnessVersions"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListHarnessVersionsCommandInput,
  ListHarnessVersionsCommandOutput,
  NonNullable<ListHarnessVersionsCommandOutput["harnessVersions"]>[number]
>(BedrockAgentCoreControlClient, ListHarnessVersionsCommand, "nextToken", "nextToken", "maxResults", "harnessVersions");
