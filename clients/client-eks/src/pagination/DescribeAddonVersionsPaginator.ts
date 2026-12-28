// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeAddonVersionsCommand,
  DescribeAddonVersionsCommandInput,
  DescribeAddonVersionsCommandOutput,
} from "../commands/DescribeAddonVersionsCommand";
import { EKSClient } from "../EKSClient";
import type { EKSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeAddonVersions: (
  config: EKSPaginationConfiguration,
  input: DescribeAddonVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeAddonVersionsCommandOutput, NonNullable<DescribeAddonVersionsCommandOutput["addons"]>[number]> = createPaginator<
  EKSPaginationConfiguration,
  DescribeAddonVersionsCommandInput,
  DescribeAddonVersionsCommandOutput,
  NonNullable<DescribeAddonVersionsCommandOutput["addons"]>[number]
>(EKSClient, DescribeAddonVersionsCommand, "nextToken", "nextToken", "maxResults", "addons");
