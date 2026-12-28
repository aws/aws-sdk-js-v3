// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAIGuardrailsCommand,
  ListAIGuardrailsCommandInput,
  ListAIGuardrailsCommandOutput,
} from "../commands/ListAIGuardrailsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAIGuardrails: (
  config: QConnectPaginationConfiguration,
  input: ListAIGuardrailsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAIGuardrailsCommandOutput, NonNullable<ListAIGuardrailsCommandOutput["aiGuardrailSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListAIGuardrailsCommandInput,
  ListAIGuardrailsCommandOutput,
  NonNullable<ListAIGuardrailsCommandOutput["aiGuardrailSummaries"]>[number]
>(QConnectClient, ListAIGuardrailsCommand, "nextToken", "nextToken", "maxResults", "aiGuardrailSummaries");
