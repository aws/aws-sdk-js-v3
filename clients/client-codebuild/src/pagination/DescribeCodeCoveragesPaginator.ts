// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeBuildClient } from "../CodeBuildClient";
import {
  DescribeCodeCoveragesCommand,
  DescribeCodeCoveragesCommandInput,
  DescribeCodeCoveragesCommandOutput,
} from "../commands/DescribeCodeCoveragesCommand";
import type { CodeBuildPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeCodeCoverages: (
  config: CodeBuildPaginationConfiguration,
  input: DescribeCodeCoveragesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeCodeCoveragesCommandOutput, NonNullable<DescribeCodeCoveragesCommandOutput["codeCoverages"]>[number]> = createPaginator<
  CodeBuildPaginationConfiguration,
  DescribeCodeCoveragesCommandInput,
  DescribeCodeCoveragesCommandOutput,
  NonNullable<DescribeCodeCoveragesCommandOutput["codeCoverages"]>[number]
>(CodeBuildClient, DescribeCodeCoveragesCommand, "nextToken", "nextToken", "maxResults", "codeCoverages");
