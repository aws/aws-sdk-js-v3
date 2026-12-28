// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCodeFindingsCommand,
  ListCodeFindingsCommandInput,
  ListCodeFindingsCommandOutput,
} from "../commands/ListCodeFindingsCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeFindings: (
  config: ContinuumPaginationConfiguration,
  input: ListCodeFindingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeFindingsCommandOutput, NonNullable<ListCodeFindingsCommandOutput["items"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListCodeFindingsCommandInput,
  ListCodeFindingsCommandOutput,
  NonNullable<ListCodeFindingsCommandOutput["items"]>[number]
>(ContinuumClient, ListCodeFindingsCommand, "nextToken", "nextToken", "maxResults", "items");
