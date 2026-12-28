// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchResourceTagsCommand,
  SearchResourceTagsCommandInput,
  SearchResourceTagsCommandOutput,
} from "../commands/SearchResourceTagsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchResourceTags: (
  config: ConnectPaginationConfiguration,
  input: SearchResourceTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchResourceTagsCommandOutput, NonNullable<SearchResourceTagsCommandOutput["Tags"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchResourceTagsCommandInput,
  SearchResourceTagsCommandOutput,
  NonNullable<SearchResourceTagsCommandOutput["Tags"]>[number]
>(ConnectClient, SearchResourceTagsCommand, "NextToken", "NextToken", "MaxResults", "Tags");
