// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessPoliciesCommand,
  ListAccessPoliciesCommandInput,
  ListAccessPoliciesCommandOutput,
} from "../commands/ListAccessPoliciesCommand";
import { IoTSiteWiseClient } from "../IoTSiteWiseClient";
import type { IoTSiteWisePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessPolicies: (
  config: IoTSiteWisePaginationConfiguration,
  input: ListAccessPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessPoliciesCommandOutput, NonNullable<ListAccessPoliciesCommandOutput["accessPolicySummaries"]>[number]> = createPaginator<
  IoTSiteWisePaginationConfiguration,
  ListAccessPoliciesCommandInput,
  ListAccessPoliciesCommandOutput,
  NonNullable<ListAccessPoliciesCommandOutput["accessPolicySummaries"]>[number]
>(IoTSiteWiseClient, ListAccessPoliciesCommand, "nextToken", "nextToken", "maxResults", "accessPolicySummaries");
