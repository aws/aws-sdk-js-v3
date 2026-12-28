// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BedrockClient } from "../BedrockClient";
import {
  ListProvisionedModelThroughputsCommand,
  ListProvisionedModelThroughputsCommandInput,
  ListProvisionedModelThroughputsCommandOutput,
} from "../commands/ListProvisionedModelThroughputsCommand";
import type { BedrockPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProvisionedModelThroughputs: (
  config: BedrockPaginationConfiguration,
  input: ListProvisionedModelThroughputsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProvisionedModelThroughputsCommandOutput, NonNullable<ListProvisionedModelThroughputsCommandOutput["provisionedModelSummaries"]>[number]> = createPaginator<
  BedrockPaginationConfiguration,
  ListProvisionedModelThroughputsCommandInput,
  ListProvisionedModelThroughputsCommandOutput,
  NonNullable<ListProvisionedModelThroughputsCommandOutput["provisionedModelSummaries"]>[number]
>(BedrockClient, ListProvisionedModelThroughputsCommand, "nextToken", "nextToken", "maxResults", "provisionedModelSummaries");
