// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEvaluationFormAIVersionsCommand,
  ListEvaluationFormAIVersionsCommandInput,
  ListEvaluationFormAIVersionsCommandOutput,
} from "../commands/ListEvaluationFormAIVersionsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEvaluationFormAIVersions: (
  config: ConnectPaginationConfiguration,
  input: ListEvaluationFormAIVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEvaluationFormAIVersionsCommandOutput, NonNullable<ListEvaluationFormAIVersionsCommandOutput["AIVersionSummaries"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListEvaluationFormAIVersionsCommandInput,
  ListEvaluationFormAIVersionsCommandOutput,
  NonNullable<ListEvaluationFormAIVersionsCommandOutput["AIVersionSummaries"]>[number]
>(ConnectClient, ListEvaluationFormAIVersionsCommand, "NextToken", "NextToken", "MaxResults", "AIVersionSummaries");
