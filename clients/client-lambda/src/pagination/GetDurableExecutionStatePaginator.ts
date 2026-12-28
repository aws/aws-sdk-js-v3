// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetDurableExecutionStateCommand,
  GetDurableExecutionStateCommandInput,
  GetDurableExecutionStateCommandOutput,
} from "../commands/GetDurableExecutionStateCommand";
import { LambdaClient } from "../LambdaClient";
import type { LambdaPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetDurableExecutionState: (
  config: LambdaPaginationConfiguration,
  input: GetDurableExecutionStateCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetDurableExecutionStateCommandOutput, NonNullable<GetDurableExecutionStateCommandOutput["Operations"]>[number]> = createPaginator<
  LambdaPaginationConfiguration,
  GetDurableExecutionStateCommandInput,
  GetDurableExecutionStateCommandOutput,
  NonNullable<GetDurableExecutionStateCommandOutput["Operations"]>[number]
>(LambdaClient, GetDurableExecutionStateCommand, "Marker", "NextMarker", "MaxItems", "Operations");
