// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetTraceSummariesCommand,
  GetTraceSummariesCommandInput,
  GetTraceSummariesCommandOutput,
} from "../commands/GetTraceSummariesCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetTraceSummaries: (
  config: XRayPaginationConfiguration,
  input: GetTraceSummariesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetTraceSummariesCommandOutput, NonNullable<GetTraceSummariesCommandOutput["TraceSummaries"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  GetTraceSummariesCommandInput,
  GetTraceSummariesCommandOutput,
  NonNullable<GetTraceSummariesCommandOutput["TraceSummaries"]>[number]
>(XRayClient, GetTraceSummariesCommand, "NextToken", "NextToken", "", "TraceSummaries");
