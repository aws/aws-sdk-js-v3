// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountAssociationsCommand,
  ListAccountAssociationsCommandInput,
  ListAccountAssociationsCommandOutput,
} from "../commands/ListAccountAssociationsCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountAssociations: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListAccountAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountAssociationsCommandOutput, NonNullable<ListAccountAssociationsCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListAccountAssociationsCommandInput,
  ListAccountAssociationsCommandOutput,
  NonNullable<ListAccountAssociationsCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListAccountAssociationsCommand, "NextToken", "NextToken", "MaxResults", "Items");
