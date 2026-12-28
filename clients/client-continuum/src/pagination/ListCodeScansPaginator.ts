// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCodeScansCommand,
  ListCodeScansCommandInput,
  ListCodeScansCommandOutput,
} from "../commands/ListCodeScansCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCodeScans: (
  config: ContinuumPaginationConfiguration,
  input: ListCodeScansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCodeScansCommandOutput, NonNullable<ListCodeScansCommandOutput["scans"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListCodeScansCommandInput,
  ListCodeScansCommandOutput,
  NonNullable<ListCodeScansCommandOutput["scans"]>[number]
>(ContinuumClient, ListCodeScansCommand, "nextToken", "nextToken", "maxResults", "scans");
