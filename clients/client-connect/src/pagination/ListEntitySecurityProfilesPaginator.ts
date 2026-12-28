// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListEntitySecurityProfilesCommand,
  ListEntitySecurityProfilesCommandInput,
  ListEntitySecurityProfilesCommandOutput,
} from "../commands/ListEntitySecurityProfilesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListEntitySecurityProfiles: (
  config: ConnectPaginationConfiguration,
  input: ListEntitySecurityProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListEntitySecurityProfilesCommandOutput, NonNullable<ListEntitySecurityProfilesCommandOutput["SecurityProfiles"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  ListEntitySecurityProfilesCommandInput,
  ListEntitySecurityProfilesCommandOutput,
  NonNullable<ListEntitySecurityProfilesCommandOutput["SecurityProfiles"]>[number]
>(ConnectClient, ListEntitySecurityProfilesCommand, "NextToken", "NextToken", "MaxResults", "SecurityProfiles");
