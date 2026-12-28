// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOtaTaskExecutionsCommand,
  ListOtaTaskExecutionsCommandInput,
  ListOtaTaskExecutionsCommandOutput,
} from "../commands/ListOtaTaskExecutionsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOtaTaskExecutions: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListOtaTaskExecutionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOtaTaskExecutionsCommandOutput, NonNullable<ListOtaTaskExecutionsCommandOutput["ExecutionSummaries"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListOtaTaskExecutionsCommandInput,
  ListOtaTaskExecutionsCommandOutput,
  NonNullable<ListOtaTaskExecutionsCommandOutput["ExecutionSummaries"]>[number]
>(IoTManagedIntegrationsClient, ListOtaTaskExecutionsCommand, "NextToken", "NextToken", "MaxResults", "ExecutionSummaries");
