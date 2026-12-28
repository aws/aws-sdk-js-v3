// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListContactEvaluationsCommand,
  ListContactEvaluationsCommandInput,
  ListContactEvaluationsCommandOutput,
} from "../commands/ListContactEvaluationsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListContactEvaluations: (
  config: ConnectPaginationConfiguration,
  input: ListContactEvaluationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListContactEvaluationsCommandOutput, NonNullable<ListContactEvaluationsCommandOutput["EvaluationSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListContactEvaluationsCommandInput,
  ListContactEvaluationsCommandOutput,
  NonNullable<ListContactEvaluationsCommandOutput["EvaluationSummaryList"]>[number]
>(ConnectClient, ListContactEvaluationsCommand, "NextToken", "NextToken", "", "EvaluationSummaryList");
