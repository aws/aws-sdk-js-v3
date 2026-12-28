// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEvaluationFormVersionsCommand,
  ListEvaluationFormVersionsCommandInput,
  ListEvaluationFormVersionsCommandOutput,
} from "../commands/ListEvaluationFormVersionsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvaluationFormVersions: (
  config: ConnectPaginationConfiguration,
  input: ListEvaluationFormVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEvaluationFormVersionsCommandOutput, NonNullable<ListEvaluationFormVersionsCommandOutput["EvaluationFormVersionSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListEvaluationFormVersionsCommandInput,
  ListEvaluationFormVersionsCommandOutput,
  NonNullable<ListEvaluationFormVersionsCommandOutput["EvaluationFormVersionSummaryList"]>[number]
>(ConnectClient, ListEvaluationFormVersionsCommand, "NextToken", "NextToken", "MaxResults", "EvaluationFormVersionSummaryList");
