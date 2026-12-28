// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProductSubscriptionsCommand,
  ListProductSubscriptionsCommandInput,
  ListProductSubscriptionsCommandOutput,
} from "../commands/ListProductSubscriptionsCommand";
import { LicenseManagerUserSubscriptionsClient } from "../LicenseManagerUserSubscriptionsClient";
import type { LicenseManagerUserSubscriptionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProductSubscriptions: (
  config: LicenseManagerUserSubscriptionsPaginationConfiguration,
  input: ListProductSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProductSubscriptionsCommandOutput, NonNullable<ListProductSubscriptionsCommandOutput["ProductUserSummaries"]>[number]> = createPaginator<
  LicenseManagerUserSubscriptionsPaginationConfiguration,
  ListProductSubscriptionsCommandInput,
  ListProductSubscriptionsCommandOutput,
  NonNullable<ListProductSubscriptionsCommandOutput["ProductUserSummaries"]>[number]
>(LicenseManagerUserSubscriptionsClient, ListProductSubscriptionsCommand, "NextToken", "NextToken", "MaxResults", "ProductUserSummaries");
