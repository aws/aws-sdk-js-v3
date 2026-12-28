// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<DescribeDBClusterGroupAutomatedBackupMembersCommandOutput, NonNullable<DescribeDBClusterGroupAutomatedBackupMembersCommandOutput["DBClusterGroupAutomatedBackupMembers"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeDBClusterGroupAutomatedBackupMembersCommandInput,
  DescribeDBClusterGroupAutomatedBackupMembersCommandOutput,
  NonNullable<DescribeDBClusterGroupAutomatedBackupMembersCommandOutput["DBClusterGroupAutomatedBackupMembers"]>[number]
>(RDSClient, DescribeDBClusterGroupAutomatedBackupMembersCommand, "Marker", "Marker", "MaxRecords", "DBClusterGroupAutomatedBackupMembers");
