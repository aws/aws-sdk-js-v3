// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  GetFindingV2Command,
  GetFindingV2CommandInput,
  GetFindingV2CommandOutput,
} from "../commands/GetFindingV2Command";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetFindingV2: (
  config: AccessAnalyzerPaginationConfiguration,
  input: GetFindingV2CommandInput,
  ...rest: any[]
) => ItemsPaginator<GetFindingV2CommandOutput, NonNullable<GetFindingV2CommandOutput["findingDetails"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  GetFindingV2CommandInput,
  GetFindingV2CommandOutput,
  NonNullable<GetFindingV2CommandOutput["findingDetails"]>[number]
>(AccessAnalyzerClient, GetFindingV2Command, "nextToken", "nextToken", "maxResults", "findingDetails");
