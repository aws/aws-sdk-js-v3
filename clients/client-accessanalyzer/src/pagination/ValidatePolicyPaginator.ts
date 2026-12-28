// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccessAnalyzerClient } from "../AccessAnalyzerClient";
import {
  ValidatePolicyCommand,
  ValidatePolicyCommandInput,
  ValidatePolicyCommandOutput,
} from "../commands/ValidatePolicyCommand";
import type { AccessAnalyzerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateValidatePolicy: (
  config: AccessAnalyzerPaginationConfiguration,
  input: ValidatePolicyCommandInput,
  ...rest: any[]
) => ItemsPaginator<ValidatePolicyCommandOutput, NonNullable<ValidatePolicyCommandOutput["findings"]>[number]> = createPaginator<
  AccessAnalyzerPaginationConfiguration,
  ValidatePolicyCommandInput,
  ValidatePolicyCommandOutput,
  NonNullable<ValidatePolicyCommandOutput["findings"]>[number]
>(AccessAnalyzerClient, ValidatePolicyCommand, "nextToken", "nextToken", "maxResults", "findings");
