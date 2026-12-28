// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelCardVersionsCommand,
  ListModelCardVersionsCommandInput,
  ListModelCardVersionsCommandOutput,
} from "../commands/ListModelCardVersionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelCardVersions: (
  config: SageMakerPaginationConfiguration,
  input: ListModelCardVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelCardVersionsCommandOutput, NonNullable<ListModelCardVersionsCommandOutput["ModelCardVersionSummaryList"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelCardVersionsCommandInput,
  ListModelCardVersionsCommandOutput,
  NonNullable<ListModelCardVersionsCommandOutput["ModelCardVersionSummaryList"]>[number]
>(SageMakerClient, ListModelCardVersionsCommand, "NextToken", "NextToken", "MaxResults", "ModelCardVersionSummaryList");
