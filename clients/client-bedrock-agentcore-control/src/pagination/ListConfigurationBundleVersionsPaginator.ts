// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListConfigurationBundleVersionsCommand,
  ListConfigurationBundleVersionsCommandInput,
  ListConfigurationBundleVersionsCommandOutput,
} from "../commands/ListConfigurationBundleVersionsCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationBundleVersions: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListConfigurationBundleVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationBundleVersionsCommandOutput, NonNullable<ListConfigurationBundleVersionsCommandOutput["versions"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListConfigurationBundleVersionsCommandInput,
  ListConfigurationBundleVersionsCommandOutput,
  NonNullable<ListConfigurationBundleVersionsCommandOutput["versions"]>[number]
>(BedrockAgentCoreControlClient, ListConfigurationBundleVersionsCommand, "nextToken", "nextToken", "maxResults", "versions");
