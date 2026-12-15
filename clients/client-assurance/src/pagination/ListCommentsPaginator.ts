// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListCommentsCommand,
  ListCommentsCommandInput,
  ListCommentsCommandOutput,
} from "../commands/ListCommentsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListComments: (
  config: AssurancePaginationConfiguration,
  input: ListCommentsCommandInput,
  ...rest: any[]
) => Paginator<ListCommentsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListCommentsCommandInput,
  ListCommentsCommandOutput
>(AssuranceClient, ListCommentsCommand, "nextToken", "nextToken", "maxResults");
