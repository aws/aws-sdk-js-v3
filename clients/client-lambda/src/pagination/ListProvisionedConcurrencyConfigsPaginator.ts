// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProvisionedConcurrencyConfigsCommand,
  ListProvisionedConcurrencyConfigsCommandInput,
  ListProvisionedConcurrencyConfigsCommandOutput,
} from "../commands/ListProvisionedConcurrencyConfigsCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProvisionedConcurrencyConfigs: (
  config: LambdaPaginationConfiguration,
  input: ListProvisionedConcurrencyConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProvisionedConcurrencyConfigsCommandOutput, NonNullable<ListProvisionedConcurrencyConfigsCommandOutput["ProvisionedConcurrencyConfigs"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  ListProvisionedConcurrencyConfigsCommandInput,
  ListProvisionedConcurrencyConfigsCommandOutput,
  NonNullable<ListProvisionedConcurrencyConfigsCommandOutput["ProvisionedConcurrencyConfigs"]>[number]
>(LambdaClient, ListProvisionedConcurrencyConfigsCommand, "Marker", "NextMarker", "MaxItems", "ProvisionedConcurrencyConfigs");
