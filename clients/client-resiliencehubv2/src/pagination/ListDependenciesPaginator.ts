// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDependenciesCommand,
  ListDependenciesCommandInput,
  ListDependenciesCommandOutput,
} from "../commands/ListDependenciesCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDependencies: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListDependenciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDependenciesCommandOutput, NonNullable<ListDependenciesCommandOutput["dependencySummaries"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListDependenciesCommandInput,
  ListDependenciesCommandOutput,
  NonNullable<ListDependenciesCommandOutput["dependencySummaries"]>[number]
>(Resiliencehubv2Client, ListDependenciesCommand, "nextToken", "nextToken", "maxResults", "dependencySummaries");
