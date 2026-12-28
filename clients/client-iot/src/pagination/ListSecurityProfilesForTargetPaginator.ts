// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListSecurityProfilesForTargetCommand,
  ListSecurityProfilesForTargetCommandInput,
  ListSecurityProfilesForTargetCommandOutput,
} from "../commands/ListSecurityProfilesForTargetCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSecurityProfilesForTarget: (
  config: IoTPaginationConfiguration,
  input: ListSecurityProfilesForTargetCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSecurityProfilesForTargetCommandOutput, NonNullable<ListSecurityProfilesForTargetCommandOutput["securityProfileTargetMappings"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListSecurityProfilesForTargetCommandInput,
  ListSecurityProfilesForTargetCommandOutput,
  NonNullable<ListSecurityProfilesForTargetCommandOutput["securityProfileTargetMappings"]>[number]
>(IoTClient, ListSecurityProfilesForTargetCommand, "nextToken", "nextToken", "maxResults", "securityProfileTargetMappings");
