// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetClustersForImageCommand,
  GetClustersForImageCommandInput,
  GetClustersForImageCommandOutput,
} from "../commands/GetClustersForImageCommand";
import { Inspector2Client } from "../Inspector2Client";
import type { Inspector2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetClustersForImage: (
  config: Inspector2PaginationConfiguration,
  input: GetClustersForImageCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetClustersForImageCommandOutput, NonNullable<GetClustersForImageCommandOutput["cluster"]>[number]> = createPaginator<
  Inspector2PaginationConfiguration,
  GetClustersForImageCommandInput,
  GetClustersForImageCommandOutput,
  NonNullable<GetClustersForImageCommandOutput["cluster"]>[number]
>(Inspector2Client, GetClustersForImageCommand, "nextToken", "nextToken", "maxResults", "cluster");
