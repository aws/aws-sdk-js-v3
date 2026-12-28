// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplatesCommand,
  ListTemplatesCommandInput,
  ListTemplatesCommandOutput,
} from "../commands/ListTemplatesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplates: (
  config: QuickSightPaginationConfiguration,
  input: ListTemplatesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplatesCommandOutput, NonNullable<ListTemplatesCommandOutput["TemplateSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListTemplatesCommandInput,
  ListTemplatesCommandOutput,
  NonNullable<ListTemplatesCommandOutput["TemplateSummaryList"]>[number]
>(QuickSightClient, ListTemplatesCommand, "NextToken", "NextToken", "MaxResults", "TemplateSummaryList");
