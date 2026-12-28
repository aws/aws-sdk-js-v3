// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIngestConfigurationsCommand,
  ListIngestConfigurationsCommandInput,
  ListIngestConfigurationsCommandOutput,
} from "../commands/ListIngestConfigurationsCommand";
import { IVSRealTimeClient } from "../IVSRealTimeClient";
import type { IVSRealTimePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngestConfigurations: (
  config: IVSRealTimePaginationConfiguration,
  input: ListIngestConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngestConfigurationsCommandOutput, NonNullable<ListIngestConfigurationsCommandOutput["ingestConfigurations"]>[number]> = createPaginator<
  IVSRealTimePaginationConfiguration,
  ListIngestConfigurationsCommandInput,
  ListIngestConfigurationsCommandOutput,
  NonNullable<ListIngestConfigurationsCommandOutput["ingestConfigurations"]>[number]
>(IVSRealTimeClient, ListIngestConfigurationsCommand, "nextToken", "nextToken", "maxResults", "ingestConfigurations");
