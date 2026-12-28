// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeploymentsCommand,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
} from "../commands/ListDeploymentsCommand";
import { GreengrassV2Client } from "../GreengrassV2Client";
import type { GreengrassV2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeployments: (
  config: GreengrassV2PaginationConfiguration,
  input: ListDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentsCommandOutput, NonNullable<ListDeploymentsCommandOutput["deployments"]>[number]> = createPaginator<
  GreengrassV2PaginationConfiguration,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
  NonNullable<ListDeploymentsCommandOutput["deployments"]>[number]
>(GreengrassV2Client, ListDeploymentsCommand, "nextToken", "nextToken", "maxResults", "deployments");
