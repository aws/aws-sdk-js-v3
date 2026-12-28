// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListQuestionSetVersionsCommand,
  ListQuestionSetVersionsCommandInput,
  ListQuestionSetVersionsCommandOutput,
} from "../commands/ListQuestionSetVersionsCommand";
import { ElementalInferenceClient } from "../ElementalInferenceClient";
import type { ElementalInferencePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListQuestionSetVersions: (
  config: ElementalInferencePaginationConfiguration,
  input: ListQuestionSetVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListQuestionSetVersionsCommandOutput, NonNullable<ListQuestionSetVersionsCommandOutput["versions"]>[number]> = createPaginator<
  ElementalInferencePaginationConfiguration,
  ListQuestionSetVersionsCommandInput,
  ListQuestionSetVersionsCommandOutput,
  NonNullable<ListQuestionSetVersionsCommandOutput["versions"]>[number]
>(ElementalInferenceClient, ListQuestionSetVersionsCommand, "nextToken", "nextToken", "maxResults", "versions");
