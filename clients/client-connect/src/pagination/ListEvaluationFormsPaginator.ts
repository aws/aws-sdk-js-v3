// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEvaluationFormsCommand,
  ListEvaluationFormsCommandInput,
  ListEvaluationFormsCommandOutput,
} from "../commands/ListEvaluationFormsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvaluationForms: (
  config: ConnectPaginationConfiguration,
  input: ListEvaluationFormsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEvaluationFormsCommandOutput, NonNullable<ListEvaluationFormsCommandOutput["EvaluationFormSummaryList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListEvaluationFormsCommandInput,
  ListEvaluationFormsCommandOutput,
  NonNullable<ListEvaluationFormsCommandOutput["EvaluationFormSummaryList"]>[number]
>(ConnectClient, ListEvaluationFormsCommand, "NextToken", "NextToken", "MaxResults", "EvaluationFormSummaryList");
