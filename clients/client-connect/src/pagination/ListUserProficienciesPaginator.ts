// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListUserProficienciesCommand,
  ListUserProficienciesCommandInput,
  ListUserProficienciesCommandOutput,
} from "../commands/ListUserProficienciesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUserProficiencies: (
  config: ConnectPaginationConfiguration,
  input: ListUserProficienciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUserProficienciesCommandOutput, NonNullable<ListUserProficienciesCommandOutput["UserProficiencyList"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListUserProficienciesCommandInput,
  ListUserProficienciesCommandOutput,
  NonNullable<ListUserProficienciesCommandOutput["UserProficiencyList"]>[number]
>(ConnectClient, ListUserProficienciesCommand, "NextToken", "NextToken", "MaxResults", "UserProficiencyList");
