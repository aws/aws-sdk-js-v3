// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribeBatchPredictionsCommand,
  DescribeBatchPredictionsCommandInput,
  DescribeBatchPredictionsCommandOutput,
} from "../commands/DescribeBatchPredictionsCommand";
import { MachineLearningClient } from "../MachineLearningClient";
import type { MachineLearningPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeBatchPredictions: (
  config: MachineLearningPaginationConfiguration,
  input: DescribeBatchPredictionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribeBatchPredictionsCommandOutput, NonNullable<DescribeBatchPredictionsCommandOutput["Results"]>[number]> = createPaginator<
  MachineLearningPaginationConfiguration,
  DescribeBatchPredictionsCommandInput,
  DescribeBatchPredictionsCommandOutput,
  NonNullable<DescribeBatchPredictionsCommandOutput["Results"]>[number]
>(MachineLearningClient, DescribeBatchPredictionsCommand, "NextToken", "NextToken", "Limit", "Results");
