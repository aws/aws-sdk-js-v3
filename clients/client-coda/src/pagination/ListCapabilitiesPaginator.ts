// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListCapabilitiesCommandOutput> = createPaginator<
  CODAPaginationConfiguration,
  ListCapabilitiesCommandInput,
  ListCapabilitiesCommandOutput
>(CODAClient, ListCapabilitiesCommand, "NextToken", "NextToken", "MaxResults");
