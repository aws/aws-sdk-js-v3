// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssistantsCommand,
  ListAssistantsCommandInput,
  ListAssistantsCommandOutput,
} from "../commands/ListAssistantsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssistants: (
  config: QConnectPaginationConfiguration,
  input: ListAssistantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssistantsCommandOutput, NonNullable<ListAssistantsCommandOutput["assistantSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListAssistantsCommandInput,
  ListAssistantsCommandOutput,
  NonNullable<ListAssistantsCommandOutput["assistantSummaries"]>[number]
>(QConnectClient, ListAssistantsCommand, "nextToken", "nextToken", "maxResults", "assistantSummaries");
