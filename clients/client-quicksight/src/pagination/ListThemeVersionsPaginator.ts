// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThemeVersionsCommand,
  ListThemeVersionsCommandInput,
  ListThemeVersionsCommandOutput,
} from "../commands/ListThemeVersionsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThemeVersions: (
  config: QuickSightPaginationConfiguration,
  input: ListThemeVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThemeVersionsCommandOutput, NonNullable<ListThemeVersionsCommandOutput["ThemeVersionSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListThemeVersionsCommandInput,
  ListThemeVersionsCommandOutput,
  NonNullable<ListThemeVersionsCommandOutput["ThemeVersionSummaryList"]>[number]
>(QuickSightClient, ListThemeVersionsCommand, "NextToken", "NextToken", "MaxResults", "ThemeVersionSummaryList");
