// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribeDBClusterGroupAutomatedBackupsCommandOutput> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterGroupAutomatedBackupsCommandInput,
  DescribeDBClusterGroupAutomatedBackupsCommandOutput
>(RDSClient, DescribeDBClusterGroupAutomatedBackupsCommand, "Marker", "Marker", "MaxRecords");
