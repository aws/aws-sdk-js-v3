// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTagsForResourceCommand,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
} from "../commands/ListTagsForResourceCommand";
import { IoTThingsGraphClient } from "../IoTThingsGraphClient";
import type { IoTThingsGraphPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTagsForResource: (
  config: IoTThingsGraphPaginationConfiguration,
  input: ListTagsForResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTagsForResourceCommandOutput, NonNullable<ListTagsForResourceCommandOutput["tags"]>[number]> = createPaginator<
  IoTThingsGraphPaginationConfiguration,
  ListTagsForResourceCommandInput,
  ListTagsForResourceCommandOutput,
  NonNullable<ListTagsForResourceCommandOutput["tags"]>[number]
>(IoTThingsGraphClient, ListTagsForResourceCommand, "nextToken", "nextToken", "maxResults", "tags");
