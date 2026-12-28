// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTestRunDependenciesCommand,
  ListTestRunDependenciesCommandInput,
  ListTestRunDependenciesCommandOutput,
} from "../commands/ListTestRunDependenciesCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTestRunDependencies: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListTestRunDependenciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTestRunDependenciesCommandOutput, NonNullable<ListTestRunDependenciesCommandOutput["dependencies"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListTestRunDependenciesCommandInput,
  ListTestRunDependenciesCommandOutput,
  NonNullable<ListTestRunDependenciesCommandOutput["dependencies"]>[number]
>(Resiliencehubv2Client, ListTestRunDependenciesCommand, "nextToken", "nextToken", "maxResults", "dependencies");
