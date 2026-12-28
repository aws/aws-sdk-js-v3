// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CODAClient } from "../CODAClient";
import {
  ListCapabilitiesCommand,
  ListCapabilitiesCommandInput,
  ListCapabilitiesCommandOutput,
} from "../commands/ListCapabilitiesCommand";
import type { CODAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCapabilities: (
  config: CODAPaginationConfiguration,
  input: ListCapabilitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCapabilitiesCommandOutput, NonNullable<ListCapabilitiesCommandOutput["Capabilities"]>[number]> = createPaginator<
  CODAPaginationConfiguration,
  ListCapabilitiesCommandInput,
  ListCapabilitiesCommandOutput,
  NonNullable<ListCapabilitiesCommandOutput["Capabilities"]>[number]
>(CODAClient, ListCapabilitiesCommand, "NextToken", "NextToken", "MaxResults", "Capabilities");
