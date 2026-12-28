// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataQualityEvaluationConfigsCommand,
  ListDataQualityEvaluationConfigsCommandInput,
  ListDataQualityEvaluationConfigsCommandOutput,
} from "../commands/ListDataQualityEvaluationConfigsCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataQualityEvaluationConfigs: (
  config: GluePaginationConfiguration,
  input: ListDataQualityEvaluationConfigsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataQualityEvaluationConfigsCommandOutput, NonNullable<ListDataQualityEvaluationConfigsCommandOutput["DataQualityEvaluationConfigs"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListDataQualityEvaluationConfigsCommandInput,
  ListDataQualityEvaluationConfigsCommandOutput,
  NonNullable<ListDataQualityEvaluationConfigsCommandOutput["DataQualityEvaluationConfigs"]>[number]
>(GlueClient, ListDataQualityEvaluationConfigsCommand, "NextToken", "NextToken", "MaxResults", "DataQualityEvaluationConfigs");
