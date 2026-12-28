// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectorDestinationsCommand,
  ListConnectorDestinationsCommandInput,
  ListConnectorDestinationsCommandOutput,
} from "../commands/ListConnectorDestinationsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectorDestinations: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListConnectorDestinationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectorDestinationsCommandOutput, NonNullable<ListConnectorDestinationsCommandOutput["ConnectorDestinationList"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListConnectorDestinationsCommandInput,
  ListConnectorDestinationsCommandOutput,
  NonNullable<ListConnectorDestinationsCommandOutput["ConnectorDestinationList"]>[number]
>(IoTManagedIntegrationsClient, ListConnectorDestinationsCommand, "NextToken", "NextToken", "MaxResults", "ConnectorDestinationList");
