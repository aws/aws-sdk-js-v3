// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationDeploymentsCommand,
  ListNetworkMigrationDeploymentsCommandInput,
  ListNetworkMigrationDeploymentsCommandOutput,
} from "../commands/ListNetworkMigrationDeploymentsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationDeployments: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationDeploymentsCommandOutput, NonNullable<ListNetworkMigrationDeploymentsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationDeploymentsCommandInput,
  ListNetworkMigrationDeploymentsCommandOutput,
  NonNullable<ListNetworkMigrationDeploymentsCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationDeploymentsCommand, "nextToken", "nextToken", "maxResults", "items");
