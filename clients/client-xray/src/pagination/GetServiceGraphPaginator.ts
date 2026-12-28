// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetServiceGraphCommand,
  GetServiceGraphCommandInput,
  GetServiceGraphCommandOutput,
} from "../commands/GetServiceGraphCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetServiceGraph: (
  config: XRayPaginationConfiguration,
  input: GetServiceGraphCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetServiceGraphCommandOutput, NonNullable<GetServiceGraphCommandOutput["Services"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  GetServiceGraphCommandInput,
  GetServiceGraphCommandOutput,
  NonNullable<GetServiceGraphCommandOutput["Services"]>[number]
>(XRayClient, GetServiceGraphCommand, "NextToken", "NextToken", "", "Services");
