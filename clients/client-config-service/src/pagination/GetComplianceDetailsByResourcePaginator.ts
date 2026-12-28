// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetComplianceDetailsByResourceCommand,
  GetComplianceDetailsByResourceCommandInput,
  GetComplianceDetailsByResourceCommandOutput,
} from "../commands/GetComplianceDetailsByResourceCommand";
import { ConfigServiceClient } from "../ConfigServiceClient";
import type { ConfigServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetComplianceDetailsByResource: (
  config: ConfigServicePaginationConfiguration,
  input: GetComplianceDetailsByResourceCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetComplianceDetailsByResourceCommandOutput, NonNullable<GetComplianceDetailsByResourceCommandOutput["EvaluationResults"]>[number]> = createPaginator<
  ConfigServicePaginationConfiguration,
  GetComplianceDetailsByResourceCommandInput,
  GetComplianceDetailsByResourceCommandOutput,
  NonNullable<GetComplianceDetailsByResourceCommandOutput["EvaluationResults"]>[number]
>(ConfigServiceClient, GetComplianceDetailsByResourceCommand, "NextToken", "NextToken", "", "EvaluationResults");
