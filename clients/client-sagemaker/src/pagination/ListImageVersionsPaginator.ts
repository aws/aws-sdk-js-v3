// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImageVersionsCommand,
  ListImageVersionsCommandInput,
  ListImageVersionsCommandOutput,
} from "../commands/ListImageVersionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImageVersions: (
  config: SageMakerPaginationConfiguration,
  input: ListImageVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImageVersionsCommandOutput, NonNullable<ListImageVersionsCommandOutput["ImageVersions"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListImageVersionsCommandInput,
  ListImageVersionsCommandOutput,
  NonNullable<ListImageVersionsCommandOutput["ImageVersions"]>[number]
>(SageMakerClient, ListImageVersionsCommand, "NextToken", "NextToken", "MaxResults", "ImageVersions");
