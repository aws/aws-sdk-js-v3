// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUserAssociationsCommand,
  ListUserAssociationsCommandInput,
  ListUserAssociationsCommandOutput,
} from "../commands/ListUserAssociationsCommand";
import { LicenseManagerUserSubscriptionsClient } from "../LicenseManagerUserSubscriptionsClient";
import type { LicenseManagerUserSubscriptionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUserAssociations: (
  config: LicenseManagerUserSubscriptionsPaginationConfiguration,
  input: ListUserAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUserAssociationsCommandOutput, NonNullable<ListUserAssociationsCommandOutput["InstanceUserSummaries"]>[number]> = createPaginator<
  LicenseManagerUserSubscriptionsPaginationConfiguration,
  ListUserAssociationsCommandInput,
  ListUserAssociationsCommandOutput,
  NonNullable<ListUserAssociationsCommandOutput["InstanceUserSummaries"]>[number]
>(LicenseManagerUserSubscriptionsClient, ListUserAssociationsCommand, "NextToken", "NextToken", "MaxResults", "InstanceUserSummaries");
