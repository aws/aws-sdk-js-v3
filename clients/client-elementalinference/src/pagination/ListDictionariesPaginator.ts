// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDictionariesCommand,
  ListDictionariesCommandInput,
  ListDictionariesCommandOutput,
} from "../commands/ListDictionariesCommand";
import { ElementalInferenceClient } from "../ElementalInferenceClient";
import type { ElementalInferencePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDictionaries: (
  config: ElementalInferencePaginationConfiguration,
  input: ListDictionariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDictionariesCommandOutput, NonNullable<ListDictionariesCommandOutput["dictionaries"]>[number]> = createPaginator<
  ElementalInferencePaginationConfiguration,
  ListDictionariesCommandInput,
  ListDictionariesCommandOutput,
  NonNullable<ListDictionariesCommandOutput["dictionaries"]>[number]
>(ElementalInferenceClient, ListDictionariesCommand, "nextToken", "nextToken", "maxResults", "dictionaries");
