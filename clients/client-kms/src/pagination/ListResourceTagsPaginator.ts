// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceTagsCommand,
  ListResourceTagsCommandInput,
  ListResourceTagsCommandOutput,
} from "../commands/ListResourceTagsCommand";
import { KMSClient } from "../KMSClient";
import type { KMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceTags: (
  config: KMSPaginationConfiguration,
  input: ListResourceTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceTagsCommandOutput, NonNullable<ListResourceTagsCommandOutput["Tags"]>[number]> = createPaginator<
  KMSPaginationConfiguration,
  ListResourceTagsCommandInput,
  ListResourceTagsCommandOutput,
  NonNullable<ListResourceTagsCommandOutput["Tags"]>[number]
>(KMSClient, ListResourceTagsCommand, "Marker", "NextMarker", "Limit", "Tags");
