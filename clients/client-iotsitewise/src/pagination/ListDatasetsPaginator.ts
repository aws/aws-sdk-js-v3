// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDatasetsCommand,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
} from "../commands/ListDatasetsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDatasets: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListDatasetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDatasetsCommandOutput, NonNullable<ListDatasetsCommandOutput["datasetSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListDatasetsCommandInput,
  ListDatasetsCommandOutput,
  NonNullable<ListDatasetsCommandOutput["datasetSummaries"]>[number]
>(IoTSiteWiseClient, ListDatasetsCommand, "nextToken", "nextToken", "maxResults", "datasetSummaries");
