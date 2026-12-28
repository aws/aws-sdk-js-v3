// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWebFunctionsCommand,
  ListWebFunctionsCommandInput,
  ListWebFunctionsCommandOutput,
} from "../commands/ListWebFunctionsCommand";
import { LambdaWebClient } from "../LambdaWebClient";
import type { LambdaWebPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWebFunctions: (
  config: LambdaWebPaginationConfiguration,
  input: ListWebFunctionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWebFunctionsCommandOutput, NonNullable<ListWebFunctionsCommandOutput["functions"]>[number]> = createPaginator<
  LambdaWebPaginationConfiguration,
  ListWebFunctionsCommandInput,
  ListWebFunctionsCommandOutput,
  NonNullable<ListWebFunctionsCommandOutput["functions"]>[number]
>(LambdaWebClient, ListWebFunctionsCommand, "nextToken", "nextToken", "maxResults", "functions");
