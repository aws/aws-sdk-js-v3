// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetDurableExecutionHistoryCommand,
  GetDurableExecutionHistoryCommandInput,
  GetDurableExecutionHistoryCommandOutput,
} from "../commands/GetDurableExecutionHistoryCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetDurableExecutionHistory: (
  config: LambdaPaginationConfiguration,
  input: GetDurableExecutionHistoryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetDurableExecutionHistoryCommandOutput, NonNullable<GetDurableExecutionHistoryCommandOutput["Events"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  GetDurableExecutionHistoryCommandInput,
  GetDurableExecutionHistoryCommandOutput,
  NonNullable<GetDurableExecutionHistoryCommandOutput["Events"]>[number]
>(LambdaClient, GetDurableExecutionHistoryCommand, "Marker", "NextMarker", "MaxItems", "Events");
