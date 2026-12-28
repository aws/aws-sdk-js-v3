// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDecoderManifestsCommand,
  ListDecoderManifestsCommandInput,
  ListDecoderManifestsCommandOutput,
} from "../commands/ListDecoderManifestsCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDecoderManifests: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListDecoderManifestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDecoderManifestsCommandOutput, NonNullable<ListDecoderManifestsCommandOutput["summaries"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListDecoderManifestsCommandInput,
  ListDecoderManifestsCommandOutput,
  NonNullable<ListDecoderManifestsCommandOutput["summaries"]>[number]
>(IoTFleetWiseClient, ListDecoderManifestsCommand, "nextToken", "nextToken", "maxResults", "summaries");
