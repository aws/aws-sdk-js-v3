// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListConnectionItemsCommand,
  ListConnectionItemsCommandInput,
  ListConnectionItemsCommandOutput,
} from "../commands/ListConnectionItemsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectionItems: (
  config: AssurancePaginationConfiguration,
  input: ListConnectionItemsCommandInput,
  ...rest: any[]
) => Paginator<ListConnectionItemsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListConnectionItemsCommandInput,
  ListConnectionItemsCommandOutput
>(AssuranceClient, ListConnectionItemsCommand, "nextToken", "nextToken", "maxResults");
