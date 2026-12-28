// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCandidatesCommand,
  ListCandidatesCommandInput,
  ListCandidatesCommandOutput,
} from "../commands/ListCandidatesCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCandidates: (
  config: SageMakerPaginationConfiguration,
  input: ListCandidatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCandidatesCommandOutput, NonNullable<ListCandidatesCommandOutput["Items"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListCandidatesCommandInput,
  ListCandidatesCommandOutput,
  NonNullable<ListCandidatesCommandOutput["Items"]>[number]
>(SageMakerClient, ListCandidatesCommand, "NextToken", "NextToken", "MaxResults", "Items");
