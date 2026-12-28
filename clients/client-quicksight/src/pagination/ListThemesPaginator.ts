// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListThemesCommand, ListThemesCommandInput, ListThemesCommandOutput } from "../commands/ListThemesCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThemes: (
  config: QuickSightPaginationConfiguration,
  input: ListThemesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThemesCommandOutput, NonNullable<ListThemesCommandOutput["ThemeSummaryList"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListThemesCommandInput,
  ListThemesCommandOutput,
  NonNullable<ListThemesCommandOutput["ThemeSummaryList"]>[number]
>(QuickSightClient, ListThemesCommand, "NextToken", "NextToken", "MaxResults", "ThemeSummaryList");
