// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOtaTaskConfigurationsCommand,
  ListOtaTaskConfigurationsCommandInput,
  ListOtaTaskConfigurationsCommandOutput,
} from "../commands/ListOtaTaskConfigurationsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOtaTaskConfigurations: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListOtaTaskConfigurationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOtaTaskConfigurationsCommandOutput, NonNullable<ListOtaTaskConfigurationsCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListOtaTaskConfigurationsCommandInput,
  ListOtaTaskConfigurationsCommandOutput,
  NonNullable<ListOtaTaskConfigurationsCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListOtaTaskConfigurationsCommand, "NextToken", "NextToken", "MaxResults", "Items");
