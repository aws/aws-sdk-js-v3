// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCredentialLockersCommand,
  ListCredentialLockersCommandInput,
  ListCredentialLockersCommandOutput,
} from "../commands/ListCredentialLockersCommand";
import { IoTManagedIntegrationsClient } from "../IoTManagedIntegrationsClient";
import type { IoTManagedIntegrationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCredentialLockers: (
  config: IoTManagedIntegrationsPaginationConfiguration,
  input: ListCredentialLockersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCredentialLockersCommandOutput, NonNullable<ListCredentialLockersCommandOutput["Items"]>[number]> = createPaginator<
  IoTManagedIntegrationsPaginationConfiguration,
  ListCredentialLockersCommandInput,
  ListCredentialLockersCommandOutput,
  NonNullable<ListCredentialLockersCommandOutput["Items"]>[number]
>(IoTManagedIntegrationsClient, ListCredentialLockersCommand, "NextToken", "NextToken", "MaxResults", "Items");
