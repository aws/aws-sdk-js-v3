// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetAppMonitorDataCommand,
  GetAppMonitorDataCommandInput,
  GetAppMonitorDataCommandOutput,
} from "../commands/GetAppMonitorDataCommand";
import { RUMClient } from "../RUMClient";
import type { RUMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetAppMonitorData: (
  config: RUMPaginationConfiguration,
  input: GetAppMonitorDataCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetAppMonitorDataCommandOutput, NonNullable<GetAppMonitorDataCommandOutput["Events"]>[number]> = createPaginator<
  RUMPaginationConfiguration,
  GetAppMonitorDataCommandInput,
  GetAppMonitorDataCommandOutput,
  NonNullable<GetAppMonitorDataCommandOutput["Events"]>[number]
>(RUMClient, GetAppMonitorDataCommand, "NextToken", "NextToken", "MaxResults", "Events");
