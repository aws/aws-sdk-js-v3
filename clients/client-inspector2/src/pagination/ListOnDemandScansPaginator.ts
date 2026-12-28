// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOnDemandScansCommand,
  ListOnDemandScansCommandInput,
  ListOnDemandScansCommandOutput,
} from "../commands/ListOnDemandScansCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOnDemandScans: (
  config: Inspector2PaginationConfiguration,
  input: ListOnDemandScansCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOnDemandScansCommandOutput, NonNullable<ListOnDemandScansCommandOutput["items"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  ListOnDemandScansCommandInput,
  ListOnDemandScansCommandOutput,
  NonNullable<ListOnDemandScansCommandOutput["items"]>[number]
>(Inspector2Client, ListOnDemandScansCommand, "nextToken", "nextToken", "maxResults", "items");
