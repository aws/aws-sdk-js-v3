// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListImportsCommand, ListImportsCommandInput, ListImportsCommandOutput } from "../commands/ListImportsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImports: (
  config: MgnPaginationConfiguration,
  input: ListImportsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportsCommandOutput, NonNullable<ListImportsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListImportsCommandInput,
  ListImportsCommandOutput,
  NonNullable<ListImportsCommandOutput["items"]>[number]
>(MgnClient, ListImportsCommand, "nextToken", "nextToken", "maxResults", "items");
