// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityProfilesCommand,
  ListSecurityProfilesCommandInput,
  ListSecurityProfilesCommandOutput,
} from "../commands/ListSecurityProfilesCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityProfiles: (
  config: IoTPaginationConfiguration,
  input: ListSecurityProfilesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityProfilesCommandOutput, NonNullable<ListSecurityProfilesCommandOutput["securityProfileIdentifiers"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListSecurityProfilesCommandInput,
  ListSecurityProfilesCommandOutput,
  NonNullable<ListSecurityProfilesCommandOutput["securityProfileIdentifiers"]>[number]
>(IoTClient, ListSecurityProfilesCommand, "nextToken", "nextToken", "maxResults", "securityProfileIdentifiers");
