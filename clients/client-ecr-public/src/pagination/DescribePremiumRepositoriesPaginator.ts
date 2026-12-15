// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<DescribePremiumRepositoriesCommandOutput> = createPaginator<
  ECRPUBLICPaginationConfiguration,
  DescribePremiumRepositoriesCommandInput,
  DescribePremiumRepositoriesCommandOutput
>(ECRPUBLICClient, DescribePremiumRepositoriesCommand, "nextToken", "nextToken", "maxResults");
