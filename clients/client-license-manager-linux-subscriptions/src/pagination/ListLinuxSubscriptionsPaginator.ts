// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLinuxSubscriptionsCommand,
  ListLinuxSubscriptionsCommandInput,
  ListLinuxSubscriptionsCommandOutput,
} from "../commands/ListLinuxSubscriptionsCommand";
import { LicenseManagerLinuxSubscriptionsClient } from "../LicenseManagerLinuxSubscriptionsClient";
import type { LicenseManagerLinuxSubscriptionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLinuxSubscriptions: (
  config: LicenseManagerLinuxSubscriptionsPaginationConfiguration,
  input: ListLinuxSubscriptionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLinuxSubscriptionsCommandOutput, NonNullable<ListLinuxSubscriptionsCommandOutput["Subscriptions"]>[number]> = createPaginator<
  LicenseManagerLinuxSubscriptionsPaginationConfiguration,
  ListLinuxSubscriptionsCommandInput,
  ListLinuxSubscriptionsCommandOutput,
  NonNullable<ListLinuxSubscriptionsCommandOutput["Subscriptions"]>[number]
>(LicenseManagerLinuxSubscriptionsClient, ListLinuxSubscriptionsCommand, "NextToken", "NextToken", "MaxResults", "Subscriptions");
