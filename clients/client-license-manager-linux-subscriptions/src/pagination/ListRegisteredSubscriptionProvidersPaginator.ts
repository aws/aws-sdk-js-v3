// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListRegisteredSubscriptionProvidersCommand,
  ListRegisteredSubscriptionProvidersCommandInput,
  ListRegisteredSubscriptionProvidersCommandOutput,
} from "../commands/ListRegisteredSubscriptionProvidersCommand";
import { LicenseManagerLinuxSubscriptionsClient } from "../LicenseManagerLinuxSubscriptionsClient";
import type { LicenseManagerLinuxSubscriptionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRegisteredSubscriptionProviders: (
  config: LicenseManagerLinuxSubscriptionsPaginationConfiguration,
  input: ListRegisteredSubscriptionProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRegisteredSubscriptionProvidersCommandOutput, NonNullable<ListRegisteredSubscriptionProvidersCommandOutput["RegisteredSubscriptionProviders"]>[number]> = createPaginator<
  LicenseManagerLinuxSubscriptionsPaginationConfiguration,
  ListRegisteredSubscriptionProvidersCommandInput,
  ListRegisteredSubscriptionProvidersCommandOutput,
  NonNullable<ListRegisteredSubscriptionProvidersCommandOutput["RegisteredSubscriptionProviders"]>[number]
>(LicenseManagerLinuxSubscriptionsClient, ListRegisteredSubscriptionProvidersCommand, "NextToken", "NextToken", "MaxResults", "RegisteredSubscriptionProviders");
