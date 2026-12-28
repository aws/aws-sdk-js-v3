// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCisScansCommand,
  ListCisScansCommandInput,
  ListCisScansCommandOutput,
} from "../commands/ListCisScansCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCisScans: (
  config: Inspector2PaginationConfiguration,
  input: ListCisScansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCisScansCommandOutput, NonNullable<ListCisScansCommandOutput["scans"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListCisScansCommandInput,
  ListCisScansCommandOutput,
  NonNullable<ListCisScansCommandOutput["scans"]>[number]
>(Inspector2Client, ListCisScansCommand, "nextToken", "nextToken", "maxResults", "scans");
