// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListStateTemplatesCommand,
  ListStateTemplatesCommandInput,
  ListStateTemplatesCommandOutput,
} from "../commands/ListStateTemplatesCommand";
import { IoTFleetWiseClient } from "../IoTFleetWiseClient";
import type { IoTFleetWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListStateTemplates: (
  config: IoTFleetWisePaginationConfiguration,
  input: ListStateTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListStateTemplatesCommandOutput, NonNullable<ListStateTemplatesCommandOutput["summaries"]>[number]> = createPaginator<
  IoTFleetWisePaginationConfiguration,
  ListStateTemplatesCommandInput,
  ListStateTemplatesCommandOutput,
  NonNullable<ListStateTemplatesCommandOutput["summaries"]>[number]
>(IoTFleetWiseClient, ListStateTemplatesCommand, "nextToken", "nextToken", "maxResults", "summaries");
