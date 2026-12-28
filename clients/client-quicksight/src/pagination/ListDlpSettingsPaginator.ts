// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDlpSettingsCommand,
  ListDlpSettingsCommandInput,
  ListDlpSettingsCommandOutput,
} from "../commands/ListDlpSettingsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDlpSettings: (
  config: QuickSightPaginationConfiguration,
  input: ListDlpSettingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDlpSettingsCommandOutput, NonNullable<ListDlpSettingsCommandOutput["DlpSettingSummaries"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListDlpSettingsCommandInput,
  ListDlpSettingsCommandOutput,
  NonNullable<ListDlpSettingsCommandOutput["DlpSettingSummaries"]>[number]
>(QuickSightClient, ListDlpSettingsCommand, "NextToken", "NextToken", "MaxResults", "DlpSettingSummaries");
