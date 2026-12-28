// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPipelineVersionsCommand,
  ListPipelineVersionsCommandInput,
  ListPipelineVersionsCommandOutput,
} from "../commands/ListPipelineVersionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPipelineVersions: (
  config: SageMakerPaginationConfiguration,
  input: ListPipelineVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPipelineVersionsCommandOutput, NonNullable<ListPipelineVersionsCommandOutput["PipelineVersionSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListPipelineVersionsCommandInput,
  ListPipelineVersionsCommandOutput,
  NonNullable<ListPipelineVersionsCommandOutput["PipelineVersionSummaries"]>[number]
>(SageMakerClient, ListPipelineVersionsCommand, "NextToken", "NextToken", "MaxResults", "PipelineVersionSummaries");
