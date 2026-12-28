// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNetworkMigrationDeployedStacksCommand,
  ListNetworkMigrationDeployedStacksCommandInput,
  ListNetworkMigrationDeployedStacksCommandOutput,
} from "../commands/ListNetworkMigrationDeployedStacksCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNetworkMigrationDeployedStacks: (
  config: MgnPaginationConfiguration,
  input: ListNetworkMigrationDeployedStacksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNetworkMigrationDeployedStacksCommandOutput, NonNullable<ListNetworkMigrationDeployedStacksCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListNetworkMigrationDeployedStacksCommandInput,
  ListNetworkMigrationDeployedStacksCommandOutput,
  NonNullable<ListNetworkMigrationDeployedStacksCommandOutput["items"]>[number]
>(MgnClient, ListNetworkMigrationDeployedStacksCommand, "nextToken", "nextToken", "maxResults", "items");
