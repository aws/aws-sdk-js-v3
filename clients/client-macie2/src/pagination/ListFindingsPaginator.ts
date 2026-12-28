// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFindingsCommand,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
} from "../commands/ListFindingsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFindings: (
  config: Macie2PaginationConfiguration,
  input: ListFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFindingsCommandOutput, NonNullable<ListFindingsCommandOutput["findingIds"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListFindingsCommandInput,
  ListFindingsCommandOutput,
  NonNullable<ListFindingsCommandOutput["findingIds"]>[number]
>(Macie2Client, ListFindingsCommand, "nextToken", "nextToken", "maxResults", "findingIds");
