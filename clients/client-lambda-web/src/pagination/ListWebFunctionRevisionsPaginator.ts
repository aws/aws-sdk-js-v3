// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListWebFunctionRevisionsCommand,
  ListWebFunctionRevisionsCommandInput,
  ListWebFunctionRevisionsCommandOutput,
} from "../commands/ListWebFunctionRevisionsCommand";
import { LambdaWebClient } from "../LambdaWebClient";
import type { LambdaWebPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListWebFunctionRevisions: (
  config: LambdaWebPaginationConfiguration,
  input: ListWebFunctionRevisionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListWebFunctionRevisionsCommandOutput, NonNullable<ListWebFunctionRevisionsCommandOutput["revisions"]>[number]> = createPaginator<
  LambdaWebPaginationConfiguration,
  ListWebFunctionRevisionsCommandInput,
  ListWebFunctionRevisionsCommandOutput,
  NonNullable<ListWebFunctionRevisionsCommandOutput["revisions"]>[number]
>(LambdaWebClient, ListWebFunctionRevisionsCommand, "nextToken", "nextToken", "maxResults", "revisions");
