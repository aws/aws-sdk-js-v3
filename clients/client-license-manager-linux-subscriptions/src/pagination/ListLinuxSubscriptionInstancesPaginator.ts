// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListLinuxSubscriptionInstancesCommand,
  ListLinuxSubscriptionInstancesCommandInput,
  ListLinuxSubscriptionInstancesCommandOutput,
} from "../commands/ListLinuxSubscriptionInstancesCommand";
import { LicenseManagerLinuxSubscriptionsClient } from "../LicenseManagerLinuxSubscriptionsClient";
import type { LicenseManagerLinuxSubscriptionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLinuxSubscriptionInstances: (
  config: LicenseManagerLinuxSubscriptionsPaginationConfiguration,
  input: ListLinuxSubscriptionInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLinuxSubscriptionInstancesCommandOutput, NonNullable<ListLinuxSubscriptionInstancesCommandOutput["Instances"]>[number]> = createPaginator<
  LicenseManagerLinuxSubscriptionsPaginationConfiguration,
  ListLinuxSubscriptionInstancesCommandInput,
  ListLinuxSubscriptionInstancesCommandOutput,
  NonNullable<ListLinuxSubscriptionInstancesCommandOutput["Instances"]>[number]
>(LicenseManagerLinuxSubscriptionsClient, ListLinuxSubscriptionInstancesCommand, "NextToken", "NextToken", "MaxResults", "Instances");
