// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEventLogConfigurationsCommand,
  ListEventLogConfigurationsCommandInput,
  ListEventLogConfigurationsCommandOutput,
} from "../commands/ListEventLogConfigurationsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEventLogConfigurations: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListEventLogConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEventLogConfigurationsCommandOutput, NonNullable<ListEventLogConfigurationsCommandOutput["EventLogConfigurationList"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListEventLogConfigurationsCommandInput,
  ListEventLogConfigurationsCommandOutput,
  NonNullable<ListEventLogConfigurationsCommandOutput["EventLogConfigurationList"]>[number]
>(IoTManagedIntegrationsClient, ListEventLogConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "EventLogConfigurationList");
