// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCandidatesForAutoMLJobCommand,
  ListCandidatesForAutoMLJobCommandInput,
  ListCandidatesForAutoMLJobCommandOutput,
} from "../commands/ListCandidatesForAutoMLJobCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCandidatesForAutoMLJob: (
  config: SageMakerPaginationConfiguration,
  input: ListCandidatesForAutoMLJobCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCandidatesForAutoMLJobCommandOutput, NonNullable<ListCandidatesForAutoMLJobCommandOutput["Candidates"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListCandidatesForAutoMLJobCommandInput,
  ListCandidatesForAutoMLJobCommandOutput,
  NonNullable<ListCandidatesForAutoMLJobCommandOutput["Candidates"]>[number]
>(SageMakerClient, ListCandidatesForAutoMLJobCommand, "NextToken", "NextToken", "MaxResults", "Candidates");
