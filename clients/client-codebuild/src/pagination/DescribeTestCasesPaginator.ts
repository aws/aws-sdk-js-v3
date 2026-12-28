// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  DescribeTestCasesCommand,
  DescribeTestCasesCommandInput,
  DescribeTestCasesCommandOutput,
} from "../commands/DescribeTestCasesCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeTestCases: (
  config: CodeBuildPaginationConfiguration,
  input: DescribeTestCasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeTestCasesCommandOutput, NonNullable<DescribeTestCasesCommandOutput["testCases"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  DescribeTestCasesCommandInput,
  DescribeTestCasesCommandOutput,
  NonNullable<DescribeTestCasesCommandOutput["testCases"]>[number]
>(CodeBuildClient, DescribeTestCasesCommand, "nextToken", "nextToken", "maxResults", "testCases");
