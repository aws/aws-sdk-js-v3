// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAIGuardrailVersionsCommand,
  ListAIGuardrailVersionsCommandInput,
  ListAIGuardrailVersionsCommandOutput,
} from "../commands/ListAIGuardrailVersionsCommand";
import { QConnectClient } from "../QConnectClient";
import type { QConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAIGuardrailVersions: (
  config: QConnectPaginationConfiguration,
  input: ListAIGuardrailVersionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAIGuardrailVersionsCommandOutput, NonNullable<ListAIGuardrailVersionsCommandOutput["aiGuardrailVersionSummaries"]>[number]> = createPaginator<
  QConnectPaginationConfiguration,
  ListAIGuardrailVersionsCommandInput,
  ListAIGuardrailVersionsCommandOutput,
  NonNullable<ListAIGuardrailVersionsCommandOutput["aiGuardrailVersionSummaries"]>[number]
>(QConnectClient, ListAIGuardrailVersionsCommand, "nextToken", "nextToken", "maxResults", "aiGuardrailVersionSummaries");
