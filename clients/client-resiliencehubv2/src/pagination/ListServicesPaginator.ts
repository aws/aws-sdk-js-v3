// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListServicesCommand,
  ListServicesCommandInput,
  ListServicesCommandOutput,
} from "../commands/ListServicesCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServices: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListServicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServicesCommandOutput, NonNullable<ListServicesCommandOutput["serviceSummaries"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListServicesCommandInput,
  ListServicesCommandOutput,
  NonNullable<ListServicesCommandOutput["serviceSummaries"]>[number]
>(Resiliencehubv2Client, ListServicesCommand, "nextToken", "nextToken", "maxResults", "serviceSummaries");
