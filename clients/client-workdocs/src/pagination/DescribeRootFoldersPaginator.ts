// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeRootFoldersCommand,
  DescribeRootFoldersCommandInput,
  DescribeRootFoldersCommandOutput,
} from "../commands/DescribeRootFoldersCommand";
import { WorkDocsClient } from "../WorkDocsClient";
import type { WorkDocsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeRootFolders: (
  config: WorkDocsPaginationConfiguration,
  input: DescribeRootFoldersCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeRootFoldersCommandOutput, NonNullable<DescribeRootFoldersCommandOutput["Folders"]>[number]> = createPaginator<
  WorkDocsPaginationConfiguration,
  DescribeRootFoldersCommandInput,
  DescribeRootFoldersCommandOutput,
  NonNullable<DescribeRootFoldersCommandOutput["Folders"]>[number]
>(WorkDocsClient, DescribeRootFoldersCommand, "Marker", "Marker", "Limit", "Folders");
