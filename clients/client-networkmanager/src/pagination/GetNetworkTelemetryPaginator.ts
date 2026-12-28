// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetNetworkTelemetryCommand,
  GetNetworkTelemetryCommandInput,
  GetNetworkTelemetryCommandOutput,
} from "../commands/GetNetworkTelemetryCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetNetworkTelemetry: (
  config: NetworkManagerPaginationConfiguration,
  input: GetNetworkTelemetryCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetNetworkTelemetryCommandOutput, NonNullable<GetNetworkTelemetryCommandOutput["NetworkTelemetry"]>[number]> = createPaginator<
  NetworkManagerPaginationConfiguration,
  GetNetworkTelemetryCommandInput,
  GetNetworkTelemetryCommandOutput,
  NonNullable<GetNetworkTelemetryCommandOutput["NetworkTelemetry"]>[number]
>(NetworkManagerClient, GetNetworkTelemetryCommand, "NextToken", "NextToken", "MaxResults", "NetworkTelemetry");
