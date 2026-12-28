// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMetadataModelCreationsCommand,
  DescribeMetadataModelCreationsCommandInput,
  DescribeMetadataModelCreationsCommandOutput,
} from "../commands/DescribeMetadataModelCreationsCommand";
import { DatabaseMigrationServiceClient } from "../DatabaseMigrationServiceClient";
import type { DatabaseMigrationServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMetadataModelCreations: (
  config: DatabaseMigrationServicePaginationConfiguration,
  input: DescribeMetadataModelCreationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMetadataModelCreationsCommandOutput, NonNullable<DescribeMetadataModelCreationsCommandOutput["Requests"]>[number]> = createPaginator<
  DatabaseMigrationServicePaginationConfiguration,
  DescribeMetadataModelCreationsCommandInput,
  DescribeMetadataModelCreationsCommandOutput,
  NonNullable<DescribeMetadataModelCreationsCommandOutput["Requests"]>[number]
>(DatabaseMigrationServiceClient, DescribeMetadataModelCreationsCommand, "Marker", "Marker", "MaxRecords", "Requests");
