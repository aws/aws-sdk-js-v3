// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  ListAnalyzersCommand,
  ListAnalyzersCommandInput,
  ListAnalyzersCommandOutput,
} from "../commands/ListAnalyzersCommand";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalyzers: (
  config: AccessAnalyzerPaginationConfiguration,
  input: ListAnalyzersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnalyzersCommandOutput, NonNullable<ListAnalyzersCommandOutput["analyzers"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  ListAnalyzersCommandInput,
  ListAnalyzersCommandOutput,
  NonNullable<ListAnalyzersCommandOutput["analyzers"]>[number]
>(AccessAnalyzerClient, ListAnalyzersCommand, "nextToken", "nextToken", "maxResults", "analyzers");
