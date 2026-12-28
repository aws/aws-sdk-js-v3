// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import {
  DescribeJobDefinitionsCommand,
  DescribeJobDefinitionsCommandInput,
  DescribeJobDefinitionsCommandOutput,
} from "../commands/DescribeJobDefinitionsCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeJobDefinitions: (
  config: BatchPaginationConfiguration,
  input: DescribeJobDefinitionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeJobDefinitionsCommandOutput, NonNullable<DescribeJobDefinitionsCommandOutput["jobDefinitions"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  DescribeJobDefinitionsCommandInput,
  DescribeJobDefinitionsCommandOutput,
  NonNullable<DescribeJobDefinitionsCommandOutput["jobDefinitions"]>[number]
>(BatchClient, DescribeJobDefinitionsCommand, "nextToken", "nextToken", "maxResults", "jobDefinitions");
