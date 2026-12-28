// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeFileSystemsCommand,
  DescribeFileSystemsCommandInput,
  DescribeFileSystemsCommandOutput,
} from "../commands/DescribeFileSystemsCommand";
import { EFSClient } from "../EFSClient";
import type { EFSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeFileSystems: (
  config: EFSPaginationConfiguration,
  input: DescribeFileSystemsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeFileSystemsCommandOutput, NonNullable<DescribeFileSystemsCommandOutput["FileSystems"]>[number]> = createPaginator<
  EFSPaginationConfiguration,
  DescribeFileSystemsCommandInput,
  DescribeFileSystemsCommandOutput,
  NonNullable<DescribeFileSystemsCommandOutput["FileSystems"]>[number]
>(EFSClient, DescribeFileSystemsCommand, "Marker", "NextMarker", "MaxItems", "FileSystems");
