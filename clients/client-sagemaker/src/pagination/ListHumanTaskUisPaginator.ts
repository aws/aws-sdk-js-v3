// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListHumanTaskUisCommand,
  ListHumanTaskUisCommandInput,
  ListHumanTaskUisCommandOutput,
} from "../commands/ListHumanTaskUisCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListHumanTaskUis: (
  config: SageMakerPaginationConfiguration,
  input: ListHumanTaskUisCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListHumanTaskUisCommandOutput, NonNullable<ListHumanTaskUisCommandOutput["HumanTaskUiSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListHumanTaskUisCommandInput,
  ListHumanTaskUisCommandOutput,
  NonNullable<ListHumanTaskUisCommandOutput["HumanTaskUiSummaries"]>[number]
>(SageMakerClient, ListHumanTaskUisCommand, "NextToken", "NextToken", "MaxResults", "HumanTaskUiSummaries");
