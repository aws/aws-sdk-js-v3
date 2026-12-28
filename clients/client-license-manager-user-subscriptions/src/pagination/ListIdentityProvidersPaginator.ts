// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIdentityProvidersCommand,
  ListIdentityProvidersCommandInput,
  ListIdentityProvidersCommandOutput,
} from "../commands/ListIdentityProvidersCommand";
import { LicenseManagerUserSubscriptionsClient } from "../LicenseManagerUserSubscriptionsClient";
import type { LicenseManagerUserSubscriptionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdentityProviders: (
  config: LicenseManagerUserSubscriptionsPaginationConfiguration,
  input: ListIdentityProvidersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdentityProvidersCommandOutput, NonNullable<ListIdentityProvidersCommandOutput["IdentityProviderSummaries"]>[number]> = createPaginator<
  LicenseManagerUserSubscriptionsPaginationConfiguration,
  ListIdentityProvidersCommandInput,
  ListIdentityProvidersCommandOutput,
  NonNullable<ListIdentityProvidersCommandOutput["IdentityProviderSummaries"]>[number]
>(LicenseManagerUserSubscriptionsClient, ListIdentityProvidersCommand, "NextToken", "NextToken", "MaxResults", "IdentityProviderSummaries");
