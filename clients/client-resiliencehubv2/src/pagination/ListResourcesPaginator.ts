// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourcesCommand,
  ListResourcesCommandInput,
  ListResourcesCommandOutput,
} from "../commands/ListResourcesCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResources: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourcesCommandOutput, NonNullable<ListResourcesCommandOutput["serviceResources"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListResourcesCommandInput,
  ListResourcesCommandOutput,
  NonNullable<ListResourcesCommandOutput["serviceResources"]>[number]
>(Resiliencehubv2Client, ListResourcesCommand, "nextToken", "nextToken", "maxResults", "serviceResources");
