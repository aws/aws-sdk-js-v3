// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  DescribeDBClusterGroupAutomatedBackupMembersCommand,
  DescribeDBClusterGroupAutomatedBackupMembersCommandInput,
  DescribeDBClusterGroupAutomatedBackupMembersCommandOutput,
} from "../commands/DescribeDBClusterGroupAutomatedBackupMembersCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeDBClusterGroupAutomatedBackupMembers: (
  config: RDSPaginationConfiguration,
  input: DescribeDBClusterGroupAutomatedBackupMembersCommandInput,
  ...rest: any[]
) => Paginator<DescribeDBClusterGroupAutomatedBackupMembersCommandOutput> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterGroupAutomatedBackupMembersCommandInput,
  DescribeDBClusterGroupAutomatedBackupMembersCommandOutput
>(RDSClient, DescribeDBClusterGroupAutomatedBackupMembersCommand, "Marker", "Marker", "MaxRecords");
