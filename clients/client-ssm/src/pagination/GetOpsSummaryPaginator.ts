// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetOpsSummaryCommand,
  GetOpsSummaryCommandInput,
  GetOpsSummaryCommandOutput,
} from "../commands/GetOpsSummaryCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetOpsSummary: (
  config: SSMPaginationConfiguration,
  input: GetOpsSummaryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetOpsSummaryCommandOutput, NonNullable<GetOpsSummaryCommandOutput["Entities"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  GetOpsSummaryCommandInput,
  GetOpsSummaryCommandOutput,
  NonNullable<GetOpsSummaryCommandOutput["Entities"]>[number]
>(SSMClient, GetOpsSummaryCommand, "NextToken", "NextToken", "MaxResults", "Entities");
