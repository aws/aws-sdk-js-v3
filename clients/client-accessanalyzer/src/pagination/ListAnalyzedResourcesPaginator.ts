// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  ListAnalyzedResourcesCommand,
  ListAnalyzedResourcesCommandInput,
  ListAnalyzedResourcesCommandOutput,
} from "../commands/ListAnalyzedResourcesCommand";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnalyzedResources: (
  config: AccessAnalyzerPaginationConfiguration,
  input: ListAnalyzedResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnalyzedResourcesCommandOutput, NonNullable<ListAnalyzedResourcesCommandOutput["analyzedResources"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  ListAnalyzedResourcesCommandInput,
  ListAnalyzedResourcesCommandOutput,
  NonNullable<ListAnalyzedResourcesCommandOutput["analyzedResources"]>[number]
>(AccessAnalyzerClient, ListAnalyzedResourcesCommand, "nextToken", "nextToken", "maxResults", "analyzedResources");
