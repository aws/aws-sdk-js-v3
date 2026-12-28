// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDiscoveredDevicesCommand,
  ListDiscoveredDevicesCommandInput,
  ListDiscoveredDevicesCommandOutput,
} from "../commands/ListDiscoveredDevicesCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDiscoveredDevices: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListDiscoveredDevicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDiscoveredDevicesCommandOutput, NonNullable<ListDiscoveredDevicesCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListDiscoveredDevicesCommandInput,
  ListDiscoveredDevicesCommandOutput,
  NonNullable<ListDiscoveredDevicesCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListDiscoveredDevicesCommand, "NextToken", "NextToken", "MaxResults", "Items");
