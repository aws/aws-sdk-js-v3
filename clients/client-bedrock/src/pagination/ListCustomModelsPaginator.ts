// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListCustomModelsCommand,
  ListCustomModelsCommandInput,
  ListCustomModelsCommandOutput,
} from "../commands/ListCustomModelsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCustomModels: (
  config: BedrockPaginationConfiguration,
  input: ListCustomModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCustomModelsCommandOutput, NonNullable<ListCustomModelsCommandOutput["modelSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListCustomModelsCommandInput,
  ListCustomModelsCommandOutput,
  NonNullable<ListCustomModelsCommandOutput["modelSummaries"]>[number]
>(BedrockClient, ListCustomModelsCommand, "nextToken", "nextToken", "maxResults", "modelSummaries");
