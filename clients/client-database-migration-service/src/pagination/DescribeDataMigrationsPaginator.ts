// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDataMigrationsCommand,
  DescribeDataMigrationsCommandInput,
  DescribeDataMigrationsCommandOutput,
} from "../commands/DescribeDataMigrationsCommand";
import { DatabaseMigrationServiceClient } from "../DatabaseMigrationServiceClient";
import type { DatabaseMigrationServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDataMigrations: (
  config: DatabaseMigrationServicePaginationConfiguration,
  input: DescribeDataMigrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDataMigrationsCommandOutput, NonNullable<DescribeDataMigrationsCommandOutput["DataMigrations"]>[number]> = createPaginator<
  DatabaseMigrationServicePaginationConfiguration,
  DescribeDataMigrationsCommandInput,
  DescribeDataMigrationsCommandOutput,
  NonNullable<DescribeDataMigrationsCommandOutput["DataMigrations"]>[number]
>(DatabaseMigrationServiceClient, DescribeDataMigrationsCommand, "Marker", "Marker", "MaxRecords", "DataMigrations");
