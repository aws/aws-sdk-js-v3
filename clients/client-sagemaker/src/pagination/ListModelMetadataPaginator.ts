// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelMetadataCommand,
  ListModelMetadataCommandInput,
  ListModelMetadataCommandOutput,
} from "../commands/ListModelMetadataCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelMetadata: (
  config: SageMakerPaginationConfiguration,
  input: ListModelMetadataCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelMetadataCommandOutput, NonNullable<ListModelMetadataCommandOutput["ModelMetadataSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelMetadataCommandInput,
  ListModelMetadataCommandOutput,
  NonNullable<ListModelMetadataCommandOutput["ModelMetadataSummaries"]>[number]
>(SageMakerClient, ListModelMetadataCommand, "NextToken", "NextToken", "MaxResults", "ModelMetadataSummaries");
