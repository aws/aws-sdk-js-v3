// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetSamplingRulesCommand,
  GetSamplingRulesCommandInput,
  GetSamplingRulesCommandOutput,
} from "../commands/GetSamplingRulesCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetSamplingRules: (
  config: XRayPaginationConfiguration,
  input: GetSamplingRulesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetSamplingRulesCommandOutput, NonNullable<GetSamplingRulesCommandOutput["SamplingRuleRecords"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  GetSamplingRulesCommandInput,
  GetSamplingRulesCommandOutput,
  NonNullable<GetSamplingRulesCommandOutput["SamplingRuleRecords"]>[number]
>(XRayClient, GetSamplingRulesCommand, "NextToken", "NextToken", "", "SamplingRuleRecords");
