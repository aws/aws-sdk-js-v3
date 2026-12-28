// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetWorkUnitsCommand,
  GetWorkUnitsCommandInput,
  GetWorkUnitsCommandOutput,
} from "../commands/GetWorkUnitsCommand";
import { LakeFormationClient } from "../LakeFormationClient";
import type { LakeFormationPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetWorkUnits: (
  config: LakeFormationPaginationConfiguration,
  input: GetWorkUnitsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetWorkUnitsCommandOutput, NonNullable<GetWorkUnitsCommandOutput["WorkUnitRanges"]>[number]> = createPaginator<
  LakeFormationPaginationConfiguration,
  GetWorkUnitsCommandInput,
  GetWorkUnitsCommandOutput,
  NonNullable<GetWorkUnitsCommandOutput["WorkUnitRanges"]>[number]
>(LakeFormationClient, GetWorkUnitsCommand, "NextToken", "NextToken", "PageSize", "WorkUnitRanges");
