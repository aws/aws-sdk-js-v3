// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessPointsForDirectoryBucketsCommand,
  ListAccessPointsForDirectoryBucketsCommandInput,
  ListAccessPointsForDirectoryBucketsCommandOutput,
} from "../commands/ListAccessPointsForDirectoryBucketsCommand";
import { S3ControlClient } from "../S3ControlClient";
import type { S3ControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessPointsForDirectoryBuckets: (
  config: S3ControlPaginationConfiguration,
  input: ListAccessPointsForDirectoryBucketsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessPointsForDirectoryBucketsCommandOutput, NonNullable<ListAccessPointsForDirectoryBucketsCommandOutput["AccessPointList"]>[number]> = createPaginator<
  S3ControlPaginationConfiguration,
  ListAccessPointsForDirectoryBucketsCommandInput,
  ListAccessPointsForDirectoryBucketsCommandOutput,
  NonNullable<ListAccessPointsForDirectoryBucketsCommandOutput["AccessPointList"]>[number]
>(S3ControlClient, ListAccessPointsForDirectoryBucketsCommand, "NextToken", "NextToken", "MaxResults", "AccessPointList");
