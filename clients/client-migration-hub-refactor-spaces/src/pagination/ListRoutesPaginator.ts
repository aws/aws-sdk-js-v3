// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListRoutesCommand, ListRoutesCommandInput, ListRoutesCommandOutput } from "../commands/ListRoutesCommand";
import { MigrationHubRefactorSpacesClient } from "../MigrationHubRefactorSpacesClient";
import type { MigrationHubRefactorSpacesPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRoutes: (
  config: MigrationHubRefactorSpacesPaginationConfiguration,
  input: ListRoutesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRoutesCommandOutput, NonNullable<ListRoutesCommandOutput["RouteSummaryList"]>[number]> = createPaginator<
  MigrationHubRefactorSpacesPaginationConfiguration,
  ListRoutesCommandInput,
  ListRoutesCommandOutput,
  NonNullable<ListRoutesCommandOutput["RouteSummaryList"]>[number]
>(MigrationHubRefactorSpacesClient, ListRoutesCommand, "NextToken", "NextToken", "MaxResults", "RouteSummaryList");
