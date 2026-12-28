// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMetadataModelChildrenCommand,
  DescribeMetadataModelChildrenCommandInput,
  DescribeMetadataModelChildrenCommandOutput,
} from "../commands/DescribeMetadataModelChildrenCommand";
import { DatabaseMigrationServiceClient } from "../DatabaseMigrationServiceClient";
import type { DatabaseMigrationServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMetadataModelChildren: (
  config: DatabaseMigrationServicePaginationConfiguration,
  input: DescribeMetadataModelChildrenCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMetadataModelChildrenCommandOutput, NonNullable<DescribeMetadataModelChildrenCommandOutput["MetadataModelChildren"]>[number]> = createPaginator<
  DatabaseMigrationServicePaginationConfiguration,
  DescribeMetadataModelChildrenCommandInput,
  DescribeMetadataModelChildrenCommandOutput,
  NonNullable<DescribeMetadataModelChildrenCommandOutput["MetadataModelChildren"]>[number]
>(DatabaseMigrationServiceClient, DescribeMetadataModelChildrenCommand, "Marker", "Marker", "MaxRecords", "MetadataModelChildren");
