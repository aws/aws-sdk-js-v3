// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConfigurationCheckOperationsCommand,
  ListConfigurationCheckOperationsCommandInput,
  ListConfigurationCheckOperationsCommandOutput,
} from "../commands/ListConfigurationCheckOperationsCommand";
import { SsmSapClient } from "../SsmSapClient";
import type { SsmSapPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfigurationCheckOperations: (
  config: SsmSapPaginationConfiguration,
  input: ListConfigurationCheckOperationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfigurationCheckOperationsCommandOutput, NonNullable<ListConfigurationCheckOperationsCommandOutput["ConfigurationCheckOperations"]>[number]> = createPaginator<
  SsmSapPaginationConfiguration,
  ListConfigurationCheckOperationsCommandInput,
  ListConfigurationCheckOperationsCommandOutput,
  NonNullable<ListConfigurationCheckOperationsCommandOutput["ConfigurationCheckOperations"]>[number]
>(SsmSapClient, ListConfigurationCheckOperationsCommand, "NextToken", "NextToken", "MaxResults", "ConfigurationCheckOperations");
