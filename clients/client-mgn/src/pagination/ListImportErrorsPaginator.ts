// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImportErrorsCommand,
  ListImportErrorsCommandInput,
  ListImportErrorsCommandOutput,
} from "../commands/ListImportErrorsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImportErrors: (
  config: MgnPaginationConfiguration,
  input: ListImportErrorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportErrorsCommandOutput, NonNullable<ListImportErrorsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListImportErrorsCommandInput,
  ListImportErrorsCommandOutput,
  NonNullable<ListImportErrorsCommandOutput["items"]>[number]
>(MgnClient, ListImportErrorsCommand, "nextToken", "nextToken", "maxResults", "items");
