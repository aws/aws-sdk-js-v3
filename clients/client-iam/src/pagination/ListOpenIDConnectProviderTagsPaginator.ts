// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOpenIDConnectProviderTagsCommand,
  ListOpenIDConnectProviderTagsCommandInput,
  ListOpenIDConnectProviderTagsCommandOutput,
} from "../commands/ListOpenIDConnectProviderTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOpenIDConnectProviderTags: (
  config: IAMPaginationConfiguration,
  input: ListOpenIDConnectProviderTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOpenIDConnectProviderTagsCommandOutput, NonNullable<ListOpenIDConnectProviderTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListOpenIDConnectProviderTagsCommandInput,
  ListOpenIDConnectProviderTagsCommandOutput,
  NonNullable<ListOpenIDConnectProviderTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListOpenIDConnectProviderTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
