// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockAgentCoreControlClient } from "../BedrockAgentCoreControlClient";
import {
  ListConfigurationBundlesCommand,
  ListConfigurationBundlesCommandInput,
  ListConfigurationBundlesCommandOutput,
} from "../commands/ListConfigurationBundlesCommand";
import type { BedrockAgentCoreControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationBundles: (
  config: BedrockAgentCoreControlPaginationConfiguration,
  input: ListConfigurationBundlesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationBundlesCommandOutput, NonNullable<ListConfigurationBundlesCommandOutput["bundles"]>[number]> = createPaginator<
  BedrockAgentCoreControlPaginationConfiguration,
  ListConfigurationBundlesCommandInput,
  ListConfigurationBundlesCommandOutput,
  NonNullable<ListConfigurationBundlesCommandOutput["bundles"]>[number]
>(BedrockAgentCoreControlClient, ListConfigurationBundlesCommand, "nextToken", "nextToken", "maxResults", "bundles");
