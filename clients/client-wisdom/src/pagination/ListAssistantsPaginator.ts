// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAssistantsCommand,
  ListAssistantsCommandInput,
  ListAssistantsCommandOutput,
} from "../commands/ListAssistantsCommand";
import { WisdomClient } from "../WisdomClient";
import type { WisdomPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssistants: (
  config: WisdomPaginationConfiguration,
  input: ListAssistantsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssistantsCommandOutput, NonNullable<ListAssistantsCommandOutput["assistantSummaries"]>[number]> = createPaginator<
  WisdomPaginationConfiguration,
  ListAssistantsCommandInput,
  ListAssistantsCommandOutput,
  NonNullable<ListAssistantsCommandOutput["assistantSummaries"]>[number]
>(WisdomClient, ListAssistantsCommand, "nextToken", "nextToken", "maxResults", "assistantSummaries");
