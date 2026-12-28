// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDataQualityResultsV2Command,
  ListDataQualityResultsV2CommandInput,
  ListDataQualityResultsV2CommandOutput,
} from "../commands/ListDataQualityResultsV2Command";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDataQualityResultsV2: (
  config: GluePaginationConfiguration,
  input: ListDataQualityResultsV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDataQualityResultsV2CommandOutput, NonNullable<ListDataQualityResultsV2CommandOutput["Results"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  ListDataQualityResultsV2CommandInput,
  ListDataQualityResultsV2CommandOutput,
  NonNullable<ListDataQualityResultsV2CommandOutput["Results"]>[number]
>(GlueClient, ListDataQualityResultsV2Command, "NextToken", "NextToken", "MaxResults", "Results");
