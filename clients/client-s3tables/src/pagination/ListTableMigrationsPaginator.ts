// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTableMigrationsCommand,
  ListTableMigrationsCommandInput,
  ListTableMigrationsCommandOutput,
} from "../commands/ListTableMigrationsCommand";
import { S3TablesClient } from "../S3TablesClient";
import type { S3TablesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTableMigrations: (
  config: S3TablesPaginationConfiguration,
  input: ListTableMigrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTableMigrationsCommandOutput, NonNullable<ListTableMigrationsCommandOutput["migrations"]>[number]> = createPaginator<
  S3TablesPaginationConfiguration,
  ListTableMigrationsCommandInput,
  ListTableMigrationsCommandOutput,
  NonNullable<ListTableMigrationsCommandOutput["migrations"]>[number]
>(S3TablesClient, ListTableMigrationsCommand, "nextToken", "nextToken", "maxResults", "migrations");
