// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListModelCardsCommand,
  ListModelCardsCommandInput,
  ListModelCardsCommandOutput,
} from "../commands/ListModelCardsCommand";
import { SageMakerClient } from "../SageMakerClient";
import type { SageMakerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListModelCards: (
  config: SageMakerPaginationConfiguration,
  input: ListModelCardsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListModelCardsCommandOutput, NonNullable<ListModelCardsCommandOutput["ModelCardSummaries"]>[number]> = createPaginator<
  SageMakerPaginationConfiguration,
  ListModelCardsCommandInput,
  ListModelCardsCommandOutput,
  NonNullable<ListModelCardsCommandOutput["ModelCardSummaries"]>[number]
>(SageMakerClient, ListModelCardsCommand, "NextToken", "NextToken", "MaxResults", "ModelCardSummaries");
