// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeTagsCommand,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
} from "../commands/DescribeTagsCommand";
import { RedshiftClient } from "../RedshiftClient";
import type { RedshiftPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTags: (
  config: RedshiftPaginationConfiguration,
  input: DescribeTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTagsCommandOutput, NonNullable<DescribeTagsCommandOutput["TaggedResources"]>[number]> = createPaginator<
  RedshiftPaginationConfiguration,
  DescribeTagsCommandInput,
  DescribeTagsCommandOutput,
  NonNullable<DescribeTagsCommandOutput["TaggedResources"]>[number]
>(RedshiftClient, DescribeTagsCommand, "Marker", "Marker", "MaxRecords", "TaggedResources");
