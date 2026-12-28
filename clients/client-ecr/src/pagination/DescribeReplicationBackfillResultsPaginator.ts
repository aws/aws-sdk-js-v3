// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeReplicationBackfillResultsCommand,
  DescribeReplicationBackfillResultsCommandInput,
  DescribeReplicationBackfillResultsCommandOutput,
} from "../commands/DescribeReplicationBackfillResultsCommand";
import { ECRClient } from "../ECRClient";
import type { ECRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeReplicationBackfillResults: (
  config: ECRPaginationConfiguration,
  input: DescribeReplicationBackfillResultsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeReplicationBackfillResultsCommandOutput, NonNullable<DescribeReplicationBackfillResultsCommandOutput["results"]>[number]> = createPaginator<
  ECRPaginationConfiguration,
  DescribeReplicationBackfillResultsCommandInput,
  DescribeReplicationBackfillResultsCommandOutput,
  NonNullable<DescribeReplicationBackfillResultsCommandOutput["results"]>[number]
>(ECRClient, DescribeReplicationBackfillResultsCommand, "nextToken", "nextToken", "maxResults", "results");
