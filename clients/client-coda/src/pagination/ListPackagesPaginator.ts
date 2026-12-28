// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListPackagesCommandOutput, NonNullable<ListPackagesCommandOutput["Packages"]>[number]> = createPaginator<
  CODAPaginationConfiguration,
  ListPackagesCommandInput,
  ListPackagesCommandOutput,
  NonNullable<ListPackagesCommandOutput["Packages"]>[number]
>(CODAClient, ListPackagesCommand, "NextToken", "NextToken", "MaxResults", "Packages");
