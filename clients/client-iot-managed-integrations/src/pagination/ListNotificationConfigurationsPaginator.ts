// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListNotificationConfigurationsCommand,
  ListNotificationConfigurationsCommandInput,
  ListNotificationConfigurationsCommandOutput,
} from "../commands/ListNotificationConfigurationsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListNotificationConfigurations: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListNotificationConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListNotificationConfigurationsCommandOutput, NonNullable<ListNotificationConfigurationsCommandOutput["NotificationConfigurationList"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListNotificationConfigurationsCommandInput,
  ListNotificationConfigurationsCommandOutput,
  NonNullable<ListNotificationConfigurationsCommandOutput["NotificationConfigurationList"]>[number]
>(IoTManagedIntegrationsClient, ListNotificationConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "NotificationConfigurationList");
