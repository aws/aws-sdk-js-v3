// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeEvaluationsCommand,
  DescribeEvaluationsCommandInput,
  DescribeEvaluationsCommandOutput,
} from "../commands/DescribeEvaluationsCommand";
import { MachineLearningClient } from "../MachineLearningClient";
import type { MachineLearningPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeEvaluations: (
  config: MachineLearningPaginationConfiguration,
  input: DescribeEvaluationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeEvaluationsCommandOutput, NonNullable<DescribeEvaluationsCommandOutput["Results"]>[number]> = createPaginator<
  MachineLearningPaginationConfiguration,
  DescribeEvaluationsCommandInput,
  DescribeEvaluationsCommandOutput,
  NonNullable<DescribeEvaluationsCommandOutput["Results"]>[number]
>(MachineLearningClient, DescribeEvaluationsCommand, "NextToken", "NextToken", "Limit", "Results");
