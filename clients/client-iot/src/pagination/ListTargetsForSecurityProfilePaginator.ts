// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListTargetsForSecurityProfileCommand,
  ListTargetsForSecurityProfileCommandInput,
  ListTargetsForSecurityProfileCommandOutput,
} from "../commands/ListTargetsForSecurityProfileCommand";
import { IoTClient } from "../IoTClient";
import type { IoTPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListTargetsForSecurityProfile: (
  config: IoTPaginationConfiguration,
  input: ListTargetsForSecurityProfileCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListTargetsForSecurityProfileCommandOutput, NonNullable<ListTargetsForSecurityProfileCommandOutput["securityProfileTargets"]>[number]> = createPaginator<
  IoTPaginationConfiguration,
  ListTargetsForSecurityProfileCommandInput,
  ListTargetsForSecurityProfileCommandOutput,
  NonNullable<ListTargetsForSecurityProfileCommandOutput["securityProfileTargets"]>[number]
>(IoTClient, ListTargetsForSecurityProfileCommand, "nextToken", "nextToken", "maxResults", "securityProfileTargets");
