// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWorkloadIdentityProviderTagsCommand,
  ListWorkloadIdentityProviderTagsCommandInput,
  ListWorkloadIdentityProviderTagsCommandOutput,
} from "../commands/ListWorkloadIdentityProviderTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloadIdentityProviderTags: (
  config: IAMPaginationConfiguration,
  input: ListWorkloadIdentityProviderTagsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWorkloadIdentityProviderTagsCommandOutput, NonNullable<ListWorkloadIdentityProviderTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityProviderTagsCommandInput,
  ListWorkloadIdentityProviderTagsCommandOutput,
  NonNullable<ListWorkloadIdentityProviderTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListWorkloadIdentityProviderTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
