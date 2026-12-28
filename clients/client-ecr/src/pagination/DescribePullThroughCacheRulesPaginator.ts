// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePullThroughCacheRulesCommand,
  DescribePullThroughCacheRulesCommandInput,
  DescribePullThroughCacheRulesCommandOutput,
} from "../commands/DescribePullThroughCacheRulesCommand";
import { ECRClient } from "../ECRClient";
import type { ECRPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePullThroughCacheRules: (
  config: ECRPaginationConfiguration,
  input: DescribePullThroughCacheRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePullThroughCacheRulesCommandOutput, NonNullable<DescribePullThroughCacheRulesCommandOutput["pullThroughCacheRules"]>[number]> = createPaginator<
  ECRPaginationConfiguration,
  DescribePullThroughCacheRulesCommandInput,
  DescribePullThroughCacheRulesCommandOutput,
  NonNullable<DescribePullThroughCacheRulesCommandOutput["pullThroughCacheRules"]>[number]
>(ECRClient, DescribePullThroughCacheRulesCommand, "nextToken", "nextToken", "maxResults", "pullThroughCacheRules");
