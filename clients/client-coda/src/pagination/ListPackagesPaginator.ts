// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { CODAClient } from "../CODAClient";
import {
  ListPackagesCommand,
  ListPackagesCommandInput,
  ListPackagesCommandOutput,
} from "../commands/ListPackagesCommand";
import type { CODAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPackages: (
  config: CODAPaginationConfiguration,
  input: ListPackagesCommandInput,
  ...rest: any[]
) => Paginator<ListPackagesCommandOutput> = createPaginator<
  CODAPaginationConfiguration,
  ListPackagesCommandInput,
  ListPackagesCommandOutput
>(CODAClient, ListPackagesCommand, "NextToken", "NextToken", "MaxResults");
