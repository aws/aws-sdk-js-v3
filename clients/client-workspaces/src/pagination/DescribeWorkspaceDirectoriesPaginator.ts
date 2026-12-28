// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeWorkspaceDirectoriesCommand,
  DescribeWorkspaceDirectoriesCommandInput,
  DescribeWorkspaceDirectoriesCommandOutput,
} from "../commands/DescribeWorkspaceDirectoriesCommand";
import { WorkSpacesClient } from "../WorkSpacesClient";
import type { WorkSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeWorkspaceDirectories: (
  config: WorkSpacesPaginationConfiguration,
  input: DescribeWorkspaceDirectoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeWorkspaceDirectoriesCommandOutput, NonNullable<DescribeWorkspaceDirectoriesCommandOutput["Directories"]>[number]> = createPaginator<
  WorkSpacesPaginationConfiguration,
  DescribeWorkspaceDirectoriesCommandInput,
  DescribeWorkspaceDirectoriesCommandOutput,
  NonNullable<DescribeWorkspaceDirectoriesCommandOutput["Directories"]>[number]
>(WorkSpacesClient, DescribeWorkspaceDirectoriesCommand, "NextToken", "NextToken", "", "Directories");
