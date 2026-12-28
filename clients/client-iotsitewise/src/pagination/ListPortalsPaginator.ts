// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListPortalsCommand, ListPortalsCommandInput, ListPortalsCommandOutput } from "../commands/ListPortalsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPortals: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListPortalsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPortalsCommandOutput, NonNullable<ListPortalsCommandOutput["portalSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListPortalsCommandInput,
  ListPortalsCommandOutput,
  NonNullable<ListPortalsCommandOutput["portalSummaries"]>[number]
>(IoTSiteWiseClient, ListPortalsCommand, "nextToken", "nextToken", "maxResults", "portalSummaries");
