// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeDeployClient } from "../CodeDeployClient";
import {
  ListDeploymentsCommand,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
} from "../commands/ListDeploymentsCommand";
import type { CodeDeployPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeployments: (
  config: CodeDeployPaginationConfiguration,
  input: ListDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeploymentsCommandOutput, NonNullable<ListDeploymentsCommandOutput["deployments"]>[number]> = createPaginator<
  CodeDeployPaginationConfiguration,
  ListDeploymentsCommandInput,
  ListDeploymentsCommandOutput,
  NonNullable<ListDeploymentsCommandOutput["deployments"]>[number]
>(CodeDeployClient, ListDeploymentsCommand, "nextToken", "nextToken", "", "deployments");
