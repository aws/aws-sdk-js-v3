// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTelemetryPipelinesCommand,
  ListTelemetryPipelinesCommandInput,
  ListTelemetryPipelinesCommandOutput,
} from "../commands/ListTelemetryPipelinesCommand";
import { ObservabilityAdminClient } from "../ObservabilityAdminClient";
import type { ObservabilityAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTelemetryPipelines: (
  config: ObservabilityAdminPaginationConfiguration,
  input: ListTelemetryPipelinesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTelemetryPipelinesCommandOutput, NonNullable<ListTelemetryPipelinesCommandOutput["PipelineSummaries"]>[number]> = createPaginator<
  ObservabilityAdminPaginationConfiguration,
  ListTelemetryPipelinesCommandInput,
  ListTelemetryPipelinesCommandOutput,
  NonNullable<ListTelemetryPipelinesCommandOutput["PipelineSummaries"]>[number]
>(ObservabilityAdminClient, ListTelemetryPipelinesCommand, "NextToken", "NextToken", "MaxResults", "PipelineSummaries");
