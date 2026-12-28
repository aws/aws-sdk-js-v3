// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListThreatEntitySetsCommand,
  ListThreatEntitySetsCommandInput,
  ListThreatEntitySetsCommandOutput,
} from "../commands/ListThreatEntitySetsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListThreatEntitySets: (
  config: GuardDutyPaginationConfiguration,
  input: ListThreatEntitySetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListThreatEntitySetsCommandOutput, NonNullable<ListThreatEntitySetsCommandOutput["ThreatEntitySetIds"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListThreatEntitySetsCommandInput,
  ListThreatEntitySetsCommandOutput,
  NonNullable<ListThreatEntitySetsCommandOutput["ThreatEntitySetIds"]>[number]
>(GuardDutyClient, ListThreatEntitySetsCommand, "NextToken", "NextToken", "MaxResults", "ThreatEntitySetIds");
