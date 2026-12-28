// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSAMLProviderTagsCommand,
  ListSAMLProviderTagsCommandInput,
  ListSAMLProviderTagsCommandOutput,
} from "../commands/ListSAMLProviderTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSAMLProviderTags: (
  config: IAMPaginationConfiguration,
  input: ListSAMLProviderTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSAMLProviderTagsCommandOutput, NonNullable<ListSAMLProviderTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListSAMLProviderTagsCommandInput,
  ListSAMLProviderTagsCommandOutput,
  NonNullable<ListSAMLProviderTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListSAMLProviderTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
