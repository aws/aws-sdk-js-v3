// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAutonomousDatabaseBackupsCommand,
  ListAutonomousDatabaseBackupsCommandInput,
  ListAutonomousDatabaseBackupsCommandOutput,
} from "../commands/ListAutonomousDatabaseBackupsCommand";
import { OdbClient } from "../OdbClient";
import type { OdbPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAutonomousDatabaseBackups: (
  config: OdbPaginationConfiguration,
  input: ListAutonomousDatabaseBackupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAutonomousDatabaseBackupsCommandOutput, NonNullable<ListAutonomousDatabaseBackupsCommandOutput["autonomousDatabaseBackups"]>[number]> = createPaginator<
  OdbPaginationConfiguration,
  ListAutonomousDatabaseBackupsCommandInput,
  ListAutonomousDatabaseBackupsCommandOutput,
  NonNullable<ListAutonomousDatabaseBackupsCommandOutput["autonomousDatabaseBackups"]>[number]
>(OdbClient, ListAutonomousDatabaseBackupsCommand, "nextToken", "nextToken", "maxResults", "autonomousDatabaseBackups");
