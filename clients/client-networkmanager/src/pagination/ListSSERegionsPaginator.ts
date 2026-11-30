// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import {
  ListSSERegionsCommand,
  ListSSERegionsCommandInput,
  ListSSERegionsCommandOutput,
} from "../commands/ListSSERegionsCommand";
import { NetworkManagerClient } from "../NetworkManagerClient";
import type { NetworkManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSSERegions: (
  config: NetworkManagerPaginationConfiguration,
  input: ListSSERegionsCommandInput,
  ...rest: any[]
) => Paginator<ListSSERegionsCommandOutput> = createPaginator<
  NetworkManagerPaginationConfiguration,
  ListSSERegionsCommandInput,
  ListSSERegionsCommandOutput
>(NetworkManagerClient, ListSSERegionsCommand, "NextToken", "NextToken", "MaxResults");
