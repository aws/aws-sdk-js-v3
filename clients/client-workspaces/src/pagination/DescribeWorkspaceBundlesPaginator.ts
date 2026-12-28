// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeWorkspaceBundlesCommand,
  DescribeWorkspaceBundlesCommandInput,
  DescribeWorkspaceBundlesCommandOutput,
} from "../commands/DescribeWorkspaceBundlesCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeWorkspaceBundles: (
  config: WorkSpacesPaginationConfiguration,
  input: DescribeWorkspaceBundlesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeWorkspaceBundlesCommandOutput, NonNullable<DescribeWorkspaceBundlesCommandOutput["Bundles"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  DescribeWorkspaceBundlesCommandInput,
  DescribeWorkspaceBundlesCommandOutput,
  NonNullable<DescribeWorkspaceBundlesCommandOutput["Bundles"]>[number]
>(WorkSpacesClient, DescribeWorkspaceBundlesCommand, "NextToken", "NextToken", "", "Bundles");
