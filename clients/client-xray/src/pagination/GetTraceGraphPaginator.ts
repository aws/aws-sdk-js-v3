// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTraceGraphCommand,
  GetTraceGraphCommandInput,
  GetTraceGraphCommandOutput,
} from "../commands/GetTraceGraphCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTraceGraph: (
  config: XRayPaginationConfiguration,
  input: GetTraceGraphCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTraceGraphCommandOutput, NonNullable<GetTraceGraphCommandOutput["Services"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  GetTraceGraphCommandInput,
  GetTraceGraphCommandOutput,
  NonNullable<GetTraceGraphCommandOutput["Services"]>[number]
>(XRayClient, GetTraceGraphCommand, "NextToken", "NextToken", "", "Services");
