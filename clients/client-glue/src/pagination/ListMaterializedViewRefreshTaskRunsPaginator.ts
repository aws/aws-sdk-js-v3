// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListMaterializedViewRefreshTaskRunsCommand,
  ListMaterializedViewRefreshTaskRunsCommandInput,
  ListMaterializedViewRefreshTaskRunsCommandOutput,
} from "../commands/ListMaterializedViewRefreshTaskRunsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListMaterializedViewRefreshTaskRuns: (
  config: GluePaginationConfiguration,
  input: ListMaterializedViewRefreshTaskRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListMaterializedViewRefreshTaskRunsCommandOutput, NonNullable<ListMaterializedViewRefreshTaskRunsCommandOutput["MaterializedViewRefreshTaskRuns"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListMaterializedViewRefreshTaskRunsCommandInput,
  ListMaterializedViewRefreshTaskRunsCommandOutput,
  NonNullable<ListMaterializedViewRefreshTaskRunsCommandOutput["MaterializedViewRefreshTaskRuns"]>[number]
>(GlueClient, ListMaterializedViewRefreshTaskRunsCommand, "NextToken", "NextToken", "MaxResults", "MaterializedViewRefreshTaskRuns");
