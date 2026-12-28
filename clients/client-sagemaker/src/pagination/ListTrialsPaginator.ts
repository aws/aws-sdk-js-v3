// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListTrialsCommand, ListTrialsCommandInput, ListTrialsCommandOutput } from "../commands/ListTrialsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrials: (
  config: SageMakerPaginationConfiguration,
  input: ListTrialsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrialsCommandOutput, NonNullable<ListTrialsCommandOutput["TrialSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListTrialsCommandInput,
  ListTrialsCommandOutput,
  NonNullable<ListTrialsCommandOutput["TrialSummaries"]>[number]
>(SageMakerClient, ListTrialsCommand, "NextToken", "NextToken", "MaxResults", "TrialSummaries");
