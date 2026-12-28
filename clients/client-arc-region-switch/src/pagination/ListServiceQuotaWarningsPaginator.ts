// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ARCRegionSwitchClient } from "../ARCRegionSwitchClient";
import {
  ListServiceQuotaWarningsCommand,
  ListServiceQuotaWarningsCommandInput,
  ListServiceQuotaWarningsCommandOutput,
} from "../commands/ListServiceQuotaWarningsCommand";
import type { ARCRegionSwitchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListServiceQuotaWarnings: (
  config: ARCRegionSwitchPaginationConfiguration,
  input: ListServiceQuotaWarningsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListServiceQuotaWarningsCommandOutput, NonNullable<ListServiceQuotaWarningsCommandOutput["serviceQuotaWarningSummaries"]>[number]> = createPaginator<
  ARCRegionSwitchPaginationConfiguration,
  ListServiceQuotaWarningsCommandInput,
  ListServiceQuotaWarningsCommandOutput,
  NonNullable<ListServiceQuotaWarningsCommandOutput["serviceQuotaWarningSummaries"]>[number]
>(ARCRegionSwitchClient, ListServiceQuotaWarningsCommand, "nextToken", "nextToken", "maxResults", "serviceQuotaWarningSummaries");
