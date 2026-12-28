// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListIPSetsCommand, ListIPSetsCommandInput, ListIPSetsCommandOutput } from "../commands/ListIPSetsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIPSets: (
  config: GuardDutyPaginationConfiguration,
  input: ListIPSetsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIPSetsCommandOutput, NonNullable<ListIPSetsCommandOutput["IpSetIds"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListIPSetsCommandInput,
  ListIPSetsCommandOutput,
  NonNullable<ListIPSetsCommandOutput["IpSetIds"]>[number]
>(GuardDutyClient, ListIPSetsCommand, "NextToken", "NextToken", "MaxResults", "IpSetIds");
