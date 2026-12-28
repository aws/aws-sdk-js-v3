// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapshotPoliciesCommand,
  DescribeSnapshotPoliciesCommandInput,
  DescribeSnapshotPoliciesCommandOutput,
} from "../commands/DescribeSnapshotPoliciesCommand";
import { FSxClient } from "../FSxClient";
import type { FSxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapshotPolicies: (
  config: FSxPaginationConfiguration,
  input: DescribeSnapshotPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapshotPoliciesCommandOutput, NonNullable<DescribeSnapshotPoliciesCommandOutput["SnapshotPolicies"]>[number]> = createPaginator<
  FSxPaginationConfiguration,
  DescribeSnapshotPoliciesCommandInput,
  DescribeSnapshotPoliciesCommandOutput,
  NonNullable<DescribeSnapshotPoliciesCommandOutput["SnapshotPolicies"]>[number]
>(FSxClient, DescribeSnapshotPoliciesCommand, "NextToken", "NextToken", "MaxResults", "SnapshotPolicies");
