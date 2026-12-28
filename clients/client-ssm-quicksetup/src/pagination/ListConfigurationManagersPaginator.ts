// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationManagersCommand,
  ListConfigurationManagersCommandInput,
  ListConfigurationManagersCommandOutput,
} from "../commands/ListConfigurationManagersCommand";
import { SSMQuickSetupClient } from "../SSMQuickSetupClient";
import type { SSMQuickSetupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationManagers: (
  config: SSMQuickSetupPaginationConfiguration,
  input: ListConfigurationManagersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationManagersCommandOutput, NonNullable<ListConfigurationManagersCommandOutput["ConfigurationManagersList"]>[number]> = createPaginator<
  SSMQuickSetupPaginationConfiguration,
  ListConfigurationManagersCommandInput,
  ListConfigurationManagersCommandOutput,
  NonNullable<ListConfigurationManagersCommandOutput["ConfigurationManagersList"]>[number]
>(SSMQuickSetupClient, ListConfigurationManagersCommand, "StartingToken", "NextToken", "MaxItems", "ConfigurationManagersList");
