// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBClusterGroupAutomatedBackupsCommand,
  DescribeDBClusterGroupAutomatedBackupsCommandInput,
  DescribeDBClusterGroupAutomatedBackupsCommandOutput,
} from "../commands/DescribeDBClusterGroupAutomatedBackupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterGroupAutomatedBackups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterGroupAutomatedBackupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBClusterGroupAutomatedBackupsCommandOutput, NonNullable<DescribeDBClusterGroupAutomatedBackupsCommandOutput["DBClusterGroupAutomatedBackups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterGroupAutomatedBackupsCommandInput,
  DescribeDBClusterGroupAutomatedBackupsCommandOutput,
  NonNullable<DescribeDBClusterGroupAutomatedBackupsCommandOutput["DBClusterGroupAutomatedBackups"]>[number]
>(RDSClient, DescribeDBClusterGroupAutomatedBackupsCommand, "Marker", "Marker", "MaxRecords", "DBClusterGroupAutomatedBackups");
