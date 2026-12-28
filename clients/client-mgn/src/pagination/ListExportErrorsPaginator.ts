// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExportErrorsCommand,
  ListExportErrorsCommandInput,
  ListExportErrorsCommandOutput,
} from "../commands/ListExportErrorsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExportErrors: (
  config: MgnPaginationConfiguration,
  input: ListExportErrorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExportErrorsCommandOutput, NonNullable<ListExportErrorsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListExportErrorsCommandInput,
  ListExportErrorsCommandOutput,
  NonNullable<ListExportErrorsCommandOutput["items"]>[number]
>(MgnClient, ListExportErrorsCommand, "nextToken", "nextToken", "maxResults", "items");
