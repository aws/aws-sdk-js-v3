// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AbuseSignalClient } from "../AbuseSignalClient";
import {
  ListAbuseReportStatusesCommand,
  ListAbuseReportStatusesCommandInput,
  ListAbuseReportStatusesCommandOutput,
} from "../commands/ListAbuseReportStatusesCommand";
import type { AbuseSignalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAbuseReportStatuses: (
  config: AbuseSignalPaginationConfiguration,
  input: ListAbuseReportStatusesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAbuseReportStatusesCommandOutput, NonNullable<ListAbuseReportStatusesCommandOutput["reports"]>[number]> = createPaginator<
  AbuseSignalPaginationConfiguration,
  ListAbuseReportStatusesCommandInput,
  ListAbuseReportStatusesCommandOutput,
  NonNullable<ListAbuseReportStatusesCommandOutput["reports"]>[number]
>(AbuseSignalClient, ListAbuseReportStatusesCommand, "nextToken", "nextToken", "maxResults", "reports");
