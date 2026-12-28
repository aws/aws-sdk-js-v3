// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListComputationModelsCommand,
  ListComputationModelsCommandInput,
  ListComputationModelsCommandOutput,
} from "../commands/ListComputationModelsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComputationModels: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListComputationModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListComputationModelsCommandOutput, NonNullable<ListComputationModelsCommandOutput["computationModelSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListComputationModelsCommandInput,
  ListComputationModelsCommandOutput,
  NonNullable<ListComputationModelsCommandOutput["computationModelSummaries"]>[number]
>(IoTSiteWiseClient, ListComputationModelsCommand, "nextToken", "nextToken", "maxResults", "computationModelSummaries");
