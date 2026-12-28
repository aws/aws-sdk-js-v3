// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFunctionsCommand,
  ListFunctionsCommandInput,
  ListFunctionsCommandOutput,
} from "../commands/ListFunctionsCommand";
import { ElementalInferenceClient } from "../ElementalInferenceClient";
import type { ElementalInferencePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFunctions: (
  config: ElementalInferencePaginationConfiguration,
  input: ListFunctionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFunctionsCommandOutput, NonNullable<ListFunctionsCommandOutput["functions"]>[number]> = createPaginator<
  ElementalInferencePaginationConfiguration,
  ListFunctionsCommandInput,
  ListFunctionsCommandOutput,
  NonNullable<ListFunctionsCommandOutput["functions"]>[number]
>(ElementalInferenceClient, ListFunctionsCommand, "nextToken", "nextToken", "maxResults", "functions");
