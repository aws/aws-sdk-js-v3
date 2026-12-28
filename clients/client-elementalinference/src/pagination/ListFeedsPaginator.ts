// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListFeedsCommand, ListFeedsCommandInput, ListFeedsCommandOutput } from "../commands/ListFeedsCommand";
import { ElementalInferenceClient } from "../ElementalInferenceClient";
import type { ElementalInferencePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFeeds: (
  config: ElementalInferencePaginationConfiguration,
  input: ListFeedsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFeedsCommandOutput, NonNullable<ListFeedsCommandOutput["feeds"]>[number]> = createPaginator<
  ElementalInferencePaginationConfiguration,
  ListFeedsCommandInput,
  ListFeedsCommandOutput,
  NonNullable<ListFeedsCommandOutput["feeds"]>[number]
>(ElementalInferenceClient, ListFeedsCommand, "nextToken", "nextToken", "maxResults", "feeds");
