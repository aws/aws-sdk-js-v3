// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterAutomatedBackupsCommand,
  DescribeDBClusterAutomatedBackupsCommandInput,
  DescribeDBClusterAutomatedBackupsCommandOutput,
} from "../commands/DescribeDBClusterAutomatedBackupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterAutomatedBackups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterAutomatedBackupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterAutomatedBackupsCommandOutput, NonNullable<DescribeDBClusterAutomatedBackupsCommandOutput["DBClusterAutomatedBackups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterAutomatedBackupsCommandInput,
  DescribeDBClusterAutomatedBackupsCommandOutput,
  NonNullable<DescribeDBClusterAutomatedBackupsCommandOutput["DBClusterAutomatedBackups"]>[number]
>(RDSClient, DescribeDBClusterAutomatedBackupsCommand, "Marker", "Marker", "MaxRecords", "DBClusterAutomatedBackups");
