// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProviderDeploymentsCommand,
  ListProviderDeploymentsCommandInput,
  ListProviderDeploymentsCommandOutput,
} from "../commands/ListProviderDeploymentsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProviderDeployments: (
  config: SecurityHubPaginationConfiguration,
  input: ListProviderDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProviderDeploymentsCommandOutput, NonNullable<ListProviderDeploymentsCommandOutput["ProviderDeployments"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListProviderDeploymentsCommandInput,
  ListProviderDeploymentsCommandOutput,
  NonNullable<ListProviderDeploymentsCommandOutput["ProviderDeployments"]>[number]
>(SecurityHubClient, ListProviderDeploymentsCommand, "NextToken", "NextToken", "MaxResults", "ProviderDeployments");
