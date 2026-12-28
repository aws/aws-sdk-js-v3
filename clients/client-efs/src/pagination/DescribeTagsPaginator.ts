// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTagsCommand,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
} from "../commands/DescribeTagsCommand";
import { EFSClient } from "../EFSClient";
import type { EFSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTags: (
  config: EFSPaginationConfiguration,
  input: DescribeTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTagsCommandOutput, NonNullable<DescribeTagsCommandOutput["Tags"]>[number]> = createPaginator<
  EFSPaginationConfiguration,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
  NonNullable<DescribeTagsCommandOutput["Tags"]>[number]
>(EFSClient, DescribeTagsCommand, "Marker", "NextMarker", "MaxItems", "Tags");
