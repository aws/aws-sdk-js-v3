// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeObjectsCommand,
  DescribeObjectsCommandInput,
  DescribeObjectsCommandOutput,
} from "../commands/DescribeObjectsCommand";
import { DataPipelineClient } from "../DataPipelineClient";
import type { DataPipelinePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeObjects: (
  config: DataPipelinePaginationConfiguration,
  input: DescribeObjectsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeObjectsCommandOutput, NonNullable<DescribeObjectsCommandOutput["pipelineObjects"]>[number]> = createPaginator<
  DataPipelinePaginationConfiguration,
  DescribeObjectsCommandInput,
  DescribeObjectsCommandOutput,
  NonNullable<DescribeObjectsCommandOutput["pipelineObjects"]>[number]
>(DataPipelineClient, DescribeObjectsCommand, "marker", "marker", "", "pipelineObjects");
