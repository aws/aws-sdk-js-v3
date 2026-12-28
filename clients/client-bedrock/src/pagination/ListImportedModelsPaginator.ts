// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListImportedModelsCommand,
  ListImportedModelsCommandInput,
  ListImportedModelsCommandOutput,
} from "../commands/ListImportedModelsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImportedModels: (
  config: BedrockPaginationConfiguration,
  input: ListImportedModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportedModelsCommandOutput, NonNullable<ListImportedModelsCommandOutput["modelSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListImportedModelsCommandInput,
  ListImportedModelsCommandOutput,
  NonNullable<ListImportedModelsCommandOutput["modelSummaries"]>[number]
>(BedrockClient, ListImportedModelsCommand, "nextToken", "nextToken", "maxResults", "modelSummaries");
