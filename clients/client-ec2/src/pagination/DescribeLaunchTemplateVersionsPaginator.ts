// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeLaunchTemplateVersionsCommand,
  DescribeLaunchTemplateVersionsCommandInput,
  DescribeLaunchTemplateVersionsCommandOutput,
} from "../commands/DescribeLaunchTemplateVersionsCommand";
import { EC2Client } from "../EC2Client";
import type { EC2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeLaunchTemplateVersions: (
  config: EC2PaginationConfiguration,
  input: DescribeLaunchTemplateVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeLaunchTemplateVersionsCommandOutput, NonNullable<DescribeLaunchTemplateVersionsCommandOutput["LaunchTemplateVersions"]>[number]> = createPaginator<
  EC2PaginationConfiguration,
  DescribeLaunchTemplateVersionsCommandInput,
  DescribeLaunchTemplateVersionsCommandOutput,
  NonNullable<DescribeLaunchTemplateVersionsCommandOutput["LaunchTemplateVersions"]>[number]
>(EC2Client, DescribeLaunchTemplateVersionsCommand, "NextToken", "NextToken", "MaxResults", "LaunchTemplateVersions");
