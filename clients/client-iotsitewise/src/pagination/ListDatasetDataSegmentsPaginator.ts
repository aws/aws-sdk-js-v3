// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetDataSegmentsCommand,
  ListDatasetDataSegmentsCommandInput,
  ListDatasetDataSegmentsCommandOutput,
} from "../commands/ListDatasetDataSegmentsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasetDataSegments: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListDatasetDataSegmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetDataSegmentsCommandOutput, NonNullable<ListDatasetDataSegmentsCommandOutput["dataSegments"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListDatasetDataSegmentsCommandInput,
  ListDatasetDataSegmentsCommandOutput,
  NonNullable<ListDatasetDataSegmentsCommandOutput["dataSegments"]>[number]
>(IoTSiteWiseClient, ListDatasetDataSegmentsCommand, "nextToken", "nextToken", "maxResults", "dataSegments");
