// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDocumentVersionsCommand,
  ListDocumentVersionsCommandInput,
  ListDocumentVersionsCommandOutput,
} from "../commands/ListDocumentVersionsCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDocumentVersions: (
  config: SSMPaginationConfiguration,
  input: ListDocumentVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDocumentVersionsCommandOutput, NonNullable<ListDocumentVersionsCommandOutput["DocumentVersions"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  ListDocumentVersionsCommandInput,
  ListDocumentVersionsCommandOutput,
  NonNullable<ListDocumentVersionsCommandOutput["DocumentVersions"]>[number]
>(SSMClient, ListDocumentVersionsCommand, "NextToken", "NextToken", "MaxResults", "DocumentVersions");
