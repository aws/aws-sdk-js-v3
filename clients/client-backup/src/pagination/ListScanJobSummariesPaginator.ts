// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BackupClient } from "../BackupClient";
import {
  ListScanJobSummariesCommand,
  ListScanJobSummariesCommandInput,
  ListScanJobSummariesCommandOutput,
} from "../commands/ListScanJobSummariesCommand";
import type { BackupPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScanJobSummaries: (
  config: BackupPaginationConfiguration,
  input: ListScanJobSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScanJobSummariesCommandOutput, NonNullable<ListScanJobSummariesCommandOutput["ScanJobSummaries"]>[number]> = createPaginator<
  BackupPaginationConfiguration,
  ListScanJobSummariesCommandInput,
  ListScanJobSummariesCommandOutput,
  NonNullable<ListScanJobSummariesCommandOutput["ScanJobSummaries"]>[number]
>(BackupClient, ListScanJobSummariesCommand, "NextToken", "NextToken", "MaxResults", "ScanJobSummaries");
