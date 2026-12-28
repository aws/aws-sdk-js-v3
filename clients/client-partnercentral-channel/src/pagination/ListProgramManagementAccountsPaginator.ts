// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProgramManagementAccountsCommand,
  ListProgramManagementAccountsCommandInput,
  ListProgramManagementAccountsCommandOutput,
} from "../commands/ListProgramManagementAccountsCommand";
import { PartnerCentralChannelClient } from "../PartnerCentralChannelClient";
import type { PartnerCentralChannelPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProgramManagementAccounts: (
  config: PartnerCentralChannelPaginationConfiguration,
  input: ListProgramManagementAccountsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProgramManagementAccountsCommandOutput, NonNullable<ListProgramManagementAccountsCommandOutput["items"]>[number]> = createPaginator<
  PartnerCentralChannelPaginationConfiguration,
  ListProgramManagementAccountsCommandInput,
  ListProgramManagementAccountsCommandOutput,
  NonNullable<ListProgramManagementAccountsCommandOutput["items"]>[number]
>(PartnerCentralChannelClient, ListProgramManagementAccountsCommand, "nextToken", "nextToken", "maxResults", "items");
