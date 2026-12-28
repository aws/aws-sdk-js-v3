// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrialComponentsCommand,
  ListTrialComponentsCommandInput,
  ListTrialComponentsCommandOutput,
} from "../commands/ListTrialComponentsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrialComponents: (
  config: SageMakerPaginationConfiguration,
  input: ListTrialComponentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrialComponentsCommandOutput, NonNullable<ListTrialComponentsCommandOutput["TrialComponentSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListTrialComponentsCommandInput,
  ListTrialComponentsCommandOutput,
  NonNullable<ListTrialComponentsCommandOutput["TrialComponentSummaries"]>[number]
>(SageMakerClient, ListTrialComponentsCommand, "NextToken", "NextToken", "MaxResults", "TrialComponentSummaries");
