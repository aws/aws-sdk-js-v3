// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDocumentsCommand,
  ListDocumentsCommandInput,
  ListDocumentsCommandOutput,
} from "../commands/ListDocumentsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDocuments: (
  config: QBusinessPaginationConfiguration,
  input: ListDocumentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDocumentsCommandOutput, NonNullable<ListDocumentsCommandOutput["documentDetailList"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListDocumentsCommandInput,
  ListDocumentsCommandOutput,
  NonNullable<ListDocumentsCommandOutput["documentDetailList"]>[number]
>(QBusinessClient, ListDocumentsCommand, "nextToken", "nextToken", "maxResults", "documentDetailList");
