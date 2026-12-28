// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDeviceDiscoveriesCommand,
  ListDeviceDiscoveriesCommandInput,
  ListDeviceDiscoveriesCommandOutput,
} from "../commands/ListDeviceDiscoveriesCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDeviceDiscoveries: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListDeviceDiscoveriesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDeviceDiscoveriesCommandOutput, NonNullable<ListDeviceDiscoveriesCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListDeviceDiscoveriesCommandInput,
  ListDeviceDiscoveriesCommandOutput,
  NonNullable<ListDeviceDiscoveriesCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListDeviceDiscoveriesCommand, "NextToken", "NextToken", "MaxResults", "Items");
