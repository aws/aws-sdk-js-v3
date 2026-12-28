// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLicenseServerEndpointsCommand,
  ListLicenseServerEndpointsCommandInput,
  ListLicenseServerEndpointsCommandOutput,
} from "../commands/ListLicenseServerEndpointsCommand";
import { LicenseManagerUserSubscriptionsClient } from "../LicenseManagerUserSubscriptionsClient";
import type { LicenseManagerUserSubscriptionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLicenseServerEndpoints: (
  config: LicenseManagerUserSubscriptionsPaginationConfiguration,
  input: ListLicenseServerEndpointsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLicenseServerEndpointsCommandOutput, NonNullable<ListLicenseServerEndpointsCommandOutput["LicenseServerEndpoints"]>[number]> = createPaginator<
  LicenseManagerUserSubscriptionsPaginationConfiguration,
  ListLicenseServerEndpointsCommandInput,
  ListLicenseServerEndpointsCommandOutput,
  NonNullable<ListLicenseServerEndpointsCommandOutput["LicenseServerEndpoints"]>[number]
>(LicenseManagerUserSubscriptionsClient, ListLicenseServerEndpointsCommand, "NextToken", "NextToken", "MaxResults", "LicenseServerEndpoints");
