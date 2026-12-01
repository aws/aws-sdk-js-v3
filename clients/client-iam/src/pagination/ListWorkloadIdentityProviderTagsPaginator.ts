// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListWorkloadIdentityProviderTagsCommandOutput> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityProviderTagsCommandInput,
  ListWorkloadIdentityProviderTagsCommandOutput
>(IAMClient, ListWorkloadIdentityProviderTagsCommand, "Marker", "Marker", "MaxItems");
