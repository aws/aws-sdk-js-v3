// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { SearchCommand, SearchCommandInput, SearchCommandOutput } from "../commands/SearchCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearch: (
  config: SageMakerPaginationConfiguration,
  input: SearchCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchCommandOutput, NonNullable<SearchCommandOutput["Results"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  SearchCommandInput,
  SearchCommandOutput,
  NonNullable<SearchCommandOutput["Results"]>[number]
>(SageMakerClient, SearchCommand, "NextToken", "NextToken", "MaxResults", "Results");
