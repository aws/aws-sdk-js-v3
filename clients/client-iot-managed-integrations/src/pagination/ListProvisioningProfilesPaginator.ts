// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProvisioningProfilesCommand,
  ListProvisioningProfilesCommandInput,
  ListProvisioningProfilesCommandOutput,
} from "../commands/ListProvisioningProfilesCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProvisioningProfiles: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListProvisioningProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProvisioningProfilesCommandOutput, NonNullable<ListProvisioningProfilesCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListProvisioningProfilesCommandInput,
  ListProvisioningProfilesCommandOutput,
  NonNullable<ListProvisioningProfilesCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListProvisioningProfilesCommand, "NextToken", "NextToken", "MaxResults", "Items");
