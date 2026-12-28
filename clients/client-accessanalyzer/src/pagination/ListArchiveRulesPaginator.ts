// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  ListArchiveRulesCommand,
  ListArchiveRulesCommandInput,
  ListArchiveRulesCommandOutput,
} from "../commands/ListArchiveRulesCommand";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListArchiveRules: (
  config: AccessAnalyzerPaginationConfiguration,
  input: ListArchiveRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListArchiveRulesCommandOutput, NonNullable<ListArchiveRulesCommandOutput["archiveRules"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  ListArchiveRulesCommandInput,
  ListArchiveRulesCommandOutput,
  NonNullable<ListArchiveRulesCommandOutput["archiveRules"]>[number]
>(AccessAnalyzerClient, ListArchiveRulesCommand, "nextToken", "nextToken", "maxResults", "archiveRules");
