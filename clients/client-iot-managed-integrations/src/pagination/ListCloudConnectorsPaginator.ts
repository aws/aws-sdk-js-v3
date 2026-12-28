// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCloudConnectorsCommand,
  ListCloudConnectorsCommandInput,
  ListCloudConnectorsCommandOutput,
} from "../commands/ListCloudConnectorsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCloudConnectors: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListCloudConnectorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCloudConnectorsCommandOutput, NonNullable<ListCloudConnectorsCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListCloudConnectorsCommandInput,
  ListCloudConnectorsCommandOutput,
  NonNullable<ListCloudConnectorsCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListCloudConnectorsCommand, "NextToken", "NextToken", "MaxResults", "Items");
