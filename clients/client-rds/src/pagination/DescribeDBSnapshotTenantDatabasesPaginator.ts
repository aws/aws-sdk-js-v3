// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBSnapshotTenantDatabasesCommand,
  DescribeDBSnapshotTenantDatabasesCommandInput,
  DescribeDBSnapshotTenantDatabasesCommandOutput,
} from "../commands/DescribeDBSnapshotTenantDatabasesCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBSnapshotTenantDatabases: (
  config: RDSPaginationConfiguration,
  input: DescribeDBSnapshotTenantDatabasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBSnapshotTenantDatabasesCommandOutput, NonNullable<DescribeDBSnapshotTenantDatabasesCommandOutput["DBSnapshotTenantDatabases"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBSnapshotTenantDatabasesCommandInput,
  DescribeDBSnapshotTenantDatabasesCommandOutput,
  NonNullable<DescribeDBSnapshotTenantDatabasesCommandOutput["DBSnapshotTenantDatabases"]>[number]
>(RDSClient, DescribeDBSnapshotTenantDatabasesCommand, "Marker", "Marker", "MaxRecords", "DBSnapshotTenantDatabases");
