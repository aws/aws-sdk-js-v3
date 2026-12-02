// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  DescribeBranchesCommand,
  DescribeBranchesCommandInput,
  DescribeBranchesCommandOutput,
} from "../commands/DescribeBranchesCommand";
import { RDSClient } from "../RDSClient";
import type { RDSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateDescribeBranches: (
  config: RDSPaginationConfiguration,
  input: DescribeBranchesCommandInput,
  ...rest: any[]
) => Paginator<DescribeBranchesCommandOutput> = createPaginator<
  RDSPaginationConfiguration,
  DescribeBranchesCommandInput,
  DescribeBranchesCommandOutput
>(RDSClient, DescribeBranchesCommand, "Marker", "Marker", "MaxRecords");
