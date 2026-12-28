// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeProjectVersionsCommand,
  DescribeProjectVersionsCommandInput,
  DescribeProjectVersionsCommandOutput,
} from "../commands/DescribeProjectVersionsCommand";
import { RekognitionClient } from "../RekognitionClient";
import type { RekognitionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeProjectVersions: (
  config: RekognitionPaginationConfiguration,
  input: DescribeProjectVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeProjectVersionsCommandOutput, NonNullable<DescribeProjectVersionsCommandOutput["ProjectVersionDescriptions"]>[number]> = createPaginator<
  RekognitionPaginationConfiguration,
  DescribeProjectVersionsCommandInput,
  DescribeProjectVersionsCommandOutput,
  NonNullable<DescribeProjectVersionsCommandOutput["ProjectVersionDescriptions"]>[number]
>(RekognitionClient, DescribeProjectVersionsCommand, "NextToken", "NextToken", "MaxResults", "ProjectVersionDescriptions");
