// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrafficPoliciesCommand,
  ListTrafficPoliciesCommandInput,
  ListTrafficPoliciesCommandOutput,
} from "../commands/ListTrafficPoliciesCommand";
import { MailManagerClient } from "../MailManagerClient";
import type { MailManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrafficPolicies: (
  config: MailManagerPaginationConfiguration,
  input: ListTrafficPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrafficPoliciesCommandOutput, NonNullable<ListTrafficPoliciesCommandOutput["TrafficPolicies"]>[number]> = createPaginator<
  MailManagerPaginationConfiguration,
  ListTrafficPoliciesCommandInput,
  ListTrafficPoliciesCommandOutput,
  NonNullable<ListTrafficPoliciesCommandOutput["TrafficPolicies"]>[number]
>(MailManagerClient, ListTrafficPoliciesCommand, "NextToken", "NextToken", "PageSize", "TrafficPolicies");
