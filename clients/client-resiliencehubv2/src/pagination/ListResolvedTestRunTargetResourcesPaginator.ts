// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResolvedTestRunTargetResourcesCommand,
  ListResolvedTestRunTargetResourcesCommandInput,
  ListResolvedTestRunTargetResourcesCommandOutput,
} from "../commands/ListResolvedTestRunTargetResourcesCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResolvedTestRunTargetResources: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListResolvedTestRunTargetResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResolvedTestRunTargetResourcesCommandOutput, NonNullable<ListResolvedTestRunTargetResourcesCommandOutput["resolvedTargetResources"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListResolvedTestRunTargetResourcesCommandInput,
  ListResolvedTestRunTargetResourcesCommandOutput,
  NonNullable<ListResolvedTestRunTargetResourcesCommandOutput["resolvedTargetResources"]>[number]
>(Resiliencehubv2Client, ListResolvedTestRunTargetResourcesCommand, "nextToken", "nextToken", "maxResults", "resolvedTargetResources");
