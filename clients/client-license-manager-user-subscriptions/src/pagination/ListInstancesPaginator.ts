// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInstancesCommand,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
} from "../commands/ListInstancesCommand";
import { LicenseManagerUserSubscriptionsClient } from "../LicenseManagerUserSubscriptionsClient";
import type { LicenseManagerUserSubscriptionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInstances: (
  config: LicenseManagerUserSubscriptionsPaginationConfiguration,
  input: ListInstancesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInstancesCommandOutput, NonNullable<ListInstancesCommandOutput["InstanceSummaries"]>[number]> = createPaginator<
  LicenseManagerUserSubscriptionsPaginationConfiguration,
  ListInstancesCommandInput,
  ListInstancesCommandOutput,
  NonNullable<ListInstancesCommandOutput["InstanceSummaries"]>[number]
>(LicenseManagerUserSubscriptionsClient, ListInstancesCommand, "NextToken", "NextToken", "MaxResults", "InstanceSummaries");
