// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListJobSchemaVersionsCommand,
  ListJobSchemaVersionsCommandInput,
  ListJobSchemaVersionsCommandOutput,
} from "../commands/ListJobSchemaVersionsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListJobSchemaVersions: (
  config: SageMakerPaginationConfiguration,
  input: ListJobSchemaVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListJobSchemaVersionsCommandOutput, NonNullable<ListJobSchemaVersionsCommandOutput["JobConfigSchemas"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListJobSchemaVersionsCommandInput,
  ListJobSchemaVersionsCommandOutput,
  NonNullable<ListJobSchemaVersionsCommandOutput["JobConfigSchemas"]>[number]
>(SageMakerClient, ListJobSchemaVersionsCommand, "NextToken", "NextToken", "MaxResults", "JobConfigSchemas");
