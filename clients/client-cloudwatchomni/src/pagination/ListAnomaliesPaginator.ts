// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListAnomaliesCommand,
  ListAnomaliesCommandInput,
  ListAnomaliesCommandOutput,
} from "../commands/ListAnomaliesCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnomalies: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListAnomaliesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnomaliesCommandOutput, NonNullable<ListAnomaliesCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListAnomaliesCommandInput,
  ListAnomaliesCommandOutput,
  NonNullable<ListAnomaliesCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListAnomaliesCommand, "nextToken", "nextToken", "maxResults", "items");
