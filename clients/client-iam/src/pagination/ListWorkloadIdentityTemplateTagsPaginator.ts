// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListWorkloadIdentityTemplateTagsCommandOutput, NonNullable<ListWorkloadIdentityTemplateTagsCommandOutput["Tags"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListWorkloadIdentityTemplateTagsCommandInput,
  ListWorkloadIdentityTemplateTagsCommandOutput,
  NonNullable<ListWorkloadIdentityTemplateTagsCommandOutput["Tags"]>[number]
>(IAMClient, ListWorkloadIdentityTemplateTagsCommand, "Marker", "Marker", "MaxItems", "Tags");
