// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRumMetricsDestinationsCommand,
  ListRumMetricsDestinationsCommandInput,
  ListRumMetricsDestinationsCommandOutput,
} from "../commands/ListRumMetricsDestinationsCommand";
import { RUMClient } from "../RUMClient";
import type { RUMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRumMetricsDestinations: (
  config: RUMPaginationConfiguration,
  input: ListRumMetricsDestinationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRumMetricsDestinationsCommandOutput, NonNullable<ListRumMetricsDestinationsCommandOutput["Destinations"]>[number]> = createPaginator<
  RUMPaginationConfiguration,
  ListRumMetricsDestinationsCommandInput,
  ListRumMetricsDestinationsCommandOutput,
  NonNullable<ListRumMetricsDestinationsCommandOutput["Destinations"]>[number]
>(RUMClient, ListRumMetricsDestinationsCommand, "NextToken", "NextToken", "MaxResults", "Destinations");
