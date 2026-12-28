// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeploymentsCommand,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
} from "../commands/ListDeploymentsCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeployments: (
  config: M2PaginationConfiguration,
  input: ListDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentsCommandOutput, NonNullable<ListDeploymentsCommandOutput["deployments"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
  NonNullable<ListDeploymentsCommandOutput["deployments"]>[number]
>(M2Client, ListDeploymentsCommand, "nextToken", "nextToken", "maxResults", "deployments");
