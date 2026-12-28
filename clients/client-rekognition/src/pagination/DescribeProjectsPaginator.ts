// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeProjectsCommand,
  DescribeProjectsCommandInput,
  DescribeProjectsCommandOutput,
} from "../commands/DescribeProjectsCommand";
import { RekognitionClient } from "../RekognitionClient";
import type { RekognitionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeProjects: (
  config: RekognitionPaginationConfiguration,
  input: DescribeProjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeProjectsCommandOutput, NonNullable<DescribeProjectsCommandOutput["ProjectDescriptions"]>[number]> = createPaginator<
  RekognitionPaginationConfiguration,
  DescribeProjectsCommandInput,
  DescribeProjectsCommandOutput,
  NonNullable<DescribeProjectsCommandOutput["ProjectDescriptions"]>[number]
>(RekognitionClient, DescribeProjectsCommand, "NextToken", "NextToken", "MaxResults", "ProjectDescriptions");
