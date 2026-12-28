// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRecordHistoryCommand,
  ListRecordHistoryCommandInput,
  ListRecordHistoryCommandOutput,
} from "../commands/ListRecordHistoryCommand";
import { ServiceCatalogClient } from "../ServiceCatalogClient";
import type { ServiceCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRecordHistory: (
  config: ServiceCatalogPaginationConfiguration,
  input: ListRecordHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRecordHistoryCommandOutput, NonNullable<ListRecordHistoryCommandOutput["RecordDetails"]>[number]> = createPaginator<
  ServiceCatalogPaginationConfiguration,
  ListRecordHistoryCommandInput,
  ListRecordHistoryCommandOutput,
  NonNullable<ListRecordHistoryCommandOutput["RecordDetails"]>[number]
>(ServiceCatalogClient, ListRecordHistoryCommand, "PageToken", "NextPageToken", "PageSize", "RecordDetails");
