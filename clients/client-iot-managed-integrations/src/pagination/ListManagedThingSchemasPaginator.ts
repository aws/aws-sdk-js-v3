// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListManagedThingSchemasCommand,
  ListManagedThingSchemasCommandInput,
  ListManagedThingSchemasCommandOutput,
} from "../commands/ListManagedThingSchemasCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedThingSchemas: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListManagedThingSchemasCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedThingSchemasCommandOutput, NonNullable<ListManagedThingSchemasCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListManagedThingSchemasCommandInput,
  ListManagedThingSchemasCommandOutput,
  NonNullable<ListManagedThingSchemasCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListManagedThingSchemasCommand, "NextToken", "NextToken", "MaxResults", "Items");
