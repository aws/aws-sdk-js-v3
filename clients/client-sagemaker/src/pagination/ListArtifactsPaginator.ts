// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListArtifactsCommand,
  ListArtifactsCommandInput,
  ListArtifactsCommandOutput,
} from "../commands/ListArtifactsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListArtifacts: (
  config: SageMakerPaginationConfiguration,
  input: ListArtifactsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListArtifactsCommandOutput, NonNullable<ListArtifactsCommandOutput["ArtifactSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListArtifactsCommandInput,
  ListArtifactsCommandOutput,
  NonNullable<ListArtifactsCommandOutput["ArtifactSummaries"]>[number]
>(SageMakerClient, ListArtifactsCommand, "NextToken", "NextToken", "MaxResults", "ArtifactSummaries");
