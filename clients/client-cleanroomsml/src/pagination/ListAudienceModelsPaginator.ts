// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CleanRoomsMLClient } from "../CleanRoomsMLClient";
import {
  ListAudienceModelsCommand,
  ListAudienceModelsCommandInput,
  ListAudienceModelsCommandOutput,
} from "../commands/ListAudienceModelsCommand";
import type { CleanRoomsMLPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAudienceModels: (
  config: CleanRoomsMLPaginationConfiguration,
  input: ListAudienceModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAudienceModelsCommandOutput, NonNullable<ListAudienceModelsCommandOutput["audienceModels"]>[number]> = createPaginator<
  CleanRoomsMLPaginationConfiguration,
  ListAudienceModelsCommandInput,
  ListAudienceModelsCommandOutput,
  NonNullable<ListAudienceModelsCommandOutput["audienceModels"]>[number]
>(CleanRoomsMLClient, ListAudienceModelsCommand, "nextToken", "nextToken", "maxResults", "audienceModels");
