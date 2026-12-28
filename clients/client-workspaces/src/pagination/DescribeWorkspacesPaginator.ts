// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeWorkspacesCommand,
  DescribeWorkspacesCommandInput,
  DescribeWorkspacesCommandOutput,
} from "../commands/DescribeWorkspacesCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeWorkspaces: (
  config: WorkSpacesPaginationConfiguration,
  input: DescribeWorkspacesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeWorkspacesCommandOutput, NonNullable<DescribeWorkspacesCommandOutput["Workspaces"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  DescribeWorkspacesCommandInput,
  DescribeWorkspacesCommandOutput,
  NonNullable<DescribeWorkspacesCommandOutput["Workspaces"]>[number]
>(WorkSpacesClient, DescribeWorkspacesCommand, "NextToken", "NextToken", "Limit", "Workspaces");
