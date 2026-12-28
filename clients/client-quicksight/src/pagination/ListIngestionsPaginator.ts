// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIngestionsCommand,
  ListIngestionsCommandInput,
  ListIngestionsCommandOutput,
} from "../commands/ListIngestionsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIngestions: (
  config: QuickSightPaginationConfiguration,
  input: ListIngestionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIngestionsCommandOutput, NonNullable<ListIngestionsCommandOutput["Ingestions"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListIngestionsCommandInput,
  ListIngestionsCommandOutput,
  NonNullable<ListIngestionsCommandOutput["Ingestions"]>[number]
>(QuickSightClient, ListIngestionsCommand, "NextToken", "NextToken", "MaxResults", "Ingestions");
