// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFindingsCommand,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
} from "../commands/ListFindingsCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindings: (
  config: Inspector2PaginationConfiguration,
  input: ListFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingsCommandOutput, NonNullable<ListFindingsCommandOutput["findings"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
  NonNullable<ListFindingsCommandOutput["findings"]>[number]
>(Inspector2Client, ListFindingsCommand, "nextToken", "nextToken", "maxResults", "findings");
