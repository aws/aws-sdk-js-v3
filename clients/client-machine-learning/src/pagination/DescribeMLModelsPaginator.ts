// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeMLModelsCommand,
  DescribeMLModelsCommandInput,
  DescribeMLModelsCommandOutput,
} from "../commands/DescribeMLModelsCommand";
import { MachineLearningClient } from "../MachineLearningClient";
import type { MachineLearningPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeMLModels: (
  config: MachineLearningPaginationConfiguration,
  input: DescribeMLModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeMLModelsCommandOutput, NonNullable<DescribeMLModelsCommandOutput["Results"]>[number]> = createPaginator<
  MachineLearningPaginationConfiguration,
  DescribeMLModelsCommandInput,
  DescribeMLModelsCommandOutput,
  NonNullable<DescribeMLModelsCommandOutput["Results"]>[number]
>(MachineLearningClient, DescribeMLModelsCommand, "NextToken", "NextToken", "Limit", "Results");
