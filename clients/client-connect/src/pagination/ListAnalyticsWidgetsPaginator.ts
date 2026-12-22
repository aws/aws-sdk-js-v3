// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListAnalyticsWidgetsCommand,
  ListAnalyticsWidgetsCommandInput,
  ListAnalyticsWidgetsCommandOutput,
} from "../commands/ListAnalyticsWidgetsCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalyticsWidgets: (
  config: ConnectPaginationConfiguration,
  input: ListAnalyticsWidgetsCommandInput,
  ...rest: any[]
) => Paginator<ListAnalyticsWidgetsCommandOutput> = createPaginator<
  ConnectPaginationConfiguration,
  ListAnalyticsWidgetsCommandInput,
  ListAnalyticsWidgetsCommandOutput
>(ConnectClient, ListAnalyticsWidgetsCommand, "NextToken", "NextToken", "MaxResults");
