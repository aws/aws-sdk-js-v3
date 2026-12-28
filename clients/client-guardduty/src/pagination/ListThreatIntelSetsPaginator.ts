// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThreatIntelSetsCommand,
  ListThreatIntelSetsCommandInput,
  ListThreatIntelSetsCommandOutput,
} from "../commands/ListThreatIntelSetsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThreatIntelSets: (
  config: GuardDutyPaginationConfiguration,
  input: ListThreatIntelSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThreatIntelSetsCommandOutput, NonNullable<ListThreatIntelSetsCommandOutput["ThreatIntelSetIds"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListThreatIntelSetsCommandInput,
  ListThreatIntelSetsCommandOutput,
  NonNullable<ListThreatIntelSetsCommandOutput["ThreatIntelSetIds"]>[number]
>(GuardDutyClient, ListThreatIntelSetsCommand, "NextToken", "NextToken", "MaxResults", "ThreatIntelSetIds");
