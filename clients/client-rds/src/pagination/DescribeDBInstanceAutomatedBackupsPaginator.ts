// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeDBInstanceAutomatedBackupsCommand,
  DescribeDBInstanceAutomatedBackupsCommandInput,
  DescribeDBInstanceAutomatedBackupsCommandOutput,
} from "../commands/DescribeDBInstanceAutomatedBackupsCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBInstanceAutomatedBackups: (
  config: RDSPaginationConfiguration,
  input: DescribeDBInstanceAutomatedBackupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeDBInstanceAutomatedBackupsCommandOutput, NonNullable<DescribeDBInstanceAutomatedBackupsCommandOutput["DBInstanceAutomatedBackups"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBInstanceAutomatedBackupsCommandInput,
  DescribeDBInstanceAutomatedBackupsCommandOutput,
  NonNullable<DescribeDBInstanceAutomatedBackupsCommandOutput["DBInstanceAutomatedBackups"]>[number]
>(RDSClient, DescribeDBInstanceAutomatedBackupsCommand, "Marker", "Marker", "MaxRecords", "DBInstanceAutomatedBackups");
