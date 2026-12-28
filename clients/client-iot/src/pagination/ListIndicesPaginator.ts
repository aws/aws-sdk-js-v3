// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListIndicesCommand, ListIndicesCommandInput, ListIndicesCommandOutput } from "../commands/ListIndicesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIndices: (
  config: IoTPaginationConfiguration,
  input: ListIndicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIndicesCommandOutput, NonNullable<ListIndicesCommandOutput["indexNames"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListIndicesCommandInput,
  ListIndicesCommandOutput,
  NonNullable<ListIndicesCommandOutput["indexNames"]>[number]
>(IoTClient, ListIndicesCommand, "nextToken", "nextToken", "maxResults", "indexNames");
