// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListAnomaliesCommandOutput> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListAnomaliesCommandInput,
  ListAnomaliesCommandOutput
>(CloudWatchOmniClient, ListAnomaliesCommand, "nextToken", "nextToken", "maxResults");
