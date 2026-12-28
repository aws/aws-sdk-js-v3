// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTrustedEntitySetsCommand,
  ListTrustedEntitySetsCommandInput,
  ListTrustedEntitySetsCommandOutput,
} from "../commands/ListTrustedEntitySetsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTrustedEntitySets: (
  config: GuardDutyPaginationConfiguration,
  input: ListTrustedEntitySetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTrustedEntitySetsCommandOutput, NonNullable<ListTrustedEntitySetsCommandOutput["TrustedEntitySetIds"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListTrustedEntitySetsCommandInput,
  ListTrustedEntitySetsCommandOutput,
  NonNullable<ListTrustedEntitySetsCommandOutput["TrustedEntitySetIds"]>[number]
>(GuardDutyClient, ListTrustedEntitySetsCommand, "NextToken", "NextToken", "MaxResults", "TrustedEntitySetIds");
