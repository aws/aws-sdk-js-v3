// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  DescribePremiumRepositoriesCommand,
  DescribePremiumRepositoriesCommandInput,
  DescribePremiumRepositoriesCommandOutput,
} from "../commands/DescribePremiumRepositoriesCommand";
import { ECRPUBLICClient } from "../ECRPUBLICClient";
import type { ECRPUBLICPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribePremiumRepositories: (
  config: ECRPUBLICPaginationConfiguration,
  input: DescribePremiumRepositoriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<DescribePremiumRepositoriesCommandOutput, NonNullable<DescribePremiumRepositoriesCommandOutput["repositories"]>[number]> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribePremiumRepositoriesCommandInput,
  DescribePremiumRepositoriesCommandOutput,
  NonNullable<DescribePremiumRepositoriesCommandOutput["repositories"]>[number]
>(ECRPUBLICClient, DescribePremiumRepositoriesCommand, "nextToken", "nextToken", "maxResults", "repositories");
