// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ACMPCAClient } from "../ACMPCAClient";
import { ListTagsCommand, ListTagsCommandInput, ListTagsCommandOutput } from "../commands/ListTagsCommand";
import type { ACMPCAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTags: (
  config: ACMPCAPaginationConfiguration,
  input: ListTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTagsCommandOutput, NonNullable<ListTagsCommandOutput["Tags"]>[number]> = createPaginator<
  ACMPCAPaginationConfiguration,
  ListTagsCommandInput,
  ListTagsCommandOutput,
  NonNullable<ListTagsCommandOutput["Tags"]>[number]
>(ACMPCAClient, ListTagsCommand, "NextToken", "NextToken", "MaxResults", "Tags");
