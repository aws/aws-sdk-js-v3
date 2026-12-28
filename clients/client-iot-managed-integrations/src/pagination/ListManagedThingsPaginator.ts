// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedThingsCommand,
  ListManagedThingsCommandInput,
  ListManagedThingsCommandOutput,
} from "../commands/ListManagedThingsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedThings: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListManagedThingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedThingsCommandOutput, NonNullable<ListManagedThingsCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListManagedThingsCommandInput,
  ListManagedThingsCommandOutput,
  NonNullable<ListManagedThingsCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListManagedThingsCommand, "NextToken", "NextToken", "MaxResults", "Items");
