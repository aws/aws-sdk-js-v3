// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeCommentsCommand,
  DescribeCommentsCommandInput,
  DescribeCommentsCommandOutput,
} from "../commands/DescribeCommentsCommand";
import { WorkDocsClient } from "../WorkDocsClient";
import type { WorkDocsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeComments: (
  config: WorkDocsPaginationConfiguration,
  input: DescribeCommentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCommentsCommandOutput, NonNullable<DescribeCommentsCommandOutput["Comments"]>[number]> = createPaginator<
  WorkDocsPaginationConfiguration,
  DescribeCommentsCommandInput,
  DescribeCommentsCommandOutput,
  NonNullable<DescribeCommentsCommandOutput["Comments"]>[number]
>(WorkDocsClient, DescribeCommentsCommand, "Marker", "Marker", "Limit", "Comments");
