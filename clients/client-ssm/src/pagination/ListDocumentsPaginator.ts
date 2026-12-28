// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDocumentsCommand,
  ListDocumentsCommandInput,
  ListDocumentsCommandOutput,
} from "../commands/ListDocumentsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDocuments: (
  config: SSMPaginationConfiguration,
  input: ListDocumentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDocumentsCommandOutput, NonNullable<ListDocumentsCommandOutput["DocumentIdentifiers"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListDocumentsCommandInput,
  ListDocumentsCommandOutput,
  NonNullable<ListDocumentsCommandOutput["DocumentIdentifiers"]>[number]
>(SSMClient, ListDocumentsCommand, "NextToken", "NextToken", "MaxResults", "DocumentIdentifiers");
