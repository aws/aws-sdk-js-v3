// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapmirrorPoliciesCommand,
  DescribeSnapmirrorPoliciesCommandInput,
  DescribeSnapmirrorPoliciesCommandOutput,
} from "../commands/DescribeSnapmirrorPoliciesCommand";
import { FSxClient } from "../FSxClient";
import type { FSxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapmirrorPolicies: (
  config: FSxPaginationConfiguration,
  input: DescribeSnapmirrorPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapmirrorPoliciesCommandOutput, NonNullable<DescribeSnapmirrorPoliciesCommandOutput["SnapmirrorPolicies"]>[number]> = createPaginator<
  FSxPaginationConfiguration,
  DescribeSnapmirrorPoliciesCommandInput,
  DescribeSnapmirrorPoliciesCommandOutput,
  NonNullable<DescribeSnapmirrorPoliciesCommandOutput["SnapmirrorPolicies"]>[number]
>(FSxClient, DescribeSnapmirrorPoliciesCommand, "NextToken", "NextToken", "MaxResults", "SnapmirrorPolicies");
