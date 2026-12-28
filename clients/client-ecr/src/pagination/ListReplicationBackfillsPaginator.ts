// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReplicationBackfillsCommand,
  ListReplicationBackfillsCommandInput,
  ListReplicationBackfillsCommandOutput,
} from "../commands/ListReplicationBackfillsCommand";
import { ECRClient } from "../ECRClient";
import type { ECRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReplicationBackfills: (
  config: ECRPaginationConfiguration,
  input: ListReplicationBackfillsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReplicationBackfillsCommandOutput, NonNullable<ListReplicationBackfillsCommandOutput["backfills"]>[number]> = createPaginator<
  ECRPaginationConfiguration,
  ListReplicationBackfillsCommandInput,
  ListReplicationBackfillsCommandOutput,
  NonNullable<ListReplicationBackfillsCommandOutput["backfills"]>[number]
>(ECRClient, ListReplicationBackfillsCommand, "nextToken", "nextToken", "maxResults", "backfills");
