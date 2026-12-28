// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationsCommand,
  ListConfigurationsCommandInput,
  ListConfigurationsCommandOutput,
} from "../commands/ListConfigurationsCommand";
import { SSMQuickSetupClient } from "../SSMQuickSetupClient";
import type { SSMQuickSetupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurations: (
  config: SSMQuickSetupPaginationConfiguration,
  input: ListConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationsCommandOutput, NonNullable<ListConfigurationsCommandOutput["ConfigurationsList"]>[number]> = createPaginator<
  SSMQuickSetupPaginationConfiguration,
  ListConfigurationsCommandInput,
  ListConfigurationsCommandOutput,
  NonNullable<ListConfigurationsCommandOutput["ConfigurationsList"]>[number]
>(SSMQuickSetupClient, ListConfigurationsCommand, "StartingToken", "NextToken", "MaxItems", "ConfigurationsList");
