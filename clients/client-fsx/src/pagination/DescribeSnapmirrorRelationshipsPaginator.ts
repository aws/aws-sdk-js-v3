// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeSnapmirrorRelationshipsCommand,
  DescribeSnapmirrorRelationshipsCommandInput,
  DescribeSnapmirrorRelationshipsCommandOutput,
} from "../commands/DescribeSnapmirrorRelationshipsCommand";
import { FSxClient } from "../FSxClient";
import type { FSxPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeSnapmirrorRelationships: (
  config: FSxPaginationConfiguration,
  input: DescribeSnapmirrorRelationshipsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeSnapmirrorRelationshipsCommandOutput, NonNullable<DescribeSnapmirrorRelationshipsCommandOutput["SnapmirrorRelationships"]>[number]> = createPaginator<
  FSxPaginationConfiguration,
  DescribeSnapmirrorRelationshipsCommandInput,
  DescribeSnapmirrorRelationshipsCommandOutput,
  NonNullable<DescribeSnapmirrorRelationshipsCommandOutput["SnapmirrorRelationships"]>[number]
>(FSxClient, DescribeSnapmirrorRelationshipsCommand, "NextToken", "NextToken", "MaxResults", "SnapmirrorRelationships");
