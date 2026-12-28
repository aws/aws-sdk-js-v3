// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplateVersionsCommand,
  ListTemplateVersionsCommandInput,
  ListTemplateVersionsCommandOutput,
} from "../commands/ListTemplateVersionsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplateVersions: (
  config: QuickSightPaginationConfiguration,
  input: ListTemplateVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplateVersionsCommandOutput, NonNullable<ListTemplateVersionsCommandOutput["TemplateVersionSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListTemplateVersionsCommandInput,
  ListTemplateVersionsCommandOutput,
  NonNullable<ListTemplateVersionsCommandOutput["TemplateVersionSummaryList"]>[number]
>(QuickSightClient, ListTemplateVersionsCommand, "NextToken", "NextToken", "MaxResults", "TemplateVersionSummaryList");
