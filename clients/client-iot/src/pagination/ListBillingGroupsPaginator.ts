// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListBillingGroupsCommand,
  ListBillingGroupsCommandInput,
  ListBillingGroupsCommandOutput,
} from "../commands/ListBillingGroupsCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListBillingGroups: (
  config: IoTPaginationConfiguration,
  input: ListBillingGroupsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListBillingGroupsCommandOutput, NonNullable<ListBillingGroupsCommandOutput["billingGroups"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListBillingGroupsCommandInput,
  ListBillingGroupsCommandOutput,
  NonNullable<ListBillingGroupsCommandOutput["billingGroups"]>[number]
>(IoTClient, ListBillingGroupsCommand, "nextToken", "nextToken", "maxResults", "billingGroups");
