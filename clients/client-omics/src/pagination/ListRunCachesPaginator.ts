// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRunCachesCommand,
  ListRunCachesCommandInput,
  ListRunCachesCommandOutput,
} from "../commands/ListRunCachesCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRunCaches: (
  config: OmicsPaginationConfiguration,
  input: ListRunCachesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRunCachesCommandOutput, NonNullable<ListRunCachesCommandOutput["items"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListRunCachesCommandInput,
  ListRunCachesCommandOutput,
  NonNullable<ListRunCachesCommandOutput["items"]>[number]
>(OmicsClient, ListRunCachesCommand, "startingToken", "nextToken", "maxResults", "items");
