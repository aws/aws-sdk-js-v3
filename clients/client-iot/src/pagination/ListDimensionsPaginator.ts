// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDimensionsCommand,
  ListDimensionsCommandInput,
  ListDimensionsCommandOutput,
} from "../commands/ListDimensionsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDimensions: (
  config: IoTPaginationConfiguration,
  input: ListDimensionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDimensionsCommandOutput, NonNullable<ListDimensionsCommandOutput["dimensionNames"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListDimensionsCommandInput,
  ListDimensionsCommandOutput,
  NonNullable<ListDimensionsCommandOutput["dimensionNames"]>[number]
>(IoTClient, ListDimensionsCommand, "nextToken", "nextToken", "maxResults", "dimensionNames");
