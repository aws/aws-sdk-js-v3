// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListImportFileEnrichmentsCommand,
  ListImportFileEnrichmentsCommandInput,
  ListImportFileEnrichmentsCommandOutput,
} from "../commands/ListImportFileEnrichmentsCommand";
import { MgnClient } from "../MgnClient";
import type { MgnPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListImportFileEnrichments: (
  config: MgnPaginationConfiguration,
  input: ListImportFileEnrichmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListImportFileEnrichmentsCommandOutput, NonNullable<ListImportFileEnrichmentsCommandOutput["items"]>[number]> = createPaginator<
  MgnPaginationConfiguration,
  ListImportFileEnrichmentsCommandInput,
  ListImportFileEnrichmentsCommandOutput,
  NonNullable<ListImportFileEnrichmentsCommandOutput["items"]>[number]
>(MgnClient, ListImportFileEnrichmentsCommand, "nextToken", "nextToken", "maxResults", "items");
