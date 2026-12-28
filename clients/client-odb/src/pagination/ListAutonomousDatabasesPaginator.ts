// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutonomousDatabasesCommand,
  ListAutonomousDatabasesCommandInput,
  ListAutonomousDatabasesCommandOutput,
} from "../commands/ListAutonomousDatabasesCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutonomousDatabases: (
  config: OdbPaginationConfiguration,
  input: ListAutonomousDatabasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutonomousDatabasesCommandOutput, NonNullable<ListAutonomousDatabasesCommandOutput["autonomousDatabases"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListAutonomousDatabasesCommandInput,
  ListAutonomousDatabasesCommandOutput,
  NonNullable<ListAutonomousDatabasesCommandOutput["autonomousDatabases"]>[number]
>(OdbClient, ListAutonomousDatabasesCommand, "nextToken", "nextToken", "maxResults", "autonomousDatabases");
