// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeVerifiedAccessTrustProvidersCommand,
  DescribeVerifiedAccessTrustProvidersCommandInput,
  DescribeVerifiedAccessTrustProvidersCommandOutput,
} from "../commands/DescribeVerifiedAccessTrustProvidersCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeVerifiedAccessTrustProviders: (
  config: EC2PaginationConfiguration,
  input: DescribeVerifiedAccessTrustProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeVerifiedAccessTrustProvidersCommandOutput, NonNullable<DescribeVerifiedAccessTrustProvidersCommandOutput["VerifiedAccessTrustProviders"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeVerifiedAccessTrustProvidersCommandInput,
  DescribeVerifiedAccessTrustProvidersCommandOutput,
  NonNullable<DescribeVerifiedAccessTrustProvidersCommandOutput["VerifiedAccessTrustProviders"]>[number]
>(EC2Client, DescribeVerifiedAccessTrustProvidersCommand, "NextToken", "NextToken", "MaxResults", "VerifiedAccessTrustProviders");
