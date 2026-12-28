// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeBucketsCommand,
  DescribeBucketsCommandInput,
  DescribeBucketsCommandOutput,
} from "../commands/DescribeBucketsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeBuckets: (
  config: Macie2PaginationConfiguration,
  input: DescribeBucketsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeBucketsCommandOutput, NonNullable<DescribeBucketsCommandOutput["buckets"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  DescribeBucketsCommandInput,
  DescribeBucketsCommandOutput,
  NonNullable<DescribeBucketsCommandOutput["buckets"]>[number]
>(Macie2Client, DescribeBucketsCommand, "nextToken", "nextToken", "maxResults", "buckets");
