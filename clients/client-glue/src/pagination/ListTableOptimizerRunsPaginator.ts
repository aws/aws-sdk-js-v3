// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTableOptimizerRunsCommand,
  ListTableOptimizerRunsCommandInput,
  ListTableOptimizerRunsCommandOutput,
} from "../commands/ListTableOptimizerRunsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTableOptimizerRuns: (
  config: GluePaginationConfiguration,
  input: ListTableOptimizerRunsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTableOptimizerRunsCommandOutput, NonNullable<ListTableOptimizerRunsCommandOutput["TableOptimizerRuns"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListTableOptimizerRunsCommandInput,
  ListTableOptimizerRunsCommandOutput,
  NonNullable<ListTableOptimizerRunsCommandOutput["TableOptimizerRuns"]>[number]
>(GlueClient, ListTableOptimizerRunsCommand, "NextToken", "NextToken", "MaxResults", "TableOptimizerRuns");
