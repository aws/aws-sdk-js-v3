// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<DescribeBranchesCommandOutput, NonNullable<DescribeBranchesCommandOutput["Branches"]>[number]> = createPaginator<
  RDSPaginationConfiguration,
  DescribeBranchesCommandInput,
  DescribeBranchesCommandOutput,
  NonNullable<DescribeBranchesCommandOutput["Branches"]>[number]
>(RDSClient, DescribeBranchesCommand, "Marker", "Marker", "MaxRecords", "Branches");
