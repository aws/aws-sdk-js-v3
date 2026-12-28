// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListGatewaysCommand,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
} from "../commands/ListGatewaysCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGateways: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListGatewaysCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGatewaysCommandOutput, NonNullable<ListGatewaysCommandOutput["gatewaySummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListGatewaysCommandInput,
  ListGatewaysCommandOutput,
  NonNullable<ListGatewaysCommandOutput["gatewaySummaries"]>[number]
>(IoTSiteWiseClient, ListGatewaysCommand, "nextToken", "nextToken", "maxResults", "gatewaySummaries");
