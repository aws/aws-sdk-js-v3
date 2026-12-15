// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListWorkloadIdentityTemplateTagsCommand,
  ListWorkloadIdentityTemplateTagsCommandInput,
  ListWorkloadIdentityTemplateTagsCommandOutput,
} from "../commands/ListWorkloadIdentityTemplateTagsCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWorkloadIdentityTemplateTags: (
  config: IAMPaginationConfiguration,
  input: ListWorkloadIdentityTemplateTagsCommandInput,
  ...rest: any[]
) => Paginator<ListWorkloadIdentityTemplateTagsCommandOutput> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityTemplateTagsCommandInput,
  ListWorkloadIdentityTemplateTagsCommandOutput
>(IAMClient, ListWorkloadIdentityTemplateTagsCommand, "Marker", "Marker", "MaxItems");
