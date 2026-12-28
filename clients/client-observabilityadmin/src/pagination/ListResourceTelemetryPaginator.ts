// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourceTelemetryCommand,
  ListResourceTelemetryCommandInput,
  ListResourceTelemetryCommandOutput,
} from "../commands/ListResourceTelemetryCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceTelemetry: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListResourceTelemetryCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceTelemetryCommandOutput, NonNullable<ListResourceTelemetryCommandOutput["TelemetryConfigurations"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListResourceTelemetryCommandInput,
  ListResourceTelemetryCommandOutput,
  NonNullable<ListResourceTelemetryCommandOutput["TelemetryConfigurations"]>[number]
>(ObservabilityAdminClient, ListResourceTelemetryCommand, "NextToken", "NextToken", "MaxResults", "TelemetryConfigurations");
