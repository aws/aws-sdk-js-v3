// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListConfiguredAudienceModelsCommand,
  ListConfiguredAudienceModelsCommandInput,
  ListConfiguredAudienceModelsCommandOutput,
} from "../commands/ListConfiguredAudienceModelsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConfiguredAudienceModels: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListConfiguredAudienceModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConfiguredAudienceModelsCommandOutput, NonNullable<ListConfiguredAudienceModelsCommandOutput["configuredAudienceModels"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListConfiguredAudienceModelsCommandInput,
  ListConfiguredAudienceModelsCommandOutput,
  NonNullable<ListConfiguredAudienceModelsCommandOutput["configuredAudienceModels"]>[number]
>(CleanRoomsMLClient, ListConfiguredAudienceModelsCommand, "nextToken", "nextToken", "maxResults", "configuredAudienceModels");
