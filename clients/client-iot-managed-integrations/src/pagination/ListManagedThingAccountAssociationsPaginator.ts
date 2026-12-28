// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedThingAccountAssociationsCommand,
  ListManagedThingAccountAssociationsCommandInput,
  ListManagedThingAccountAssociationsCommandOutput,
} from "../commands/ListManagedThingAccountAssociationsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedThingAccountAssociations: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListManagedThingAccountAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedThingAccountAssociationsCommandOutput, NonNullable<ListManagedThingAccountAssociationsCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListManagedThingAccountAssociationsCommandInput,
  ListManagedThingAccountAssociationsCommandOutput,
  NonNullable<ListManagedThingAccountAssociationsCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListManagedThingAccountAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Items");
