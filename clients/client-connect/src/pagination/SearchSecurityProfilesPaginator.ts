// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  SearchSecurityProfilesCommand,
  SearchSecurityProfilesCommandInput,
  SearchSecurityProfilesCommandOutput,
} from "../commands/SearchSecurityProfilesCommand";
import { ConnectClient } from "../ConnectClient";
import type { ConnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateSearchSecurityProfiles: (
  config: ConnectPaginationConfiguration,
  input: SearchSecurityProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<SearchSecurityProfilesCommandOutput, NonNullable<SearchSecurityProfilesCommandOutput["SecurityProfiles"]>[number]> = createPaginator<
  ConnectPaginationConfiguration,
  SearchSecurityProfilesCommandInput,
  SearchSecurityProfilesCommandOutput,
  NonNullable<SearchSecurityProfilesCommandOutput["SecurityProfiles"]>[number]
>(ConnectClient, SearchSecurityProfilesCommand, "NextToken", "NextToken", "MaxResults", "SecurityProfiles");
