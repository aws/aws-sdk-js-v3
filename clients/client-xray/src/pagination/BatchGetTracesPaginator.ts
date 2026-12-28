// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  BatchGetTracesCommand,
  BatchGetTracesCommandInput,
  BatchGetTracesCommandOutput,
} from "../commands/BatchGetTracesCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateBatchGetTraces: (
  config: XRayPaginationConfiguration,
  input: BatchGetTracesCommandInput,
  ...rest: any[]
) => ItemsPaginator<BatchGetTracesCommandOutput, NonNullable<BatchGetTracesCommandOutput["Traces"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  BatchGetTracesCommandInput,
  BatchGetTracesCommandOutput,
  NonNullable<BatchGetTracesCommandOutput["Traces"]>[number]
>(XRayClient, BatchGetTracesCommand, "NextToken", "NextToken", "", "Traces");
