// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelManifestsCommand,
  ListModelManifestsCommandInput,
  ListModelManifestsCommandOutput,
} from "../commands/ListModelManifestsCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelManifests: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListModelManifestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelManifestsCommandOutput, NonNullable<ListModelManifestsCommandOutput["summaries"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListModelManifestsCommandInput,
  ListModelManifestsCommandOutput,
  NonNullable<ListModelManifestsCommandOutput["summaries"]>[number]
>(IoTFleetWiseClient, ListModelManifestsCommand, "nextToken", "nextToken", "maxResults", "summaries");
