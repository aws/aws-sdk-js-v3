// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQuestionSetsCommand,
  ListQuestionSetsCommandInput,
  ListQuestionSetsCommandOutput,
} from "../commands/ListQuestionSetsCommand";
import { ElementalInferenceClient } from "../ElementalInferenceClient";
import type { ElementalInferencePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQuestionSets: (
  config: ElementalInferencePaginationConfiguration,
  input: ListQuestionSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQuestionSetsCommandOutput, NonNullable<ListQuestionSetsCommandOutput["questionSets"]>[number]> = createPaginator<
  ElementalInferencePaginationConfiguration,
  ListQuestionSetsCommandInput,
  ListQuestionSetsCommandOutput,
  NonNullable<ListQuestionSetsCommandOutput["questionSets"]>[number]
>(ElementalInferenceClient, ListQuestionSetsCommand, "nextToken", "nextToken", "maxResults", "questionSets");
