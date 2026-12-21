// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListProviderDeploymentsCommandOutput> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListProviderDeploymentsCommandInput,
  ListProviderDeploymentsCommandOutput
>(SecurityHubClient, ListProviderDeploymentsCommand, "NextToken", "NextToken", "MaxResults");
