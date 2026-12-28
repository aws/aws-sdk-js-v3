// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDestinationsCommand,
  ListDestinationsCommandInput,
  ListDestinationsCommandOutput,
} from "../commands/ListDestinationsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDestinations: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListDestinationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDestinationsCommandOutput, NonNullable<ListDestinationsCommandOutput["DestinationList"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListDestinationsCommandInput,
  ListDestinationsCommandOutput,
  NonNullable<ListDestinationsCommandOutput["DestinationList"]>[number]
>(IoTManagedIntegrationsClient, ListDestinationsCommand, "NextToken", "NextToken", "MaxResults", "DestinationList");
