// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeStandardsControlsCommand,
  DescribeStandardsControlsCommandInput,
  DescribeStandardsControlsCommandOutput,
} from "../commands/DescribeStandardsControlsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeStandardsControls: (
  config: SecurityHubPaginationConfiguration,
  input: DescribeStandardsControlsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeStandardsControlsCommandOutput, NonNullable<DescribeStandardsControlsCommandOutput["Controls"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  DescribeStandardsControlsCommandInput,
  DescribeStandardsControlsCommandOutput,
  NonNullable<DescribeStandardsControlsCommandOutput["Controls"]>[number]
>(SecurityHubClient, DescribeStandardsControlsCommand, "NextToken", "NextToken", "MaxResults", "Controls");
