// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTemplateAliasesCommand,
  ListTemplateAliasesCommandInput,
  ListTemplateAliasesCommandOutput,
} from "../commands/ListTemplateAliasesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTemplateAliases: (
  config: QuickSightPaginationConfiguration,
  input: ListTemplateAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTemplateAliasesCommandOutput, NonNullable<ListTemplateAliasesCommandOutput["TemplateAliasList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListTemplateAliasesCommandInput,
  ListTemplateAliasesCommandOutput,
  NonNullable<ListTemplateAliasesCommandOutput["TemplateAliasList"]>[number]
>(QuickSightClient, ListTemplateAliasesCommand, "NextToken", "NextToken", "MaxResults", "TemplateAliasList");
