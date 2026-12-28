// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationCheckDefinitionsCommand,
  ListConfigurationCheckDefinitionsCommandInput,
  ListConfigurationCheckDefinitionsCommandOutput,
} from "../commands/ListConfigurationCheckDefinitionsCommand";
import { SsmSapClient } from "../SsmSapClient";
import type { SsmSapPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationCheckDefinitions: (
  config: SsmSapPaginationConfiguration,
  input: ListConfigurationCheckDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationCheckDefinitionsCommandOutput, NonNullable<ListConfigurationCheckDefinitionsCommandOutput["ConfigurationChecks"]>[number]> = createPaginator<
  SsmSapPaginationConfiguration,
  ListConfigurationCheckDefinitionsCommandInput,
  ListConfigurationCheckDefinitionsCommandOutput,
  NonNullable<ListConfigurationCheckDefinitionsCommandOutput["ConfigurationChecks"]>[number]
>(SsmSapClient, ListConfigurationCheckDefinitionsCommand, "NextToken", "NextToken", "MaxResults", "ConfigurationChecks");
