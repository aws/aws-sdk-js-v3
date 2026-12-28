// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListExecutionsCommand,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
} from "../commands/ListExecutionsCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListExecutions: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListExecutionsCommandOutput, NonNullable<ListExecutionsCommandOutput["executionSummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListExecutionsCommandInput,
  ListExecutionsCommandOutput,
  NonNullable<ListExecutionsCommandOutput["executionSummaries"]>[number]
>(IoTSiteWiseClient, ListExecutionsCommand, "nextToken", "nextToken", "maxResults", "executionSummaries");
